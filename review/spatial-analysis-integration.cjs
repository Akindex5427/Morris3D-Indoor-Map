const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const artifact = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json', 'utf8'));
const out = 'docs/spatial-analysis-phase1/stage-3';
const format = value => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', hasTouch: true });
  const results = [], errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const record = name => { results.push({ case: name, status: 'passed' }); console.log(name); };
  await page.addInitScript(() => {
    window.analysisDecks = () => [...document.querySelectorAll('#deckgl-wrapper')].map(node => {
      let fiber = node[Object.keys(node).find(key => key.startsWith('__reactFiber'))];
      while (fiber) { let hook = fiber.memoizedState; while (hook && typeof hook === 'object') { if (hook.memoizedState?.current?.deck) return hook.memoizedState.current.deck; hook = hook.next; } fiber = fiber.return; }
    }).filter(Boolean);
  });
  const ready = floor => page.locator('.sa-coverage').filter({ hasText: format(artifact.floors[floor].metrics.B.value) }).waitFor({ timeout: 60000 });
  const keys = () => page.evaluate(() => analysisDecks().flatMap(deck => deck.props.layers.flat(Infinity).filter(layer => layer?.id === 'spatial-analysis-selection').flatMap(layer => layer.props.data.features.map(feature => feature.properties.__roomSearchKey))));
  const selectRoom = async () => {
    const search = page.getByRole('combobox', { name: 'Search rooms on all floors' });
    await search.fill('0174'); await search.press('ArrowDown'); await search.press('Enter');
    await page.locator('.sa-feature-detail h3').filter({ hasText: 'Classroom 0174' }).waitFor();
  };
  try {
    await page.goto('http://127.0.0.1:3004', { waitUntil: 'domcontentloaded' });
    await page.locator('#spatial-analysis-launch').click(); await ready(1);
    await selectRoom();
    const roomKey = artifact.floors[1].features.find(row => row.original_name === 'Classroom 0174').catalog_key;
    await page.waitForFunction(key => analysisDecks()[0]?.props.layers.find(layer => layer?.id === 'spatial-analysis-selection')?.props.data.features[0]?.properties.__roomSearchKey === key, roomKey);
    await page.locator('.sa-coverage').click();
    assert((await keys()).length > 1);
    await selectRoom();
    assert.deepEqual(await keys(), [roomKey]);
    record('keyboard room search and repeated selection replace chart highlight with verified source feature');

    await page.getByRole('button', { name: 'Rooms Above & Below', exact: true }).click();
    await page.locator('.correspondence-reference').waitFor({ timeout: 60000 });
    // Native voice discovery updates the panel asynchronously. Capture only
    // after both the native capability and its rendered idle state are ready.
    await page.waitForFunction(() =>
      window.speechSynthesis?.getVoices().some(voice => voice.localService && /^en(?:-|$)/i.test(voice.lang)) &&
      document.querySelector('.analysis-speech-status')?.textContent.includes('Audio starts only when requested'),
    null, { timeout: 60000 });
    assert.equal(await page.getByRole('button', { name: 'Listen to Analysis', exact: true }).isEnabled(), true);
    const correspondenceText = await page.locator('#panel-correspondence').innerText();
    await page.locator('.sa-coverage').click();
    assert.equal(await page.locator('#panel-correspondence').innerText(), correspondenceText);
    await page.getByRole('button', { name: 'Close room correspondence' }).click();
    record('existing Floor Above and Below Analysis remains functional and unchanged by dashboard selections');

    await page.getByRole('tab', { name: 'Function', exact: true }).click();
    await page.locator('.sa-partition-legend button').first().focus(); await page.keyboard.press('Enter');
    assert.equal(await page.locator('.sa-partition-legend button').first().getAttribute('aria-pressed'), 'true');
    assert((await keys()).length > 0);
    await page.locator('.sa-partition-legend button').filter({ hasText: 'Shared / ambiguous' }).click();
    assert((await keys()).length > 0);
    assert((await page.locator('.sa-selection-status').innerText()).includes('not an exact shared boundary'));
    await page.getByRole('tab', { name: 'Access', exact: true }).click();
    assert((await page.locator('.sa-bars').innerText()).includes('Unknown'));
    assert((await page.locator('.sa-bars').innerText()).includes('Mixed access'));
    await page.screenshot({ path: `${out}/dashboard-access.png` });
    await page.locator('.sa-feature-list summary').click();
    await page.locator('#sa-feature-search').fill('no-such-source-feature');
    await page.getByText('No matching source features.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'F-All', exact: true }).click();
    await page.getByText('Choose a floor to analyze', { exact: true }).waitFor();
    assert.equal((await keys()).length, 0);
    await page.locator('#sa-floor').selectOption('1'); await ready(1);
    record('keyboard donut allocation, shared contributors, unknown/mixed access, empty search and combined-floor state');

    await page.getByRole('button', { name: 'Plan Route', exact: true }).click();
    await page.getByPlaceholder('Search start room...').fill('0174'); await page.locator('.route-suggestion-body').first().click();
    await page.getByPlaceholder('Search end room...').fill('0181'); await page.locator('.route-suggestion-item-clickable').first().click();
    await page.getByRole('button', { name: 'Find Route', exact: true }).click();
    await page.waitForFunction(() => analysisDecks()[0]?.props.layers.some(layer => layer?.id === 'route-focus-room-labels'), null, { timeout: 60000 });
    const routeText = await page.locator('.route-status-grid').innerText();
    await page.locator('.sa-coverage').click();
    await page.locator('#sa-floor').selectOption('2'); await ready(2);
    await page.locator('#sa-floor').selectOption('1'); await ready(1);
    assert.equal(await page.locator('.route-status-grid').innerText(), routeText);
    await page.getByRole('button', { name: 'Close Spatial Analysis', exact: true }).click();
    assert.equal((await keys()).length, 0);
    assert.equal(await page.locator('.route-status-grid').innerText(), routeText);
    await page.getByRole('button', { name: 'Clear Route', exact: true }).click();
    record('live route calculation, floor switching, dashboard selection and close preserve routing state');

    await page.locator('#spatial-analysis-launch').click(); await ready(1);
    let releaseSource, sourceIntercepted, sourceHandled;
    const gate = new Promise(resolve => { releaseSource = resolve; });
    const intercepted = new Promise(resolve => { sourceIntercepted = resolve; });
    const handled = new Promise(resolve => { sourceHandled = resolve; });
    await page.route('**/rooms-level-02-WGS.geojson', async route => {
      sourceIntercepted(); await gate;
      try { await route.continue(); } finally { sourceHandled(); }
    });
    await page.locator('#sa-floor').selectOption('2');
    await page.getByText('Verifying floor analysis', { exact: true }).waitFor();
    await intercepted;
    await page.locator('#sa-floor').selectOption('3'); await ready(3);
    releaseSource(); await handled; await page.unroute('**/rooms-level-02-WGS.geojson');
    await ready(3); assert.equal(await page.locator('#sa-floor').inputValue(), '3');
    record('loading state and cancelled stale floor response cannot overwrite current analysis');

    await page.route('**/data/space-analytics/phase1/area-analysis.json', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    await page.reload({ waitUntil: 'domcontentloaded' }); await page.locator('#spatial-analysis-launch').click();
    await page.getByRole('alert').filter({ hasText: 'artifact checksum mismatch' }).waitFor();
    assert.equal(await page.locator('.sa-coverage').count(), 0); assert.equal((await keys()).length, 0);
    await page.unroute('**/data/space-analytics/phase1/area-analysis.json');
    await page.getByRole('button', { name: 'Retry verification' }).click(); await ready(1);
    record('corrupt analytical artifact withholds all results and retry recovers');

    await page.route('**/rooms-level-01-WGS.geojson', route => route.fulfill({ status: 503, body: 'QA source outage' }));
    await page.reload({ waitUntil: 'domcontentloaded' }); await page.locator('#spatial-analysis-launch').click();
    await page.getByRole('alert').filter({ hasText: 'Unable to load F1 rooms' }).waitFor();
    await page.unroute('**/rooms-level-01-WGS.geojson'); await page.getByRole('button', { name: 'Retry verification' }).click(); await ready(1);
    record('initial catalog network failure has an actionable error and successful retry');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'Collapse Spatial Analysis', exact: true }).tap();
    await page.getByRole('button', { name: 'Expand Spatial Analysis', exact: true }).tap();
    await page.locator('.sa-coverage').tap();
    assert((await keys()).length > 0);
    const separator = page.getByRole('separator', { name: 'Resize Spatial Analysis' });
    const box = await separator.boundingBox(), previous = Number(await separator.getAttribute('aria-valuenow'));
    const cdp = await page.context().newCDPSession(page);
    const touch = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [touch] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ ...touch, y: touch.y - 60 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    assert(Number(await separator.getAttribute('aria-valuenow')) > previous);
    await page.locator('.sa-scroll').evaluate(node => { node.scrollTop = 0; });
    await page.screenshot({ path: `${out}/dashboard-mobile-touch.png` });
    const control = await page.getByRole('button', { name: 'Fit building / Reset view', exact: true }).boundingBox();
    assert(await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest('button[aria-label="Fit building / Reset view"]'), { x: control.x + control.width / 2, y: control.y + control.height / 2 }));
    record('touch collapse, expand, coverage selection and drag resize; essential camera control stays reachable');
    assert.deepEqual(errors, []);
  } catch (error) {
    results.push({ failure: error.stack }); await page.screenshot({ path: `${out}/integration-failure.png` }); throw error;
  } finally {
    fs.writeFileSync(`${out}/integration-validation.json`, JSON.stringify({ results, errors }, null, 2) + '\n');
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
