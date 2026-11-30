# Complete remediation test results

Full run: **434 tests — 416 passed, 18 failed, 0 skipped/pending, 0 todo** across 47 files. Exit code 1.

All 403 Stage 2 baseline tests and all 423 audited tests retain their statuses. All 18 failure names and first-line messages match the checksum-verified Stage 2 baseline. All 11 new remediation tests pass; the original 20 Stage 3 tests also pass.

The 18 failures were not suppressed, skipped, deleted or rewritten. All preexisting test files remain byte-identical.

## Every test file

| File | Passed | Failed | Skipped/pending | Todo |
| --- | ---: | ---: | ---: | ---: |
| `routing/multiFloorRouter.test.ts` | 7 | 0 | 0 | 0 |
| `src/components/RoomCorrespondencePanel.test.jsx` | 5 | 0 | 0 | 0 |
| `src/components/SpatialAnalysisDashboard.test.jsx` | 4 | 0 | 0 | 0 |
| `src/layers/buildingWallLayer.test.js` | 4 | 0 | 0 | 0 |
| `src/layers/environmentDepthEffect.test.js` | 2 | 0 | 0 | 0 |
| `src/layers/environmentDepthExtension.test.js` | 5 | 0 | 0 | 0 |
| `src/layers/perimeterWallLayer.test.js` | 3 | 0 | 0 | 0 |
| `src/layers/roomOverlapLayers.test.js` | 6 | 0 | 0 | 0 |
| `src/layers/routeLabelCollisionExtension.test.js` | 2 | 0 | 0 | 0 |
| `src/layers/spatialAnalysisLayers.test.js` | 2 | 0 | 0 | 0 |
| `src/layers/stackedWallLayer.test.js` | 4 | 0 | 0 | 0 |
| `src/spaceAnalytics/areaEngine.test.js` | 17 | 0 | 0 | 0 |
| `src/spaceAnalytics/areaGeometry.test.js` | 35 | 0 | 0 | 0 |
| `src/spaceAnalytics/classificationSchema.test.js` | 6 | 0 | 0 | 0 |
| `src/spaceAnalytics/dashboardData.test.js` | 14 | 0 | 0 | 0 |
| `src/spaceAnalytics/dashboardRemediation.test.jsx` | 11 | 0 | 0 | 0 |
| `src/spaceAnalytics/floorSynchronization.test.js` | 4 | 6 | 0 | 0 |
| `src/spaceAnalytics/metadata.test.js` | 26 | 0 | 0 | 0 |
| `src/spaceAnalytics/ownerReconciliation.test.js` | 24 | 0 | 0 | 0 |
| `src/spaceAnalytics/relationships.test.js` | 11 | 1 | 0 | 0 |
| `src/workers/roomCorrespondence.worker.test.js` | 1 | 0 | 0 | 0 |
| `src/utils/analysisSpeech.test.js` | 5 | 0 | 0 | 0 |
| `src/utils/buildingCamera.test.js` | 15 | 0 | 0 | 0 |
| `src/utils/directionsGenerator.test.js` | 7 | 0 | 0 | 0 |
| `src/utils/environment.test.js` | 9 | 0 | 0 | 0 |
| `src/utils/featureColors.test.js` | 1 | 2 | 0 | 0 |
| `src/utils/interiorLightActivation.test.js` | 6 | 0 | 0 | 0 |
| `src/utils/interiorLighting.test.js` | 12 | 0 | 0 | 0 |
| `src/utils/interiorLightPlacement.test.js` | 3 | 0 | 0 | 0 |
| `src/utils/interiorLightResources.test.js` | 4 | 0 | 0 | 0 |
| `src/utils/mapEnvironment.test.js` | 4 | 0 | 0 | 0 |
| `src/utils/nightPresets.test.js` | 3 | 0 | 0 | 0 |
| `src/utils/roomAnalysisSummary.test.js` | 4 | 0 | 0 | 0 |
| `src/utils/roomCatalog.test.js` | 17 | 0 | 0 | 0 |
| `src/utils/roomColors.test.jsx` | 13 | 0 | 0 | 0 |
| `src/utils/roomCorrespondence.test.js` | 15 | 0 | 0 | 0 |
| `src/utils/roomLabelAnchor.test.js` | 12 | 0 | 0 | 0 |
| `src/utils/roomWallGeometry.test.js` | 3 | 0 | 0 | 0 |
| `src/utils/routeAnchors.test.js` | 14 | 9 | 0 | 0 |
| `src/utils/routeInstructions.test.js` | 26 | 0 | 0 | 0 |
| `src/utils/routeLabelIdentity.test.js` | 6 | 0 | 0 | 0 |
| `src/utils/routeLabelLayout.test.js` | 15 | 0 | 0 | 0 |
| `src/utils/routeLandmarks.test.js` | 6 | 0 | 0 | 0 |
| `src/utils/routeProximity.test.js` | 6 | 0 | 0 | 0 |
| `src/utils/surfaceLighting.test.js` | 8 | 0 | 0 | 0 |
| `src/utils/wallDataCache.test.js` | 5 | 0 | 0 | 0 |
| `src/utils/wallGeometry.test.js` | 4 | 0 | 0 | 0 |

## Every failing assertion

1. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change

   `AssertionError: expected [ 137, 138, 139, 140, 146 ] to deeply equal [ 137, 138, 139, 140 ]`

2. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor

   `AssertionError: expected [ '6:1610', '6:1611', '6:1612', …(2) ] to deeply equal [ '6:1609', '6:1610', '6:1611', …(2) ]`

3. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints

   `AssertionError: expected [ '152', '153', '154', '151', '156' ] to deeply equal [ '147', '148', '149', '150', '146' ]`

4. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved

   `TypeError: Cannot read properties of undefined (reading 'match_status')`

5. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration

   `Error: Unrelated floor source changed`

6. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone

   `AssertionError: expected false to be true // Object.is equality`

7. `src/spaceAnalytics/relationships.test.js` — real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update

   `AssertionError: expected [ …(791) ] to deeply equal [ …(790) ]`

8. `src/utils/featureColors.test.js` — featureColors restores missing level-6 room colors from the all-floor dataset

   `AssertionError: expected 2 to be +0 // Object.is equality`

9. `src/utils/featureColors.test.js` — featureColors restores missing level-2 display colors from the all-floor dataset

   `AssertionError: expected 1 to be +0 // Object.is equality`

10. `src/utils/routeAnchors.test.js` — room_level_1 routing anchors uses the encoded centerline anchor for University honors

   `Error: Unable to find room "University honors" in the requested dataset.`

11. `src/utils/routeAnchors.test.js` — room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles

   `Error: Unable to find room "information desk" in the requested dataset.`

12. `src/utils/routeAnchors.test.js` — room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor

   `Error: Unable to find room "information desk" in the requested dataset.`

13. `src/utils/routeAnchors.test.js` — room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph

   `Error: Unable to find room "siu press" in the requested dataset.`

14. `src/utils/routeAnchors.test.js` — room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component

   `Error: Unable to find room "circulation desk" in the requested dataset.`

15. `src/utils/routeAnchors.test.js` — room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors

   `Error: Unable to find room "study group 0580b" in the requested dataset.`

16. `src/utils/routeAnchors.test.js` — inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor

   `Error: Unable to find room "University honors" in the requested dataset.`

17. `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided

   `Error: Unable to find room "information desk" in the requested dataset.`

18. `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles

   `Error: Unable to find room "information desk" in the requested dataset.`

## Added remediation assertions

- **passed** — compares all eight actual B values with VERIFIED status and source hashes
- **passed** — withholds comparison measurements for changed sources, invalid status or null values
- **passed** — uses category identities for bars, donuts, map fills, outlines and legends on every floor
- **passed** — keeps unknown, mixed and shared explicit without substituting shared contributor footprints for exclusive regions
- **passed** — physical obstruction creates no analytical geometry even with a previous coverage selection
- **passed** — does not promote any current feature from technical geometry verification to owner confirmation
- **passed** — requires assertion references, pinned current source and every dimension before full owner confirmation
- **passed** — does not accept historical evidence with a different geometry or missing source evidence
- **passed** — copies temporary thematic geometry, preserves picking and separates selected features
- **passed** — gives every chart tab a persistent labeled panel and only one active panel
- **passed** — retains floor, actual coverage, mode, evidence and warnings in the compact summary

## Browser results

57 recorded scenarios pass: 14 original browser, 8 original integration, 32 remediation and 3 additional thematic integration scenarios. No uncaught page errors were reported.

Full assertions and complete failure stacks: [full-tests.json](full-tests.json). Baseline identity and file preservation: [integrity-and-regression.json](integrity-and-regression.json).

Execution notes: the first focused test invocation was blocked by sandbox access to vite.config.js; rerunning through the approved escalation passed. A missing parenthesis in the new browser test script was caught before browser execution and corrected. Neither was an application test failure. The final saved browser run has no failed scenarios.
