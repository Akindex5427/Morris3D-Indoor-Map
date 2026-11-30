const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const canon=x=>x===null||typeof x!=='object'?JSON.stringify(x):Array.isArray(x)?`[${x.map(canon).join(',')}]`:`{${Object.keys(x).sort().map(k=>`${JSON.stringify(k)}:${canon(x[k])}`).join(',')}}`;
const artifactPath='data/space-analytics/phase1/area-analysis.json';
const artifactBytes=fs.readFileSync(artifactPath),artifact=JSON.parse(artifactBytes.toString('utf8').replace(/^\uFEFF/,''));
const provenancePath='docs/spatial-analysis-phase1/stage-2/source-provenance.json',provenance=read(provenancePath);
const expectedArtifact='4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb';
const expectedVersion='morris-area-engine/v1:sha256:caa1479ccc49a3e3a2483c1841997afb1637729920059ca4623942be77400c3f';
assert.equal(hash(artifactBytes),expectedArtifact);assert.deepEqual(artifact.manifest,provenance);
const {calculation_version,...manifestBody}=provenance;
assert.equal(calculation_version,expectedVersion);assert.equal(calculation_version,`${provenance.engine_version}:sha256:${hash(Buffer.from(canon(manifestBody)))}`);
assert.equal(hash(fs.readFileSync('package.json')),provenance.package_sha256);
assert.equal(hash(fs.readFileSync('data/space-analytics/phase1/owner-reconciliation.json')),provenance.reconciliation_sha256);
const expected=[5630.92474451664,5569.212031039911,4335.906537076231,2883.862927776302,2384.5888022828735,5697.771013230615,4292.269770203395,4312.387576991141];
assert.equal(provenance.sources.length,8);assert.equal(artifact.floors.length,8);
const ids=new Set(),sourceResults=[];
for(let n=0;n<8;n++){
 const floor=artifact.floors.find(x=>x.floor===n),source=provenance.sources.find(x=>x.floor===n);
 assert(floor&&source);const datasetPath=`public${source.source_dataset}`,sourceBytes=fs.readFileSync(datasetPath),registerBytes=fs.readFileSync(source.register_path);
 const dataset=JSON.parse(sourceBytes.toString('utf8').replace(/^\uFEFF/,''));
 assert.equal(hash(sourceBytes),source.source_sha256);assert.equal(hash(registerBytes),source.register_sha256);assert.equal(dataset.features.length,floor.features.length);assert.equal(floor.metrics.B.value,expected[n]);assert.equal(floor.metrics.B.status,'VERIFIED');assert.equal(floor.metrics.B.owner_authoritative,false);
 const rows=new Map(floor.features.map(x=>[x.source_row,x]));assert.equal(rows.size,dataset.features.length);
 for(let i=0;i<dataset.features.length;i++){
  const feature=dataset.features[i],record=rows.get(i);assert(record,`missing F${n} source row ${i}`);
  const field=feature.properties?.OBJECTID!==undefined?'OBJECTID':'FID',id=feature.properties[field];
  const catalog=`${source.source_dataset}#F${n}:${field}:${id}`,fingerprint=hash(Buffer.from(canon(feature.geometry))),featureId=`${catalog}@${source.source_sha256}:${fingerprint}`;
  assert.equal(record.catalog_key,catalog);assert.equal(record.geometry_fingerprint,fingerprint);assert.equal(record.source_sha256,source.source_sha256);assert.equal(record.feature_id,featureId);assert.equal(record.original_name,feature.properties?.name??null);assert(!ids.has(featureId));ids.add(featureId);
 }
 for(const key of ['A','E','F']){assert.equal(floor.metrics[key].value,null);assert.equal(floor.metrics[key].status,'UNAVAILABLE');}
 for(const key of ['C','D']){assert.equal(floor.metrics[key].status,'PROVISIONAL');assert.notEqual(floor.metrics[key].status,'VERIFIED');}
 sourceResults.push({floor:n,source_path:datasetPath,source_sha256:hash(sourceBytes),register_path:source.register_path,register_sha256:hash(registerBytes),feature_count:dataset.features.length,B_value:floor.metrics.B.value,B_status:floor.metrics.B.status,protected_statuses:Object.fromEntries(['A','C','D','E','F'].map(k=>[k,{value:floor.metrics[k].value,status:floor.metrics[k].status}]))});
}
assert.equal(ids.size,1610);assert.equal(provenance.sources[0].owner_source_status,'mismatch');
for(const s of provenance.sources.slice(1))assert.equal(s.owner_source_status,'unverified');
assert.equal(provenance.methodology.measurement_crs,'EPSG:32616');assert.equal(provenance.methodology.quantity,'2D horizontal projected grid area');
const full=expected.reduce((a,b)=>a+b,0),withoutF6=expected.reduce((a,b,i)=>a+(i===6?0:b),0),fullDiff=full-35106.92340311711,partialDiff=withoutF6-30814.653632913716,tolerance=1e-9;
assert(Math.abs(fullDiff)<=tolerance);assert(Math.abs(partialDiff)<=tolerance);
const report={status:'PASS',artifact:{path:artifactPath,sha256:hash(artifactBytes),expected_sha256:expectedArtifact,calculation_version,expected_calculation_version:expectedVersion,manifest_match:true},methodology:{measurement_crs:provenance.methodology.measurement_crs,quantity:provenance.methodology.quantity},identity_count:ids.size,floors:sourceResults,coverage:{full_m2:full,expected_full_m2:35106.92340311711,difference_m2:fullDiff,excluding_f6_m2:withoutF6,expected_excluding_f6_m2:30814.653632913716,difference_m2_excluding_f6:partialDiff,tolerance_m2:tolerance},owner_authority:{F0_owner_source_status:provenance.sources[0].owner_source_status,other_floors:provenance.sources.slice(1).map(s=>({floor:s.floor,status:s.owner_source_status})),all_metric_B_owner_authoritative_false:true},interpretation:'Mapped polygon coverage is 2D projected grid area; it is not gross floor area, physical obstruction, usable area or walkable area. No owner authority, physical accessibility or semantic occupancy is inferred.'};
fs.writeFileSync('docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/scientific-independent-audit.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({status:report.status,artifact_sha256:report.artifact.sha256,calculation_version,source_register_pairs:sourceResults.length,identities:ids.size,full_m2:full,partial_m2:withoutF6,partial_difference:partialDiff,F0_status:report.owner_authority.F0_owner_source_status},null,2));
