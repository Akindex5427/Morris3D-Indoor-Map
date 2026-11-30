const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const out='docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const canonical=x=>x===null||typeof x!=='object'?JSON.stringify(x):Array.isArray(x)?'['+x.map(canonical).join(',')+']':'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
const bytes=fs.readFileSync('data/space-analytics/phase1/area-analysis.json'),artifact=JSON.parse(bytes);
assert.equal(hash(bytes),'4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb');
const all=[],floors=[];
for(const floor of artifact.floors){
 const src=artifact.manifest.sources.find(x=>x.floor===floor.floor),sourceBytes=fs.readFileSync('public'+src.source_dataset),source=JSON.parse(sourceBytes.toString().replace(/^\uFEFF/,''));
 assert.equal(hash(sourceBytes),src.source_sha256);assert.equal(source.features.length,floor.features.length);
 for(const [i,row] of floor.features.entries()){
  const feature=source.features[i],fp=hash(canonical(feature.geometry));
  const idField=feature.properties.OBJECTID!==undefined?'OBJECTID':'FID',id=feature.properties[idField];
  assert.notEqual(id,undefined);
  assert.equal(row.source_row,i);assert.equal(row.geometry_fingerprint,fp);assert.equal(row.source_sha256,src.source_sha256);
  assert.equal(row.catalog_key,`${src.source_dataset}#F${floor.floor}:${idField}:${id}`);
  assert.equal(row.original_name,feature.properties.name??null);
  assert.equal(row.feature_id,`${row.catalog_key}@${src.source_sha256}:${fp}`);all.push(row.feature_id);
 }
 floors.push({floor:floor.floor,count:floor.features.length,source_sha256:hash(sourceBytes),identities_match:true});
}
assert.equal(all.length,1610);assert.equal(new Set(all).size,1610);
fs.writeFileSync(out+'/review-evidence/resume-identities.json',JSON.stringify({count:all.length,unique:new Set(all).size,floors,artifact_sha256:hash(bytes),method:'Independently match each source row, original name, floor/source namespace, OBJECTID or FID, canonical geometry SHA-256, version hash and full feature_id to the unchanged Stage 2 artifact.',initial_attempts:['Investigation verifier initially assumed OBJECTID on every floor and stopped on F0 FID 0 before writing results. Corrected only this verifier to honor the authenticated source identifier field.','A second attempt trimmed names and stopped on the preserved original leading-space elevator name. Corrected only this verifier to compare exact original names; no application or data changes.']},null,2)+'\n');
console.log(JSON.stringify({identities:all.length,unique:new Set(all).size,floors:floors.length}));
