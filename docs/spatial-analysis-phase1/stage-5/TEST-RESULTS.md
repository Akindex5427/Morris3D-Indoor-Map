# Stage 5 test results

Baseline: 474 total, 456 pass, 18 fail, zero skip. Final: 474 total: 456 passed, 18 failed, 0 skipped. Focused: 148 pass, 0 fail, 0 skip. No missing, renamed or changed-status unit assertions. Full exit code remains 1 because the original 18 failures remain. Build baseline/final exit 0.

Browser: 107 passed, 0 failed, 0 not verified; 15 integration scenarios are a subset. Baseline 28 and focused 5B 28 are additional runs, excluded from final scenario total. Eight state probes are non-browser checks.

## Exact remaining failures

- `src/spaceAnalytics/floorSynchronization.test.js` — **targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change**: fixture/source-version drift. Same failure mechanism before/after; S5-H01.
- `src/spaceAnalytics/floorSynchronization.test.js` — **targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor**: fixture/source-version drift. Same failure mechanism before/after; S5-H02.
- `src/spaceAnalytics/floorSynchronization.test.js` — **targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints**: fixture/source-version drift. Same failure mechanism before/after; S5-H03.
- `src/spaceAnalytics/floorSynchronization.test.js` — **targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved**: fixture/source-version drift. Same failure mechanism before/after; S5-H04.
- `src/spaceAnalytics/floorSynchronization.test.js` — **targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration**: fixture/source-version drift. Same failure mechanism before/after; S5-H05.
- `src/spaceAnalytics/floorSynchronization.test.js` — **targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone**: fixture/source-version drift. Same failure mechanism before/after; S5-H06.
- `src/spaceAnalytics/relationships.test.js` — **real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update**: fixture/source-version drift. Same failure mechanism before/after; S5-H07.
- `src/utils/featureColors.test.js` — **featureColors restores missing level-6 room colors from the all-floor dataset**: display fallback gap. Same failure mechanism before/after; S5-H08.
- `src/utils/featureColors.test.js` — **featureColors restores missing level-2 display colors from the all-floor dataset**: display fallback gap. Same failure mechanism before/after; S5-H09.
- `src/utils/routeAnchors.test.js` — **room_level_1 routing anchors uses the encoded centerline anchor for University honors**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H10.
- `src/utils/routeAnchors.test.js` — **room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H11.
- `src/utils/routeAnchors.test.js` — **room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H12.
- `src/utils/routeAnchors.test.js` — **room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H13.
- `src/utils/routeAnchors.test.js` — **room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H14.
- `src/utils/routeAnchors.test.js` — **room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H15.
- `src/utils/routeAnchors.test.js` — **inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H16.
- `src/utils/routeAnchors.test.js` — **geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H17.
- `src/utils/routeAnchors.test.js` — **geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles**: obsolete fixture labels; route assertions not reached. Same failure mechanism before/after; S5-H18.

## Final browser scenario ledger

| Suite | Scenario | Result | Evidence |
|---|---|---|---|
| stage4 | Complete mapped coverage sum and all eight comparison values match validated Stage 2 inputs | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Native CSV/JSON downloads preserve displayed values, null unavailable metrics, provisional categories and provenance | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | All F0–F7 comparison buttons update the existing shared application floor state | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Building category selection preserves existing room search, camera and Floor Above/Below Analysis | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Cross-floor C unknown comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Cross-floor D mixed comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Cross-floor D unknown comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Exclusive allocation and shared/ambiguous comparison remain separate from overlapping category unions | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Ordinary floor changes clear stale analytical selection, including when returning to the previous floor | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Unsupported area metrics are null/unavailable; quality counts do not imply complete floor footprints | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Live two-floor routing and timeline survive building comparison floor/category selections | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Responsive building comparison: 320x568, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Responsive building comparison: 390x844, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Responsive building comparison: 768x1024, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Responsive building comparison: 1024x768, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Responsive building comparison: 1440x1000, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Responsive building comparison: 844x390, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Building comparison remains usable in the existing dark theme | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | A real source checksum mismatch excludes F6 and propagates a disclosed partial value to display and export | PASS | review-evidence/final-stage4/browser-validation.json |
| stage4 | Retry verifies the restored source and replaces the partial result with the complete coverage aggregate | PASS | review-evidence/final-stage4/browser-validation.json |
| browser | coverage and category selections highlight exact artifact membership without moving camera | PASS | review-evidence/final-browser/browser-validation.json |
| browser | keyboard tabs, keyboard/pointer resizing and source provenance disclosure | PASS | review-evidence/final-browser/browser-validation.json |
| browser | native map click updates analytical feature details | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F0 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F1 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F2 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F3 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F4 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F5 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F6 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | F7 measured coverage from Stage 2 | PASS | review-evidence/final-browser/browser-validation.json |
| browser | source mismatch withholds measurements and highlights; retry recovers | PASS | review-evidence/final-browser/browser-validation.json |
| browser | 390px responsive layout, vertical keyboard resize, Escape and restored launcher focus | PASS | review-evidence/final-browser/browser-validation.json |
| browser | existing dark theme applies to analytical panel and preserves verified metrics | PASS | review-evidence/final-browser/browser-validation.json |
| integration | keyboard room search and repeated selection replace chart highlight with verified source feature | PASS | review-evidence/final-integration/integration-validation.json |
| integration | existing Floor Above and Below Analysis remains functional and unchanged by dashboard selections | PASS | review-evidence/final-integration/integration-validation.json |
| integration | keyboard donut allocation, shared contributors, unknown/mixed access, empty search and combined-floor state | PASS | review-evidence/final-integration/integration-validation.json |
| integration | live route calculation, floor switching, dashboard selection and close preserve routing state | PASS | review-evidence/final-integration/integration-validation.json |
| integration | loading state and cancelled stale floor response cannot overwrite current analysis | PASS | review-evidence/final-integration/integration-validation.json |
| integration | corrupt analytical artifact withholds all results and retry recovers | PASS | review-evidence/final-integration/integration-validation.json |
| integration | initial catalog network failure has an actionable error and successful retry | PASS | review-evidence/final-integration/integration-validation.json |
| integration | touch collapse, expand, coverage selection and drag resize; essential camera control stays reachable | PASS | review-evidence/final-integration/integration-validation.json |
| remediation | All eight comparison values and VERIFIED labels match Stage 2; all rows simultaneously visible | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Comparison selects a floor through the existing application floor control | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F0 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F0 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F1 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F1 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F2 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F2 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F3 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F3 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F4 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F4 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F5 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F5 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F6 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F6 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F7 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F7 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Physical mode is explicitly UNAVAILABLE and creates no analytical geometry | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F0 verification uses explicit assertion or historical fingerprint evidence; no technical-to-owner promotion | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | F1 verification uses explicit assertion or historical fingerprint evidence; no technical-to-owner promotion | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Collapsed summary retains actual floor, coverage, mode, statuses and warnings | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | D1: room-search clear removes analytical details, selection and all temporary layers | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | D4: all tab targets persist with matching roles, labels and hidden state; keyboard navigation works | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | D5: actual composited dark selected-tab contrast exceeds 4.5:1 | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Responsive interactions 320x568: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Responsive interactions 390x844: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Responsive interactions 768x1024: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Responsive interactions 1024x768: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Responsive interactions 1440x1000: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Responsive interactions 844x390: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation | Comparison source mismatch withholds only affected value without substituting zero; retry restores eight verified rows | PASS | review-evidence/final-remediation/remediation-browser.json |
| remediation-integration | Analytical mode radios support native keyboard navigation | PASS | review-evidence/final-remediation-integration/remediation-integration.json |
| remediation-integration | New thematic layers follow F1/F3 in the existing two-floor route without changing route or camera | PASS | review-evidence/final-remediation-integration/remediation-integration.json |
| remediation-integration | Native map picking through verification theme updates details/compact selection; closing restores map and preserves multi-floor route | PASS | review-evidence/final-remediation-integration/remediation-integration.json |
| independent-browser | B01 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B02 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B03 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B04 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B05 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B06 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B07 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B08 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B09 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B10-404 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B10-503 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B10-abort | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B11 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B12 | PASS | review-evidence/independent-browser/results.json |
| independent-browser | B13 | PASS | review-evidence/independent-browser/results.json |
| supplemental-browser | B14 | PASS | review-evidence/supplemental-browser/results.json |
| supplemental-browser | B15 | PASS | review-evidence/supplemental-browser/results.json |
| 5C-final-qa | Live cross-floor route, selected connector, recalculate and clear | PASS | review-evidence/5C-final-qa/results.json |
| 5C-final-qa | Live cross-floor route, selected connector, recalculate and clear | PASS | review-evidence/5C-final-qa/results.json |
| 5C-final-qa | Reference/candidate, rendered intersection, clear and switch analytical modes | PASS | review-evidence/5C-final-qa/results.json |
| 5C-final-qa | Zoom controls, reset and analytical layer clearing | PASS | review-evidence/5C-final-qa/results.json |
| 5D-qa | Absolute UI latency, repeated open/close, refresh, requests and memory | PASS | review-evidence/5D-qa/results.json |
| 5D-qa | Focus, accessible labels, tabs, keyboard resize, Escape and focus return | PASS | review-evidence/5D-qa/results.json |
| 5D-qa | Narrow viewport, labels, text metrics and theme visual sample | PASS | review-evidence/5D-qa/results.json |
| 5D-qa | Narrow viewport, labels, text metrics and theme visual sample | PASS | review-evidence/5D-qa/results.json |
| cross-browser | firefox | PASS | review-evidence/cross-browser/results.json |
| cross-browser | firefox | PASS | review-evidence/cross-browser/results.json |
| cross-browser | webkit | PASS | review-evidence/cross-browser/results.json |
| cross-browser | webkit | PASS | review-evidence/cross-browser/results.json |
| original-reproduction | Original S4-AR-01 late-source reproduction | PASS | review-evidence/original-reproduction/validation.json |

## Failed and invalid harness attempts

Initial sandbox test startup failed to read Vite configuration; escalation permitted the valid run. The first unrestricted run discovered `.test.*` source backups and produced 764/743/21; it is invalid as an application baseline. Backups retain identical bytes with `.snapshot` extensions; the untouched full suite then reproduced 474/456/18. Both invalid logs are retained. Four supplemental route attempts timed out from a floor filter or closed planner; all four final C scenarios passed after correcting only the QA script. No application defect is inferred from these setup failures.

Coverage limits: Firefox/WebKit are smoke-only; no live screen reader, physical mobile device or multi-hour soak. Refer to INTEGRATION-MATRIX.md and ACCESSIBILITY-AND-PERFORMANCE.md for NOT VERIFIED items.

## Commands

```powershell
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs tests baseline
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs build baseline
$env:PLAYWRIGHT_MODULE='C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs stage4-settled baseline
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs integration-settled baseline
python docs/spatial-analysis-phase1/stage-5/review-evidence/triage.py
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs stage4 5B
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs integration 5B
node docs/spatial-analysis-phase1/stage-5/review-evidence/qa-browser.cjs 5C-final
node docs/spatial-analysis-phase1/stage-5/review-evidence/cross-browser.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/qa-browser.cjs 5D
node docs/spatial-analysis-phase1/stage-5/review-evidence/independent-state.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/export-probe.cjs
powershell -NoProfile -File docs/spatial-analysis-phase1/stage-5/review-evidence/excel-probe.ps1
node docs/spatial-analysis-phase1/stage-5/review-evidence/original-reproduction.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/independent-browser.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/supplemental-browser.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs focused final
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs tests final
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs build final
# Run each browser suite with final output routing:
# run.cjs stage4 final; browser final; integration final;
# remediation final; remediation-integration final
python docs/spatial-analysis-phase1/stage-5/review-evidence/verify-final.py
python docs/spatial-analysis-phase1/stage-5/review-evidence/report.py
```
