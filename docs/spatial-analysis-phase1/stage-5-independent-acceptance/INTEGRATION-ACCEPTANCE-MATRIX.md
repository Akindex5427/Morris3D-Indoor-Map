# Independent integration acceptance ledger

32 independent scenario groups pass: 12 source-state, 15 UI/integration, four cross-engine smoke and one performance group. The resumed WebKit mobile check is an additional passing repetition. Supporting replays contribute 77 distinct existing scenarios, 105 passing executions including 28 repeated voice-harness scenarios. Counts are not directly comparable to the implementer's 107 differently grouped browser scenarios. Earlier incomplete/failed attempts are retained and not counted as passing complete suites.

The ledger includes actual assertions and evidence paths. Independent geometry/routing probes add eight current-ID checks outside browser counts in route-investigation.json. Independent positive/absent above/below results are in overlap-reference-probes.json; rendered selected overlap is checked by UI-selection-overlap. Current live routes do not mark the nine historical route tests PASS. F10–F12 remain inconclusive. Firefox/WebKit cover smoke behavior, not full parity; live screen readers and physical mobile devices are NOT VERIFIED.

| Group | Scenario | Actual assertion | Result | Evidence |
|---|---|---|---|---|
| runtime | R01 | Eight genuine sources produce COMPLETE with correct memberships and full-precision native exports | PASS | review-evidence/runtime-final/results.json |
| runtime | R02 | Pending F6 withholds old proof and prevents native downloads | PASS | review-evidence/runtime-final/results.json |
| runtime | R03 | Wrong F6 bytes produce PARTIAL; no stale COMPLETE DOM commit observed after floor transition | PASS | review-evidence/runtime-final/results.json |
| runtime | R04 | Navigate directly to a different floor; invalid F6 contribution remains excluded | PASS | review-evidence/runtime-final/results.json |
| runtime | R05 | All-floor view retains current partial membership | PASS | review-evidence/runtime-final/results.json |
| runtime | R06 | Fresh genuine F6 verification restores COMPLETE | PASS | review-evidence/runtime-final/results.json |
| runtime | R07 | Older delayed success cannot repair newer failed proof | PASS | review-evidence/runtime-final/results.json |
| runtime | R08 | Older delayed failure cannot replace newer success | PASS | review-evidence/runtime-final/results.json |
| runtime | R09-404 | Transport failure excludes only failed F6 and preserves current native export state | PASS | review-evidence/runtime-final/results.json |
| runtime | R09-503 | Transport failure excludes only failed F6 and preserves current native export state | PASS | review-evidence/runtime-final/results.json |
| runtime | R09-abort | Transport failure excludes only failed F6 and preserves current native export state | PASS | review-evidence/runtime-final/results.json |
| runtime | R10 | Zero valid sources produce UNAVAILABLE/null in both formats, never zero | PASS | review-evidence/runtime-final/results.json |
| integration | UI-floor-7 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-floor-0 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-floor-6 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-floor-2 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-floor-5 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-floor-3 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-floor-4 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-floor-1 | Correct floor area and exact thematic membership via alternating dashboard and comparison controls | PASS | review-evidence/ui/results.json |
| integration | UI-modes | Access/Verification have labeled provenance; Physical has no fabricated analytical geometry; F-All is explicit | PASS | review-evidence/ui/results.json |
| integration | UI-selection-overlap | Search selects authenticated source; above/below candidate and rendered overlap survive mode change; clear removes selection | PASS | review-evidence/ui/results.json |
| integration | UI-route-shortest | Source-named endpoints, requested connector, floor/mode preservation, recalculation and clear | PASS | review-evidence/ui/results.json |
| integration | UI-route-stairs_first | Source-named endpoints, requested connector, floor/mode preservation, recalculation and clear | PASS | review-evidence/ui/results.json |
| integration | UI-route-elevator_first | Source-named endpoints, requested connector, floor/mode preservation, recalculation and clear | PASS | review-evidence/ui/results.json |
| integration | UI-keyboard | Native tabs/radios, visible focus, keyboard resize, Escape and focus restoration | PASS | review-evidence/ui/results.json |
| integration | UI-camera-touch | Zoom/reset, mobile tap collapse/expand and labeled controls in both themes | PASS | review-evidence/ui/results.json |
| engine smoke | firefox-1440 | Activation, total, F6, keyboard tab and visual sample only. | PASS | review-evidence/ui/engines.json |
| engine smoke | firefox-390 | Activation, total, F6, keyboard tab and visual sample only. | PASS | review-evidence/ui/engines.json |
| engine smoke | webkit-1440 | Activation, complete total, F6, keyboard tab and screenshot. Separate browser per sample. No full parity claim. | PASS | review-evidence/resume-engines.json |
| engine smoke | webkit-390 | Activation, complete total, F6, keyboard tab and screenshot. Separate browser per sample. No full parity claim. | PASS | review-evidence/resume-engines.json |
| performance | 30-cycle/performance | Activation, floor/mode switches, aggregation disclosure, native exports, thirty panel cycles and refresh complete; absolute timings recorded | PASS | performance.json |
| supporting replay | stage4-2-1 | Complete mapped coverage sum and all eight comparison values match validated Stage 2 inputs | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-2 | Native CSV/JSON downloads preserve displayed values, null unavailable metrics, provisional categories and provenance | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-3 | All F0–F7 comparison buttons update the existing shared application floor state | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-4 | Building category selection preserves existing room search, camera and Floor Above/Below Analysis | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-5 | Cross-floor C unknown comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-6 | Cross-floor D mixed comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-7 | Cross-floor D unknown comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-8 | Exclusive allocation and shared/ambiguous comparison remain separate from overlapping category unions | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-9 | Ordinary floor changes clear stale analytical selection, including when returning to the previous floor | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-10 | Unsupported area metrics are null/unavailable; quality counts do not imply complete floor footprints | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-11 | Live two-floor routing and timeline survive building comparison floor/category selections | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-12 | Responsive building comparison: 320x568, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-13 | Responsive building comparison: 390x844, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-14 | Responsive building comparison: 768x1024, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-15 | Responsive building comparison: 1024x768, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-16 | Responsive building comparison: 1440x1000, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-17 | Responsive building comparison: 844x390, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-18 | Building comparison remains usable in the existing dark theme | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-19 | A real source checksum mismatch excludes F6 and propagates a disclosed partial value to display and export | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-2-20 | Retry verifies the restored source and replaces the partial result with the complete coverage aggregate | PASS | review-evidence/replay-stage4-2/browser-validation.json |
| supporting replay | stage4-3-1 | Complete mapped coverage sum and all eight comparison values match validated Stage 2 inputs | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-2 | Native CSV/JSON downloads preserve displayed values, null unavailable metrics, provisional categories and provenance | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-3 | All F0–F7 comparison buttons update the existing shared application floor state | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-4 | Building category selection preserves existing room search, camera and Floor Above/Below Analysis | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-5 | Cross-floor C unknown comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-6 | Cross-floor D mixed comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-7 | Cross-floor D unknown comparisons highlight exact source membership, including proven absent categories | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-8 | Exclusive allocation and shared/ambiguous comparison remain separate from overlapping category unions | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-9 | Ordinary floor changes clear stale analytical selection, including when returning to the previous floor | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-10 | Unsupported area metrics are null/unavailable; quality counts do not imply complete floor footprints | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-11 | Live two-floor routing and timeline survive building comparison floor/category selections | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-12 | Responsive building comparison: 320x568, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-13 | Responsive building comparison: 390x844, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-14 | Responsive building comparison: 768x1024, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-15 | Responsive building comparison: 1024x768, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-16 | Responsive building comparison: 1440x1000, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-17 | Responsive building comparison: 844x390, touch selection, keyboard focus, collapse/expand and reachable map control | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-18 | Building comparison remains usable in the existing dark theme | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-19 | A real source checksum mismatch excludes F6 and propagates a disclosed partial value to display and export | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | stage4-3-20 | Retry verifies the restored source and replaces the partial result with the complete coverage aggregate | PASS | review-evidence/replay-stage4-3/browser-validation.json |
| supporting replay | integration-1-1 | {'case': 'keyboard room search and repeated selection replace chart highlight with verified source feature', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-1-2 | {'case': 'existing Floor Above and Below Analysis remains functional and unchanged by dashboard selections', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-1-3 | {'case': 'keyboard donut allocation, shared contributors, unknown/mixed access, empty search and combined-floor state', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-1-4 | {'case': 'live route calculation, floor switching, dashboard selection and close preserve routing state', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-1-5 | {'case': 'loading state and cancelled stale floor response cannot overwrite current analysis', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-1-6 | {'case': 'corrupt analytical artifact withholds all results and retry recovers', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-1-7 | {'case': 'initial catalog network failure has an actionable error and successful retry', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-1-8 | {'case': 'touch collapse, expand, coverage selection and drag resize; essential camera control stays reachable', 'status': 'passed'} | PASS | review-evidence/replay-integration-1/integration-validation.json |
| supporting replay | integration-2-1 | {'case': 'keyboard room search and repeated selection replace chart highlight with verified source feature', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | integration-2-2 | {'case': 'existing Floor Above and Below Analysis remains functional and unchanged by dashboard selections', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | integration-2-3 | {'case': 'keyboard donut allocation, shared contributors, unknown/mixed access, empty search and combined-floor state', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | integration-2-4 | {'case': 'live route calculation, floor switching, dashboard selection and close preserve routing state', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | integration-2-5 | {'case': 'loading state and cancelled stale floor response cannot overwrite current analysis', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | integration-2-6 | {'case': 'corrupt analytical artifact withholds all results and retry recovers', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | integration-2-7 | {'case': 'initial catalog network failure has an actionable error and successful retry', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | integration-2-8 | {'case': 'touch collapse, expand, coverage selection and drag resize; essential camera control stays reachable', 'status': 'passed'} | PASS | review-evidence/replay-integration-2/integration-validation.json |
| supporting replay | dashboard-1-1 | {'case': 'coverage and category selections highlight exact artifact membership without moving camera', 'category': 'auditorium', 'count': 4} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-2 | {'case': 'keyboard tabs, keyboard/pointer resizing and source provenance disclosure', 'status': 'passed'} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-3 | {'case': 'native map click updates analytical feature details', 'catalog_key': '/rooms-level-01-WGS.geojson#F1:OBJECTID:239'} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-4 | {'case': 'F0 measured coverage from Stage 2', 'value': 5630.92474451664} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-5 | {'case': 'F1 measured coverage from Stage 2', 'value': 5569.212031039911} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-6 | {'case': 'F2 measured coverage from Stage 2', 'value': 4335.906537076231} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-7 | {'case': 'F3 measured coverage from Stage 2', 'value': 2883.862927776302} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-8 | {'case': 'F4 measured coverage from Stage 2', 'value': 2384.5888022828735} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-9 | {'case': 'F5 measured coverage from Stage 2', 'value': 5697.771013230615} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-10 | {'case': 'F6 measured coverage from Stage 2', 'value': 4292.269770203395} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-11 | {'case': 'F7 measured coverage from Stage 2', 'value': 4312.387576991141} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-12 | {'case': 'source mismatch withholds measurements and highlights; retry recovers', 'status': 'passed'} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-13 | {'case': '390px responsive layout, vertical keyboard resize, Escape and restored launcher focus', 'status': 'passed'} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | dashboard-1-14 | {'case': 'existing dark theme applies to analytical panel and preserves verified metrics', 'status': 'passed'} | PASS | review-evidence/replay-dashboard-1/browser-validation.json |
| supporting replay | remediation-1-1 | All eight comparison values and VERIFIED labels match Stage 2; all rows simultaneously visible | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-2 | Comparison selects a floor through the existing application floor control | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-3 | F0 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-4 | F0 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-5 | F1 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-6 | F1 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-7 | F2 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-8 | F2 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-9 | F3 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-10 | F3 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-11 | F4 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-12 | F4 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-13 | F5 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-14 | F5 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-15 | F6 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-16 | F6 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-17 | F7 Function: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-18 | F7 Access: exact thematic membership, stable chart/donut/map/legend colors, PROVISIONAL, camera preserved | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-19 | Physical mode is explicitly UNAVAILABLE and creates no analytical geometry | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-20 | F0 verification uses explicit assertion or historical fingerprint evidence; no technical-to-owner promotion | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-21 | F1 verification uses explicit assertion or historical fingerprint evidence; no technical-to-owner promotion | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-22 | Collapsed summary retains actual floor, coverage, mode, statuses and warnings | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-23 | D1: room-search clear removes analytical details, selection and all temporary layers | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-24 | D4: all tab targets persist with matching roles, labels and hidden state; keyboard navigation works | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-25 | D5: actual composited dark selected-tab contrast exceeds 4.5:1 | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-26 | Responsive interactions 320x568: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-27 | Responsive interactions 390x844: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-28 | Responsive interactions 768x1024: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-29 | Responsive interactions 1024x768: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-30 | Responsive interactions 1440x1000: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-31 | Responsive interactions 844x390: donut, touch selection, mode, collapse/expand and map controls | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-1-32 | Comparison source mismatch withholds only affected value without substituting zero; retry restores eight verified rows | PASS | review-evidence/replay-remediation-1/remediation-browser.json |
| supporting replay | remediation-integration-1-1 | Analytical mode radios support native keyboard navigation | PASS | review-evidence/replay-remediation-integration-1/remediation-integration.json |
| supporting replay | remediation-integration-1-2 | New thematic layers follow F1/F3 in the existing two-floor route without changing route or camera | PASS | review-evidence/replay-remediation-integration-1/remediation-integration.json |
| supporting replay | remediation-integration-1-3 | Native map picking through verification theme updates details/compact selection; closing restores map and preserves multi-floor route | PASS | review-evidence/replay-remediation-integration-1/remediation-integration.json |
