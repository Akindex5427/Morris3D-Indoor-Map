const fs=require('node:fs'),{spawnSync}=require('node:child_process');
const out='docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/review-evidence';
const args=['test','--','--run','--cache=false','src/utils/routeAnchors.test.js','--reporter=verbose','--reporter=json','--outputFile='+out+'/existing-route-tests.json'];
const start=new Date().toISOString(),r=spawnSync('cmd.exe',['/d','/s','/c','npm.cmd',...args],{encoding:'utf8',maxBuffer:20*1024*1024});
fs.writeFileSync(out+'/existing-route-tests.log',r.stdout+r.stderr);fs.writeFileSync(out+'/existing-route-tests-execution.json',JSON.stringify({command:['npm',...args],start,end:new Date().toISOString(),exit:r.status,error:r.error?.message||null},null,2)+'\n');console.log(JSON.stringify({exit:r.status}));process.exitCode=r.status??1;
