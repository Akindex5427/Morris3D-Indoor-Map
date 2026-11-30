const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const out='docs/spatial-analysis-phase1/stage-4-acceptance-review/review-evidence';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const canonical=x=>JSON.stringify(x,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const moduleCode=require('esbuild').buildSync({stdin:{contents:`export { aggregateBuildingAnalysis } from './src/spaceAnalytics/buildingAnalysis'; export {serializeAnalysisCSV,serializeAnalysisJSON} from './src/spaceAnalytics/analysisExports';`,resolveDir:process.cwd()},bundle:true,platform:'node',format:'cjs',write:false}).outputFiles[0].text;
const Module=require('node:module'),compiled=new Module(__filename,module);compiled.paths=module.paths;compiled._compile(moduleCode,__filename);
const {aggregateBuildingAnalysis,serializeAnalysisCSV,serializeAnalysisJSON}=compiled.exports;
const artifact=read('data/space-analytics/phase1/area-analysis.json'),manifest=read('docs/spatial-analysis-phase1/stage-2/source-provenance.json');
assert.deepEqual(artifact.manifest,manifest);
const validation=read('docs/spatial-analysis-phase1/stage-2/validation.json');
for(const [p,h] of Object.entries(validation.generated_artifact_sha256))assert.equal(hash(fs.readFileSync(p)),h);
for(const group of ['implementation_sha256','supporting_evidence_sha256'])for(const[p,h]of Object.entries(manifest[group]))assert.equal(hash(fs.readFileSync(p)),h);
const {calculation_version,...inputs}=manifest;assert.equal(calculation_version,`${manifest.engine_version}:sha256:${hash(canonical(inputs))}`);
const identities=artifact.floors.map(f=>{const source=manifest.sources.find(s=>s.floor===f.floor),bytes=fs.readFileSync('public'+source.source_dataset),geo=JSON.parse(bytes.toString().replace(/^\uFEFF/,''));
 assert.equal(hash(bytes),source.source_sha256);assert.equal(hash(fs.readFileSync(source.register_path)),source.register_sha256);
 assert.equal(geo.features.length,f.features.length);assert.equal(new Set(f.features.map(r=>r.feature_id)).size,f.features.length);
 f.features.forEach((r,i)=>{assert.equal(r.source_row,i);assert.equal(r.source_sha256,source.source_sha256);assert.equal(hash(canonical(geo.features[i].geometry)),r.geometry_fingerprint);});
 for(const key of ['C','D']){const m=f.metrics[key];assert.equal(m.status,'PROVISIONAL');assert(Math.abs(m.categories.reduce((n,c)=>n+c.exclusive_area_m2,0)+m.exclusive_allocation.ambiguous_shared_area_m2-m.union_area_m2)<1e-6);}
 return {floor:f.floor,identities:f.features.length,sha256:source.source_sha256};});
const args={floorResults:artifact.floors,manifest,artifactSha256:hash(fs.readFileSync('data/space-analytics/phase1/area-analysis.json')),checks:manifest.sources.map(s=>({floor:s.floor,state:'ready',geometryVerified:true,sourceSha256:s.source_sha256,sourceDataset:s.source_dataset,calculationVersion:manifest.calculation_version}))};
const report=aggregateBuildingAnalysis(args),b=r=>r.records.find(r=>r.scope==='building'&&r.metric_id==='B');
assert(Math.abs(b(report).value-artifact.floors.reduce((n,f)=>n+f.metrics.B.value,0))<1e-7);
const cases=[];for(const [name,mutate]of [['missing',a=>a.floorResults.splice(6,1)],['duplicate',a=>a.floorResults.push(a.floorResults[6])],['hash',a=>a.checks[6].sourceSha256='changed'],['units',a=>a.floorResults[6].metrics.B.units='ft2'],['method',a=>a.floorResults[6].metrics.B.methodology='other']]){
 const a=structuredClone(args);mutate(a);const result=b(aggregateBuildingAnalysis(a));assert.equal(result.completeness,'PARTIAL');assert(!result.included_floors.includes(6));cases.push({name,result});}
const csv=serializeAnalysisCSV(report),json=serializeAnalysisJSON(report);assert.equal(csv,serializeAnalysisCSV(report));assert.equal(json,serializeAnalysisJSON(report));
fs.writeFileSync(out+'/independent-export.csv',csv);fs.writeFileSync(out+'/independent-export.json',json);
const formulaCases=['=1+1','+1+1','-1+1','@SUM(1,1)','\t=1+1','\r=1+1','\n=1+1','A, "quoted"\nnext'];
const injections=formulaCases.map(value=>{const r=structuredClone(report);r.records=[r.records[0]];r.records[0].metric_name=value;const text=serializeAnalysisCSV(r);return{input:value,csv:text};});
fs.writeFileSync(out+'/source-and-export-probes.json',JSON.stringify({identities,total_identities:identities.reduce((n,f)=>n+f.identities,0),coverage:b(report),cases,deterministic:true,injections,f0_owner_source_status:manifest.sources[0].owner_source_status},null,2)+'\n');
console.log('Independent source, arithmetic, mutation, determinism and escaping probes completed.');
