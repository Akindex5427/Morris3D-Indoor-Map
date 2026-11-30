# Exact automated regression comparison

The fresh run used `npm test -- --run --reporter=verbose --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4-acceptance-review/full-tests.json`. Exit code **1** reflects the retained failures. `full-tests.log` contains complete stdout followed by stderr; streams are not interleaved chronologically.

| Result | Accepted pre-Stage4 Stage 3 remediation | Reported Stage 4 | Fresh audit |
|---|---:|---:|---:|
| Total | 434 | 465 | 465 |
| Passed | 416 | 447 | 447 |
| Failed | 18 | 18 | 18 |
| Skipped | 0 | 0 | 0 |

Baseline: `docs/spatial-analysis-phase1/stage-3-remediation/full-tests.json`, authenticated through the pre-stage4 file manifest. All 434 baseline test identities are present with unchanged statuses. All 31 added tests pass. There are zero newly failing tests, zero changed failure mechanisms, zero missing tests and zero unexpected historical passes. Source hashes of the failing test files match pre-stage4.

Identity means repository-relative test path plus full test name. Mechanism comparison uses the complete first error line (including expected/actual details) and first project source failure site. Full original and new stack traces are preserved in `review-evidence/regression-details.json`; runner timing/stack differences do not constitute new mechanisms.

| File and exact test | Mechanism reproduced | Identity / mechanism / source |
|---|---|---|
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change | AssertionError: expected [ 137, 138, 139, 140, 146 ] to deeply equal [ 137, 138, 139, 140 ] | MATCH / MATCH / unchanged |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor | AssertionError: expected [ '6:1610', '6:1611', '6:1612', …(2) ] to deeply equal [ '6:1609', '6:1610', '6:1611', …(2) ] | MATCH / MATCH / unchanged |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints | AssertionError: expected [ '152', '153', '154', '151', '156' ] to deeply equal [ '147', '148', '149', '150', '146' ] | MATCH / MATCH / unchanged |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved | TypeError: Cannot read properties of undefined (reading 'match_status') | MATCH / MATCH / unchanged |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration | Error: Unrelated floor source changed | MATCH / MATCH / unchanged |
| `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone | AssertionError: expected false to be true // Object.is equality | MATCH / MATCH / unchanged |
| `src/spaceAnalytics/relationships.test.js` — real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update | AssertionError: expected [ …(791) ] to deeply equal [ …(790) ] | MATCH / MATCH / unchanged |
| `src/utils/featureColors.test.js` — featureColors restores missing level-6 room colors from the all-floor dataset | AssertionError: expected 2 to be +0 // Object.is equality | MATCH / MATCH / unchanged |
| `src/utils/featureColors.test.js` — featureColors restores missing level-2 display colors from the all-floor dataset | AssertionError: expected 1 to be +0 // Object.is equality | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — room_level_1 routing anchors uses the encoded centerline anchor for University honors | Error: Unable to find room "University honors" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles | Error: Unable to find room "information desk" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor | Error: Unable to find room "information desk" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph | Error: Unable to find room "siu press" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component | Error: Unable to find room "circulation desk" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors | Error: Unable to find room "study group 0580b" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor | Error: Unable to find room "University honors" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided | Error: Unable to find room "information desk" in the requested dataset. | MATCH / MATCH / unchanged |
| `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles | Error: Unable to find room "information desk" in the requested dataset. | MATCH / MATCH / unchanged |

Six floorSynchronization, one relationships, two featureColors and nine routeAnchors failures remain. The F6 assertions reflect inventory/identity expectations, unresolved match metadata, source-change guards and provisional booth semantics. Relationship membership differs by one record; feature color expectations differ by two F6 and one F2 feature; route failures stop at absent expected room names. These are existing evidence/fixture/route-coverage risks, not proof that affected routes are safe. Do not rewrite assertions or silently update fixtures.

These 18 are acceptable as explicit, unresolved Stage 5 QA work items once S4-AR-01 is remediated and progression is authorized. They are not acceptance of production routing or permission to change owner data. No individual historical failure is newly elevated to a pre-Stage5 blocker by this review; the new runtime scientific-status defect is the blocker. Stage 5 should reconcile each expectation with current approved source identities and obtain authorization before changing protected data or tests.

Browser evidence is separate: 49 scenarios passed in three unchanged suites; original Stage 4 and integration runs stopped after three and one successes respectively because native voice discovery changed panel text. One Stage 4 attempt was repeated unchanged and failed identically. The two audit replays wait for the existing voice status to settle, retain every original assertion and complete the remaining coverage. This does not erase the three original script failures. See S4-AR-02 and browser-results.json.
