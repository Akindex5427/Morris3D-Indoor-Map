const fs = require('node:fs');
const path = require('node:path');
const {spawn} = require('node:child_process');
const {createServer} = require('vite');
const out = 'docs/spatial-analysis-phase1/stage-5-option-c-remediation';
const ev = out + '/review-evidence';
const port = 3008;
const runtimePath = 'docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/runtime-audit.cjs';
// Replay the reviewed S4-AR-01 assertions unchanged, redirecting only I/O.
const runtime = fs.readFileSync(runtimePath,'utf8')
  .replace('docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/runtime-final', ev + '/s4-ar-01')
  .replaceAll('http://127.0.0.1:3004', 'http://127.0.0.1:' + port);
fs.writeFileSync(ev + '/runtime-replay.cjs', runtime);
const execute = (file) => new Promise((resolve, reject) => {
  const log = fs.createWriteStream(ev + '/' + path.basename(file) + '.log');
  const child = spawn(process.execPath, [file], {env:{...process.env, PLAYWRIGHT_MODULE:process.env.PLAYWRIGHT_MODULE || 'C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'}, windowsHide:true});
  child.stdout.on('data', chunk => {log.write(chunk); process.stdout.write(chunk);});
  child.stderr.on('data', chunk => log.write(chunk));
  child.on('error', reject);
  child.on('close', code => {log.end();resolve({file, exit:code});});
});
(async () => {
  const server = await createServer({cacheDir:ev+'/vite-cache', server:{host:'127.0.0.1',port,strictPort:true,open:false}});
  const executions = [];
  try {
    await server.listen();
    executions.push(await execute(ev + '/browser-routing.cjs'));
    executions.push(await execute(ev + '/runtime-replay.cjs'));
  } finally {
    await server.close();
    fs.writeFileSync(ev + '/browser-executions.json', JSON.stringify({executions,port,runtimeSource:runtimePath,adaptation:'Evidence output path and localhost port only; all runtime assertions retained.'},null,2)+'\n');
  }
  process.exitCode = executions.every(row=>row.exit===0) ? 0 : 1;
})().catch(error => {console.error(error);process.exitCode=1;});
