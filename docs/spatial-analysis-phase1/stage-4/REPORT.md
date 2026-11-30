# Stage 4 implementation report

**Stage completed:** Stage 4 - Building-Wide Analysis, Comparison and Reporting.

Implemented and validated for the authorized local-development scope. This is an implementation report for independent review, not independent acceptance or production approval. Stage 5 has not started.

## Implementation completed

- Integrated building-wide B/C/D comparisons and data-quality indicators into the existing floating/collapsible dashboard. The original Stage 3 comparison, map modes, compact summary and chart/map interactions remain available.
- Added a reusable arithmetic adapter over authenticated Stage 2 outputs, with identity/version/unit/method checks, source membership validation, exclusive/shared conservation, separate floor identities, explicit exclusions and partial results.
- Added cross-floor category/coverage selection through the existing App floor handler. Same-floor selections preserve room search, camera and Floor Above/Below state. Ordinary floor changes clear stale analytical selections.
- Added native CSV and JSON downloads of the same records used by the comparison view, preserving precision, nulls, provisional status, source checksums, artifact/calculation versions, warnings and contribution references.

The validated aggregate is **35,106.92 m2 of mapped horizontal floor-level coverage**, including F0-F7, COMPLETE for this quantity and technically VERIFIED. It is not gross building area, net usable area, walkability, physical occupancy or 3D surface area. No owner-authoritative area metric is established.

## Files created and modified

The exact complete inventory, including every report, screenshot and machine-readable result, is in [FILES.md](FILES.md) and [FILES.json](FILES.json). The latter supplies current checksums. Only two preexisting application files changed:

- `src/hooks/useSpatialAnalysis.js` - authenticated all-floor inputs, aggregation state and pending floor-scoped comparison selection.
- `src/components/SpatialAnalysisDashboard.jsx` - integrated building section and source-verification-aware combined-floor message.

New implementation files:

- `src/spaceAnalytics/buildingAnalysis.js`
- `src/spaceAnalytics/buildingSource.js`
- `src/spaceAnalytics/analysisExports.js`
- `src/components/BuildingAnalysisPanel.jsx`
- `src/components/BuildingAnalysisPanel.css`

New tests/fixtures and review scripts:

- `src/spaceAnalytics/buildingAnalysis.test.js`
- `src/spaceAnalytics/analysisExports.test.js`
- `src/spaceAnalytics/__fixtures__/buildingAnalysisFixture.js`
- `src/components/BuildingAnalysisPanel.test.jsx`
- `review/spatial-analysis-stage4-baseline.cjs`
- `review/spatial-analysis-stage4-browser.cjs`
- `review/spatial-analysis-stage4-regression.cjs`
- `docs/spatial-analysis-phase1/stage-4/verify.py`

## Validation and regression status

The actual full suite reports **447 passed, 18 existing failures, 0 skipped and 0 todo**, exit 1. All 434 accepted Stage 3 assertion statuses and all 18 failure messages are preserved; all 31 new assertions pass. The suite is not entirely green. The six F6 synchronization, one relationship, two color and nine routing-anchor failures remain visible.

Browser validation records **77 successful scenarios**: the accepted 57 Stage 3 cases plus the new Stage 4 cases. All final runs report zero uncaught page errors. New checks cover native downloads, full/partial totals, eight floor selections, category membership, camera/room/correspondence preservation, stale selection clearing, live two-floor routing, source mismatch/retry, dark theme, keyboard focus and touch layouts at 320x568, 390x844, 768x1024, 1024x768, 1440x1000 and 844x390. Desktop and mobile screenshots were visually inspected.

Production build: exit 0, built in 37.36s, with existing Vite CJS deprecation and large-chunk warnings. Production activation remains false; compiled JavaScript has neither the analytical launcher marker nor the artifact-fetch URL, and the analytical artifact is not copied to dist.

Commands executed:

- `node review/spatial-analysis-stage4-baseline.cjs`
- `npm test -- --run src/spaceAnalytics/buildingAnalysis.test.js src/spaceAnalytics/analysisExports.test.js src/components/BuildingAnalysisPanel.test.jsx --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4/focused-tests.json`
- `npm test -- --run --silent --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4/full-tests.json`
- `node review/spatial-analysis-server.cjs` (local QA server)
- `node review/spatial-analysis-stage4-browser.cjs` (installed Playwright module supplied through PLAYWRIGHT_MODULE)
- `node review/spatial-analysis-stage4-regression.cjs <browser|integration|remediation|remediation-integration>`
- `npm run build`
- `python docs/spatial-analysis-phase1/stage-4/verify.py`

Initial failed attempts and the final regression comparison are disclosed in TEST-RESULTS.md. The initial full result is retained. A browser-harness selector was corrected to the existing map control accessible name, and native downloads are read through Playwright streams to avoid a temporary Windows file lock. No existing test was edited or suppressed.

## Deliverables and evidence

- [Architecture and calculation contracts](ARCHITECTURE.md)
- [F0-F7 metric matrix, totals and category comparisons](ANALYTICAL-RESULTS.md)
- [CSV/JSON schema and provenance](EXPORT-SCHEMA.md)
- Native export examples: [JSON](browser-export.json), [CSV](browser-export.csv), [partial-source JSON](partial-export.json)
- [Test and browser results](TEST-RESULTS.md), [full test output](full-tests.json), [browser integration evidence](browser-validation.json)
- [Build validation](build-validation.json), [build log](build.log)
- [Integrity and regression comparison](integrity-and-regression.json), [baseline source verification](baseline-verification.json)
- [Known-failure dependency assessment](BASELINE-DEPENDENCIES.md), original specification/authorization copies and pre-stage snapshot.

## Data limitations and remaining risks

A/E/F remain UNAVAILABLE for every floor. C/D stay PROVISIONAL; category unions overlap, while the separate exclusive/shared allocation conserves semantic coverage. Unknown and mixed allocations are not redistributed. Historical F0 uncovered area is not reused. F0 source adoption and F1-F7 owner archive binding remain unresolved. Access classifications establish neither accessibility nor physical obstruction.

The legacy migration/relationship failures are isolated from the saved B/C/D arithmetic; this does not resolve or dismiss them. No source geometry, owner decision, Stage 2 engine/methodology/artifact, production pointer, existing test, routing engine, package/deployment configuration or protected evidence was changed. All 1,108 other snapshotted existing repository files and all 2,903 Git files retain their checksums. Branch and HEAD remain unchanged.

Highlights show source polygons, not newly clipped exclusive/shared regions. Browser evidence is Chrome/SwiftShader with touch emulation, not a manual assistive-technology or cross-device certification. The source artifact and verification work have not received a new performance benchmark; large build chunks remain. Source checks describe the bytes verified for the current load/retry, not continuous filesystem monitoring.

## Next stage: proposed work only

After separate explicit authorization, Stage 5 can broaden browser/device and assistive-technology testing, assess performance/export ergonomics, review the baseline failures and unresolved source/owner dependencies, and perform final integration review. Any source, geometry, engine or owner-authority correction requires its own approved scope. No Stage 5 work, production activation, merge, push or deployment was performed. Stop for independent review.
