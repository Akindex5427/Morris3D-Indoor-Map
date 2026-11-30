const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const out='docs/spatial-analysis-phase1/stage-4-remediation/evidence';
const artifact=JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json','utf8'));
const total=artifact.floors.reduce((n,f)=>n+f.metrics.B.value,0),partial=total-artifact.floors[6].metrics.B.value;
const close=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),results=[],errors=[],messages=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['error','warning'].includes(m.type()))messages.push({type:m.type(),text:m.text()});});
 const record=(name,evidence={})=>{results.push({name,status:'passed',...evidence});console.log(name);};
 const coverage=report=>report.records.find(row=>row.scope==='building'&&row.metric_id==='B');
 const waitTotal=value=>page.waitForFunction(value=>Math.abs(Number(document.querySelector('.sa-building-total')?.dataset.value)-value)<1e-7,value,{timeout:60000});
 const download=async(format,name)=>{const promise=page.waitForEvent('download');await page.getByRole('button',{name:`Download ${format.toUpperCase()}`,exact:true}).click();
  const file=await promise;assert.equal(await file.failure(),null);const chunks=[];for await(const chunk of await file.createReadStream())chunks.push(chunk);
  const bytes=Buffer.concat(chunks);fs.writeFileSync(`${out}/${name}.${format}`,bytes);return bytes.toString('utf8');};
 const samples=async name=>{const json=JSON.parse(await download('json',name));await download('csv',name);return coverage(json);};
 let release;
 try{
  await page.goto('http://127.0.0.1:3004');await page.locator('#spatial-analysis-launch').click();await page.locator('.sa-building > summary').click();await waitTotal(total);
  const before=await samples('before');assert.equal(before.completeness,'COMPLETE');assert.deepEqual(before.included_floors,[0,1,2,3,4,5,6,7]);
  record('Initial complete eight-floor display and native CSV/JSON downloads',{coverage:before});

  let entered;const requested=new Promise(resolve=>{entered=resolve;}),gate=new Promise(resolve=>{release=resolve;});
  await page.route('**/rooms-level-6-WGS.geojson',async route=>{const response=await route.fetch();entered();await gate;await route.fulfill({response,body:(await response.text())+' '});});
  await page.locator('#sa-floor').selectOption('6');await requested;await waitTotal(partial);
  assert(await page.getByRole('button',{name:'Download JSON',exact:true}).isDisabled());assert(await page.getByRole('button',{name:'Download CSV',exact:true}).isDisabled());
  const pending=await page.locator('.sa-building-total').innerText();assert(pending.includes('7/8 floors'));assert(pending.includes('pending'));
  record('Pending selected-floor revalidation immediately excludes its prior proof and disables downloads',{summary:pending});
  release();await page.getByRole('alert').filter({hasText:'checksum mismatch'}).waitFor({timeout:60000});await waitTotal(partial);
  const after=await samples('invalidated');close(after.value,partial);assert.equal(after.completeness,'PARTIAL');assert.deepEqual(after.included_floors,[0,1,2,3,4,5,7]);
  assert.equal(after.excluded_floors[0].floor,6);assert(after.excluded_floors[0].reasons.join(' ').includes('checksum mismatch'));
  await page.locator('.sa-building-total').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/invalidated.png`});
  record('Audit late-F6 mismatch excludes F6 from the displayed aggregate and both native exports',{coverage:after});

  await page.locator('#sa-floor').selectOption('7');await page.waitForFunction(()=>!!document.querySelector('.sa-coverage'));await waitTotal(partial);
  const away=await samples('other-floor');assert(!away.included_floors.includes(6));
  record('Leaving the invalid floor preserves its exclusion and the other seven valid contributions',{coverage:away});
  await page.unroute('**/rooms-level-6-WGS.geojson');await page.locator('#sa-floor').selectOption('6');await waitTotal(total);
  const recovered=await samples('recovered');assert.equal(recovered.completeness,'COMPLETE');assert.deepEqual(recovered.excluded_floors,[]);
  await page.locator('.sa-building-total').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/recovered.png`});
  record('Only successful fresh F6 source validation restores complete display and exports',{coverage:recovered});

  await page.locator('#sa-floor').selectOption('7');await waitTotal(total);
  let enteredLate;const requestedLate=new Promise(resolve=>{enteredLate=resolve;}),lateGate=new Promise(resolve=>{release=resolve;});
  await page.route('**/rooms-level-6-WGS.geojson',async route=>{const response=await route.fetch();enteredLate();await lateGate;
    try{await route.fulfill({response,body:await response.body()});}catch(error){if(!/closed|cancel|abort|invalid interception/i.test(error.message))throw error;}});
  await page.locator('#sa-floor').selectOption('6');await requestedLate;await waitTotal(partial);
  await page.locator('#sa-floor').selectOption('7');await page.waitForFunction(()=>!!document.querySelector('.sa-coverage'));release();await page.waitForTimeout(500);await waitTotal(partial);
  const interrupted=await samples('interrupted');assert(interrupted.excluded_floors[0].reasons.join(' ').includes('interrupted'));
  record('Rapid floor switch cancels pending evidence; a delayed successful response cannot restore F6',{coverage:interrupted});
  await page.unroute('**/rooms-level-6-WGS.geojson');await page.locator('#sa-floor').selectOption('6');await waitTotal(total);
  await page.getByRole('button',{name:'F-All',exact:true}).click();await page.getByText('Choose a floor to analyze',{exact:true}).waitFor();await waitTotal(total);
  record('Fresh validation recovers after cancellation and F-All keeps the shared building result');
  assert.deepEqual(errors,[]);
 }catch(error){results.push({name:'Remediation browser execution',status:'failed',message:error.stack});await page.screenshot({path:`${out}/failure.png`});process.exitCode=1;}
 finally{release?.();fs.writeFileSync(`${out}/browser-results.json`,JSON.stringify({results,errors,console:messages},null,2)+'\n');await browser.close();}
})();
