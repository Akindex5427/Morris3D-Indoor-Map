const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const out='docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence';fs.mkdirSync(out+'/spreadsheet',{recursive:true});
const code=require('esbuild').buildSync({stdin:{contents:`export {createSourceVerificationState} from './src/spaceAnalytics/sourceVerificationState'; export {verifyBuildingSource} from './src/spaceAnalytics/buildingSource'; export {aggregateBuildingAnalysis} from './src/spaceAnalytics/buildingAnalysis'; export {serializeAnalysisCSV,serializeAnalysisJSON} from './src/spaceAnalytics/analysisExports'; export {loadSpaceAnalyticsContext} from './scripts/spaceAnalyticsContext.mjs'; export {createCorrespondenceIndex,analyzeCorrespondence} from './src/utils/roomCorrespondence';`,resolveDir:process.cwd()},bundle:true,write:false,platform:'node',format:'cjs'}).outputFiles[0].text;
const m=new(require('node:module'))(__filename,module);m.paths=module.paths;m._compile(code,__filename);const api=m.exports;
const artifact=JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json','utf8'));const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
(async()=>{
 const proofs=await Promise.all(artifact.floors.map(f=>api.verifyBuildingSource(f,fs.readFileSync('public'+f.provenance.source_dataset))));
 let actual;const store=api.createSourceVerificationState(rows=>actual=rows),versions=new Map(),model=new Map(),tokens=[];const operations=[];
 const reset=()=>{const t=store.reset([0,1,2,3,4,5,6,7]);for(const r of t){versions.set(r.floor,(versions.get(r.floor)||0)+1);assert.equal(r.version,versions.get(r.floor));model.set(r.floor,'loading');tokens.push(r);}operations.push('reset');};reset();
 let random=1307;const next=n=>{random=(Math.imul(random,1664525)+1013904223)>>>0;return random%n;};
 for(let i=0;i<300;i++){
  const action=next(12),floor=next(8);
  if(action===0){reset();}
  else if(action<5){const t=store.begin(floor);versions.set(floor,(versions.get(floor)||0)+1);model.set(floor,'loading');tokens.push(t);operations.push({action:'begin',token:t});}
  else{const t=tokens[next(tokens.length)],current=versions.get(t.floor)===t.version;if(action===5){store.cancel(t);if(current){versions.set(t.floor,t.version+1);if(model.get(t.floor)==='loading')model.set(t.floor,'error');}operations.push({action:'cancel',token:t,current});}
   else{const valid=action%2===0,row=valid?proofs[t.floor]:{state:'error',message:'Independent fault'};const accepted=store.settle(t,row);assert.equal(accepted,current);if(current)model.set(t.floor,row.state);operations.push({action:'settle',token:t,current,accepted,state:row.state});}}
  assert.deepEqual(actual.map(r=>[r.floor,r.state]),[...model].sort((a,b)=>a[0]-b[0]));
 }
 const finalRequests=store.reset([0,1,2,3,4,5,6,7]);finalRequests.forEach(t=>store.settle(t,proofs[t.floor]));
 const report=()=>api.aggregateBuildingAnalysis({floorResults:artifact.floors,manifest:artifact.manifest,checks:actual,artifactSha256:hash(fs.readFileSync('data/space-analytics/phase1/area-analysis.json'))});
 const complete=report();assert.equal(complete.records.find(r=>r.metric_id==='B'&&r.scope==='building').value,35106.92340311711);
 const stale=store.begin(6),fresh=store.begin(6);store.settle(fresh,{state:'error',message:'latest error'});await Promise.resolve();assert.equal(store.settle(stale,proofs[6]),false);const partial=report();assert.equal(partial.records.find(r=>r.metric_id==='B'&&r.scope==='building').value,30814.653632913716);
 fs.writeFileSync(out+'/state-model.json',JSON.stringify({status:'PASS',operations,complete:complete.records.find(r=>r.metric_id==='B'&&r.scope==='building'),partial:partial.records.find(r=>r.metric_id==='B'&&r.scope==='building'),scope:'300 deterministic actions checked against a separately maintained per-floor version/state model; actual stale callback publication attempted.'},null,2));
 const texts=['=1+1','+1+1','-1+1','@SUM(1,1)',' =1+1','   =1+1','\t=1+1','\r=1+1','\n=1+1','\r\n=1+1',' \t=1+1','\n\t=1+1','"\r\n=1+1','x,"=1+1"\r\ny','A, "quoted"\nline'];const samples=[];
 texts.forEach((text,i)=>{const r=structuredClone(complete);r.records[0].metric_name=text;const csv=api.serializeAnalysisCSV(r),json=api.serializeAnalysisJSON(r);const name='sample-'+String(i).padStart(2,'0');fs.writeFileSync(out+'/spreadsheet/'+name+'.csv',csv);fs.writeFileSync(out+'/spreadsheet/'+name+'.json',json);assert.equal(JSON.parse(json).records[0].metric_name,text);samples.push({name,text,field:'metric_name',row:2,column:4,sha256:hash(csv)});});
 // A benign unguarded control exercises real spreadsheet formula interpretation.
 const control=api.serializeAnalysisCSV(complete).split('\r\n');const fields=control[1].match(/"(?:[^"]|"")*"/g);fields[3]='"=1+1"';control[1]=fields.join(',');fs.writeFileSync(out+'/spreadsheet/positive-control.csv',control.join('\r\n'));
 fs.writeFileSync(out+'/spreadsheet/samples.json',JSON.stringify({samples,threat_model:'Authenticated immutable artifact and native exports contain controlled metric/category/provenance strings. These in-memory presentation-field mutations probe the serializer boundary for future untrusted text, without changing scientific results. Only benign arithmetic formulas; no external links/DDE/macros.'},null,2));
 const ctx=api.loadSpaceAnalyticsContext(),index=api.createCorrespondenceIndex(ctx.datasets),refs=[];let absent,positive;
 for(const row of index.rows.values()){const r=api.analyzeCorrespondence(index,row.key);if(!positive&&r.groups.some(g=>g.matches.length))positive=r;if(!absent&&r.groups.some(g=>g.available&&g.matches.length===0&&g.failures===0))absent=r;if(positive&&absent)break;}
 assert(positive&&absent);fs.writeFileSync(out+'/overlap-reference-probes.json',JSON.stringify({positive,absent,scope:'Actual authenticated reference footprints; absence means an available immediately adjacent floor has no positive intersection, not missing source data.'},null,2));
 console.log('300 proof-model actions, current aggregate checks, 15 export safety samples and real positive/absent overlaps recorded.');
})().catch(e=>{console.error(e);process.exitCode=1;});
