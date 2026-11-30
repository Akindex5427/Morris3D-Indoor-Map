// Observational probes only. Do not patch application state, source data or handlers.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const out = 'docs/spatial-analysis-phase1/stage-3-audit';
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const observations = [], errors = [];
  const record = (name, data) => { observations.push({ name, ...data }); console.log(name, JSON.stringify(data)); };
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    window.analysisDecks = () => [...document.querySelectorAll('#deckgl-wrapper')].map(node => {
      let fiber = node[Object.keys(node).find(key => key.startsWith('__reactFiber'))];
      while (fiber) { let hook = fiber.memoizedState; while (hook && typeof hook === 'object') { if (hook.memoizedState?.current?.deck) return hook.memoizedState.current.deck; hook = hook.next; } fiber = fiber.return; }
    }).filter(Boolean);
  });
  const ready = () => page.locator('.sa-coverage').waitFor({ timeout: 60000 });
  const highlights = () => page.evaluate(() => analysisDecks().flatMap(deck => deck.props.layers.flat(Infinity).filter(layer => layer?.id === 'spatial-analysis-selection').flatMap(layer => layer.props.data.features.map(feature => feature.properties.__roomSearchKey))));
  const camera = () => page.evaluate(() => analysisDecks().map(deck => { const v = deck.getViewports()[0]; return [v.longitude, v.latitude, v.zoom, v.pitch, v.bearing]; }));
  try {
    await page.goto('http://127.0.0.1:3004', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => analysisDecks()[0]?.getViewports()[0]?.longitude < -89, null, { timeout: 60000 });
    await page.waitForTimeout(1200);
    const beforeOpen = await camera();
    await page.locator('#spatial-analysis-launch').click(); await ready();
    record('camera_open', { unchanged: JSON.stringify(beforeOpen) === JSON.stringify(await camera()) });
    record('category_colors', await page.evaluate(() => {
      const bars = [...document.querySelectorAll('.sa-bar-row')].map(node => ({ label: node.querySelector('.sa-bar-label > span').textContent, color: getComputedStyle(node.querySelector('.sa-bar-track > span')).backgroundColor }));
      const legend = [...document.querySelectorAll('.sa-partition-legend button')].map(node => ({ label: node.querySelector('span').textContent.split(' · ')[0], color: getComputedStyle(node.querySelector('i')).backgroundColor }));
      return { mismatches: bars.flatMap(bar => { const part = legend.find(part => part.label === bar.label); return part && part.color !== bar.color ? [{ category: bar.label, bar: bar.color, donut: part.color }] : []; }) };
    }));
    record('tab_control_targets', { missing: await page.evaluate(() => [...document.querySelectorAll('.sa-tabs [aria-controls]')].filter(node => !document.getElementById(node.getAttribute('aria-controls'))).map(node => ({ tab: node.textContent, target: node.getAttribute('aria-controls') }))) });
    await page.locator('.sa-bar-row').first().click();
    await page.getByRole('button', { name: 'Collapse Spatial Analysis', exact: true }).click();
    record('collapsed_summary', { text: await page.locator('#spatial-analysis-panel').innerText(), highlighted_count: (await highlights()).length });
    await page.screenshot({ path: `${out}/collapsed-summary.png` });
    await page.getByRole('button', { name: 'Expand Spatial Analysis', exact: true }).click();
    const search = page.getByRole('combobox', { name: 'Search rooms on all floors' });
    await search.fill('0174'); await search.press('ArrowDown'); await search.press('Enter');
    await page.locator('.sa-feature-detail h3').filter({ hasText: 'Classroom 0174' }).waitFor();
    const selected = await highlights();
    await page.getByRole('button', { name: 'Clear search', exact: true }).click();
    await page.waitForTimeout(100);
    record('clear_search_sync', { before: selected, after: await highlights(), dashboard_detail_remains: await page.locator('.sa-feature-detail').count(), ordinary_room_detail_count: await page.getByRole('region', { name: 'Room details' }).count() });
    await page.screenshot({ path: `${out}/clear-search.png` });
    const beforeClose = await camera();
    await page.getByRole('button', { name: 'Close Spatial Analysis', exact: true }).click();
    record('camera_close', { unchanged: JSON.stringify(beforeClose) === JSON.stringify(await camera()), remaining_highlights: (await highlights()).length });
    await page.locator('#spatial-analysis-launch').click(); await ready();
    if (await page.getByRole('button', { name: 'Clear highlight', exact: true }).count()) await page.getByRole('button', { name: 'Clear highlight', exact: true }).click();

    for (const [width, height] of [[768,1024],[1024,768],[390,844],[320,568],[844,390]]) {
      await page.setViewportSize({ width, height }); await page.waitForTimeout(200);
      await page.getByRole('tab', { name: 'Function', exact: true }).click();
      await page.locator('.sa-donut').scrollIntoViewIfNeeded();
      const layout = await page.evaluate(() => {
        const panel = document.querySelector('#spatial-analysis-panel'), scroll = document.querySelector('.sa-scroll'), box = panel.getBoundingClientRect();
        const fit = document.querySelector('.map-fit-building-button'), fb = fit.getBoundingClientRect();
        return { panel: { x:box.x,y:box.y,width:box.width,height:box.height,bottom:box.bottom }, viewport: { width:innerWidth,height:innerHeight },
          document_overflow: document.documentElement.scrollWidth > innerWidth,
          panel_content_overflow: scroll.scrollWidth > scroll.clientWidth,
          scroll_client_width:scroll.clientWidth,scroll_width:scroll.scrollWidth,scroll_height:scroll.clientHeight,
          fit_reachable: document.elementFromPoint(fb.x + fb.width / 2, fb.y + fb.height / 2)?.closest('button') === fit,
          resize_declared:document.querySelector('.sa-resize').getAttribute('aria-valuenow'), compact:panel.classList.contains('sa-compact') };
      });
      record(`layout_${width}x${height}`, layout);
      await page.screenshot({ path: `${out}/layout-${width}x${height}.png` });
    }

    await page.setViewportSize({ width:1440,height:1000 });
    await page.locator('#sa-floor').selectOption('1'); await ready();
    await page.getByRole('button', { name:'Plan Route',exact:true }).click();
    await page.locator('#planner-floor-select').selectOption('');
    await page.getByPlaceholder('Search start room...').fill('0174'); await page.locator('.route-suggestion-body').first().click();
    await page.getByPlaceholder('Search end room...').fill('0362'); await page.locator('.route-suggestion-item-clickable').first().click();
    await page.getByRole('button', { name:'Find Route',exact:true }).click();
    await page.waitForFunction(() => analysisDecks().length >= 2, null, { timeout:60000 });
    const routeBefore = await page.locator('.route-status-grid').innerText();
    await page.locator('#sa-floor').selectOption('1'); await ready();
    await page.locator('.sa-coverage').click();
    record('multi_floor_route', { deck_count: await page.evaluate(() => analysisDecks().length), route_unchanged:routeBefore === await page.locator('.route-status-grid').innerText(), highlighted_count:(await highlights()).length });
    await page.getByRole('button', { name:'Close Spatial Analysis',exact:true }).click();
    record('multi_floor_close', { route_unchanged:routeBefore === await page.locator('.route-status-grid').innerText(), remaining_highlights:(await highlights()).length });
  } catch (error) {
    record('probe_execution_error', { error:error.stack }); await page.screenshot({ path:`${out}/probe-error.png` }); process.exitCode = 1;
  } finally {
    fs.writeFileSync(`${out}/observations.json`, JSON.stringify({ observations, errors }, null, 2) + '\n');
    await browser.close();
  }
})();
