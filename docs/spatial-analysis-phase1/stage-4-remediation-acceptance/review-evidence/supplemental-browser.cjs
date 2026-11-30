const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const out='docs/spatial-analysis-phase1/stage-4-remediation-acceptance/review-evidence/supplemental-browser';fs.mkdirSync(out,{recursive:true});
const source=fs.readFileSync('public/rooms-level-6-WGS.geojson');
(async()=>{const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:1000}}),results=[],samples=[],messages=[],errors=[];
 page.on('console',m=>{if(['error','warning'].includes(m.type()))messages.push({type:m.type(),text:m.text()});});page.on('pageerror',e=>errors.push(e.message));
 const open=async()=>{await page.locator('#spatial-analysis-launch').click();await page.locator('.sa-building > summary').click();};
 const value=n=>page.waitForFunction(n=>Math.abs(Number(document.querySelector('.sa-building-total')?.dataset.value)-n)<1e-7,n,{timeout:60000});
 const pair=async name=>{let json;const state=await page.evaluate(()=>({value:document.querySelector('.sa-building-total').getAttribute('data-value'),text:document.querySelector('.sa-building-total').innerText}));
  for(const format of ['json','csv']){const promise=page.waitForEvent('download');await page.getByRole('button',{name:'Download '+format.toUpperCase(),exact:true}).click();const file=await promise,chunks=[];for await(const b of await file.createReadStream())chunks.push(b);const bytes=Buffer.concat(chunks);fs.writeFileSync(`${out}/${name}.${format}`,bytes);if(format==='json')json=JSON.parse(bytes);}
  const coverage=json.records.find(r=>r.scope==='building'&&r.metric_id==='B');assert.equal(coverage.completeness,'PARTIAL');assert.deepEqual(coverage.included_floors,[0,1,2,3,4,5,7]);samples.push({name,state,coverage});return coverage;};
 try{
  await page.goto('http://127.0.0.1:3004');await open();await value(35106.92340311711);
  await page.route('**/rooms-level-6-WGS.geojson',route=>route.fulfill({status:200,contentType:'application/json',body:Buffer.concat([source,Buffer.from(' ')] )}));
  await page.locator('#sa-floor').selectOption('6');await page.getByRole('alert').filter({hasText:'checksum mismatch'}).waitFor();
  // The first operation after detecting the failure is navigation, with no intervening export.
  await page.locator('#sa-floor').selectOption('7');await value(30814.653632913716);await page.waitForFunction(()=>!!document.querySelector('.sa-coverage'));
  results.push({id:'B14',input:'Navigate to F7 immediately after the F6 checksum alert',expected:'F6 remains excluded',actual:await pair('immediate-away'),status:'PASS'});
  await page.unroute('**/rooms-level-6-WGS.geojson');
  const geometry=JSON.parse(source.toString());const g=geometry.features[0].geometry;
  const shift=coords=>typeof coords[0]==='number'?[coords[0]+0.000001,...coords.slice(1)]:coords.map(shift);g.coordinates=shift(g.coordinates);
  let injected=false,signal;const served=new Promise(resolve=>signal=resolve);
  await page.route('**/rooms-level-6-WGS.geojson',async route=>{if(injected)return route.continue();injected=true;await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(geometry)});signal();});
  await page.goto('http://127.0.0.1:3004');await page.getByRole('button',{name:'F6',exact:true}).click();await served;await open();
  await page.getByRole('alert').filter({hasText:'Map geometry identity mismatch'}).waitFor({timeout:60000});await value(30814.653632913716);
  const result=await pair('geometry-identity');assert(result.excluded_floors[0].reasons.join(' ').includes('Map geometry identity mismatch'));
  await page.screenshot({path:out+'/geometry-identity.png'});
  results.push({id:'B15',input:'First map-catalog F6 response has shifted coordinates; later analytical source bytes are genuine',expected:'Catalog geometry identity rejection invalidates F6 despite genuine later source bytes',actual:result,status:'PASS'});
  assert.deepEqual(errors,[]);
 }catch(e){results.push({id:'EXECUTION',status:'FAIL',actual:e.stack});await page.screenshot({path:out+'/failure.png'});process.exitCode=1;console.error(e.message);}
 finally{fs.writeFileSync(out+'/results.json',JSON.stringify({results,samples,errors,console:messages},null,2)+'\n');await browser.close();}
})();
