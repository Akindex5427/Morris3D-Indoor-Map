const fs=require('node:fs');
const {spawn}=require('node:child_process');
const {createServer}=require('vite');
const out='docs/spatial-analysis-phase1/stage-5/final-independent-acceptance';
const evidence=out+'/review-evidence';
const port=3013;
(async()=>{
 const server=await createServer({cacheDir:evidence+'/vite-cache',server:{host:'127.0.0.1',port,strictPort:true,open:false}});
 let execution;
 try {
  await server.listen();
  execution=await new Promise((resolve,reject)=>{
   const child=spawn(process.execPath,[out+'/browser-routing-audit.cjs'],{env:{...process.env,PLAYWRIGHT_MODULE:'C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'},windowsHide:true,stdio:'inherit'});
   child.once('error',reject); child.once('close',code=>resolve({exit:code}));
  });
 } finally { await server.close(); }
 fs.writeFileSync(out+'/browser-replay-execution.json',JSON.stringify({port,execution,scope:'Current-name UI route replay; original app behavior and route assertions unchanged. Outputs are audit-local.'},null,2)+'\n');
 process.exitCode=execution?.exit===0?0:1;
})().catch(error=>{console.error(error);process.exitCode=1;});
