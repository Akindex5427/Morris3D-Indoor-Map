const fs=require('node:fs'),assert=require('node:assert/strict'),pw=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const out='docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence';
(async()=>{const rows=[],started=new Date().toISOString();
for(const width of [1440,390]){let b,p;try{b=await pw.webkit.launch({headless:true});p=await b.newPage({viewport:{width,height:width===390?844:1000},reducedMotion:'reduce'});
await p.goto('http://127.0.0.1:3004',{waitUntil:'domcontentloaded'});await p.locator('#spatial-analysis-launch').click();await p.locator('.sa-coverage').waitFor({timeout:60000});await p.locator('.sa-building > summary').click();await p.waitForFunction(()=>document.querySelector('.sa-building-total')?.dataset.value==='35106.92340311711',null,{timeout:60000});await p.locator('#sa-floor').selectOption('6');await p.locator('.sa-coverage').filter({hasText:'4,292.27'}).waitFor();await p.getByRole('tab',{name:'Function',exact:true}).focus();await p.keyboard.press('ArrowRight');assert.equal(await p.getByRole('tab',{name:'Access',exact:true}).getAttribute('aria-selected'),'true');
const presentation=await p.getByRole('tab',{name:'Function',exact:true}).evaluate(e=>({width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height,text:e.textContent,style:getComputedStyle(e).whiteSpace}));await p.screenshot({path:out+'/resume-webkit-'+width+'.png'});
rows.push({engine:'webkit',version:b.version(),width,result:'PASS',presentation,scope:'Activation, complete total, F6, keyboard tab and screenshot. Separate browser per sample. No full parity claim.'});
}catch(e){rows.push({engine:'webkit',width,result:'FAIL',error:e.stack});process.exitCode=1;}finally{await b?.close();}}
fs.writeFileSync(out+'/resume-engines.json',JSON.stringify({started,ended:new Date().toISOString(),results:rows},null,2)+'\n');console.log(JSON.stringify(rows));
})().catch(e=>{console.error(e);process.exitCode=1;});
