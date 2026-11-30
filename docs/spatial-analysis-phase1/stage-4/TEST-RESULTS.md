# Stage 4 test and browser results

Full automated run: **447 passed, 18 failed, 0 skipped, 0 todo** across 50 files; exit 1. All 434 accepted Stage 3 assertion statuses are preserved. All 31 new assertions pass. The 18 existing failure names and first-line messages match the accepted baseline; no new final automated failures.

Command: `npm test -- --run --silent --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4/full-tests.json`.

## Existing failures

1. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change

   AssertionError: expected [ 137, 138, 139, 140, 146 ] to deeply equal [ 137, 138, 139, 140 ]

2. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor

   AssertionError: expected [ '6:1610', '6:1611', '6:1612', …(2) ] to deeply equal [ '6:1609', '6:1610', '6:1611', …(2) ]

3. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints

   AssertionError: expected [ '152', '153', '154', '151', '156' ] to deeply equal [ '147', '148', '149', '150', '146' ]

4. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved

   TypeError: Cannot read properties of undefined (reading 'match_status')

5. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration

   Error: Unrelated floor source changed

6. `src/spaceAnalytics/floorSynchronization.test.js` — targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone

   AssertionError: expected false to be true // Object.is equality

7. `src/spaceAnalytics/relationships.test.js` — real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update

   AssertionError: expected [ …(791) ] to deeply equal [ …(790) ]

8. `src/utils/featureColors.test.js` — featureColors restores missing level-6 room colors from the all-floor dataset

   AssertionError: expected 2 to be +0 // Object.is equality

9. `src/utils/featureColors.test.js` — featureColors restores missing level-2 display colors from the all-floor dataset

   AssertionError: expected 1 to be +0 // Object.is equality

10. `src/utils/routeAnchors.test.js` — room_level_1 routing anchors uses the encoded centerline anchor for University honors

   Error: Unable to find room "University honors" in the requested dataset.

11. `src/utils/routeAnchors.test.js` — room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles

   Error: Unable to find room "information desk" in the requested dataset.

12. `src/utils/routeAnchors.test.js` — room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor

   Error: Unable to find room "information desk" in the requested dataset.

13. `src/utils/routeAnchors.test.js` — room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph

   Error: Unable to find room "siu press" in the requested dataset.

14. `src/utils/routeAnchors.test.js` — room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component

   Error: Unable to find room "circulation desk" in the requested dataset.

15. `src/utils/routeAnchors.test.js` — room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors

   Error: Unable to find room "study group 0580b" in the requested dataset.

16. `src/utils/routeAnchors.test.js` — inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor

   Error: Unable to find room "University honors" in the requested dataset.

17. `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided

   Error: Unable to find room "information desk" in the requested dataset.

18. `src/utils/routeAnchors.test.js` — geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles

   Error: Unable to find room "information desk" in the requested dataset.

## Added assertions

- **passed** — `src/components/BuildingAnalysisPanel.test.jsx`: renders the same aggregate and per-floor numeric records that exports consume
- **passed** — `src/components/BuildingAnalysisPanel.test.jsx`: displays partial totals with excluded floors and reasons
- **passed** — `src/components/BuildingAnalysisPanel.test.jsx`: maps comparison records to existing coverage, category and shared selection contracts
- **passed** — `src/components/BuildingAnalysisPanel.test.jsx`: keeps loading and corrupt-artifact states explicit without invented values
- **passed** — `src/spaceAnalytics/analysisExports.test.js`: serializes deterministically without timestamps or precision loss
- **passed** — `src/spaceAnalytics/analysisExports.test.js`: CSV and JSON agree for every numeric value, null, status and provenance field
- **passed** — `src/spaceAnalytics/analysisExports.test.js`: preserves unavailable nulls, explanations, provisional categories and non-additivity
- **passed** — `src/spaceAnalytics/analysisExports.test.js`: exports included/excluded floors and per-contributor source versions for partial results
- **passed** — `src/spaceAnalytics/analysisExports.test.js`: round-trips CSV commas, quotes and embedded newlines and protects spreadsheet formula text
- **passed** — `src/spaceAnalytics/analysisExports.test.js`: rejects malformed numeric values and classification promotion at the export boundary
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: sums independent 10 and 20 m² footprints on separate levels even with overlapping XY
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: returns a disclosed partial result when a required floor is missing
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: keeps every value null when all source checks fail, instead of summing to zero
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: excludes duplicate floor results without choosing an arbitrary copy or double counting
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: rejects duplicated required floor identities
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: excludes a duplicated proof or source manifest identity
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: rejects incompatible units on either the result or its metric
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: rejects incompatible methods instead of aggregating unlike areas
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: excludes a checksum, dataset or calculation-version mismatch at each provenance boundary
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: rejects duplicate or unknown source memberships rather than inflating coverage
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: withholds null, NaN, negative and unavailable coverage measurements
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: keeps gross, obstruction, net usable and F0 uncovered unavailable even if supplied numeric values
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: preserves non-additive category unions and independently established exclusive/shared arithmetic
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: keeps unknown and mixed distinct, and uses zero only for a proven absent category
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: rejects non-conserved shared allocations and unapproved category precedence
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: rejects duplicate category membership and incomplete allocation membership
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: never promotes functional or access classifications to owner authority
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: propagates quality counts, provenance, limitations and exclusion reasons
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: does not mutate per-floor metrics, manifest or source checks
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: authenticates all actual F0–F7 sources and yields the saved coverage sum and conserved category partitions
- **passed** — `src/spaceAnalytics/buildingAnalysis.test.js`: rejects changed source bytes and geometry fingerprints before comparing floors

## Browser evidence

| Suite | Passing scenarios | Uncaught page errors |
| --- | ---: | ---: |
| browser-validation.json | 20 | 0 |
| regression/browser/browser-validation.json | 14 | 0 |
| regression/integration/integration-validation.json | 8 | 0 |
| regression/remediation/remediation-browser.json | 32 | 0 |
| regression/remediation-integration/remediation-integration.json | 3 | 0 |

Browser runs use installed Chrome with headless SwiftShader, touch emulation and real DOM controls/downloads. Deck observations are read-only. The existing 57 scenarios run through a wrapper that redirects all output into Stage 4; original scripts and Stage 3 evidence remain unchanged. This is not an exhaustive device, screen-reader or performance certification.

## Execution history

The initial full-suite result is retained in `full-tests-initial.json`: 445 passed and 20 failed. It exposed a missing unavailable-state message and a 15-second timeout in an unchanged Stage 2 binding test while browser work ran concurrently. The UI now distinguishes an unavailable building artifact from established mapped coverage, without rewriting the existing test. Running the same full command without concurrent browser validation produced the final 447/18 result. No baseline assertion was deleted, skipped or altered.

The first focused run had one assertion that did not account for the documented CSV spreadsheet escape of @shared. That new assertion was corrected; all 31 focused tests passed. Initial sandbox restrictions prevented Vite/esbuild configuration access; approved execution succeeded. Native downloaded files also had a transient Windows read lock, so the browser harness validates download streams through Playwright before retaining the files. These harness/environment attempts are not concealed as passing application checks.

An initial concurrent timeline browser run timed out waiting for a native map pick. The unchanged suite passed all three scenarios when rerun alone. The initial result is retained at regression/remediation-integration/initial-attempt.json; this timing sensitivity remains a validation limitation. New browser-harness selectors were also corrected for the existing Fit building / Reset view accessible name and CSS capitalization of the partial status. No application change or assertion suppression was used to bypass those browser attempts.
