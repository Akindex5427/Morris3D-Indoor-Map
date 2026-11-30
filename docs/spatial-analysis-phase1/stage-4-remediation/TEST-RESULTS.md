# Remediation test results

Commands run from repository root through `run.cjs`; full raw stdout followed by stderr is preserved in focused-tests.log, full-tests.log and build.log. Machine-readable execution records retain exit codes. The full suite exits 1 because the historical failures remain.

| Run | Total | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|
| Accepted automated baseline | 465 | 447 | 18 | 0 |
| New focused suite (final) | 9 | 9 | 0 | 0 |
| Full remediation suite | 474 | 456 | 18 | 0 |
| Browser regression and remediation | 85 | 85 | 0 | 0 |

The original audit reproduction is one of the 85 browser scenarios. Its script changes only the output directory; assertions are added, not removed. The seven new scenarios verify actual rendered values and native downloads. The 77 existing scenarios preserve search, routing, camera, highlighting, floor controls, layout, keyboard, loading/error and retry behavior. The two existing voice-discovery waits are retained exactly from the acceptance-audit harness; S4-AR-02 remains unresolved.

All 465 accepted test identities are present with unchanged statuses. Nine new passing tests are added. No newly failing, missing, changed-mechanism or unexpectedly passing historical test was found. `regression-comparison.json` retains full baseline/current failure messages; the table gives exact identities.

| File | Exact failing test | Mechanism comparison |
|---|---|---|
| `src/spaceAnalytics/floorSynchronization.test.js` | targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change | Same error and source site |
| `src/spaceAnalytics/floorSynchronization.test.js` | targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor | Same error and source site |
| `src/spaceAnalytics/floorSynchronization.test.js` | targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints | Same error and source site |
| `src/spaceAnalytics/floorSynchronization.test.js` | targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved | Same error and source site |
| `src/spaceAnalytics/floorSynchronization.test.js` | targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration | Same error and source site |
| `src/spaceAnalytics/floorSynchronization.test.js` | targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone | Same error and source site |
| `src/spaceAnalytics/relationships.test.js` | real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update | Same error and source site |
| `src/utils/featureColors.test.js` | featureColors restores missing level-6 room colors from the all-floor dataset | Same error and source site |
| `src/utils/featureColors.test.js` | featureColors restores missing level-2 display colors from the all-floor dataset | Same error and source site |
| `src/utils/routeAnchors.test.js` | room_level_1 routing anchors uses the encoded centerline anchor for University honors | Same error and source site |
| `src/utils/routeAnchors.test.js` | room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles | Same error and source site |
| `src/utils/routeAnchors.test.js` | room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor | Same error and source site |
| `src/utils/routeAnchors.test.js` | room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph | Same error and source site |
| `src/utils/routeAnchors.test.js` | room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component | Same error and source site |
| `src/utils/routeAnchors.test.js` | room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors | Same error and source site |
| `src/utils/routeAnchors.test.js` | inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor | Same error and source site |
| `src/utils/routeAnchors.test.js` | geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided | Same error and source site |
| `src/utils/routeAnchors.test.js` | geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles | Same error and source site |

The six F6 synchronization, one relationship, two color and nine routing-anchor failures were not repaired or suppressed. The first focused attempt (8/1) is preserved in evidence/focused-tests-initial.json and .log; the new assertion was corrected to distinguish unavailable excluded records from supported provisional classifications. Original tests remain untouched.

Production build: exit 0 with existing CJS API deprecation and >500 kB chunk warnings. See build.log and build-validation.json for exact bundle sizes/hashes. No deployment or production activation.

Source-integrity checks authenticate the artifact/manifest and all 1610 source identities and compare all pre-remediation files. Native CSV/JSON samples are cross-compared field-by-field in export-validation.json. FILES.md lists exact paths and evidence hashes.
