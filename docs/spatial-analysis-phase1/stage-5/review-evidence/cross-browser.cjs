const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const out='docs/spatial-analysis-phase1/stage-5/review-evidence/cross-browser';fs.mkdirSync(out,{recursive:true});
(async()=>{const results=[];for(const engine of ['firefox','webkit']){
 const executable=pw[engine].executablePath();if(!fs.existsSync(executable)){results.push({engine,status:'NOT VERIFIED',reason:'Matching installed executable unavailable',executable});continue;}
 let browser;try{browser=await pw[engine].launch({headless:true});
 for(const [width,height]of [[1440,1000],[390,844]]){const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{await page.goto('http://127.0.0.1:3004',{waitUntil:'domcontentloaded'});await page.locator('#spatial-analysis-launch').click();await page.locator('.sa-coverage').waitFor({timeout:60000});
 await page.locator('.sa-building > summary').click();await page.waitForFunction(()=>document.querySelector('.sa-building-total')?.dataset.value==='35106.92340311711',null,{timeout:60000});
 await page.locator('#sa-floor').selectOption('6');await page.locator('.sa-coverage').filter({hasText:'4,292.27'}).waitFor({timeout:60000});
 await page.getByRole('tab',{name:'Function',exact:true}).focus();await page.keyboard.press('ArrowRight');assert.equal(await page.getByRole('tab',{name:'Access',exact:true}).getAttribute('aria-selected'),'true');
 await page.screenshot({path:`${out}/${engine}-${width}.png`});
 const map=await page.locator('canvas').count();assert(map>0);assert.deepEqual(errors,[]);
 results.push({engine,version:browser.version(),viewport:{width,height},status:'PASS',errors,scope:'Analysis activation, complete aggregation, F6 navigation, keyboard tab, canvas presence and screenshot; not full Chromium regression parity'});
 }catch(e){results.push({engine,viewport:{width,height},status:'FAIL',error:e.stack,errors});await page.screenshot({path:`${out}/${engine}-${width}-failure.png`}).catch(()=>{});}finally{await page.close();}}
 }catch(e){results.push({engine,status:'NOT VERIFIED',reason:'Installed engine could not launch in this environment',error:e.stack,executable});}finally{await browser?.close();}}
 fs.writeFileSync(out+'/results.json',JSON.stringify({results},null,2)+'\n');console.log(results.map(r=>`${r.engine} ${r.viewport?.width||''} ${r.status}`).join('\n'));
})().catch(e=>{console.error(e);process.exitCode=1;});
