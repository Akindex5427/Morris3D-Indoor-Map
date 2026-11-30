const pw=require(process.env.PLAYWRIGHT_MODULE||'playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const phase=process.argv[2]||'5C',out=`docs/spatial-analysis-phase1/stage-5/review-evidence/${phase}-qa`;
fs.mkdirSync(out,{recursive:true});
const artifact=JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json','utf8'));
(async()=>{
 const browser=await pw.chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce',hasTouch:true});
 const results=[],errors=[],consoleMessages=[],timings=[],requests=[];let cdp;
 page.setDefaultTimeout(20000);page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['warning','error'].includes(m.type()))consoleMessages.push({type:m.type(),text:m.text()});});
 page.on('request',r=>{if(/geojson|area-analysis.json/.test(r.url()))requests.push({url:r.url(),time:Date.now()});});
 await page.addInitScript(()=>{window.qaDecks=()=>[...document.querySelectorAll('#deckgl-wrapper')].map(node=>{let f=node[Object.keys(node).find(k=>k.startsWith('__reactFiber'))];while(f){let h=f.memoizedState;while(h&&typeof h==='object'){if(h.memoizedState?.current?.deck)return h.memoizedState.current.deck;h=h.next;}f=f.return;}}).filter(Boolean);});
 const record=async(id,name,fn)=>{const start=Date.now();try{const evidence=await fn();results.push({id,name,status:'PASS',duration_ms:Date.now()-start,evidence});console.log(id+' PASS');}catch(e){results.push({id,name,status:'FAIL',duration_ms:Date.now()-start,error:e.stack});await page.screenshot({path:`${out}/${id}-failure.png`}).catch(()=>{});console.log(id+' FAIL '+e.message);}};
 const measure=async(name,fn)=>{const start=performance.now();const value=await fn();timings.push({name,ms:performance.now()-start});return value;};
 const ready=f=>page.waitForFunction(({f,v})=>document.querySelector('#sa-floor')?.value===String(f)&&document.querySelector('.sa-coverage strong')?.textContent.replaceAll(',','').includes(v),{f,v:artifact.floors[f].metrics.B.value.toFixed(2)},{timeout:60000});
 const open=async()=>{await page.goto('http://127.0.0.1:3004',{waitUntil:'domcontentloaded'});await page.locator('#spatial-analysis-launch').click();await ready(1);};
 const layers=()=>page.evaluate(()=>qaDecks().flatMap(d=>d.props.layers.flat(Infinity).filter(Boolean).map(l=>({id:l.id,visible:l.props.visible,features:l.props.data?.features?.length}))));
 const camera=()=>page.evaluate(()=>qaDecks().map(d=>{const v=d.getViewports()[0];return {zoom:v.zoom,bearing:v.bearing,pitch:v.pitch};}));
 try{
 if(phase.startsWith('5C')){
  for(const [preference,connector]of [['stairs_first','Stairs'],['elevator_first','Elevator']])await record('C-'+preference,'Live cross-floor route, selected connector, recalculate and clear',async()=>{
   await open();await page.getByRole('button',{name:'Plan Route',exact:true}).click();await page.locator('#planner-floor-select').selectOption('');
   await page.getByPlaceholder('Search start room...').fill('0174');await page.locator('.route-suggestion-body').first().click();
   await page.getByPlaceholder('Search end room...').fill('0362');await page.locator('.route-suggestion-item-clickable').first().click();
   await page.getByRole('button',{name:/Advanced options/}).click();await page.locator('#route-preference-select').selectOption(preference);
   await page.getByRole('button',{name:'Find Route',exact:true}).click();await page.locator('.route-transition-copy').first().waitFor({timeout:60000});
   const transitions=await page.locator('.route-transition-copy').allTextContents();assert(transitions.every(t=>t.toLowerCase().includes(connector.toLowerCase())),JSON.stringify(transitions));
   const route=await page.locator('.route-status-grid').innerText();await page.locator('#sa-floor').selectOption('3');await ready(3);assert.equal(await page.locator('.route-status-grid').innerText(),route);
   await page.locator('input[name="sa-map-mode"][value="functional"]').check();assert.equal(await page.locator('.route-status-grid').innerText(),route);
   await page.getByRole('button',{name:'Plan Route',exact:true}).click();await page.locator('#planner-floor-select').selectOption('');await page.getByPlaceholder('Search start room...').fill('0174');await page.locator('.route-suggestion-body').first().click();await page.getByPlaceholder('Search end room...').fill('0362');await page.locator('.route-suggestion-item-clickable').first().click();if(!(await page.locator('#route-preference-select').isVisible()))await page.getByRole('button',{name:/Advanced options/}).click();await page.locator('#route-preference-select').selectOption(preference);await page.getByRole('button',{name:'Find Route',exact:true}).click();await page.locator('.route-transition-copy').first().waitFor();assert.deepEqual(await page.locator('.route-transition-copy').allTextContents(),transitions);
   await page.screenshot({path:`${out}/${preference}.png`});await page.getByRole('button',{name:'Clear Route',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('.route-transition-copy'));
   return {transitions,route,layers_after_clear:await layers()};
  });
  await record('C-overlap','Reference/candidate, rendered intersection, clear and switch analytical modes',async()=>{
   await open();const search=page.getByRole('combobox',{name:'Search rooms on all floors'});await search.fill('0174');await search.press('ArrowDown');await search.press('Enter');
   await page.locator('.sa-feature-detail h3').filter({hasText:'Classroom 0174'}).waitFor();await page.getByRole('button',{name:'Rooms Above & Below',exact:true}).click();await page.locator('.correspondence-reference').waitFor({timeout:60000});
   await page.locator('.correspondence-result').first().click();await page.locator('.correspondence-inspect').waitFor();
   const overlapText=await page.locator('.correspondence-inspect').innerText(),before=await layers();assert(/exact intersection/.test(overlapText));
   assert(before.some(l=>/overlap|correspondence/.test(l.id)),'Rendered analytical overlap layer required');
   await page.locator('input[name="sa-map-mode"][value="verification"]').check();assert.equal(await page.locator('.correspondence-inspect').innerText(),overlapText);
   await page.screenshot({path:`${out}/overlap-with-spatial.png`});await page.getByRole('button',{name:'Clear Highlight',exact:true}).click();await page.waitForFunction(()=>!document.querySelector('.correspondence-inspect'));
   await page.getByRole('button',{name:'Close room correspondence'}).click();return {overlapText,before,after:await layers()};
  });
  await record('C-camera','Zoom controls, reset and analytical layer clearing',async()=>{
   await open();await page.getByRole('button',{name:'Collapse Spatial Analysis',exact:true}).click();const before=await camera();await page.getByRole('button',{name:'Zoom in',exact:true}).click();
   await page.waitForFunction(z=>qaDecks()[0]?.getViewports()[0].zoom>z,before[0].zoom);const zoomed=await camera();await page.getByRole('button',{name:'Zoom out',exact:true}).click();await page.getByRole('button',{name:'Fit building / Reset view',exact:true}).click();
   await page.getByRole('button',{name:'Expand Spatial Analysis',exact:true}).click();await page.locator('input[name="sa-map-mode"][value="functional"]').check();await page.getByRole('button',{name:'Close Spatial Analysis',exact:true}).click();
   await page.waitForFunction(()=>qaDecks().every(d=>!d.props.layers.flat(Infinity).some(l=>l?.id?.startsWith('spatial-analysis-'))));return {before,zoomed,after:await camera()};
  });
 }else{
  await record('D-performance','Absolute UI latency, repeated open/close, refresh, requests and memory',async()=>{
   cdp=await page.context().newCDPSession(page);await cdp.send('Performance.enable');
   await measure('initial_dom_and_launcher',async()=>{await page.goto('http://127.0.0.1:3004',{waitUntil:'domcontentloaded'});await page.locator('#spatial-analysis-launch').waitFor();});
   await measure('analysis_activation',async()=>{await page.locator('#spatial-analysis-launch').click();await ready(1);});
   await measure('building_visible_and_complete',async()=>{await page.locator('.sa-building > summary').click();await page.waitForFunction(()=>document.querySelector('.sa-building-total')?.dataset.value==='35106.92340311711',null,{timeout:60000});});
   for(const f of [0,2,3,4,5,6,7,1])await measure('floor_'+f,async()=>{await page.locator('#sa-floor').selectOption(String(f));await ready(f);});
   for(const mode of ['functional','access','physical','verification','standard']){if(await page.locator(`input[name="sa-map-mode"][value="${mode}"]`).count())await measure('mode_'+mode,async()=>{await page.locator(`input[name="sa-map-mode"][value="${mode}"]`).check();await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));});}
   for(const format of ['JSON','CSV'])await measure('native_export_'+format,async()=>{const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Download '+format,exact:true}).click();const file=await pending,chunks=[];for await(const b of await file.createReadStream())chunks.push(b);fs.writeFileSync(`${out}/native.${format.toLowerCase()}`,Buffer.concat(chunks));});
   await cdp.send('HeapProfiler.collectGarbage');const before=await cdp.send('Performance.getMetrics');const cycles=[];
   for(let i=0;i<25;i++){const t=performance.now();await page.getByRole('button',{name:'Close Spatial Analysis',exact:true}).click();await page.locator('#spatial-analysis-launch').click();await ready(1);cycles.push(performance.now()-t);}
   await cdp.send('HeapProfiler.collectGarbage');const after=await cdp.send('Performance.getMetrics');
   const frames=await page.evaluate(()=>new Promise(resolve=>{const gaps=[];let last=performance.now();function frame(t){gaps.push(t-last);last=t;if(gaps.length===60)resolve(gaps);else requestAnimationFrame(frame);}requestAnimationFrame(frame);}));
   await measure('refresh_to_reverified_analysis',async()=>{await page.reload({waitUntil:'domcontentloaded'});await page.locator('#spatial-analysis-launch').click();await ready(1);});
   return {cycles,before,after,frames,requests,environment:{browser:browser.version(),viewport:page.viewportSize(),renderer:'Chrome headless, software SwiftShader, Vite development server; UI wall times include automation',comparative_baseline:null},limitation:'25 cycles are a bounded reliability sample, not a long-duration soak or proof of leak absence.'};
  });
  await record('D-keyboard','Focus, accessible labels, tabs, keyboard resize, Escape and focus return',async()=>{
   await open();await page.getByRole('tab',{name:'Function',exact:true}).focus();await page.keyboard.press('ArrowRight');assert.equal(await page.getByRole('tab',{name:'Access',exact:true}).getAttribute('aria-selected'),'true');
   const focus=await page.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e);return {id:e.id,outline:s.outline,boxShadow:s.boxShadow};});assert(focus.outline.includes('px'));
   await page.keyboard.press('End');assert.equal(await page.getByRole('tab',{name:'Source',exact:true}).getAttribute('aria-selected'),'true');await page.keyboard.press('Home');
   const separator=page.getByRole('separator',{name:'Resize Spatial Analysis'});const previous=Number(await separator.getAttribute('aria-valuenow'));await separator.focus();await page.keyboard.press('ArrowRight');assert(Number(await separator.getAttribute('aria-valuenow'))>previous);
   const semantics=await page.locator('#spatial-analysis-panel').evaluate(panel=>({name:document.getElementById(panel.getAttribute('aria-labelledby'))?.textContent,statuses:[...panel.querySelectorAll('[role="status"],[aria-live]')].map(e=>({role:e.getAttribute('role'),live:e.getAttribute('aria-live'),text:e.textContent})),unnamed:[...panel.querySelectorAll('button,input,select')].filter(e=>e.getClientRects().length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!e.labels?.length&&!e.textContent.trim()).map(e=>e.outerHTML)}));assert.deepEqual(semantics.unnamed,[]);
   await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement?.id==='spatial-analysis-launch');assert.equal(await page.locator('#spatial-analysis-panel').count(),0);
   return {focus,semantics,reduced_motion:await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),screen_reader:'NOT VERIFIED: no assistive-technology session executed'};
  });
  for(const theme of ['light','dark'])await record('D-mobile-'+theme,'Narrow viewport, labels, text metrics and theme visual sample',async()=>{
   await page.setViewportSize({width:390,height:844});await open();if(theme==='dark'){await page.locator('#sa-title').focus();await page.keyboard.press('d');}
   await page.locator('.sa-building > summary').click();await page.screenshot({path:`${out}/mobile-${theme}.png`});
   const geometry=await page.locator('#spatial-analysis-panel').boundingBox();assert(geometry.width<=390);assert(geometry.x>=-1);
   const styles=await page.locator('#spatial-analysis-panel').evaluate(panel=>({panel:panel.className,theme:document.documentElement.outerHTML.slice(0,250),controls:[...panel.querySelectorAll('button,select')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {name:e.getAttribute('aria-label')||e.textContent.trim(),width:r.width,height:r.height,font:s.fontSize,color:s.color,background:s.backgroundColor};}),legend:panel.innerText.includes('PROVISIONAL')}));
   return {geometry,styles,contrast:'NOT VERIFIED for composited translucent map backgrounds; inspect screenshot and recorded CSS values. No WCAG claim.'};
  });
 }
 }finally{
  const engines=Object.fromEntries(['chromium','firefox','webkit'].map(k=>[k,{executable:pw[k].executablePath(),installed:fs.existsSync(pw[k].executablePath())}]));
  fs.writeFileSync(out+'/results.json',JSON.stringify({phase,results,errors,consoleMessages,timings,engines,browser:browser.version()},null,2)+'\n');await browser.close();
  if(results.some(r=>r.status==='FAIL')||errors.length)process.exitCode=1;
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
