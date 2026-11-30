const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const out='docs/spatial-analysis-phase1/stage-4-acceptance-review/review-evidence';
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[],consoleMessages=[],results=[];
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['error','warning'].includes(m.type()))consoleMessages.push({type:m.type(),text:m.text()});});
try{await page.goto('http://127.0.0.1:3004');await page.locator('#spatial-analysis-launch').click();await page.locator('.sa-building > summary').click();
await page.waitForFunction(()=>document.querySelector('.sa-building-total')?.textContent.includes('8/8 floors'));
await page.getByRole('button',{name:'F-All',exact:true}).click();await page.getByText('Choose a floor to analyze',{exact:true}).waitFor();
assert.equal(await page.locator('#sa-floor').inputValue(),'');assert.equal(await page.locator('.sa-building-row').count(),8);
assert.equal(await page.locator('.sa-building-total').getAttribute('data-value'),'35106.92340311711');
await page.locator('#sa-building-metric').focus();await page.keyboard.press('Tab');
const focus=await page.evaluate(()=>{const el=document.activeElement,s=getComputedStyle(el);return{label:el.getAttribute('aria-label'),outline:s.outline,visible:el.matches(':focus-visible')};});
assert(focus.visible);await page.locator('.sa-building-total').scrollIntoViewIfNeeded();await page.screenshot({path:out+'/all-floor.png'});
await page.locator('.sa-building-row[data-floor="7"] button').click();await page.waitForFunction(()=>document.querySelector('#sa-floor')?.value==='7'&&!!document.querySelector('.sa-coverage'));
assert.deepEqual(errors,[]);results.push({name:'F-All retains complete building comparisons, withholds floor details, supports keyboard focus and returns to F7 through shared floor state',status:'passed',focus});
}catch(e){results.push({name:'F-All independent audit',status:'failed',message:e.stack});process.exitCode=1;}
finally{fs.writeFileSync(out+'/all-floor-result.json',JSON.stringify({results,errors,console:consoleMessages},null,2)+'\n');await browser.close();console.log(JSON.stringify(results));}})();
