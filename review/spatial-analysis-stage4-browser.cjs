// Real controls, downloads and read-only DOM/Deck observations; no injected application state.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const artifact = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json','utf8'));
const out = 'docs/spatial-analysis-phase1/stage-4';
const expectedTotal = artifact.floors.reduce((n,f)=>n+f.metrics.B.value,0);
const close = (a,b) => assert(Math.abs(a-b)<1e-7,`${a} differs from ${b}`);
(async()=>{
  const browser = await chromium.launch({channel:'chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce',hasTouch:true});
  const results=[],errors=[];
  const record=(name,evidence={})=>{results.push({name,status:'passed',...evidence});console.log(name);};
  page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{window.analysisDecks=()=>[...document.querySelectorAll('#deckgl-wrapper')].map(node=>{
    let fiber=node[Object.keys(node).find(key=>key.startsWith('__reactFiber'))];
    while(fiber){let hook=fiber.memoizedState;while(hook&&typeof hook==='object'){if(hook.memoizedState?.current?.deck)return hook.memoizedState.current.deck;hook=hook.next;}fiber=fiber.return;}
  }).filter(Boolean);});
  const camera=()=>page.evaluate(()=>analysisDecks().map(deck=>{const v=deck.getViewports()[0];return[v.longitude,v.latitude,v.zoom,v.pitch,v.bearing];}));
  const keys=()=>page.evaluate(()=>analysisDecks().flatMap(deck=>deck.props.layers.flat(Infinity).filter(layer=>layer?.id==='spatial-analysis-selection').flatMap(layer=>layer.props.data.features.map(feature=>feature.properties.__roomSearchKey))));
  const waitKeys=async expected=>{await page.waitForFunction(keys=>{
    const actual=analysisDecks().flatMap(deck=>deck.props.layers.flat(Infinity).filter(layer=>layer?.id==='spatial-analysis-selection').flatMap(layer=>layer.props.data.features.map(feature=>feature.properties.__roomSearchKey))).sort();
    return JSON.stringify(actual)===JSON.stringify(keys);
  },[...expected].sort());};
  const expectedKeys=(floor,key,category)=>{const f=artifact.floors[floor],ids=f.metrics[key].categories.find(c=>c.category===category)?.feature_ids||[];
    return ids.map(id=>f.features.find(row=>row.feature_id===id).catalog_key).sort();};
  const ready=async floor=>{await page.waitForFunction(f=>Number(document.querySelector('#sa-floor')?.value)===f&&Boolean(document.querySelector('.sa-coverage')),floor);};
  const open=async()=>{await page.goto('http://127.0.0.1:3004',{waitUntil:'domcontentloaded'});await page.locator('#spatial-analysis-launch').click();
    await ready(1);await page.locator('.sa-building > summary').click();await page.getByRole('button',{name:'Download JSON',exact:true}).waitFor();
    await page.waitForFunction(()=>!document.querySelector('.sa-building-exports button')?.disabled);};
  const download=async(format,name)=>{const pending=page.waitForEvent('download');await page.getByRole('button',{name:`Download ${format.toUpperCase()}`,exact:true}).click();
    const file=await pending;assert.equal(await file.failure(),null);
    const chunks=[];for await(const chunk of await file.createReadStream())chunks.push(chunk);
    await file.saveAs(`${out}/${name}.${format}`);return Buffer.concat(chunks).toString('utf8');};
  try{
    await open();close(Number(await page.locator('.sa-building-total').getAttribute('data-value')),expectedTotal);
    const coverageRows=await page.locator('.sa-building-row').evaluateAll(nodes=>nodes.map(n=>({floor:Number(n.dataset.floor),value:Number(n.dataset.value)})));
    assert.deepEqual(coverageRows.map(r=>r.floor),[0,1,2,3,4,5,6,7]);coverageRows.forEach(r=>close(r.value,artifact.floors[r.floor].metrics.B.value));
    assert((await page.locator('.sa-building-total').innerText()).includes('8/8 floors'));
    record('Complete mapped coverage sum and all eight comparison values match validated Stage 2 inputs',{total:expectedTotal,coverageRows});
    await page.locator('.sa-building-total').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/building-coverage-desktop.png`});

    const downloaded=JSON.parse(await download('json','browser-export'));await download('csv','browser-export');
    const recordB=downloaded.records.find(r=>r.scope==='building'&&r.metric_id==='B');close(recordB.value,expectedTotal);
    assert.equal(recordB.verification_status,'VERIFIED');assert.equal(recordB.owner_authoritative,false);
    assert(downloaded.records.filter(r=>['A','E','F','F0_model'].includes(r.metric_id)).every(r=>r.value===null));
    assert(downloaded.records.filter(r=>['C','D'].includes(r.metric_id)&&r.value!==null).every(r=>r.verification_status==='PROVISIONAL'));
    record('Native CSV/JSON downloads preserve displayed values, null unavailable metrics, provisional categories and provenance',{records:downloaded.records.length});

    for(const floor of [0,2,3,4,5,6,7,1]){
      await page.locator(`.sa-building-row[data-floor="${floor}"] button`).click();await ready(floor);
      assert.equal(await page.locator('#sa-floor').inputValue(),String(floor));
    }
    record('All F0–F7 comparison buttons update the existing shared application floor state');
    const search=page.getByRole('combobox',{name:'Search rooms on all floors'});
    await search.fill('0174');await search.press('ArrowDown');await search.press('Enter');
    await page.locator('.sa-feature-detail h3').filter({hasText:'Classroom 0174'}).waitFor();
    await page.getByRole('button',{name:'Rooms Above & Below',exact:true}).click();await page.locator('.correspondence-reference').waitFor({timeout:60000});
    // Native voice discovery updates the panel asynchronously. Capture only
    // after both the native capability and its rendered idle state are ready.
    await page.waitForFunction(() =>
      window.speechSynthesis?.getVoices().some(voice => voice.localService && /^en(?:-|$)/i.test(voice.lang)) &&
      document.querySelector('.analysis-speech-status')?.textContent.includes('Audio starts only when requested'),
    null, { timeout: 60000 });
    assert.equal(await page.getByRole('button', { name: 'Listen to Analysis', exact: true }).isEnabled(), true);
    const correspondence=await page.locator('#panel-correspondence').innerText();
    const before=await camera();await page.locator('#sa-building-metric').selectOption('C');
    const category=artifact.floors[1].metrics.C.categories.find(c=>c.feature_ids.length>0).category;
    await page.locator('#sa-building-category').selectOption(category);await waitKeys(expectedKeys(1,'C',category));
    assert.deepEqual(await camera(),before);assert.equal(await page.locator('#panel-correspondence').innerText(),correspondence);
    assert((await search.inputValue()).includes('0174'));
    record('Building category selection preserves existing room search, camera and Floor Above/Below Analysis');
    await page.getByRole('button',{name:'Close room correspondence'}).click();
    for(const [key,category] of [['C','unknown'],['D','mixed'],['D','unknown']]){
      await page.locator('#sa-building-metric').selectOption(key);await page.locator('#sa-building-category').selectOption(category);
      await waitKeys(expectedKeys(1,key,category));
      for(const floor of [0,6,1]){
        await page.locator(`.sa-building-row[data-floor="${floor}"] button`).click();await ready(floor);await waitKeys(expectedKeys(floor,key,category));
        const expected=artifact.floors[floor].metrics[key].categories.find(c=>c.category===category)?.value||0;
        close(Number(await page.locator(`.sa-building-row[data-floor="${floor}"]`).getAttribute('data-value')),expected);
      }
      record(`Cross-floor ${key} ${category} comparisons highlight exact source membership, including proven absent categories`);
    }
    await page.locator('#sa-building-accounting').selectOption('exclusive');
    const exclusive=downloaded.records.find(r=>r.scope==='building'&&r.metric_id==='D'&&r.category==='unknown'&&r.component==='exclusive');
    close(Number(await page.locator('.sa-building-result').getAttribute('data-value')),exclusive.value);
    await page.locator('#sa-building-category').selectOption('@shared');assert((await keys()).length>0);
    await page.screenshot({path:`${out}/building-access-shared.png`});
    record('Exclusive allocation and shared/ambiguous comparison remain separate from overlapping category unions');
    await page.locator('#sa-floor').selectOption('2');await ready(2);await waitKeys([]);
    await page.locator('#sa-floor').selectOption('1');await ready(1);await waitKeys([]);
    record('Ordinary floor changes clear stale analytical selection, including when returning to the previous floor');
    for(const metric of ['A','E','F','F0_model']){
      await page.locator('#sa-building-metric').selectOption(metric);
      assert.equal(await page.locator('.sa-building-result').getAttribute('data-value'),null);
      assert((await page.locator('.sa-building-result').innerText()).includes('UNAVAILABLE'));
    }
    await page.locator('#sa-building-metric').selectOption('G');
    assert((await page.locator('.sa-building-comparison').innerText()).includes('not the completeness of a building footprint'));
    record('Unsupported area metrics are null/unavailable; quality counts do not imply complete floor footprints');

    await page.locator('#sa-building-metric').selectOption('B');await page.getByRole('button',{name:'Plan Route',exact:true}).click();
    await page.locator('#planner-floor-select').selectOption('');
    await page.getByPlaceholder('Search start room...').fill('0174');await page.locator('.route-suggestion-body').first().click();
    await page.getByPlaceholder('Search end room...').fill('0362');await page.locator('.route-suggestion-item-clickable').first().click();
    await page.getByRole('button',{name:'Find Route',exact:true}).click();
    await page.waitForFunction(()=>analysisDecks().length>=2,null,{timeout:60000});
    const route=await page.locator('.route-status-grid').innerText();
    for(const floor of [3,1]){await page.locator(`.sa-building-row[data-floor="${floor}"] button`).click();await ready(floor);assert.equal(await page.locator('.route-status-grid').innerText(),route);}
    await page.locator('#sa-building-metric').selectOption('C');await page.locator('#sa-building-category').selectOption('unknown');await waitKeys(expectedKeys(1,'C','unknown'));
    assert.equal(await page.locator('.route-status-grid').innerText(),route);
    await page.screenshot({path:`${out}/building-multifloor-route.png`});
    record('Live two-floor routing and timeline survive building comparison floor/category selections');
    await page.getByRole('button',{name:'Clear Route',exact:true}).click();

    for(const [width,height] of [[320,568],[390,844],[768,1024],[1024,768],[1440,1000],[844,390]]){
      await page.setViewportSize({width,height});await page.waitForTimeout(200);
      await page.locator('#sa-building-metric').selectOption('D');await page.locator('#sa-building-category').selectOption('unknown');
      await page.locator('.sa-building-controls').scrollIntoViewIfNeeded();
      const layout=await page.locator('.sa-scroll').evaluate(el=>({width:el.clientWidth,scrollWidth:el.scrollWidth}));
      assert(layout.scrollWidth<=layout.width+1,`Overflow at ${width}x${height}`);
      await page.locator('.sa-building-row[data-floor="1"] button').tap();await waitKeys(expectedKeys(1,'D','unknown'));
      await page.locator('#sa-building-metric').focus();assert.equal(await page.locator('#sa-building-metric').evaluate(el=>el===document.activeElement),true);
      await page.getByRole('button',{name:'Collapse Spatial Analysis',exact:true}).click();await page.locator('.sa-compact-summary').waitFor();
      await page.getByRole('button',{name:'Expand Spatial Analysis',exact:true}).click();
      if(!await page.locator('.sa-building').evaluate(el=>el.open))await page.locator('.sa-building > summary').click();
      await page.locator('.sa-building-controls').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/building-layout-${width}x${height}.png`});
      const fit=page.getByRole('button',{name:'Fit building / Reset view',exact:true});await fit.scrollIntoViewIfNeeded();await fit.click({trial:true});
      record(`Responsive building comparison: ${width}x${height}, touch selection, keyboard focus, collapse/expand and reachable map control`,layout);
    }
    await page.setViewportSize({width:1440,height:1000});
    await page.locator('#sa-title').focus();await page.keyboard.press('d');
    assert(await page.locator('body').evaluate(el=>el.classList.contains('dark-mode')));
    await page.locator('.sa-building-controls').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/building-dark.png`});
    record('Building comparison remains usable in the existing dark theme');

    await page.route('**/rooms-level-6-WGS.geojson',async route=>{const response=await route.fetch();await route.fulfill({response,body:(await response.text())+' '});});
    await open();const partial=expectedTotal-artifact.floors[6].metrics.B.value;
    close(Number(await page.locator('.sa-building-total').getAttribute('data-value')),partial);
    assert((await page.locator('.sa-building-total').innerText()).toLowerCase().includes('partial result'));
    assert((await page.getByLabel('Excluded coverage floors').innerText()).includes('F6'));
    const partialExport=JSON.parse(await download('json','partial-export'));
    const partialB=partialExport.records.find(r=>r.scope==='building'&&r.metric_id==='B');close(partialB.value,partial);
    assert.equal(partialB.completeness,'PARTIAL');assert.deepEqual(partialB.included_floors,[0,1,2,3,4,5,7]);assert.equal(partialB.excluded_floors[0].floor,6);
    await page.locator('.sa-building-total').scrollIntoViewIfNeeded();await page.screenshot({path:`${out}/building-partial-source-mismatch.png`});
    record('A real source checksum mismatch excludes F6 and propagates a disclosed partial value to display and export',{partial});
    await page.unroute('**/rooms-level-6-WGS.geojson');await page.locator('.sa-comparison-details > summary').click();await page.getByRole('button',{name:'Retry comparison verification',exact:true}).click();
    await page.waitForFunction(total=>Math.abs(Number(document.querySelector('.sa-building-total')?.dataset.value)-total)<1e-7,expectedTotal);
    record('Retry verifies the restored source and replaces the partial result with the complete coverage aggregate');
    assert.deepEqual(errors,[]);
  }catch(error){results.push({name:'Stage 4 browser validation',status:'failed',message:error.stack});await page.screenshot({path:`${out}/browser-failure.png`});process.exitCode=1;}
  fs.writeFileSync(`${out}/browser-validation.json`,JSON.stringify({results,errors},null,2)+'\n');
  await browser.close();
})();
