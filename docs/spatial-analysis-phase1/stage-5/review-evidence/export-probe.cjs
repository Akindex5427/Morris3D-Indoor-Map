const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const out='docs/spatial-analysis-phase1/stage-5/review-evidence';
const code=require('esbuild').buildSync({stdin:{contents:`export {serializeAnalysisCSV,serializeAnalysisJSON} from './src/spaceAnalytics/analysisExports'; export {aggregateBuildingAnalysis} from './src/spaceAnalytics/buildingAnalysis'; export {buildingFixture} from './src/spaceAnalytics/__fixtures__/buildingAnalysisFixture';`,resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'cjs'}).outputFiles[0].text;
const m=new(require('node:module'))(__filename,module);m.paths=module.paths;m._compile(code,__filename);
const {serializeAnalysisCSV:csv,serializeAnalysisJSON:json,aggregateBuildingAnalysis,buildingFixture}=m.exports;
const report=()=>aggregateBuildingAnalysis(buildingFixture());
const values=['=1+1','+1+1','-1+1','@SUM(1,1)','\t=1+1','\r=1+1','\n=1+1',' =1+1','A, "quoted"\nmeasurement'];
fs.mkdirSync(out+'/excel',{recursive:true});
const records=values.map((input,index)=>{const r=report();r.records[0].metric_name=input;const body=csv(r);fs.writeFileSync(out+'/excel/case-'+index+'.csv',body);assert.equal(JSON.parse(json(r)).records[0].metric_name,input);return {input,quoted_cell:'"'+((/^[=+@\-\t\r]/.test(input)?"'":'')+input).replaceAll('"','""')+'"',csv:body.split('\r\n').slice(0,2).join('\r\n'),prefixed:/^[=+@\-\t\r]/.test(input),json_preserved:true};});
const invalid=[];
for(const [name,mutate]of [['negative',r=>r.records[0].value=-1],['NaN',r=>r.records[0].value=NaN],['infinity',r=>r.records[0].value=Infinity],['string_numeric',r=>r.records[0].value='7'],['unverified',r=>{r.records[0].value=1;r.records[0].calculation_status='UNAVAILABLE';}],['promotion',r=>r.records.find(x=>x.metric_id==='C').verification_status='VERIFIED'],['missing_provenance',r=>delete r.records[0].artifact_sha256]]){
 const r=report();mutate(r);assert.throws(()=>csv(r));assert.throws(()=>json(r));invalid.push({name,status:'PASS',both_formats_reject:true});
}
const r=report(),one=structuredClone(r.records);r.records=Array.from({length:1000},()=>one).flat();
const start=performance.now(),body=csv(r),csv_ms=performance.now()-start,startJson=performance.now(),jsonBody=json(r),json_ms=performance.now()-startJson;
assert.equal(JSON.parse(jsonBody).records.length,r.records.length);
fs.writeFileSync(out+'/export-safety.json',JSON.stringify({records,invalid,large:{rows:r.records.length,csv_bytes:Buffer.byteLength(body),json_bytes:Buffer.byteLength(jsonBody),csv_ms,json_ms,csv_sha256:crypto.createHash('sha256').update(body).digest('hex'),json_sha256:crypto.createHash('sha256').update(jsonBody).digest('hex')},spreadsheet_execution:'NOT VERIFIED: no installed spreadsheet command found. Leading LF and leading space remain unprefixed. This is a serializer boundary observation, not a demonstrated spreadsheet execution exploit. No scientific value or provenance changed.'},null,2)+'\n');
console.log('Export boundary, seven malformed cases and large serialization checked.');
