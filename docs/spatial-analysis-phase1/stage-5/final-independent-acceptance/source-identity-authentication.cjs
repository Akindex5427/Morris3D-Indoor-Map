const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const canonical=x=>x===null||typeof x!=='object'?JSON.stringify(x):Array.isArray(x)?'['+x.map(canonical).join(',')+']':'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
const historicalPath='docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/review-evidence/history/12dcc27c78e2/public/rooms-level-01-WGS.geojson.snapshot';
const currentPath='public/rooms-level-01-WGS.geojson';
const historical=JSON.parse(fs.readFileSync(historicalPath,'utf8').replace(/^\uFEFF/,''));
const current=JSON.parse(fs.readFileSync(currentPath,'utf8').replace(/^\uFEFF/,''));
const find=(fc,field,id)=>fc.features.find(f=>Number(f.properties?.[field])===id);
const pairs=[
 {historical:{field:'FID',id:147,name:'university honors'},current:{field:'OBJECTID',id:164,name:'Center for Teaching Excellence (0110)'}},
 {historical:{field:'FID',id:87,name:'center for teaching excellence'},current:{field:'OBJECTID',id:98,name:'University Honors (0181)'}},
 {historical:{field:'FID',id:15,name:'information desk'},current:{field:'OBJECTID',id:17,name:'Danielle C. Baker Research & Information Desk (0161)'}}
].map(pair=>{
 const old=find(historical,pair.historical.field,pair.historical.id),now=find(current,pair.current.field,pair.current.id);
 assert(old,`missing historical ${pair.historical.field} ${pair.historical.id}`);assert(now,`missing current ${pair.current.field} ${pair.current.id}`);
 const historicalGeometry=hash(canonical(old.geometry)),currentGeometry=hash(canonical(now.geometry));
 assert.equal(old.properties.name,pair.historical.name);assert.equal(now.properties.name,pair.current.name);assert.equal(historicalGeometry,currentGeometry);
 return {historical_fid:pair.historical.id,historical_name:old.properties.name,current_objectid:pair.current.id,current_name:now.properties.name,historical_geometry_sha256:historicalGeometry,current_geometry_sha256:currentGeometry,exact_geometry_match:true};
});
const named=[{id:98,name:'University Honors (0181)'},{id:164,name:'Center for Teaching Excellence (0110)'},{id:17,name:'Danielle C. Baker Research & Information Desk (0161)'}].map(x=>{const f=find(current,'OBJECTID',x.id);assert(f);assert.equal(f.properties.name,x.name);return {objectid:x.id,name:f.properties.name,geometry_sha256:hash(canonical(f.geometry))};});
const report={status:'PASS',scope:'Version-specific source identity and exact geometry correspondence only; no owner, occupancy, entrance, access or physical certification.',historical_source:{path:historicalPath,sha256:hash(fs.readFileSync(historicalPath))},current_source:{path:currentPath,sha256:hash(fs.readFileSync(currentPath))},historical_pairs:pairs,current_names:named};
fs.writeFileSync('docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/source-identity-authentication.json',JSON.stringify(report,null,2)+'\n');
console.log('PASS: all three historical/current geometry pairs match exactly; current F1 names and object IDs match source.');
