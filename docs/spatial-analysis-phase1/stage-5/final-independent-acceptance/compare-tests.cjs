const fs=require('node:fs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const baseline=read('docs/spatial-analysis-phase1/stage-5-option-c-remediation/baseline-full-tests.json');
const current=read('docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-full-tests.json');
const flatten=r=>r.testResults.flatMap(file=>file.assertionResults.map(test=>({file:file.name.replaceAll('\\','/').split('/').slice(-3).join('/'),name:test.fullName,status:test.status,message:test.failureMessages?.[0]||''})));
const b=flatten(baseline),c=flatten(current),key=x=>`${x.file}::${x.name}`;
const bm=new Map(b.map(x=>[key(x),x])),cm=new Map(c.map(x=>[key(x),x]));
const classification=x=>{
 const n=x.file.split('/').at(-1),t=x.name;
 if(n==='floorSynchronization.test.js')return {id:`S5-H${String(['finds every removed/added feature and the separate height-only change','assesses the owner replacement without mutating either export or any unrelated floor','confirms owner-export elevations and flags differing XY without duplicate footprints','validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved','preserves unrelated owner-approved classifications and all approval payloads during version migration','keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone'].indexOf(t.replace(/^targeted F6 geometry synchronization /,''))+1).padStart(2,'0')}`,disposition:'Previously accepted nonblocking: source/fixture version conflict; historical offline migration case, current authenticated source behavior is independently checked.'};
 if(n==='relationships.test.js')return {id:'S5-H07',disposition:'Previously accepted nonblocking: historical source/fixture count mismatch; current source and second overlay evidence retained.'};
 if(n==='featureColors.test.js')return {id:t.includes('level-6')?'S5-H08':'S5-H09',disposition:'Previously accepted nonblocking: generic display fallback/owner contract; not emergency-route semantics.'};
 const route=[['S5-H13','SIU Press'],['S5-H14','F4 geospatial resources'],['S5-H15','level-5 room name variants'],['S5-H16','inline door anchor'],['S5-H17','never returns the old room_centroid'],['S5-H18','geometry-derived anchor routes without crossing obstacles']];
 const m=route.find(([id,s])=>t.includes(s));
 return {id:m?.[0]||'unmapped',disposition:'Previously accepted nonblocking: unchanged source-name lookup failure in a legacy routing test; lookup throws before this test’s route assertions execute.'};
};
const failures=c.filter(x=>x.status==='failed').map(x=>{
 const old=bm.get(key(x));const first=s=>(s||'').split(/\r?\n/)[0];const cl=classification(x);
 return {...cl,file:x.file,test:x.name,currentOutcome:'FAIL',baselineOutcome:old?.status||'NOT FOUND',currentFirstMessage:first(x.message),baselineFirstMessage:first(old?.message),sameFailureCondition:Boolean(old&&old.status==='failed'&&first(old.message)===first(x.message)),fullFailureTextIdentical:Boolean(old&&old.message===x.message),baselineFailureText:old?.message||null};
});
const hTests=c.filter(x=>x.name.includes('S5-H10')||x.name.includes('S5-H11')||x.name.includes('S5-H12'));
const currentName=c.filter(x=>x.name.includes('current source names')||x.name.includes('current Honors98'));
const result={baseline:{total:baseline.numTotalTests,passed:baseline.numPassedTests,failed:baseline.numFailedTests,skipped:baseline.numPendingTests},current:{total:current.numTotalTests,passed:current.numPassedTests,failed:current.numFailedTests,skipped:current.numPendingTests},remainingFailureCount:failures.length,remainingFailures:failures,remainingFailuresAllMatchBaseline:failures.every(x=>x.sameFailureCondition),newCurrentFailures:failures.filter(x=>x.baselineOutcome!=='failed'),fixedOrRenamedBaselineFailures:['S5-H10','S5-H11','S5-H12'].map(id=>({id,current:hTests.find(x=>x.name.includes(id))?.status||'NOT FOUND'})),h10_h12:hTests.map(x=>({test:x.name,status:x.status})),currentNameTests:currentName.map(x=>({test:x.name,status:x.status})),allCurrentPendingOrSkipped:current.numPendingTests,allCurrentTodo:current.numTodoTests,allBaselinePendingOrSkipped:baseline.numPendingTests};
fs.writeFileSync('docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/regression-comparison.json',JSON.stringify(result,null,2)+'\n');
if(!result.remainingFailuresAllMatchBaseline||failures.length!==15||hTests.length!==3||hTests.some(x=>x.status!=='passed')||currentName.length!==3||currentName.some(x=>x.status!=='passed'))process.exitCode=1;
console.log(`Remaining failures: ${failures.length}; baseline condition/message matches: ${failures.filter(x=>x.sameFailureCondition).length}; H10-H12: ${hTests.map(x=>x.status).join(', ')}; current-name tests: ${currentName.map(x=>x.status).join(', ')}.`);
