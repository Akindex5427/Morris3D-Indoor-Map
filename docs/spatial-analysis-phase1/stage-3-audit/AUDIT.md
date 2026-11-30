# Stage 3 completion audit — 2026-11-10

**Assessment: Stage 3 is substantially implemented, but is not complete against the original master specification.** The earlier unqualified completion claim was too broad. The validated data pipeline, floor dashboard, core map interactions and production safeguards work, but mandatory comparison and analytical-map capabilities are missing. This audit also reproduced five Stage 3 interaction, presentation or accessibility defects. No implementation was changed to address them.

This is a completion audit, not Stage 4 or Stage 5 implementation. Only audit scripts, evidence and this report were added under `docs/spatial-analysis-phase1/stage-3-audit/`. Tests/builds generated their normal disposable outputs. All **1,040 pre-audit repository files**, including the earlier reports and tests, remain byte-identical. Branch, HEAD and Git configuration remain unchanged.

## 1. Authoritative scope and method

The original five-stage master specification was recovered from the user attachment:

`C:/Users/ChristDNA/.codex/attachments/2f5d520e-f18b-4737-a088-e36a39472daf/Pasted text.txt`

SHA-256: `adf202593ab45eb467e64602b767fd9bac094c3ff41e3960b8ec89c1676599de`.

Its Stage 3 starts at line 433; sections 3.1–3.6 start at lines 441, 476, 508, 524, 539 and 562. The later Stage 3 authorization in attachment `1c4f8b60-8644-4368-94ff-0c759184aa3c/Pasted text.txt` adds explicit source/status safeguards and restricts work to Stage 3. It does not remove the original Stage 3 comparison-chart or map-mode requirements.

The assessment uses source review, hashes, a fresh full test run, a fresh production build, reruns of all 22 saved browser scenarios, targeted new browser observations, screenshots and a focused contrast calculation. Existing browser scripts were evaluated unchanged except for redirecting their output directory, preserving the original completion evidence. No baseline tests or application files were edited. The original Stage 3 `verify.py` was not run because it rewrites the earlier evidence; this audit has a separate read-only checker.

Evidence:

- [Integrity and regression comparison](integrity-and-regression.json)
- [Complete automated test results](full-tests.json) and [readable test inventory](TEST-RESULTS.md)
- [Production build log](build.log)
- [Rerun browser scenarios](browser-validation.json) and [integration scenarios](integration-validation.json)
- [Additional observations](observations.json) and [contrast measurement](contrast.json)
- [Original Stage 3 file manifest](../stage-3/FILES.json), independently hash-checked

## 2. Requirement-by-requirement assessment

| Original requirement | Assessment | Actual implementation and evidence |
| --- | --- | --- |
| Existing application integration; no separate dashboard website | Fully satisfied | `App.jsx` connects the dashboard to existing floor, catalog, selection and map components. |
| §3.1A semi-transparent floating analytics display | Partially satisfied | A translucent detailed panel floats over the map. There is no compact analytical summary retained alongside a collapsed panel. Collapsing leaves only the title and two buttons, while highlighted geometry remains. Floor, coverage, category, verification and warning summary are absent in that state. |
| §3.1B collapsible, expandable, resizable side panel | Fully satisfied | Desktop side overlay, compact bottom sheet, pointer/touch and keyboard resize, collapse/expand and close are implemented and exercised. |
| §3.2 functional horizontal bar chart | Fully satisfied for numerical content and interaction | Uses C categories and area values; chart selection highlights exact source membership. Color consistency is a separate defect below. |
| §3.2 access donut/stacked chart | Fully satisfied for numerical content and interaction | Access view provides bars and an exclusive/shared donut based on D. Unknown/mixed access and shared coverage remain explicit. |
| §3.2 F0–F7 floor comparison chart | **Not satisfied** | There is a floor selector, but no comparison chart. F-All only asks for one floor. Mapped coverage is available on all eight floors and could be compared without inventing gross totals. This chart is explicitly in Stage 3, even though Stage 4 expands comparisons. |
| §3.2 data-quality information and metric cards | Fully satisfied for current available results | Coverage card, valid/source counts, owner-verification count, unresolved issues, invalid geometry and operation-error counts are presented. Unsupported metrics disclose engine reasons. |
| §3.3 chart/category → map | Fully satisfied for implemented selections | Coverage, categories, allocation controls and individual feature selections create a temporary Deck.gl overlay. The coverage and auditorium membership checks pass. |
| §3.3 mapped feature → analytical details | Fully satisfied for selection | Native Deck picking and existing room search populate matching feature details. The spec requires details, not automatic category-chart recoloring. |
| §3.3 shared floor state and category changes | Fully satisfied | Existing floor controls and dashboard selector drive the same state; all eight measured coverage values were checked. |
| §3.3 clear selection / normal visualization | Partially satisfied | Dashboard Clear highlight and Close remove analytical overlays. Clearing existing room search leaves the corresponding analytical detail/highlight stale (D1). |
| §3.3 open/close camera preservation | Fully satisfied in tested paths | Fresh probes show identical camera coordinates/zoom/pitch/bearing across open and close. Category selection also preserves the camera. |
| §3.3 existing selection/routing | Partially satisfied overall | Search, single-floor route, multi-floor timeline, floor switching and correspondence smoke checks pass. Search-clear synchronization is defective. The 18 preexisting test failures still limit broader certification. |
| §3.4 function, access, physical-obstruction and verification map modes | **Not satisfied as the required mode system** | The new layer has one fixed teal fill/outline. No analytical mode selector, status-dependent thematic colors or common analytical-map legend is implemented. Existing Original/Room Function/Uniform controls predate Stage 3 and are not this four-mode Stage 2 analytical system. |
| §3.5 visual integration and restrained transparent surfaces | Fully satisfied in general styling | Reuses application theme tokens, translucent surface, typography and map placement. Palette consistency and contrast defects qualify the legibility/legend requirements. |
| §3.5 consistent legends | Partially satisfied | Labeled legends exist, but seven F1 categories change color between bars and donut allocation (D2). Colors are also indexed by local order rather than stable category identity. |
| §3.5 desktop/tablet/mobile and touch | Partially satisfied | Desktop, 768px tablet, 1024px layout, 390px mobile and 844×390 landscape operate. The 320px layout has internal horizontal overflow (D3). Essential Fit Building control remained reachable in all tested sizes. |
| §3.5 keyboard and accessible contrast | Partially satisfied | Keyboard tabs, native controls, resize, Escape and focus restoration work. Missing ARIA target elements (D4) and sub-threshold dark selected-tab text contrast (D5) remain. No manual screen-reader certification was performed. |
| §3.6 verified/provisional/unavailable/invalid treatment | Fully satisfied for current inputs and tested failure cases | Actual B values are technically VERIFIED; C/D remain PROVISIONAL; A/E/F/F0 model are unavailable. Invalid/zero chart cases and mismatches are withheld. No unsupported gross percentages or fabricated zero areas are shown. |
| Actual Stage 2 results, stable identity, preserved source data | Fully satisfied | Exact artifact/source/geometry checks and preserved manifests verified; no mock totals or historical-FID-only joins found. |
| Local-only activation, no deployment/configuration changes | Fully satisfied | DEV gate and unchanged activation false; production bundle has neither launcher nor artifact-fetch URL; audit artifact omitted from dist. |

The master initially names the feature **Floor Area & Space Analysis**, while the later authorization and implementation use **Spatial Analysis**. This naming difference is recorded, but is not treated as a blocking defect because the subsequent authorization uses the latter name.

Custom SVG/CSS charts are an acceptable implementation choice under the instruction to avoid unnecessary dependencies. Optional ft² conversion is not required for Stage 3. Stage 4 building totals, export/reporting and broader comparison features were not audited as completed Stage 3 requirements and were not implemented.

## 3. Architecture and source-data lineage

`App.jsx` owns panel visibility and derives the analytical floor from existing floor selections. It passes the existing catalog dataset and selected room into `useSpatialAnalysis`. Existing `handleFloorChange` and room-selection handlers provide synchronization. The local flag is `import.meta.env.DEV`.

`useSpatialAnalysis.js` lazily fetches the eight-megabyte Stage 2 artifact, caches its validated result for the page session, fetches current floor bytes and cancels obsolete floor requests. Missing catalog data exposes an error and retry. It holds analytical selection separately from ordinary room selection; that separation causes D1 when ordinary selection is cleared without propagating the clear.

`dashboardData.js` pins the artifact checksum from Stage 2 validation and the calculation manifest from Stage 2 provenance. It checks artifact bytes, schema, stage, activation, manifest equality, calculation version and floor/source roster. Floor binding verifies current source bytes, catalog membership/order/key and exact geometry fingerprints. Rendered Z changes are resolved using an exact horizontal signature; cross-floor and ambiguous matches are rejected. Historical numeric IDs alone are insufficient.

`SpatialAnalysisDashboard.jsx` renders the coverage card, C/D charts, quality/source disclosures, feature inspection and controls. `spatialAnalysisLayers.js` builds temporary copied geometry at existing roof/floor elevations, using a non-pickable overlay. `Map3D.jsx` adds that overlay; `MultiFloorRouteTimeline.jsx` forwards it to its existing map panels and forwards picks. No routing engine or source geometry was replaced.

| Displayed content | Source in Stage 2 artifact |
| --- | --- |
| Mapped Polygon Coverage | `floors[n].metrics.B.value`, status and feature IDs |
| Function category bars | `metrics.C.categories[].area_m2` |
| Access category bars | `metrics.D.categories[].area_m2` |
| Donut allocation | Category `exclusive_area_m2`, `exclusive_allocation.ambiguous_shared_area_m2`, `union_area_m2` |
| Feature area and classification | `features[].measurement`, `classification`, `dimensions` |
| Quality indicators and issues | `quality`, `issues` |
| Method, version and limitations | `method`, `provenance`, `status_definitions`, `limitations` |

Chart normalization and decimal formatting do not recalculate geospatial quantities. No mock values, randomized statistics, hardcoded coverage totals, stored `Shape_Area` measurements or arbitrary physical-access allocations were found in these modules. Palette and panel-size constants are presentation constants.

The artifact remains SHA-256 `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`; calculation version remains `morris-area-engine/v1:sha256:caa1479ccc49a3e3a2483c1841997afb1637729920059ca4623942be77400c3f`. All eight current source hashes match. Stage 2 implementation/supporting-evidence hashes also match; this audit did not rerun the entire offline engine or regenerate its artifacts.

| Floor | Actual mapped coverage, m² | B status | C/D status | Gross/obstruction/net usable |
| --- | ---: | --- | --- | --- |
| F0 | 5,630.92 | VERIFIED | PROVISIONAL | UNAVAILABLE |
| F1 | 5,569.21 | VERIFIED | PROVISIONAL | UNAVAILABLE |
| F2 | 4,335.91 | VERIFIED | PROVISIONAL | UNAVAILABLE |
| F3 | 2,883.86 | VERIFIED | PROVISIONAL | UNAVAILABLE |
| F4 | 2,384.59 | VERIFIED | PROVISIONAL | UNAVAILABLE |
| F5 | 5,697.77 | VERIFIED | PROVISIONAL | UNAVAILABLE |
| F6 | 4,292.27 | VERIFIED | PROVISIONAL | UNAVAILABLE |
| F7 | 4,312.39 | VERIFIED | PROVISIONAL | UNAVAILABLE |

The quantities are horizontal projected grid areas, not certified gross floor areas or survey accuracy. A/E/F retain null values on all floors; F0 model-uncovered area remains unavailable. All floors have zero fully owner-verified features in this artifact, and the dashboard preserves that distinction. Historical F0 evidence is not promoted. Category bars explicitly warn against addition; donut allocation counts the semantic union once and distinguishes unknown/mixed/shared regions. The denominator is semantic coverage, not unverified gross area.

The absence of owner-authoritative gross/usable results is correct evidence gating, not a dashboard defect. It does not explain the absence of a comparison of supported mapped coverage or the entire analytical-mode interface.

## 4. Interaction and preservation evidence

- Fresh saved browser scenarios verified all eight displayed coverage values, F1 coverage membership of 355 features, and the four exact auditorium members; category selections left the camera unchanged.
- A native Deck.gl click selected `/rooms-level-01-WGS.geojson#F1:OBJECTID:239` and updated matching analytical details. Search selected Classroom 0174 and successfully replaced an earlier chart selection.
- Source corruption and artifact corruption removed both results and highlights; retry recovered. Initial catalog failure and a delayed/cancelled floor request also behaved correctly.

Corruption/outage cases used intercepted browser responses only; no source or artifact file was modified.
- Existing floor switching and room search worked. Existing Floor Above and Below Analysis produced a reference result whose content remained unchanged during coverage selection.
- A live Classroom 0174 → University Honors (0181) route retained endpoints/distance through dashboard selection, floor switching and close.
- A fresh multi-floor Classroom 0174 → Room 0362 route produced two map panels. Selecting F1 coverage highlighted 355 source polygons; route text remained unchanged. Closing removed the analytical overlay without removing the route.
- Open/close camera snapshots matched exactly. Temporary-layer tests verified unchanged source geometry/colors and correct floor elevation filtering.

These demonstrate the tested paths. They do **not** certify every route, floor combination or existing feature as defect-free: the original 18 failures remain, and D1 is a new integration problem in ordinary selection clearing.

## 5. Newly identified Stage 3 defects — left unchanged

These defects belong to the introduced dashboard/integration code; none is one of the 18 historical failures. The probes record observations rather than silently changing the original test suite.

| ID | Severity | Reproduction and observed result | Source / evidence |
| --- | --- | --- | --- |
| D1 | Medium | Open analysis; search/select Classroom 0174; press existing Clear search. Ordinary room details disappear, but the analytical detail and teal highlight for F1 OBJECTID 35 remain. | `src/hooks/useSpatialAnalysis.js:41` only updates on a truthy ID; `src/App.jsx:1030` does not clear analytical selection. `observations.json` → `clear_search_sync`; `clear-search.png`. |
| D2 | Medium | On F1 Function, compare a category bar and its exclusive-allocation legend. Laboratory is `rgb(99,121,138)` in the bar and `rgb(182,93,101)` in the donut; seven categories mismatch. | `SpatialAnalysisDashboard.jsx:6`, `:25`, `:40`, `:53` use array index; removing the zero-exclusive Food Service entry shifts colors. `observations.json` → `category_colors`. |
| D3 | Medium | At 320×568, scroll to the donut. Content width is 217px inside a 206px scroll client; chart content requires horizontal scrolling/clips at the right. | Fixed 205px donut plus padding versus constrained compact panel in `SpatialAnalysisDashboard.css:59` and `:103`. `layout-320x568.png`. |
| D4 | Low | With Function active, Access/Quality/Source tabs have `aria-controls` pointing to nonexistent elements. Only the active tabpanel is mounted. | `SpatialAnalysisDashboard.jsx:131` and `:136`; `observations.json` → `tab_control_targets`. Arrow-key switching still works; the relationship metadata is incomplete for assistive technology. |
| D5 | Low | In dark mode, the selected Function tab's 13px text has contrast **4.487405568:1** against its actual composited backing. | `SpatialAnalysisDashboard.css:44`, inherited `src/index.css` dark accent; `contrast.json` records actual computed colors and opaque tab-strip backing. Below the 4.5:1 normal-text threshold; values must not be rounded up. |

D5 uses the normal-text threshold and non-rounding rule documented by [W3C's explanation of WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). This is a focused measurement, not a full WCAG conformance assessment. Missing comparison/map modes are requirement gaps separately from these defects.

## 6. Tests and build

| Fresh audit check | Result |
| --- | --- |
| Full Vitest run | 423 tests: **405 passed, 18 failed, 0 skipped/pending, 0 todo**; process exit 1 |
| Test files | 46: 42 passing files, 4 failing files |
| New Stage 3 tests included in full run | **20 passed**, 0 failed, 0 skipped; 3 files |
| Saved Stage 2 comparison | All **403 prior statuses** and all **18 first-line failure messages** match |
| New automated failures | 0; this does not mean no newly identified UI defects |
| Saved browser scenario reruns | **14 + 8 passed**, no uncaught page errors |
| Additional audit probes | Camera, legend, clear, ARIA, five viewport sizes and multi-floor route observations recorded; defects D1–D4 reproduced |
| Contrast probe | Executed successfully; D5 measured |
| Production build | Exit 0; Vite 5.4.21; 1,037 transformed modules; 17.55-second Vite build duration |
| Production safeguards | No launcher identifier, artifact fetch URL or area-analysis JSON asset in built output |
| Whitespace check | `git diff --check` passed |

Baseline failure distribution remains:

| File | Failures | Retained issue |
| --- | ---: | --- |
| `src/spaceAnalytics/floorSynchronization.test.js` | 6 | Historical F6 identity/migration expectations |
| `src/spaceAnalytics/relationships.test.js` | 1 | Historical/current relationship-set mismatch |
| `src/utils/featureColors.test.js` | 2 | Existing F2/F6 missing fallback colors |
| `src/utils/routeAnchors.test.js` | 9 | Historical exact-name lookups fail before route assertions run |

[TEST-RESULTS.md](TEST-RESULTS.md) lists every test file and exact failure name/message. [full-tests.json](full-tests.json) contains all 423 individual results. No failures were removed, skipped, fixed or reclassified to pass. The saved Stage 2 raw report was verified against its recorded SHA-256 before comparison. Master is not claimed to have been freshly rerun.

The focused component tests primarily use server-rendered markup; the data tests use actual source/artifact bytes, and the two overlay tests use synthetic geometry. They do not test missing features or cover the newly identified edge cases. Successful test execution therefore supports the implemented subset, not specification completeness.

Build warnings remain the existing Vite CJS API deprecation and chunks larger than 500 kB. Current main and Mapbox JavaScript outputs are approximately 1.53 MB and 1.68 MB before compression. These are performance risks, not build errors. No production deployment was performed.

Commands executed:

```text
python docs/spatial-analysis-phase1/stage-3-audit/check.py before
npm test -- --run --silent --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-3-audit/full-tests.json
npm run build
node review/spatial-analysis-server.cjs
node docs/spatial-analysis-phase1/stage-3-audit/run-saved.cjs browser
node docs/spatial-analysis-phase1/stage-3-audit/run-saved.cjs integration
node docs/spatial-analysis-phase1/stage-3-audit/probe.cjs
node docs/spatial-analysis-phase1/stage-3-audit/contrast.cjs
python docs/spatial-analysis-phase1/stage-3-audit/check.py after
git diff --check
```

Browser commands used the existing `PLAYWRIGHT_MODULE=C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright`, installed Chrome, software WebGL and emulated touch. Approved external-sandbox execution was used for Vite/Vitest configuration access. The local QA server was stopped after the audit.

## 7. Responsive and accessible behavior

| Viewport | Observed outcome |
| --- | --- |
| 1440×1000 desktop | Detailed side overlay, mouse/keyboard resize, native map pick, theme switching |
| 768×1024 tablet | Bottom sheet; no document/content horizontal overflow; camera control reachable |
| 1024×768 | Desktop side overlay fits; no horizontal overflow; camera control reachable |
| 390×844 mobile | Bottom sheet, touch collapse/expand/selection/drag resize pass; no horizontal overflow |
| 320×568 mobile | Panel fits viewport but donut content overflows internally; D3 |
| 844×390 landscape | Bottom sheet fits; content scrolls within a 127px-high content region; camera control reachable |

Keyboard controls, focus restoration and visible outlines are present. SVG allocation segments have equivalent labeled keyboard-operable buttons. D4 and D5 prevent a fully satisfied accessibility assessment. Physical devices, screen-reader behavior, browser engines other than Chrome, full 200–400% zoom/reflow, a complete contrast/non-text contrast review and performance budgets remain unverified.

## 8. Exact Stage 3 file changes

**Modified (3):**

```text
src/App.jsx
src/components/Map3D.jsx
src/components/MultiFloorRouteTimeline.jsx
```

**Created (25):**

```text
src/components/SpatialAnalysisDashboard.jsx
src/components/SpatialAnalysisDashboard.css
src/components/SpatialAnalysisDashboard.test.jsx
src/hooks/useSpatialAnalysis.js
src/layers/spatialAnalysisLayers.js
src/layers/spatialAnalysisLayers.test.js
src/spaceAnalytics/dashboardData.js
src/spaceAnalytics/dashboardData.test.js
review/spatial-analysis-browser.cjs
review/spatial-analysis-integration.cjs
review/spatial-analysis-server.cjs
docs/spatial-analysis-phase1/stage-3/FILES.json
docs/spatial-analysis-phase1/stage-3/STAGE-3-REPORT.md
docs/spatial-analysis-phase1/stage-3/browser-validation.json
docs/spatial-analysis-phase1/stage-3/build-validation.json
docs/spatial-analysis-phase1/stage-3/dashboard-access.png
docs/spatial-analysis-phase1/stage-3/dashboard-dark.png
docs/spatial-analysis-phase1/stage-3/dashboard-desktop.png
docs/spatial-analysis-phase1/stage-3/dashboard-map-selection.png
docs/spatial-analysis-phase1/stage-3/dashboard-mobile-touch.png
docs/spatial-analysis-phase1/stage-3/dashboard-mobile.png
docs/spatial-analysis-phase1/stage-3/integration-validation.json
docs/spatial-analysis-phase1/stage-3/pre-stage3-inputs.json
docs/spatial-analysis-phase1/stage-3/validation.json
docs/spatial-analysis-phase1/stage-3/verify.py
```

Ignored Stage 3 outputs also include `.tmp/stage3-dashboard-tests.json`, `.tmp/stage3-regression-tests.json`, generated `dist/` and relocated diagnostic images. The already-modified `package.json` is a Stage 2 change (proj4), not an additional Stage 3 edit. Other uncommitted Stage 1/2 additions remain as they were. The pre-Stage-3 manifest checks 1,015 files; exactly the three declared integration files differ. Of the 173 older protected-file entries, 170 are unchanged and three are the authorized app integration edits. Owner records, sources, routing data, historical tests and Netlify configuration are intact.

This audit's new files are separately listed in [AUDIT-FILES.json](AUDIT-FILES.json). No Stage 3 file or implementation file was modified during the audit.

## 9. Outstanding technical risks and requirements

1. Complete the explicit Stage 3 comparison chart and analytical-map mode system before claiming master-specification completion. Do not move these obligations into Stage 4 solely because that stage also contains comparison work.
2. Complete the compact floating summary behavior and address D1–D5. Add meaningful requirement/edge-case coverage in a separately authorized implementation pass; none was added to the original suite during this audit.
3. Resolve the 18 historical failures separately. Their preservation is a non-regression result, not proof that the affected route and identity assertions work.
4. Continue preserving unresolved evidence: F0 archive/source conflict, F1–F7 provisional owner associations, incomplete floor boundaries, unknown/mixed classifications, incomplete physical-obstruction geometry and F0 model adoption. No dashboard can legitimately fill these gaps with invented totals.
5. Keep shared/exclusive numerical allocation distinct from its contributing-source overlay: selected donut parts highlight whole participating polygons, not exact clipped exclusive/shared boundaries. The current UI discloses this limitation.
6. Complete broader assistive-technology, physical-device, cross-browser, zoom/reflow and performance validation. The full Stage 2 artifact is loaded and parsed in the main browser context; no measured latency/memory budget is established.
7. Preserve local-only activation unless separately authorized. No production readiness claim follows from successful local rendering or build.

## 10. Completion assessment

**Requirements fully satisfied:** Existing-app integration; detailed collapsible/resizable panel; real Stage 2 mapped coverage and function/access graphics; source/version/fingerprint checks; honest current metric status; quality/provenance inspection; core feature selection and floor synchronization; dashboard clear/close and camera preservation; tested routing/correspondence paths; protected-data and local-activation safeguards.

**Requirements partially satisfied:** Hybrid compact-summary/detailed-panel architecture; complete clearing synchronization; consistent visual legends; responsive coverage at narrow widths; accessibility/contrast; comprehensive existing-feature verification.

**Requirements not satisfied:** The §3.2 F0–F7 floor comparison chart and §3.4 four-mode analytical map visualization system with its consistent legend.

**Newly introduced defects:** D1 stale analysis after room-search clear; D2 inconsistent category colors; D3 narrow-mobile internal overflow; D4 missing ARIA control targets; D5 dark selected-tab text contrast below threshold. No fixes were made.

**Outstanding technical risks:** The unchanged 18 failures; limited cross-device/assistive-technology coverage; unmeasured performance; contributing-polygon versus clipped-area interpretation; unresolved owner/boundary/physical-geometry evidence.

**Evidence-based decision:** Do not accept Stage 3 as fully complete against the original five-stage specification yet. It is a working and scientifically cautious floor-analysis implementation with specific missing mandatory capabilities and reproducible UI defects. Addressing those Stage 3 gaps requires a subsequent authorized implementation pass. Stage 4 has not begun.
