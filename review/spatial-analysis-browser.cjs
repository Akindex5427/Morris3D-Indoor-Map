const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const artifact = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json', 'utf8'));
const out = 'docs/spatial-analysis-phase1/stage-3';
const format = value => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const results = [], errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    window.analysisDecks = () => [...document.querySelectorAll('#deckgl-wrapper')].map(node => {
      let fiber = node[Object.keys(node).find(key => key.startsWith('__reactFiber'))];
      while (fiber) { let hook = fiber.memoizedState; while (hook && typeof hook === 'object') { if (hook.memoizedState?.current?.deck) return hook.memoizedState.current.deck; hook = hook.next; } fiber = fiber.return; }
    }).filter(Boolean);
  });
  const waitReady = async floor => {
    await page.locator('#sa-floor').selectOption(String(floor));
    await page.locator('.sa-coverage').filter({ hasText: format(artifact.floors[floor].metrics.B.value) }).waitFor({ timeout: 45000 });
  };
  const highlightKeys = () => page.evaluate(() => analysisDecks().flatMap(deck => deck.props.layers.flat(Infinity)
    .filter(layer => layer?.id === 'spatial-analysis-selection').flatMap(layer => layer.props.data.features.map(feature => feature.properties.__roomSearchKey))));
  const camera = () => page.evaluate(() => analysisDecks().map(deck => { const v = deck.getViewports()[0]; return [v.longitude,v.latitude,v.zoom,v.pitch,v.bearing]; }));
  try {
    await page.goto('http://127.0.0.1:3004', { waitUntil: 'domcontentloaded' });
    await page.locator('#spatial-analysis-launch').waitFor({ timeout: 60000 });
    await page.waitForFunction(() => analysisDecks()[0]?.getViewports()[0]?.longitude < -89, null, { timeout: 60000 });
    await page.locator('#spatial-analysis-launch').click();
    await waitReady(1);
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `${out}/dashboard-desktop.png` });
    const originalCamera = await camera();
    await page.locator('.sa-coverage').click();
    await page.waitForFunction(() => analysisDecks()[0].props.layers.some(layer => layer?.id === 'spatial-analysis-selection'));
    assert.equal((await highlightKeys()).length, artifact.floors[1].metrics.B.feature_ids.length);
    await page.locator('.sa-bar-row').first().click();
    const expectedCategory = artifact.floors[1].metrics.C.categories[0];
    const expectedKeys = expectedCategory.feature_ids.map(id => artifact.floors[1].features.find(row => row.feature_id === id).catalog_key).sort();
    assert.deepEqual((await highlightKeys()).sort(), expectedKeys);
    assert.deepEqual(await camera(), originalCamera);
    results.push({ case: 'coverage and category selections highlight exact artifact membership without moving camera', category: expectedCategory.category, count: expectedKeys.length });
    await page.getByRole('button', { name: 'Clear highlight', exact: true }).click();
    assert.equal((await highlightKeys()).length, 0);

    const separator = page.getByRole('separator', { name: 'Resize Spatial Analysis' });
    await separator.focus(); const previous = Number(await separator.getAttribute('aria-valuenow'));
    await separator.press('ArrowRight'); assert.equal(Number(await separator.getAttribute('aria-valuenow')), previous + 20);
    const resizeBox = await separator.boundingBox();
    await page.mouse.move(resizeBox.x + 5, resizeBox.y + resizeBox.height / 2); await page.mouse.down(); await page.mouse.move(resizeBox.x + 35, resizeBox.y + resizeBox.height / 2); await page.mouse.up();
    assert(Number(await separator.getAttribute('aria-valuenow')) > previous + 20);
    await page.getByRole('tab', { name: 'Function', exact: true }).focus(); await page.keyboard.press('ArrowRight');
    await page.getByRole('tab', { name: 'Access', exact: true }).getAttribute('aria-selected').then(value => assert.equal(value, 'true'));
    await page.keyboard.press('End'); assert.equal(await page.getByRole('tab', { name: 'Source', exact: true }).getAttribute('aria-selected'), 'true');
    await page.getByText('Checksums & calculation version', { exact: true }).click();
    assert((await page.locator('.sa-provenance').innerText()).includes(artifact.floors[1].provenance.source_sha256));
    results.push({ case: 'keyboard tabs, keyboard/pointer resizing and source provenance disclosure', status: 'passed' });

    // A real Deck pick delivered through the map's native click handler.
    await page.getByRole('button', { name: 'Collapse Spatial Analysis', exact: true }).click();
    const pick = await page.evaluate(() => {
      const deck = analysisDecks()[0], rect = document.querySelector('#deckgl-wrapper').getBoundingClientRect();
      const viewport = deck.getViewports()[0];
      const layer = deck.props.layers.flat(Infinity).find(layer => layer?.props.pickable && layer.props.data?.features?.some(feature => feature.properties.__roomSearchKey));
      // Project source interiors instead of scanning thousands of GPU pixels or
      // accepting a radius-only edge hit that a native pointer click can miss.
      for (const feature of layer.props.data.features) {
        const ring = feature.geometry.type === 'Polygon' ? feature.geometry.coordinates[0] : feature.geometry.coordinates[0][0];
        const center = [0, 1].map(axis => (Math.min(...ring.map(point => point[axis])) + Math.max(...ring.map(point => point[axis]))) / 2);
        const z = (ring[0][2] || 0) + (typeof layer.props.getElevation === 'function' ? layer.props.getElevation(feature) : layer.props.getElevation || 0);
        const [x, y] = viewport.project([...center, z]).map(Math.round);
        if (x < 20 || y < 120 || x > rect.width - 85 || y > rect.height - 50) continue;
        const target = document.elementFromPoint(rect.x + x, rect.y + y);
        if (!target?.closest('#deckgl-wrapper') || target.closest('button, aside, select')) continue;
        const hit = deck.pickObject({ x, y, radius: 0 });
        const key = hit?.object?.properties?.__roomSearchKey;
        if (key && [[-2,0],[2,0],[0,-2],[0,2]].every(([dx,dy]) => deck.pickObject({ x:x+dx, y:y+dy, radius:0 })?.object?.properties?.__roomSearchKey === key)) {
          return { x: rect.x + x, y: rect.y + y, key };
        }
      }
      return null;
    });
    assert(pick, 'A visible mapped feature must be pickable');
    console.log('Native map pick', pick);
    await page.mouse.click(pick.x, pick.y);
    await page.waitForFunction(() => analysisDecks()[0].props.layers.some(layer => layer?.id === 'spatial-analysis-selection'));
    await page.getByRole('button', { name: 'Expand Spatial Analysis', exact: true }).click();
    await page.locator('.sa-feature-detail').waitFor();
    const selectedText = await page.locator('.sa-feature-detail').textContent();
    assert(selectedText.includes(pick.key));
    results.push({ case: 'native map click updates analytical feature details', catalog_key: pick.key });
    await page.screenshot({ path: `${out}/dashboard-map-selection.png` });

    for (let floor = 0; floor < 8; floor++) { await waitReady(floor); results.push({ case: `F${floor} measured coverage from Stage 2`, value: artifact.floors[floor].metrics.B.value }); }
    await page.route('**/rooms-level-02-WGS.geojson', async route => {
      const response = await route.fetch(); await route.fulfill({ response, body: (await response.text()) + ' ' });
    });
    await page.locator('#sa-floor').selectOption('2');
    await page.getByRole('alert').filter({ hasText: 'checksum mismatch' }).waitFor();
    assert.equal(await page.locator('.sa-coverage').count(), 0); assert.equal((await highlightKeys()).length, 0);
    await page.unroute('**/rooms-level-02-WGS.geojson'); await page.getByRole('button', { name: 'Retry verification' }).click(); await waitReady(2);
    results.push({ case: 'source mismatch withholds measurements and highlights; retry recovers', status: 'passed' });

    await page.locator('#sa-title').focus(); await page.keyboard.press('Escape');
    assert.equal(await page.locator('#spatial-analysis-panel').count(), 0);
    await page.waitForFunction(() => document.activeElement.id === 'spatial-analysis-launch');
    await page.locator('#spatial-analysis-launch').click(); await waitReady(1);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    const panelBox = await page.locator('#spatial-analysis-panel').boundingBox();
    assert(panelBox.width <= 390 && panelBox.x >= 0 && panelBox.y >= 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.getByRole('tab', { name: 'Function', exact: true }).click();
    await page.locator('.sa-scroll').evaluate(node => { node.scrollTop = 0; });
    await page.screenshot({ path: `${out}/dashboard-mobile.png` });
    await page.getByRole('separator', { name: 'Resize Spatial Analysis' }).focus(); await page.keyboard.press('ArrowUp');
    assert.equal(await page.getByRole('separator').getAttribute('aria-orientation'), 'horizontal');
    results.push({ case: '390px responsive layout, vertical keyboard resize, Escape and restored launcher focus', status: 'passed' });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.locator('#sa-title').focus(); await page.keyboard.press('d');
    await page.waitForFunction(() => document.body.classList.contains('dark-mode'));
    await page.locator('.sa-scroll').evaluate(node => { node.scrollTop = 0; });
    await page.screenshot({ path: `${out}/dashboard-dark.png` });
    results.push({ case: 'existing dark theme applies to analytical panel and preserves verified metrics', status: 'passed' });
    assert.deepEqual(errors, []);
  } catch (error) {
    results.push({ failure: error.stack }); await page.screenshot({ path: `${out}/dashboard-failure.png` }); throw error;
  } finally {
    fs.writeFileSync(`${out}/browser-validation.json`, JSON.stringify({ results, errors }, null, 2) + '\n');
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
