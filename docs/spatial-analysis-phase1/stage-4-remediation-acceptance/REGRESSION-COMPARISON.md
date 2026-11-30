# Automated and browser regression comparison

| Run | Total | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|
| Accepted pre-remediation | 465 | 447 | 18 | 0 |
| Reported remediation | 474 | 456 | 18 | 0 |
| Fresh independent audit | 474 | 456 | 18 | 0 |

All 465 baseline identities are present with unchanged statuses; all nine added tests pass. No missing tests, new failures, changed mechanisms or unexpected historical passes. Comparison keys are relative file path plus full test name. Mechanisms compare the first complete error line and first project source failure site; full before/reported/fresh errors are preserved in review-evidence/regression-details.json.

Command: `npm test -- --run --reporter=verbose --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4-remediation-acceptance/full-tests.json`. Exit 1 reflects the retained failures. review-evidence/full-tests.log contains full stdout followed by stderr, not chronologically interleaved streams.

| File and exact test | Classification and reproduced error |
|---|---|
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change | Unchanged historical failure: AssertionError: expected [ 137, 138, 139, 140, 146 ] to deeply equal [ 137, 138, 139, 140 ] |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor | Unchanged historical failure: AssertionError: expected [ '6:1610', '6:1611', '6:1612', …(2) ] to deeply equal [ '6:1609', '6:1610', '6:1611', …(2) ] |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints | Unchanged historical failure: AssertionError: expected [ '152', '153', '154', '151', '156' ] to deeply equal [ '147', '148', '149', '150', '146' ] |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved | Unchanged historical failure: TypeError: Cannot read properties of undefined (reading 'match_status') |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration | Unchanged historical failure: Error: Unrelated floor source changed |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone | Unchanged historical failure: AssertionError: expected false to be true // Object.is equality |
| `src/spaceAnalytics/relationships.test.js` — real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update | Unchanged historical failure: AssertionError: expected [ …(791) ] to deeply equal [ …(790) ] |
| `src/utils/featureColors.test.js` — featureColors restores missing level-6 room colors from the all-floor dataset | Unchanged historical failure: AssertionError: expected 2 to be +0 // Object.is equality |
| `src/utils/featureColors.test.js` — featureColors restores missing level-2 display colors from the all-floor dataset | Unchanged historical failure: AssertionError: expected 1 to be +0 // Object.is equality |
| `src/utils/routeAnchors.test.js` — room_level_1 routing anchors uses the encoded centerline anchor for University honors | Unchanged historical failure: Error: Unable to find room "University honors" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles | Unchanged historical failure: Error: Unable to find room "information desk" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor | Unchanged historical failure: Error: Unable to find room "information desk" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph | Unchanged historical failure: Error: Unable to find room "siu press" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component | Unchanged historical failure: Error: Unable to find room "circulation desk" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors | Unchanged historical failure: Error: Unable to find room "study group 0580b" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor | Unchanged historical failure: Error: Unable to find room "University honors" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided | Unchanged historical failure: Error: Unable to find room "information desk" in the requested dataset. |
| `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles | Unchanged historical failure: Error: Unable to find room "information desk" in the requested dataset. |

Six F6 synchronization, one relationship, two feature-color and nine routing-anchor failures remain. These are acceptable as explicit Stage 5 QA risks within the previously accepted baseline, not as production correctness or permission to alter source data/fixtures. Each needs a documented future disposition; no test was suppressed or rewritten.

Browser coverage: 95 passing final scenarios (77 regressions, 17 separately authored independent cases, one original reproduction), zero application failures/skips. Eight independent state/provenance probes are additional and are not counted as browser scenarios. One preserved audit setup timeout produces 96 raw browser observations: 95 passes and one harness failure. The retry condition was corrected to include an actual error plus an unresolved request; no existing assertion changed. Two existing regression suites use the documented voice-discovery wait; the known harness race remains open. B04 checks navigation after export; B14 separately verifies navigation as the first action after failure detection.
