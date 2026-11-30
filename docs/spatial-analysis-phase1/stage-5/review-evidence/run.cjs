const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const root = process.cwd();
const out = 'docs/spatial-analysis-phase1/stage-5';
const mode = process.argv[2];
const phase=process.argv[3]||'baseline';
if (['tests','focused','build'].includes(mode)) {
  const args = mode !== 'build' ? ['test','--','--run',...(mode==='focused'?['src/spaceAnalytics/sourceVerificationState.test.js','src/spaceAnalytics/areaEngine.test.js','src/spaceAnalytics/areaGeometry.test.js','src/spaceAnalytics/ownerReconciliation.test.js','src/spaceAnalytics/classificationSchema.test.js','src/spaceAnalytics/buildingAnalysis.test.js','src/spaceAnalytics/analysisExports.test.js','src/spaceAnalytics/dashboardData.test.js','src/spaceAnalytics/dashboardRemediation.test.jsx','src/utils/analysisSpeech.test.js']:[]),'--reporter=verbose','--reporter=json',`--outputFile=${out}/${mode==='focused'?'focused-tests':phase+'-tests'}.json`] : ['run','build'];
  const result = spawnSync('cmd.exe',['/d','/s','/c','npm.cmd',...args],{cwd:root,encoding:'utf8',maxBuffer:30*1024*1024,env:{...process.env,GIT_OPTIONAL_LOCKS:'0'}});
  fs.writeFileSync(`${out}/review-evidence/${mode==='build'?phase+'-build.log':mode==='focused'?'focused-tests.log':phase+'-tests.log'}`,result.stdout+result.stderr);
  fs.writeFileSync(`${out}/review-evidence/${phase}-${mode}-execution.json`,JSON.stringify({command:'npm '+args.join(' '),exit_code:result.status,error:result.error?.message||null},null,2)+'\n');
  console.log(JSON.stringify({mode,exit_code:result.status}));process.exitCode=result.status??1;
} else {
  const names={stage4:'review/spatial-analysis-stage4-browser.cjs',browser:'review/spatial-analysis-browser.cjs',integration:'review/spatial-analysis-integration.cjs',remediation:'review/spatial-analysis-remediation.cjs','remediation-integration':'review/spatial-analysis-remediation-integration.cjs'};
  const baseMode=mode.replace(/-settled$/,'');
  if(!names[baseMode])throw new Error('Unknown audit suite');
  const destination=`${out}/review-evidence/${phase}-${mode}`;fs.mkdirSync(destination,{recursive:true});
  const playwright=require(process.env.PLAYWRIGHT_MODULE||'playwright'), messages=[];
  const launch=playwright.chromium.launch.bind(playwright.chromium);
  playwright.chromium.launch=async(...args)=>{const browser=await launch(...args),newPage=browser.newPage.bind(browser);
    browser.newPage=async(...options)=>{const page=await newPage(...options);page.on('console',message=>{if(['error','warning'].includes(message.type()))messages.push({type:message.type(),text:message.text()});});return page;};return browser;};
  process.on('exit',()=>fs.writeFileSync(`${destination}/console.json`,JSON.stringify(messages,null,2)+'\n'));
  let source=fs.readFileSync(names[baseMode],'utf8');
  if(mode.endsWith('-settled')) {
    const anchor=baseMode==='stage4'?'const correspondence=':'const correspondenceText =';
    if(!source.includes(anchor))throw new Error('Voice snapshot anchor missing');
    source=source.replace(anchor,`await page.waitForFunction(()=>document.querySelector('.analysis-speech-status')?.textContent.includes('Audio starts only when requested'),null,{timeout:60000}); ${anchor}`);
  }
  const pattern=/const out = 'docs\/spatial-analysis-phase1\/[\w-]+';/;
  if(!pattern.test(source))throw new Error('Output boundary not found');
  const Module=require('node:module'), runner=new Module(path.resolve(names[baseMode]),module);
  runner.filename=path.resolve(names[baseMode]);runner.paths=module.paths;
  runner._compile(source.replace(pattern,`const out = '${destination}';`),runner.filename);
}
