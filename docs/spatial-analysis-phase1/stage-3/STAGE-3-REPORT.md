# Stage 3 implementation report

Stage 3 is complete on `feature/spatial-analysis-phase1`, with work retained uncommitted at HEAD `6e68f42de4ec8f1ec02316af25d6478d68e309b6`. The existing application now has a working local Spatial Analysis dashboard. **20 dashboard tests and 22 browser scenarios pass. The full suite has 405 passes and the same 18 established failures, with zero additional regressions. The production build succeeds.** No merge, push, deployment, Netlify change, Stage 4 work or Stage 5 work was performed.

## Open and use the dashboard

From the repository, run `npm run dev` and open Vite's printed local URL (normally `http://localhost:3000`). Click **Spatial Analysis** in the application header. The QA server used port 3004 and is separate from the normal development command.

1. Choose F0–F7 in **Analyzing**, or use the existing floor buttons. The panel and map share the existing floor state. F-All presents a choose-one-floor state without inventing a combined total.
2. Select **Mapped Polygon Coverage**, a category bar, a donut segment or its labeled allocation button to highlight contributing source polygons in teal. **Clear highlight** removes the temporary overlay. Chart selections preserve the camera and routing state.
3. Select a mapped polygon, use existing room search, or expand **Inspect mapped features**. The selected feature's measured area, function/access status and source evidence appear in the panel. Repeated selection of the same feature replaces a prior chart selection correctly. Details scroll into view when a feature is selected.
4. Switch between **Function**, **Access**, **Quality** and **Source**. Expand **Other area metrics · evidence required** to read why unsupported metrics are unavailable. The Source view exposes source/register checksums, calculation version, measurement CRS, method, status definitions and limitations.
5. Collapse with the minus button, expand with plus, and drag the panel's right edge to resize on desktop. On narrow screens, drag its top edge to resize vertically. Focus the resize separator and use arrow keys for the same operation. Tabs support Left/Right/Home/End; native buttons, selects, search and disclosures support keyboard interaction. Escape closes the panel and restores launcher focus.

The overlay uses the application's translucent surfaces and theme, with scoped darker secondary text for legibility. Compact layouts leave the camera controls reachable. It has loading, empty search, combined-floor, unavailable and recoverable error states. Selection is nonmodal: map controls remain usable.

## Local availability and production activation

The launcher, enabled analytics hook and panel are gated by `import.meta.env.DEV`. Local Vite reads the original Stage 2 artifact at `/data/space-analytics/phase1/area-analysis.json` only when the panel opens. No copied analytical dataset or new public endpoint is created. Both the existing production pointer and Stage 2 artifact retain `production_activation: false`.

The production build contains neither the launcher identifier nor the artifact-fetch URL, and `dist/` contains no `area-analysis` audit asset. Thus local availability does not activate production analytics or publish the eight-megabyte audit artifact. See [build-validation.json](build-validation.json) and the independently checked output hashes in [validation.json](validation.json).

## Data origin and evidence gates

Every displayed area and count comes from the unchanged Stage 2 `area-analysis.json`: metric B for mapped coverage; C/D category, exclusive/shared and semantic-union results; feature measurement records; and the floor quality records. The dashboard does no new geometry or area computation. Chart scaling, area formatting and an allocation-conservation check are presentation operations. No hardcoded analytical totals, mock data, owner decisions or occupancy ratios were added.

The current artifact SHA-256 is `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`. The calculation version is `morris-area-engine/v1:sha256:caa1479ccc49a3e3a2483c1841997afb1637729920059ca4623942be77400c3f`.

| Floor | Mapped Polygon Coverage, displayed m² | Technical status |
| --- | ---: | --- |
| F0 | 5,630.92 | VERIFIED |
| F1 | 5,569.21 | VERIFIED |
| F2 | 4,335.91 | VERIFIED |
| F3 | 2,883.86 | VERIFIED |
| F4 | 2,384.59 | VERIFIED |
| F5 | 5,697.77 | VERIFIED |
| F6 | 4,292.27 | VERIFIED |
| F7 | 4,312.39 | VERIFIED |

These are horizontal UTM zone 16N grid areas, not survey certification or gross floor areas. Full-precision values and current source hashes are recorded in [validation.json](validation.json); the browser checked each displayed value against the artifact.

Functional and access results remain **PROVISIONAL**. Category bars show internally dissolved, non-additive category coverage. Unknown and mixed access remain explicit. The donut uses the Stage 2 exclusive/shared partition of mapped semantic coverage, excluding candidate footprint features; it does not represent percentages of an established gross floor area. Unknown classifications are retained rather than allocated to known categories. Zero, unavailable, invalid or non-conserved partitions do not produce a misleading donut.

Gross floor area, physical obstruction area, net usable/walkable area and F0 model-uncovered area remain **UNAVAILABLE**, with the engine's reasons accessible. Technical verification, provisional classification and owner authority are displayed separately. Feature details expose dimension-specific verification states and assertion references. The artifact's zero fully owner-verified features is preserved; historical F0 owner meanings remain separate from current-source classification authority.

Before results are shown, the loader checks the exact artifact checksum against Stage 2 validation, schema/stage/activation, complete manifest equality, calculation versions and floor/source roster. It then fetches current source bytes without caching and checks their SHA-256. Each map catalog row must match the artifact membership, catalog key, exact source geometry and Stage 1/2 geometry fingerprint. Source or version failures withhold measurements and highlights. Retry reloads verification; a missing catalog has a recoverable error instead of an indefinite spinner. Cancelled requests cannot replace a newer floor result.

## Bidirectional map integration

Dashboard selections resolve Stage 2 feature IDs to the verified map catalog. `spatialAnalysisLayers.js` constructs a separate, non-pickable Deck.gl overlay at the existing floor/roof elevation. It copies geometry for display; it does not recolor or edit source features, replace ordinary map picking, or change route data. Clearing or closing removes the overlay.

Native map clicks and existing search selections update analytical feature details. Rendered Z adjustments are bridged through an exact horizontal footprint signature after source binding. An explicit catalog key must resolve to the same footprint; keyless combined-export objects require an unambiguous footprint on the active verified floor. Identical XY on another floor and ambiguous matches are rejected. Historical FIDs alone never establish identity, including the F0 current-FID-96/predecessor-FID-97 case.

The native browser pick selected `/rooms-level-01-WGS.geojson#F1:OBJECTID:239` and verified the matching analytical detail. The coverage overlay matched all 355 F1 source members; the auditorium selection matched the four artifact members exactly, without moving the camera. Search selected Classroom 0174 by verified catalog identity and successfully reselected it after a coverage selection. Existing Floor Above and Below Analysis and a live F1 route remained functional through dashboard actions.

The multi-floor timeline passes the same overlay into its map panels and forwards map selections without modifying route state. Overlay elevation and floor filtering are unit tested; comprehensive multi-floor/device interaction certification remains a later QA item.

## Validation

| Check | Result |
| --- | --- |
| Dashboard data, component and overlay tests | 20 passed, 0 failed; 3 files |
| Full regression | 405 passed, 18 failed, 0 pending; 46 files |
| Stage 2 baseline comparison | All 403 prior test statuses and the 18 failure messages unchanged |
| Additional regressions | 0 |
| Desktop/mobile browser cases | 14 passed; no uncaught page errors |
| Integration/error/touch cases | 8 passed; no uncaught page errors |
| Production build | Exit 0; 1,037 modules; existing CJS/large-chunk warnings |
| Source and prior-artifact integrity | Passed |
| `git diff --check` | Passed |

The 18 retained failures are six in `floorSynchronization.test.js`, one in `relationships.test.js`, two in `featureColors.test.js`, and nine in `routeAnchors.test.js`. No existing test was edited, skipped or repaired. Full regression still exits 1 because of these established failures; it is not a green suite. Exact names and first-line messages appear in [validation.json](validation.json), compared against the SHA-256-verified saved Stage 2 raw run.

The 20 focused tests exercise all eight current-source bindings, exact artifact preservation, checksum/calculation-version/source/catalog rejection, stable rendered identity, cross-floor and ambiguous-match rejection, category/shared membership, partition and zero-denominator handling, explicit UI states, per-feature evidence and nonmutating elevated overlays.

Browser checks cover actual chart-to-Deck membership, a native map click, repeated search selection, all floor values, source corruption/retry, artifact corruption/retry, failed initial catalog/retry, loading/cancelled requests, empty searches, F-All, keyboard tabs and allocation buttons, pointer/keyboard resizing, Escape/focus restoration, compact overflow, touch tapping/dragging, camera-control reachability, existing room correspondence, live route preservation and dark theme. These are automated Chrome checks with software WebGL and emulated touch, not manual screen-reader or physical-device certification.

The resumed work corrected a radius-only map-picking test that could choose a pixel outside the polygon's native click hit and awaited scheduled focus restoration. A first overlap-worker visit caused Vite to optimize existing dependencies and reload the development page; the completed check ran after this normal development warmup. Neither issue was addressed by altering the historical tests or source geometry.

Reproduction commands (run from the repository):

```text
npm test -- --run src/spaceAnalytics/dashboardData.test.js src/components/SpatialAnalysisDashboard.test.jsx src/layers/spatialAnalysisLayers.test.js --reporter=json --outputFile=.tmp/stage3-dashboard-tests.json
npm test -- --run --silent --reporter=json --outputFile=.tmp/stage3-regression-tests.json
npm run build
node review/spatial-analysis-server.cjs
node review/spatial-analysis-browser.cjs
node review/spatial-analysis-integration.cjs
python docs/spatial-analysis-phase1/stage-3/verify.py
git diff --check
```

The browser scripts use `PLAYWRIGHT_MODULE` if Playwright is not installed in the checkout. This run used the existing cached Playwright at `C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright`, with installed Chrome, Node v22.18.0 and unchanged baseline dependency versions. Vite/Vitest required approved execution outside the filesystem sandbox because esbuild could not read its configuration there. No dependency or configuration changes were made to bypass that restriction.

## Exact Stage 3 files

Modified preexisting files:

```text
src/App.jsx
src/components/Map3D.jsx
src/components/MultiFloorRouteTimeline.jsx
```

Created implementation and test files, including work recovered from the interrupted session:

```text
src/components/SpatialAnalysisDashboard.jsx
src/components/SpatialAnalysisDashboard.css
src/components/SpatialAnalysisDashboard.test.jsx
src/hooks/useSpatialAnalysis.js
src/layers/spatialAnalysisLayers.js
src/layers/spatialAnalysisLayers.test.js
src/spaceAnalytics/dashboardData.js
src/spaceAnalytics/dashboardData.test.js
review/spatial-analysis-server.cjs
review/spatial-analysis-browser.cjs
review/spatial-analysis-integration.cjs
```

Created report/evidence files:

```text
docs/spatial-analysis-phase1/stage-3/pre-stage3-inputs.json
docs/spatial-analysis-phase1/stage-3/browser-validation.json
docs/spatial-analysis-phase1/stage-3/integration-validation.json
docs/spatial-analysis-phase1/stage-3/build-validation.json
docs/spatial-analysis-phase1/stage-3/validation.json
docs/spatial-analysis-phase1/stage-3/verify.py
docs/spatial-analysis-phase1/stage-3/STAGE-3-REPORT.md
docs/spatial-analysis-phase1/stage-3/FILES.json
docs/spatial-analysis-phase1/stage-3/dashboard-desktop.png
docs/spatial-analysis-phase1/stage-3/dashboard-map-selection.png
docs/spatial-analysis-phase1/stage-3/dashboard-mobile.png
docs/spatial-analysis-phase1/stage-3/dashboard-access.png
docs/spatial-analysis-phase1/stage-3/dashboard-mobile-touch.png
docs/spatial-analysis-phase1/stage-3/dashboard-dark.png
```

[FILES.json](FILES.json) records the exact final inventory and SHA-256 values (excluding its own hash). Ignored `.tmp/stage3-dashboard-tests.json`, `.tmp/stage3-regression-tests.json` and `dist/` contain raw test/build output. Earlier Stage 1/2 uncommitted additions and the Stage 2 `package.json` change remain present; they are not Stage 3 edits. Superseded failure screenshots from QA attempts were removed from the final evidence folder.

## Protected data and remaining work

The pre-Stage-3 manifest covers **1,015 files**. Only the three declared app integration files changed. Of the **173 files in the Stage 1 protection list**, 170 remain byte-identical; the other three are those explicitly authorized runtime integration files. All original owner registers, source GeoJSON, routing data, prior tests, Stage 1/2 code and artifacts, production pointer and Netlify configuration remain byte-identical. The eight source hashes still match the Stage 2 measurements. Existing floor switching, search, 3D rendering, routing and Floor Above and Below Analysis are preserved within the validation limits above.

Unresolved items carried forward for separately authorized Stage 4/5 work:

- Recover or explicitly adopt the reviewed owner-source versions: F0's missing archive/checksum conflict and F1–F7's provisional source associations remain unresolved. Preserve the F0 historical identity distinctions and 42 historical meanings.
- Establish complete floor boundaries and scoped owner adoption before gross-area results or gross-denominator comparisons. Passing containment of a candidate footprint is not proof of completeness.
- Resolve incomplete/mixed classification membership and representation, including undigitized F1 subareas, F3 groupings, F4 Help Desk 7 scope, F6 stair grouping, shelves/aisles and ambiguous structural/stair/elevator components. Do not infer geometry splits or access fractions.
- Obtain complete physical obstruction and usable-area evidence, and current-source F0 model-rule adoption, before enabling those metrics or walkability claims.
- Keep overlapping coverage, exclusive/shared allocation and unknown/mixed categories distinct in any later comparison or export work.
- Repair the 18 historical test failures in a separately authorized task before clean production acceptance.
- Extend QA to physical touch devices, multiple browsers, manual assistive technology, detailed performance budgets and the full multi-floor timeline interaction matrix. Shared/exclusive dashboard selections currently highlight contributing source polygons, not clipped allocation boundaries; the UI states that limitation.
- Decide any production activation, release, deployment and later-stage features only under explicit authorization. No Stage 4 or Stage 5 implementation has begun.
