# Stage 2 implementation report

Stage 2 — Spatial Geometry and Area Analysis Engine — is complete as an offline implementation. Stage 3, Stage 4 and Stage 5 have not begun. Production spatial analysis remains inactive. Work remains uncommitted on `feature/spatial-analysis-phase1`, at HEAD `6e68f42de4ec8f1ec02316af25d6478d68e309b6`; no merge, push or deployment was performed.

All **1,610 F0–F7 features** pass coordinate interpretation and polygon topology validation. Mapped coverage and category arithmetic are technically computed; owner-dependent classifications remain provisional. No floor has an established owner-authoritative gross, obstruction or net-usable result. **52 Stage 2 tests pass. The full suite has 385 passes and the same 18 baseline failures, with no additional regression.** The local production build succeeds.

## Implementation and crash recovery

Recovered the saved engine, tests and preliminary outputs. The saved classification allocation code was newer than the failed preliminary category reports; regenerating those reports completed all floor/category calculations successfully. Reviewed and tightened the engine so invalid geometry cannot disappear behind an empty overlay input, physical components cannot silently become usable space, net-area inventory evidence must identify exact source feature membership, and failed footprint/net/obstruction/model operations enter data-quality diagnostics. No baseline test or application behavior was repaired as part of this work.

The engine provides byte-bound ingestion, Polygon/MultiPolygon topology validation, explicit horizontal projection, compensated area measurement, union/intersection/difference, overlapping/contained/coincident feature relationships, complete-footprint evidence gates, non-additive category coverage, conserved exclusive/shared allocation, conditional model rules, and detailed provenance/status records. Original source geometry is never repaired or modified. See the [measurement contract](MEASUREMENT-CONTRACT.md) for algorithms, evidence gates, numerical tolerances and API behavior.

## Geometry validation and measurements

All floors use WGS84 longitude/latitude interpretation and WGS84 / UTM zone 16N (EPSG:32616) **horizontal grid square metres**. Missing `crs` members are accepted under the validated GeoJSON interpretation; this does not certify source survey accuracy. Calculations retain full binary64 precision; values below are displayed to two decimals. All-source sampling-convergence checks pass.

| Floor | Valid / total | Polygon / MultiPolygon features | Interior rings | Raw polygon sum m² | Dissolved mapped coverage m² | Positive-overlap pairs | Numerical-dust pairs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| F0 | 148 / 148 | 148 / 0 | 0 | 8,922.64 | 5,630.92 | 177 | 11 |
| F1 | 355 / 355 | 355 / 0 | 0 | 5,732.33 | 5,569.21 | 141 | 7 |
| F2 | 243 / 243 | 243 / 0 | 0 | 7,895.87 | 4,335.91 | 249 | 3 |
| F3 | 288 / 288 | 287 / 1 | 0 | 2,917.48 | 2,883.86 | 48 | 4 |
| F4 | 199 / 199 | 199 / 0 | 0 | 2,602.60 | 2,384.59 | 27 | 7 |
| F5 | 149 / 149 | 149 / 0 | 0 | 8,771.16 | 5,697.77 | 163 | 4 |
| F6 | 138 / 138 | 138 / 0 | 0 | 4,310.88 | 4,292.27 | 15 | 2 |
| F7 | 90 / 90 | 90 / 0 | 0 | 4,328.81 | 4,312.39 | 8 | 0 |

There are no invalid source geometries, ring-winding warnings or unrecovered operation failures in this run. Two F4 category-intersection operations required audited JSTS retries after the primary output failed topology validation; both returned valid geometry with exactly the same area. No snapping or source repair was applied. The source files contain no interior rings; synthetic fixtures test valid holes, exterior/overlapping holes and an island inside a hole. Owner references to potential F1 gaps are not established as polygon holes by this result.

Overlap counts include positive numerical-dust intersections and different elevations. They use this engine's validated projection and criteria; they do not replace the historical relationship expectations or prove semantic overlap. Existing Floor Above and Below Analysis and its tests remain untouched.

F0 FID 121, F2 OBJECTIDs 1+3 and F5 OBJECTID 171 are retained as footprint candidates. Their unions contain all mapped geometry on their respective floors, with zero measured mapped area outside. This is a necessary technical check, not evidence that the entire physical floor is mapped. Complete current-source boundary adoption remains missing. F1's Floor is open/common area; F3/F4/F6/F7 lack independently established complete boundary candidates.

Detailed per-floor extents, coordinate warnings, containment results, source checksums and retry audit are in [geometry-validation.json](geometry-validation.json). Every feature measurement and relationship is in [area-analysis.json](../../../data/space-analytics/phase1/area-analysis.json).

## Metric availability and authority

| Floor | A Gross | B Mapped coverage | C Functional | D Access | E Obstruction | F Net usable | Owner-authoritative metrics |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F0 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |
| F1 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |
| F2 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |
| F3 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |
| F4 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |
| F5 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |
| F6 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |
| F7 | UNAVAILABLE | VERIFIED | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE | None |

C/D are collections of category areas, with technically VERIFIED calculations and PROVISIONAL classifications. Category coverage is non-additive across categories. Separate exclusive and ambiguous-shared buckets conserve the semantic union. Unknown and mixed access categories remain explicit; restricted access never becomes physical obstruction. F0 classifications under the reconstructed register remain unknown while 42 earlier owner-meaning records remain separately visible. A null collection scalar is not missing category arithmetic.

F0-P01 conditional mapped-model uncovered area is **UNAVAILABLE**, pending current-source rule adoption and an established complete footprint. The historical **2,389.946 m²** result is not used as a current measurement or numerical test target. No physical, wheelchair-accessible or connected walkability is inferred. No gross-denominator percentages or complete building totals are reported.

The generated [availability matrix](METRIC-AVAILABILITY.md) and [machine-readable matrix](metric-availability.json) give calculation status, owner-authority flags, values and reasons separately. [MEASUREMENT-CONTRACT.md](MEASUREMENT-CONTRACT.md) defines VERIFIED, PROVISIONAL, UNAVAILABLE and INVALID.

## Source versions and retained evidence

[source-provenance.json](source-provenance.json) records all eight exact source/register hashes, expected owner source hashes/statuses, the unchanged reconciliation hash, supporting evidence hashes, implementation hashes, geometry dependency versions and a content-derived calculation version. Each feature retains source row, original identifiers/name, exact geometry fingerprint, classifications/assertion IDs and its measurement version. Each metric identifies its source and method; category and footprint records identify membership. The full result embeds the manifest.

F0's current `a3de5b…` source is still not proven identical to the unlocated `be9de3…` archive. All **42 historical owner-meaning matches** are preserved. Current FID 96 / secondary FID 106 remains linked to predecessor FID 97; deleted predecessor FID 96 / secondary FID 105 is not rebound by number. No reconstructed decision is promoted. F1–F7 retain provisional current-source associations, not archive-verified owner decisions. No owner-register bytes were edited.

Original Stage 1 issue text remains present with later dispositions for validated CRS interpretation and the four supporting documents located by the Stage 1 readiness review. The still-missing F0 reconstruction evidence report and missing source archive are not marked recovered. Other inherited issues remain open.

## Validation and baseline comparison

| Run | Test files | Passed | Failed |
| --- | ---: | ---: | ---: |
| Original master baseline, preserved Stage 1 evidence | 39 | 303 | 18 |
| Stage 1 checkout, preserved evidence | 41 | 333 | 18 |
| Stage 2 numerical/engine tests | 2 | 52 | 0 |
| Stage 2 full regression suite | 43 | 385 | 18 |

The baseline is master `c7d3b5ca17266527eec266a3b4bb122568b2cc9e`. The comparison reuses the exact SHA-256-verified raw master and Stage 1 results established in the binding readiness review, with the same Node v22.18.0 and shared dependency versions; it does not claim a new master execution. All 321 original master test statuses and all 351 Stage 1 test statuses are unchanged. The 18 exact failure names and first-line failure messages match master. Raw report hashes and individual comparisons are recorded in [validation.json](validation.json).

| Existing failing file | Failures | Baseline limitation retained |
| --- | ---: | --- |
| `src/spaceAnalytics/floorSynchronization.test.js` | 6 | Historical F6 identities/migration expectations no longer describe the master sources. |
| `src/spaceAnalytics/relationships.test.js` | 1 | Historical versus current positive-intersection identity set differs. |
| `src/utils/featureColors.test.js` | 2 | Existing F2/F6 fallback color gaps. |
| `src/utils/routeAnchors.test.js` | 9 | Old exact-name lookups fail before route assertions execute. |

No historical assertion was changed, skipped or deleted. The full suite is still not green. Passing unchanged suites include routing orchestration, route instructions, room catalog, camera, correspondence geometry/panel/worker and overlap layers. No live browser, pointer/touch, rendering or accessibility certification is claimed by these offline checks.

The numerical tests cover analytical rectangles, concavity, disjoint MultiPolygons, holes/islands, nested/duplicate/touching features, union/intersection/difference, large-coordinate arithmetic, invalid topology and empty-set rejection, triple-category overlap conservation, explicit precedence gates, source/checksum/fingerprint failures, partial invalid-source exclusion, physical-inventory gates, conditional F0 rules, a PROJ coordinate reference, independent ellipsoidal meridian integration, local inverse/forward checks, and all-source edge-sampling convergence.

Executed commands:

```text
node scripts/analyze-area-engine.cjs
node scripts/analyze-area-engine.cjs --check
npm test -- --run src/spaceAnalytics/areaGeometry.test.js src/spaceAnalytics/areaEngine.test.js --reporter=json --outputFile=.tmp/stage2-numerical-tests.json
npm test -- --run --silent --reporter=json --outputFile=.tmp/stage2-regression-tests.json
npm run build
python docs/spatial-analysis-phase1/stage-2/verify.py
git diff --check
```

The analyzer and reproducibility check exit 0. Numerical tests exit 0; the full suite exits 1 solely for the 18 established failures. The build exits 0 with 1,030 transformed modules and the existing Vite CJS deprecation / large-chunk warnings. Initial sandbox analyzer/test runs could not load local files through esbuild; approved execution outside the sandbox completed the checks. No configuration was changed to work around those restrictions.

## Files created and modified in Stage 2

Created (including files recovered from the interrupted Stage 2 session):

```text
src/spaceAnalytics/areaGeometry.js
src/spaceAnalytics/areaAllocation.js
src/spaceAnalytics/areaEngine.js
src/spaceAnalytics/areaGeometry.test.js
src/spaceAnalytics/areaEngine.test.js
scripts/analyze-area-engine.cjs
scripts/analyzeAreaEngine.mjs
data/space-analytics/phase1/area-analysis.json
docs/spatial-analysis-phase1/stage-2/pre-stage2-inputs.json
docs/spatial-analysis-phase1/stage-2/source-provenance.json
docs/spatial-analysis-phase1/stage-2/geometry-validation.json
docs/spatial-analysis-phase1/stage-2/metric-availability.json
docs/spatial-analysis-phase1/stage-2/METRIC-AVAILABILITY.md
docs/spatial-analysis-phase1/stage-2/unresolved-issues.json
docs/spatial-analysis-phase1/stage-2/verify.py
docs/spatial-analysis-phase1/stage-2/validation.json
docs/spatial-analysis-phase1/stage-2/MEASUREMENT-CONTRACT.md
docs/spatial-analysis-phase1/stage-2/STAGE-2-REPORT.md
```

Modified preexisting file: **`package.json` only**, adding pinned `proj4: 2.22.0` for explicit ellipsoidal coordinate transformation. Existing `polyclip-ts` and JSTS dependencies are reused. Installed geometry/transitive versions are recorded because package lockfiles are ignored by the preexisting repository configuration. Ignored `.tmp/`, local dependencies/lock metadata and `dist/` contain generated tooling, validation or build output. Earlier Stage 1 additions remain separate and unchanged.

## Protected files and remaining Stage 3 implications

All **173 protected-file SHA-256 values** match the Stage 1 manifest. All eight source GeoJSON files remain byte-identical to master. The pre-Stage-2 manifest covers **997 files**; every file except the declared `package.json` dependency addition is unchanged, including Stage 1 evidence, owner registers, original tests, routing, floor switching/search, 3D rendering, Floor Above and Below Analysis, current production pointer and Netlify deployment configuration. The new engine has no production application import. `production_activation` remains `false`.

| Unresolved evidence or data question | Implication for an explicitly authorized future Stage 3 |
| --- | --- |
| F0 missing owner archive / checksum conflict; F1–F7 unpinned reviewed archives | Keep technical and owner-authoritative statuses separate. Retrieve reviewed bytes or document scoped owner adoption of current hashes and membership; do not silently insert hashes into old registers. |
| Complete floor boundaries not independently established | Show gross area and gross-denominator percentages as unavailable. F0/F2/F5 candidates passing containment still need completeness/adoption evidence; mapped union cannot substitute. |
| F0 FID 96 identity, stair numbering/membership, elevator shaft/car and exit representation | Keep historical meanings scoped and traceable; do not treat numerical ID matches as owner binding or component counts as staircases. |
| F1 undigitized office/cafe/other subareas and missing F1-012 geometry; F3 help desk/collection groups; F6 named stair group | Expose unresolved membership/subareas and unknown coverage. No fabricated boundary splits, access fractions or group allocations. |
| F4 Help Desk 7 physical counter versus broader service-zone scope | Withhold whole-polygon obstruction allocation until representation is reconciled. |
| Shelves/aisles, fixtures and ambiguous structural/stair/elevator components | Keep obstruction totals and net usable/walkability unavailable without complete physical geometry and scoped evidence. Access labels cannot fill the gap. |
| Cross-category overlaps and mixed/unknown access | Present category coverage as non-additive or use the explicit exclusive/shared buckets. No stacked additive totals or inferred public/restricted split. |
| F0-P01 adoption and footprint gate | Continue to show unavailable until supported; any later result stays a conditional mapped-model quantity, separate from physical and wheelchair access. |
| Unknown positional/survey accuracy and horizontal grid-area definition | Carry method, units, source version and precision qualification with displayed measurements. |
| 18 established baseline failures | Repair in a separate authorized task before clean production regression acceptance; current results do not validate route assertions that never ran. |
| Runtime/browser integration not performed | Future integration requires its own performance, interaction, rendering and accessibility checks. This delivery adds no dashboard or production activation. |

Detailed issue records and unavailable-metric reasons are retained in [unresolved-issues.json](unresolved-issues.json). **Stop after Stage 2. Stage 3 requires explicit authorization.**
