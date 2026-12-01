const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);

const reportDir = path.resolve('docs/spatial-analysis-phase1/spatial-analysis-runtime-repair');
const screenshotPath = path.join(reportDir, 'transparent-panel-smoke.png');
const sourceFiles = ['rooms-basement-WGS.geojson', 'rooms-level-01-WGS.geojson',
  'rooms-level-02-WGS.geojson', 'rooms-level-03-WGS.geojson', 'rooms-level-04-WGS.geojson',
  'rooms-level-5-WGS.geojson', 'rooms-level-6-WGS.geojson', 'rooms-level-7-WGS.geojson'];
const requests = [];
const pageErrors = [];
const proxy = http.createServer((incoming, outgoing) => {
  const requestPath = incoming.url.startsWith('/preview')
    ? incoming.url.slice('/preview'.length) || '/'
    : incoming.url;
  const upstream = http.request({ hostname: '127.0.0.1', port: 3000, path: requestPath,
    method: incoming.method, headers: { ...incoming.headers, host: '127.0.0.1:3000' } }, response => {
    outgoing.writeHead(response.statusCode, response.headers);
    response.pipe(outgoing);
  });
  upstream.on('error', error => { outgoing.writeHead(502); outgoing.end(error.message); });
  incoming.pipe(upstream);
});

const fail = message => { throw new Error(message); };

(async () => {
  fs.mkdirSync(reportDir, { recursive: true });
  await new Promise(resolve => proxy.listen(0, '127.0.0.1', resolve));
  const port = proxy.address().port;
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1 });
    let artifactFailuresRemaining = 2;
    let artifactRouteHits = 0;
    await page.route(/area-analysis\.json/, route => {
      artifactRouteHits++;
      if (artifactFailuresRemaining > 0) { artifactFailuresRemaining--; return route.abort(); }
      return route.continue();
    });
    const initialSourcesReady = Promise.all(sourceFiles.map(file => page.waitForResponse(
      response => response.url().includes(`/preview/${file}`) && response.ok(), { timeout: 60000 })));
    page.on('request', request => {
      if (/area-analysis\.json|rooms-(?:basement|level|all)/.test(request.url())) requests.push(request.url());
    });
    page.on('pageerror', error => pageErrors.push(error.message));
    await page.goto(`http://127.0.0.1:${port}/preview/`, { waitUntil: 'domcontentloaded' });
    await initialSourcesReady;
    const launch = page.locator('#spatial-analysis-launch');
    await launch.waitFor({ state: 'visible', timeout: 30000 });
    await launch.click();
    await page.locator('#sa-floor').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('#sa-floor').selectOption('0');
    try {
      await page.getByText('Analysis data could not be loaded').waitFor({ state: 'visible', timeout: 10000 });
    } catch (error) {
      const panelText = await page.locator('#spatial-analysis-panel').innerText().catch(() => 'panel missing');
      fail(`Artifact fetch retry setup did not reach its load error (route hits ${artifactRouteHits}): ${panelText}`);
    }
    await page.getByRole('button', { name: 'Retry loading data' }).click();
    await page.waitForFunction(() => {
      const panel = document.querySelector('#spatial-analysis-panel');
      return panel?.querySelector('.sa-data-state') && panel.querySelector('.sa-coverage');
    }, null, { timeout: 60000 });

    const floors = [];
    for (let floor = 0; floor < 8; floor++) {
      await page.locator('#sa-floor').selectOption(String(floor));
      await page.waitForFunction(() => {
        const panel = document.querySelector('#spatial-analysis-panel');
        return panel?.querySelector('.sa-scroll')?.getAttribute('aria-busy') === 'false'
          && panel.querySelector('.sa-data-state') && panel.querySelector('.sa-coverage');
      }, null, { timeout: 60000 });
      floors.push({ floor, value: (await page.locator('.sa-coverage > strong').textContent()).trim() });
    }

    const comparison = page.locator('.sa-comparison-details');
    await comparison.locator('summary').click();
    await page.waitForFunction(() => document.querySelectorAll('.sa-comparison-row[data-value]').length === 8,
      null, { timeout: 60000 });
    await page.locator('.sa-building > summary').click();
    await page.locator('.sa-building-total').waitFor({ state: 'visible', timeout: 15000 });
    const buildingCoverage = await page.locator('.sa-building-total').getAttribute('data-value');
    if (buildingCoverage !== '35106.92340311711') fail(`Mapped coverage changed: ${buildingCoverage}`);

    const modes = [];
    for (const mode of ['functional', 'access', 'verification', 'physical', 'standard']) {
      await page.locator(`input[name="sa-map-mode"][value="${mode}"]`).check();
      const target = mode === 'physical' ? page.locator('.sa-mode-unavailable')
        : mode === 'standard' ? page.locator('.sa-coverage') : page.locator('.sa-map-legend');
      await target.waitFor({ state: 'visible', timeout: 15000 });
      modes.push(mode);
    }
    await page.getByRole('tab', { name: 'Quality' }).click();
    await page.getByText('Evidence before interpretation').waitFor({ state: 'visible' });
    await page.getByRole('tab', { name: 'Source' }).click();
    await page.getByText('Source & measurement').waitFor({ state: 'visible' });

    const allFloorSource = await page.evaluate(async () => {
      const response = await fetch('./rooms-all-WGS-v6.geojson');
      const data = await response.json();
      return { status: response.status, type: data.type, features: data.features.length };
    });
    if (allFloorSource.status !== 200 || allFloorSource.type !== 'FeatureCollection' || !allFloorSource.features) {
      fail(`F-ALL source did not load: ${JSON.stringify(allFloorSource)}`);
    }

    const transparency = await page.locator('#spatial-analysis-panel').evaluate(panel => {
      const selectors = ['.sa-panel', '.sa-header', '.sa-floor-row', '.sa-scroll', '.sa-comparison', '.sa-comparison-row', '.sa-building-total', '.sa-tabs'];
      return Object.fromEntries(selectors.map(selector => {
        const element = selector === '.sa-panel' ? panel : panel.querySelector(selector);
        const style = getComputedStyle(element);
        return [selector, { backgroundColor: style.backgroundColor, backdropFilter: style.backdropFilter }];
      }));
    });
    if (Object.entries(transparency).some(([selector, style]) => style.backgroundColor !== 'rgba(0, 0, 0, 0)')) {
      fail(`A panel surface is not transparent: ${JSON.stringify(transparency)}`);
    }
    await page.getByRole('button', { name: 'Collapse Spatial Analysis' }).click();
    await page.locator('.sa-compact-summary').waitFor({ state: 'visible' });
    await page.getByRole('button', { name: 'Expand Spatial Analysis' }).click();
    await page.locator('#sa-floor').selectOption('0');
    await page.waitForFunction(() => document.querySelector('.sa-data-state') && document.querySelector('.sa-coverage'));
    await page.locator('.sa-building > summary').click();
    await page.locator('.sa-scroll').evaluate(element => { element.scrollTop = 0; });
    await page.screenshot({ path: screenshotPath });

    const requiredRequests = [
      requests.some(url => url.includes('/preview/data/space-analytics/phase1/area-analysis.json')),
      ...sourceFiles.map(file => requests.some(url => url.includes(`/preview/${file}`))),
    ];
    if (requiredRequests.some(ok => !ok)) fail(`Expected mounted-base source requests were missing: ${JSON.stringify(requiredRequests)}`);
    if (pageErrors.length) fail(`Browser runtime errors: ${pageErrors.join('; ')}`);

    console.log(JSON.stringify({
      mountedBase: `/preview/`, floors, comparisonRows: 8, modes,
      buildingCoverage, allFloorSource, transparency, screenshotPath, pageErrors,
      retriedAfterFetchFailure: artifactFailuresRemaining === 0 && artifactRouteHits >= 3,
      artifactRouteHits,
      runtimeDataRequests: [...new Set(requests)],
    }, null, 2));
  } finally {
    await browser.close();
    await new Promise(resolve => proxy.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
