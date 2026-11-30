// Real browser controls and read-only DOM/Deck observations. No application state injection.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const artifact = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json', 'utf8'));
const out = 'docs/spatial-analysis-phase1/stage-3-remediation';
const format = value => value.toLocaleString('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 });
(async () => {
  const browser = await chromium.launch({ channel:'chrome', headless:true, args:['--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport:{width:1440,height:1000}, reducedMotion:'reduce', hasTouch:true });
  const results = [], errors = [];
  const record = (name, evidence = {}) => { results.push({ name, status:'passed', ...evidence }); console.log(name); };
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    window.analysisDecks = () => [...document.querySelectorAll('#deckgl-wrapper')].map(node => {
      let fiber = node[Object.keys(node).find(key => key.startsWith('__reactFiber'))];
      while (fiber) { let hook = fiber.memoizedState; while (hook && typeof hook === 'object') { if (hook.memoizedState?.current?.deck) return hook.memoizedState.current.deck; hook = hook.next; } fiber = fiber.return; }
    }).filter(Boolean);
  });
  const ready = floor => page.locator('.sa-coverage').filter({hasText:format(artifact.floors[floor].metrics.B.value)}).waitFor({timeout:60000});
  const floor = async number => { await page.locator('#sa-floor').selectOption(String(number)); await ready(number); };
  const camera = () => page.evaluate(() => analysisDecks().map(deck => { const v = deck.getViewports()[0]; return [v.longitude,v.latitude,v.zoom,v.pitch,v.bearing]; }));
  const layers = () => page.evaluate(() => analysisDecks().flatMap(deck => deck.props.layers.flat(Infinity).filter(layer => layer?.id.startsWith('spatial-analysis-')).map(layer => ({ id:layer.id, pickable:layer.props.pickable,
    features:layer.props.data.features.map(feature => ({ key:feature.properties.__roomSearchKey, category:feature.properties.__saCategory, fill:layer.props.getFillColor(feature), line:layer.props.getLineColor(feature) })) }))));
  const chooseMode = async (mode, count) => {
    await page.locator(`input[name="sa-map-mode"][value="${mode}"]`).check();
    await page.waitForFunction(expected => {
      const themes = analysisDecks().flatMap(deck => deck.props.layers.flat(Infinity).filter(layer => layer?.id === 'spatial-analysis-theme'));
      return themes.reduce((sum, layer) => sum + layer.props.data.features.length, 0) === expected;
    }, count);
  };
  const screenshot = name => page.screenshot({ path:`${out}/${name}.png` });
  try {
    await page.goto('http://127.0.0.1:3004', {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => analysisDecks()[0]?.getViewports()[0]?.longitude < -89, null, {timeout:60000});
    await page.locator('#spatial-analysis-launch').click(); await ready(1);
    await page.locator('.sa-comparison-details > summary').click();
    await page.waitForFunction(() => document.querySelectorAll('.sa-comparison-row[data-value]').length === 8);
    const comparison = await page.locator('.sa-comparison-row').evaluateAll(nodes => nodes.map(node => ({floor:Number(node.dataset.floor),value:Number(node.dataset.value),text:node.innerText})));
    assert.deepEqual(comparison.map(row => row.floor), [0,1,2,3,4,5,6,7]);
    comparison.forEach(row => { assert.equal(row.value, artifact.floors[row.floor].metrics.B.value); assert(row.text.includes(format(row.value))); assert(row.text.includes('VERIFIED')); });
    await page.locator('.sa-comparison').scrollIntoViewIfNeeded();
    const simultaneous = await page.locator('.sa-comparison-row').evaluateAll(nodes => nodes.every(node => { const r=node.getBoundingClientRect(), p=node.closest('.sa-scroll').getBoundingClientRect(); return r.top>=p.top && r.bottom<=p.bottom; }));
    assert(simultaneous, 'All eight rows fit simultaneously on desktop');
    await screenshot('comparison-eight-floors');
    record('All eight comparison values and VERIFIED labels match Stage 2; all rows simultaneously visible', {comparison, simultaneous});
    await page.getByRole('button',{name:'Analyze F6',exact:true}).click(); await ready(6);
    assert.equal(await page.locator('#sa-floor').inputValue(),'6');
    await floor(1);
    await page.locator('.sa-comparison-details > summary').click();
    record('Comparison selects a floor through the existing application floor control');

    const colorHistory = new Map();
    for (let number = 0; number < 8; number++) {
      await floor(number);
      for (const [mode, tab, metricId] of [['functional','Function','C'],['access','Access','D']]) {
        const metric = artifact.floors[number].metrics[metricId];
        const count = metric.categories.reduce((sum,row) => sum + row.feature_ids.length,0);
        const before = await camera();
        await chooseMode(mode,count);
        await page.getByRole('tab',{name:tab,exact:true}).click();
        const [layer] = await layers();
        assert.equal(layer.id,'spatial-analysis-theme'); assert.equal(layer.pickable,false);
        const expected = metric.categories.flatMap(category => category.feature_ids.map(id => ({key:artifact.floors[number].features.find(row=>row.feature_id===id).catalog_key,category:category.category})));
        assert.deepEqual(layer.features.map(({key,category})=>({key,category})).sort((a,b)=>a.key.localeCompare(b.key)),expected.sort((a,b)=>a.key.localeCompare(b.key)));
        const dom = await page.evaluate(() => {
          const rgb = css => css.match(/[\d.]+/g).slice(0,3).map(Number);
          return [...document.querySelectorAll('.sa-bar-row')].map(bar => {
            const key=bar.dataset.category;
            const segment=document.querySelector(`.sa-donut [data-category="${key}"]`), allocation=document.querySelector(`.sa-partition-legend [data-category="${key}"] i`), legend=document.querySelector(`.sa-map-legend [data-category="${key}"] i`);
            return { key,bar:rgb(getComputedStyle(bar.querySelector('.sa-bar-track > span')).backgroundColor), donut:segment?rgb(getComputedStyle(segment).stroke):null,
              allocation:allocation?rgb(getComputedStyle(allocation).backgroundColor):null,legend:rgb(getComputedStyle(legend).backgroundColor) };
          });
        });
        for (const row of dom) {
          assert.deepEqual(row.bar,row.legend); if(row.donut)assert.deepEqual(row.bar,row.donut); if(row.allocation)assert.deepEqual(row.bar,row.allocation);
          layer.features.filter(feature=>feature.category===row.key).forEach(feature=>{ assert.deepEqual(feature.fill.slice(0,3),row.bar); assert.deepEqual(feature.line.slice(0,3),row.bar); });
          if(colorHistory.has(row.key))assert.deepEqual(colorHistory.get(row.key),row.bar); else colorHistory.set(row.key,row.bar);
        }
        assert((await page.locator('.sa-map-legend').innerText()).includes('PROVISIONAL'));
        assert((await page.locator('.sa-map-legend').innerText()).includes('Shared / ambiguous'));
        assert.deepEqual(await camera(),before);
        if(number===1) { await page.locator('.sa-map-modes').scrollIntoViewIfNeeded(); await screenshot(`mode-${mode}`); }
        record(`F${number} ${tab}: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved`,{count,categories:dom});
      }
    }
    await floor(1); await chooseMode('physical',0);
    assert.deepEqual(await layers(),[]);
    const physicalText = await page.locator('.sa-mode-unavailable').innerText();
    assert(physicalText.includes('UNAVAILABLE')); assert(physicalText.includes('No obstruction polygons'));
    await page.locator('.sa-mode-unavailable').scrollIntoViewIfNeeded(); await screenshot('mode-physical-unavailable');
    record('Physical mode is explicitly UNAVAILABLE and creates no analytical geometry',{text:physicalText});

    for(const number of [0,1]) {
      await floor(number); const before=await camera(); await chooseMode('verification',artifact.floors[number].features.length);
      const [layer]=await layers();
      assert.equal(layer.features.filter(feature=>['@confirmed','@partial'].includes(feature.category)).length,0);
      for(const feature of layer.features) {
        const row=artifact.floors[number].features.find(row=>row.catalog_key===feature.key);
        if(feature.category==='@provisional')assert(Object.values(row.dimensions).some(claim=>claim.verification_status==='provisional'&&claim.assertion_ids.length));
        if(feature.category==='@historical'){ assert.equal(row.historical_evidence.geometry_fingerprint,row.geometry_fingerprint); assert.equal(row.historical_evidence.reconciliation_status,'owner_verified_matched'); }
      }
      if(number===0)assert.equal(layer.features.filter(feature=>feature.category==='@historical').length,42);
      assert.deepEqual(await camera(),before);
      const counts=Object.fromEntries([...new Set(layer.features.map(feature=>feature.category))].map(key=>[key,layer.features.filter(feature=>feature.category===key).length]));
      await page.locator('.sa-map-modes').scrollIntoViewIfNeeded(); await screenshot(`mode-verification-F${number}`);
      record(`F${number} verification uses explicit assertion or historical fingerprint evidence; no technical-to-owner promotion`,{counts});
    }
    await page.getByRole('button',{name:'Collapse Spatial Analysis',exact:true}).click();
    const summary=await page.locator('.sa-compact-summary').innerText();
    for(const text of ['F1','Verification','5,569.21','Technically verified','PROVISIONAL','UNAVAILABLE','unverified'])assert(summary.includes(text));
    await screenshot('compact-summary'); record('Collapsed summary retains actual floor, coverage, mode, statuses and warnings',{summary});
    await page.getByRole('button',{name:'Expand Spatial Analysis',exact:true}).click();

    const search=page.getByRole('combobox',{name:'Search rooms on all floors'});
    await search.fill('0174'); await search.press('ArrowDown'); await search.press('Enter');
    await page.locator('.sa-feature-detail h3').filter({hasText:'Classroom 0174'}).waitFor();
    assert((await layers()).some(layer=>layer.id==='spatial-analysis-selection'));
    await page.getByRole('button',{name:'Clear search',exact:true}).click();
    await page.waitForFunction(()=>!document.querySelector('.sa-feature-detail')&&!analysisDecks().some(deck=>deck.props.layers.some(layer=>layer?.id.startsWith('spatial-analysis-'))));
    assert.equal(await page.getByRole('region',{name:'Room details'}).count(),0);
    record('D1: room-search clear removes analytical details, selection and all temporary layers');

    const aria = await page.evaluate(()=>[...document.querySelectorAll('.sa-tabs [aria-controls]')].map(tab=>{const panel=document.getElementById(tab.getAttribute('aria-controls'));return {tab:tab.id,target:panel?.id,role:panel?.getAttribute('role'),label:panel?.getAttribute('aria-labelledby'),hidden:panel?.hidden,selected:tab.getAttribute('aria-selected')==='true'};}));
    aria.forEach(row=>{assert(row.target);assert.equal(row.role,'tabpanel');assert.equal(row.label,row.tab);assert.equal(row.hidden,!row.selected);});
    await page.getByRole('tab',{name:'Function',exact:true}).focus(); await page.keyboard.press('ArrowRight');
    assert.equal(await page.getByRole('tab',{name:'Access',exact:true}).getAttribute('aria-selected'),'true');
    await page.keyboard.press('End'); assert.equal(await page.getByRole('tab',{name:'Source',exact:true}).getAttribute('aria-selected'),'true');
    await page.keyboard.press('Home'); assert.equal(await page.getByRole('tab',{name:'Function',exact:true}).getAttribute('aria-selected'),'true');
    record('D4: all tab targets persist with matching roles, labels and hidden state; keyboard navigation works',{aria});

    await page.locator('#sa-title').focus(); await page.keyboard.press('d');
    await page.waitForFunction(()=>document.body.classList.contains('dark-mode'));
    const contrast=await page.locator('.sa-tabs [aria-selected="true"]').evaluate(node=>{
      const parse=str=>str.match(/[\d.]+/g).map(Number),style=getComputedStyle(node),parent=getComputedStyle(node.parentElement);
      const fg=parse(style.color),own=parse(style.backgroundColor),under=parse(parent.backgroundColor),alpha=own[3]??1;
      if(under.length===4&&under[3]!==1)throw new Error('Opaque backing required');
      const bg=own.slice(0,3).map((v,i)=>v*alpha+under[i]*(1-alpha));
      const lum=values=>values.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
      return {foreground:style.color,background:style.backgroundColor,opaque_parent:parent.backgroundColor,composite_background:bg,ratio:(Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05),font_size:style.fontSize};
    });
    assert(contrast.ratio>=4.5); await page.locator('.sa-tabs').scrollIntoViewIfNeeded(); await screenshot('dark-tab-contrast');
    record('D5: actual composited dark selected-tab contrast exceeds 4.5:1',{contrast});
    await page.locator('#sa-title').focus(); await page.keyboard.press('d');

    for(const [width,height] of [[320,568],[390,844],[768,1024],[1024,768],[1440,1000],[844,390]]) {
      await page.setViewportSize({width,height});
      await page.getByRole('tab',{name:'Function',exact:true}).click();
      await page.locator('.sa-donut').scrollIntoViewIfNeeded();
      const layout=await page.evaluate(()=>{
        const panel=document.querySelector('#spatial-analysis-panel'),scroll=document.querySelector('.sa-scroll'),box=panel.getBoundingClientRect(),donut=document.querySelector('.sa-donut').getBoundingClientRect();
        const fit=document.querySelector('.map-fit-building-button'),fb=fit.getBoundingClientRect();
        return {width:innerWidth,height:innerHeight,panel:{x:box.x,y:box.y,width:box.width,height:box.height,bottom:box.bottom},document_overflow:document.documentElement.scrollWidth>innerWidth,
          content_overflow:scroll.scrollWidth>scroll.clientWidth,client_width:scroll.clientWidth,scroll_width:scroll.scrollWidth,donut_width:donut.width,donut_fits:donut.left>=box.left&&donut.right<=box.right,
          fit_reachable:document.elementFromPoint(fb.x+fb.width/2,fb.y+fb.height/2)?.closest('button')===fit};
      });
      assert(!layout.document_overflow&&!layout.content_overflow&&layout.donut_fits&&layout.fit_reachable,JSON.stringify(layout));
      assert(layout.panel.x>=0&&layout.panel.y>=0&&layout.panel.bottom<=height);
      await screenshot(`layout-${width}x${height}`);
      await page.locator('.sa-partition-legend [data-category="auditorium"]').tap();
      assert.equal((await layers()).find(layer=>layer.id==='spatial-analysis-selection').features.length,4);
      await chooseMode('physical',0); assert.deepEqual(await layers(),[]);
      await page.getByRole('button',{name:'Collapse Spatial Analysis',exact:true}).click();
      assert((await page.locator('.sa-compact-summary').innerText()).includes('Physical obstruction'));
      await page.getByRole('button',{name:'Expand Spatial Analysis',exact:true}).click();
      await chooseMode('standard',0);
      record(`Responsive interactions ${width}x${height}: donut, touch selection, mode, collapse/expand and map controls`,{layout});
    }

    await page.setViewportSize({width:1440,height:1000});
    await page.getByRole('button',{name:'Close Spatial Analysis',exact:true}).click();
    await page.route('**/rooms-level-02-WGS.geojson',async route=>{const response=await route.fetch();await route.fulfill({response,body:(await response.text())+' '});});
    await page.locator('#spatial-analysis-launch').click(); await ready(1);
    await page.locator('.sa-comparison-details > summary').click();
    await page.locator('.sa-comparison-row[data-floor="2"]').filter({hasText:'checksum mismatch'}).waitFor();
    await page.waitForFunction(()=>document.querySelectorAll('.sa-comparison-row[data-value]').length===7);
    assert.equal(await page.locator('.sa-comparison-row[data-floor="2"]').getAttribute('data-value'),null);
    await page.unroute('**/rooms-level-02-WGS.geojson');
    await page.getByRole('button',{name:'Retry comparison verification',exact:true}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.sa-comparison-row[data-value]').length===8);
    record('Comparison source mismatch withholds only affected value without substituting zero; retry restores eight verified rows');
    assert.deepEqual(errors,[]);
  } catch(error) {
    results.push({name:'Execution failure',status:'failed',error:error.stack});
    await screenshot('remediation-failure'); console.error(error); process.exitCode=1;
  } finally {
    fs.writeFileSync(`${out}/remediation-browser.json`,JSON.stringify({results,errors},null,2)+'\n');
    await browser.close();
  }
})();
