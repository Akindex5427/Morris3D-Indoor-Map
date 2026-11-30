# Complete Stage 3 audit test results

Fresh full run: 423 tests; 405 passed, 18 failed, 0 skipped/pending, 0 todo. Exit code 1.

All 403 Stage 2 test statuses and the 18 failure messages match the SHA-256-verified baseline. All 20 added Stage 3 tests pass.

There are 46 test files, of which 42 pass and 4 fail. Vitest also reports 101 nested suite groups (88 passed, 13 failed); these are not file counts.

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
| `src/spaceAnalytics/floorSynchronization.test.js` | 4 | 6 | 0 | 0 |
| `src/spaceAnalytics/metadata.test.js` | 26 | 0 | 0 | 0 |
| `src/spaceAnalytics/ownerReconciliation.test.js` | 24 | 0 | 0 | 0 |
| `src/spaceAnalytics/relationships.test.js` | 11 | 1 | 0 | 0 |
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
| `src/workers/roomCorrespondence.worker.test.js` | 1 | 0 | 0 | 0 |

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

## Every Stage 3 assertion

- **passed** — `src/components/SpatialAnalysisDashboard.test.jsx`: renders explicit loading, version failure and combined-floor states
- **passed** — `src/components/SpatialAnalysisDashboard.test.jsx`: renders original numerical data and separate technical, provisional and unavailable states
- **passed** — `src/components/SpatialAnalysisDashboard.test.jsx`: never draws a chart using an unavailable or zero denominator
- **passed** — `src/components/SpatialAnalysisDashboard.test.jsx`: exposes feature dimension statuses and scoped source assertion references from the artifact
- **passed** — `src/layers/spatialAnalysisLayers.test.js`: builds temporary roof highlights on visible floors without changing geometry or colors
- **passed** — `src/layers/spatialAnalysisLayers.test.js`: retains elevation differences in stacked views and removes all layers when cleared
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary rejects corrupt bytes and a changed calculation version even when its new hash is supplied
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F0 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F1 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F2 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F3 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F4 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F5 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F6 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary binds F7 current geometry and preserves every Stage 2 metric
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary rejects stale source bytes, changed map geometry and changed catalog membership
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary resolves a rendered Z-adjusted feature by verified catalog key and exact XY, never by historical FID alone
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary returns exact artifact category membership and only verified-floor feature IDs
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary rejects identical footprints on another floor and ambiguous unkeyed display objects
- **passed** — `src/spaceAnalytics/dashboardData.test.js`: Stage 3 reviewed artifact and map identity boundary withholds zero/invalid partitions and formats unavailable versus small positive areas distinctly

The full machine-readable result, including every passing assertion and complete failure stacks, is [full-tests.json](full-tests.json).

The original 22 browser scenarios also passed on fresh reruns. Additional observational probes found defects despite the unchanged automated failure count; see [AUDIT.md](AUDIT.md).
