// Independently authored acceptance probe. Network faults only; no application state writes.
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const resume=process.argv.includes('--resume');
const out='docs/spatial-analysis-phase1/stage-4-remediation-acceptance/review-evidence/independent-browser'+(resume?'-resume':'');fs.mkdirSync(out,{recursive:true});
const artifact=JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json','utf8'));
const source6=fs.readFileSync('public'+artifact.floors[6].provenance.source_dataset);
const total=35106.92340311711,partial=30814.653632913716;
const deferred=()=>{let resolve;return {promise:new Promise(r=>resolve=r),resolve:()=>resolve()};};
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),results=[],consoleMessages=[],errors=[],samples=[],gates=[];
 page.on('console',m=>{if(['error','warning'].includes(m.type()))consoleMessages.push({type:m.type(),text:m.text()});});page.on('pageerror',e=>errors.push(e.message));
 let downloadCount=0;page.on('download',()=>downloadCount++);
 const record=(id,input,expected,actual)=>{results.push({id,input,expected,actual,status:'PASS'});console.log(id+' PASS');};
 const snap=()=>page.evaluate(()=>({floor:document.querySelector('#sa-floor')?.value,value:document.querySelector('.sa-building-total')?.getAttribute('data-value')??null,text:document.querySelector('.sa-building-total')?.innerText??null,disabled:[...document.querySelectorAll('.sa-building-exports button')].map(b=>b.disabled),alert:document.querySelector('[role="alert"]')?.innerText??null}));
 const waitValue=value=>page.waitForFunction(value=>value===null?!!document.querySelector('.sa-building-total')&&!document.querySelector('.sa-building-total').hasAttribute('data-value'):Math.abs(Number(document.querySelector('.sa-building-total')?.dataset.value)-value)<1e-7,value,{timeout:60000});
 const ready=()=>page.waitForFunction(()=>!!document.querySelector('.sa-coverage'),null,{timeout:60000});
 const floor=async f=>{await page.locator('#sa-floor').selectOption(String(f));};
 const download=async(format,name)=>{const pending=page.waitForEvent('download');await page.getByRole('button',{name:`Download ${format.toUpperCase()}`,exact:true}).click();const file=await pending;
  assert.equal(await file.failure(),null);const chunks=[];for await(const b of await file.createReadStream())chunks.push(b);const bytes=Buffer.concat(chunks);fs.writeFileSync(`${out}/${name}.${format}`,bytes);return bytes.toString('utf8');};
 const pair=async(name,value)=>{const state=await snap(),json=JSON.parse(await download('json',name));await download('csv',name);const b=json.records.find(r=>r.scope==='building'&&r.metric_id==='B');
  if(value===null){assert.equal(b.value,null);assert.equal(b.completeness,'UNAVAILABLE');}else assert(Math.abs(b.value-value)<1e-7);
  assert.equal(state.value,value===null?null:String(b.value));
  if(value===partial){assert.equal(b.completeness,'PARTIAL');assert.deepEqual(b.included_floors,[0,1,2,3,4,5,7]);assert.equal(b.excluded_floors[0].floor,6);}
  samples.push({name,state,coverage:b});return {state,coverage:b};};
 let actions=[];
 const fault=(kind,hold=false)=>{const a={kind,entered:deferred(),done:deferred(),gate:hold?deferred():null};actions.push(a);if(a.gate)gates.push(a.gate);return a;};
 const install=()=>page.route('**/rooms-level-6-WGS.geojson',async route=>{const a=actions.shift();if(!a)return route.continue();a.entered.resolve();if(a.gate)await a.gate.promise;
  try{if(a.kind==='abort')await route.abort('failed');else if(typeof a.kind==='number')await route.fulfill({status:a.kind,contentType:'application/json',body:'{}'});
  else await route.fulfill({status:200,contentType:'application/json',body:a.kind==='bad'?Buffer.concat([source6,Buffer.from(' ')]):source6});}
  catch(e){a.transport_error=e.message;}finally{a.done.resolve();}});
 const recover=async()=>{await floor(7);await ready();await floor(6);await ready();await waitValue(total);};
 try{
  await page.goto('http://127.0.0.1:3004');await page.locator('#spatial-analysis-launch').click();await page.locator('.sa-building > summary').click();await waitValue(total);
  await page.evaluate(()=>{window.acceptanceTrace=[];let last='';new MutationObserver(()=>{const b=document.querySelector('.sa-building-total');if(!b)return;const row={floor:document.querySelector('#sa-floor')?.value,value:b.getAttribute('data-value'),text:b.innerText,disabled:[...document.querySelectorAll('.sa-building-exports button')].map(b=>b.disabled)};const key=JSON.stringify(row);if(key!==last){last=key;window.acceptanceTrace.push(row);}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,characterData:true});});
  let held;
  if(!resume){
  record('B01','Eight genuine sources','Complete native exports and displayed full precision',await pair('complete',total));
  await install();held=fault('bad',true);await floor(6);await held.entered.promise;await waitValue(partial);
  const pendingState=await snap();assert(pendingState.disabled.every(Boolean));const beforeAttempts=downloadCount;
  for(let i=0;i<3;i++)await page.locator('.sa-building-exports button').evaluateAll(nodes=>nodes.forEach(b=>b.click()));
  await page.waitForTimeout(150);assert.equal(downloadCount,beforeAttempts);
  await page.screenshot({path:out+'/pending.png'});record('B02','New held F6 response; repeated native activation of disabled exports','No old F6 proof or download while pending',pendingState);
  held.gate.resolve();await held.done.promise;await page.getByRole('alert').filter({hasText:'checksum mismatch'}).waitFor();await waitValue(partial);
  const failure=await pair('failed',partial);await page.screenshot({path:out+'/failed.png'});
  const trace=await page.evaluate(()=>window.acceptanceTrace);assert(!trace.some(r=>r.floor==='6'&&r.value===String(total)));fs.writeFileSync(out+'/transition-trace.json',JSON.stringify(trace,null,2)+'\n');
  record('B03','Syntactically valid wrong-checksum F6; observe DOM commits','Partial exports; no observed stale complete commit',failure);
  await floor(7);await ready();await waitValue(partial);record('B04','Navigate immediately to F7 after detected F6 failure','Failure persists across floors',await pair('away',partial));
  await page.getByRole('button',{name:'F-All',exact:true}).click();await page.getByText('Choose a floor to analyze',{exact:true}).waitFor();await waitValue(partial);record('B05','All-floor selection with failed F6','Same partial contribution set',await pair('all-floor-partial',partial));
  await recover();record('B06','Fresh valid F6 response','Complete only after successful revalidation',await pair('recovered',total));await page.screenshot({path:out+'/recovered.png'});

  await floor(7);await ready();held=fault('valid',true);await floor(6);await held.entered.promise;await waitValue(partial);
  await floor(7);await ready();fault('bad');await floor(6);await page.getByRole('alert').filter({hasText:'checksum mismatch'}).waitFor();
  held.gate.resolve();await held.done.promise;await page.waitForTimeout(200);await waitValue(partial);
  record('B07','Rapid F6-F7-F6: delayed old success after new checksum failure','Old response cannot restore success',{...(await pair('superseded-success',partial)),transport_error:held.transport_error??null});
  await recover();await floor(7);await ready();held=fault(503,true);await floor(6);await held.entered.promise;await floor(7);await ready();await floor(6);await ready();await waitValue(total);
  held.gate.resolve();await held.done.promise;await page.waitForTimeout(200);await waitValue(total);
  record('B08','Old HTTP failure released after new successful selected-floor validation','New complete proof remains authoritative',{...(await pair('superseded-failure',total)),transport_error:held.transport_error??null});
  }else await install();

  // Retry is offered for errors, not a pending-only state. Keep a genuine F0
  // error while holding F6 so that the real retry control is available.
  await page.route('**/rooms-basement-WGS.geojson',route=>route.fulfill({status:503,body:'independent retry precondition'}));
  await floor(0);await page.getByRole('alert').waitFor();await page.unroute('**/rooms-basement-WGS.geojson');
  await floor(7);await ready();held=fault('bad',true);await floor(6);await held.entered.promise;
  await page.locator('.sa-comparison-details > summary').click();await page.getByRole('button',{name:'Retry comparison verification',exact:true}).click();await waitValue(total);
  held.gate.resolve();await held.done.promise;await page.waitForTimeout(200);await waitValue(total);
  record('B09','Retry while prior F6 request is unresolved, then release old corrupt body','Retry generations reject the old evidence',await pair('retry-recovered',total));
  for(const code of [404,503,'abort']){await floor(7);await ready();fault(code);await floor(6);await page.getByRole('alert').waitFor();await waitValue(partial);
    record(`B10-${code}`,`F6 ${code} response`,'Affected floor excluded with reason',await pair(`network-${code}`,partial));await recover();}

  // Delay an initial building request, which is not aborted by a floor change.
  await floor(1);await ready();await waitValue(total);
  await page.getByRole('button',{name:'Close Spatial Analysis',exact:true}).click();held=fault('valid',true);
  await page.locator('#spatial-analysis-launch').click();await held.entered.promise;
  if(!await page.locator('.sa-building').evaluate(el=>el.open))await page.locator('.sa-building > summary').click();
  fault('bad');await floor(6);await page.getByRole('alert').filter({hasText:'checksum mismatch'}).waitFor();await waitValue(partial);
  held.gate.resolve();await held.done.promise;await page.waitForTimeout(200);await waitValue(partial);
  record('B11','Initial building success delayed until a newer selected F6 failure','Old building response cannot overwrite failed current proof',await pair('late-initial',partial));

  await page.unroute('**/rooms-level-6-WGS.geojson');actions=[];
  const sourcePaths=new Set(artifact.floors.map(f=>f.provenance.source_dataset));
  await page.route('**/*.geojson',route=>sourcePaths.has(new URL(route.request().url()).pathname)?route.fulfill({status:503,body:'unavailable'}):route.continue());
  await page.goto('http://127.0.0.1:3004');await page.getByRole('button',{name:'F-All',exact:true}).click();await page.locator('#spatial-analysis-launch').click();await page.locator('.sa-building > summary').click();await waitValue(null);
  await page.waitForFunction(()=>[...document.querySelectorAll('.sa-building-exports button')].length===2&&[...document.querySelectorAll('.sa-building-exports button')].every(b=>!b.disabled));
  const unavailable=await pair('unavailable',null);assert.deepEqual(unavailable.coverage.included_floors,[]);assert.equal(unavailable.coverage.excluded_floors.length,8);await page.screenshot({path:out+'/unavailable.png'});
  record('B12','All eight source requests return 503 in F-All','UNAVAILABLE and null in both actual downloads',unavailable);
  await page.unroute('**/*.geojson');
  await page.route('**/data/space-analytics/phase1/area-analysis.json',async route=>{const a=structuredClone(artifact);a.floors[6].features[0].geometry_fingerprint='0'.repeat(64);await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(a)});});
  await page.goto('http://127.0.0.1:3004');await page.locator('#spatial-analysis-launch').click();await page.locator('.sa-building > summary').click();await page.getByRole('alert').filter({hasText:'artifact checksum mismatch'}).waitFor();assert.equal(await page.locator('.sa-building-total').count(),0);assert.equal(await page.getByRole('button',{name:'Download JSON',exact:true}).count(),0);
  record('B13','Artifact response with corrupted fingerprint metadata','Pinned artifact gate rejects before geometry binding; no numeric report or download',await snap());
  assert.deepEqual(errors,[]);
 }catch(e){results.push({id:'EXECUTION',status:'FAIL',actual:e.stack});await page.screenshot({path:out+'/execution-failure.png'});process.exitCode=1;console.error(e.message);}
 finally{gates.forEach(g=>g.resolve());fs.writeFileSync(out+'/results.json',JSON.stringify({results,samples,errors,console:consoleMessages},null,2)+'\n');await browser.close();}
})();
