# Independent Stage 4 remediation acceptance

**PASS — S4-AR-01 independently verified as resolved; Stage 4 accepted within the documented scope.**

**Stage 5 readiness: READY. Stage 5 authorization: NONE. Stage 5 has not started.**

Reviewed on 2026-11-14 (America/Chicago), branch `feature/spatial-analysis-phase1`, HEAD `6e68f42de4ec8f1ec02316af25d6478d68e309b6`. This is a fresh technical acceptance audit using independently constructed probes in the shared repository; it is not an external human certification. Earlier remediation conclusions were treated as claims to test. The original FAIL report remains unchanged; this new decision records the subsequent remediation acceptance.

| Evidence | Fresh result |
|---|---|
| Closure requirements | 43 passed / 0 failed / 0 not verified, within the defined closure scope |
| Full automated suite | 474 total; 456 passed / 18 unchanged historical failures / 0 skipped |
| Browser scenarios | 95 passed / 0 application failures / 0 skipped: original reproduction 1, separate independent scenarios 17, existing regressions 77 |
| Independent non-browser state/provenance probes | 8 passed, reported separately from browser counts |
| Audit harness attempts | One preserved setup timeout; 96 raw observations including 95 passes and that one harness failure |
| Native download comparison | 15 CSV/JSON pairs, 558 records and 27 fields each |
| Production build | Passed, exit 0; built in 22.69s; existing warnings |
| Preserved repository files | All 1379 pre-audit files unchanged; original 97 acceptance artifacts preserved |
| Blocking findings | 0 |

## Independent closure evidence

The original audit reproduction was run against the real application with only output redirection and console capture added. Its essential setup was preserved: authenticate eight floors, alter a later F6 response by appending whitespace, select F6, detect the checksum failure and download JSON. The fresh result is PARTIAL with `stale_complete_result=false`, seven included floors and 30814.653632913716 m². Added assertions reject the former stale eight-floor result. No application or original script change was used to obtain this outcome.

The independent browser probes were authored separately from the remediation test and exercised the live React application and native Blob downloads. B01-B08 establish complete, pending, corrupted-source, cross-floor, all-floor, recovery and superseded-response behavior. B09 tests a genuine retry while F6 remains unresolved, enabled by a separate retained F0 error. B10 tests 404, 503 and network abort. B11 delivers an old initial building success after a newer selected-floor failure. B12 forces all eight sources unavailable and obtains null/UNAVAILABLE exports. B13 verifies pinned-artifact rejection of changed fingerprint metadata. B14 navigates to F7 as the first action after the failure alert. B15 injects changed geometry only into the initial map-catalog response, restores genuine later source bytes, and verifies that map geometry identity rejection still removes F6 from the aggregate.

H01-H08 independently invoke the actual proof-store, validator and aggregator, including genuine deferred old-success/old-failure publication attempts after newer results. This matters because selected-floor HTTP responses may be aborted by the browser before application publication; those network observations alone are not treated as proof of the generation guard. H07 isolates the fingerprint validator with cloned in-memory expected metadata and genuine bytes; the real application correctly rejects altered artifact metadata earlier at its pinned checksum gate. No protected file or source fingerprint was edited.

The DOM MutationObserver trace in independent-browser/transition-trace.json records rendered commits during the first late-failure sequence; none shows F6 selected with the stale complete value. Pending exports are disabled and repeated native disabled-button activation creates no downloads. All downloaded reports match the raw displayed value and independently summed included floors. This is observed transition coverage plus source inspection, not a mathematical proof over every scheduler interleaving or a continuous polling guarantee.

One audit harness step initially attempted Retry with only pending checks, when the UI intentionally exposes Retry only after an error. That attempt timed out after eight passing independent scenarios. It is preserved with its initial script, log data and screenshot. The remaining scenarios were resumed from a fresh page with a real F0 failure plus unresolved F6, retaining the retry assertion. This is an audit setup correction, not an application repair or a concealed passing run.

## Actual implementation mechanism

`useSpatialAnalysis.js:27` creates one proof store per mounted hook. Both initial building requests and selected-floor requests publish into that store. `sourceVerificationState.js:22` increments the floor's generation and replaces its old proof with a pending row before new acquisition. `settle` at line 28 accepts only the current generation. `cancel` at line 33 closes the generation, converts a still-pending row to an explicit interrupted error, and preserves completed unrelated proofs.

The selected-floor path authenticates bytes and canonical geometry fingerprints, then binds the same bytes to the loaded catalog before publishing success (`useSpatialAnalysis.js:91-100`). Any checksum, network or identity error publishes an error proof. The render-time comparison mask at line 36 withholds a newly selected floor before its effect starts and masks every proof on a retry-generation change. Aggregate computation consumes that effective comparison array; the panel at `BuildingAnalysisPanel.jsx:23` and both native exporters use the resulting same report. There is no independent export cache or label-only workaround.

Pending, failed and cancelled proofs therefore contribute no numeric area. The aggregator preserves the valid other floors, explicitly lists exclusions, and returns null/UNAVAILABLE if none qualify. It sums saved compatible per-floor values; it performs no new polygon union, projection, geometry repair or vertical dissolve. Technical verification remains separate from completeness and owner authority. A partial total may be technically VERIFIED for the seven included floors while explicitly PARTIAL; it never claims all eight are current.

## Numerical and source integrity

Artifact SHA-256: `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`. The embedded/external manifest, canonical calculation version, implementation/supporting hashes, reconciliation, package manifest, eight source files and eight owner registers were authenticated. Every source row and canonical geometry fingerprint is accounted for: F0-F7 counts 148, 355, 243, 288, 199, 149, 138, 90 = 1610.

Independent Python `math.fsum` over the authenticated reference values gives 35106.92340311711 m² complete and approximately 30814.653632913716 m² without F6 (floating-point comparisons use 1e-9 m² tolerance). Display rounding alone yields 35,106.92 and 30,814.65. Exports retain calculation precision. This is summed mapped polygon union coverage on vertically distinct floors, not gross building area, obstruction-free area or verified walkable area. A/E/F/F0_model remain null; supported numeric C/D remain PROVISIONAL; owner_authoritative stays false. F0 owner-source mismatch is preserved.

Every native export field was compared across CSV and JSON, including source identifiers/versions, excluded-floor reasons, verification/completeness, units, methodology and nulls. After F6 failure, its numeric contributions are absent; retained source references describe provenance and exclusions, not accepted contribution. No spreadsheet-runtime safety certification is claimed.

## Regression, build and preservation

All 465 pre-remediation test identities retain their statuses. The nine remediation additions pass. Each of the 18 failures matches both the accepted 465-test baseline and reported 474-test remediation result by exact file/full test name, first error and first project failure site. No changed mechanism, new failure, missing test or unexpected historical pass was found. Raw stdout and stderr and all machine-readable results are retained. The suite's exit code 1 is accurately reported.

The 77 existing browser scenarios were freshly executed, including F0-F7, four modes, highlights, search, native map picks, camera, Floor Above/Below Analysis, same-floor 0174-to-0181 routing, F1/F3 routes, responsive layouts, dark theme, keyboard, loading, corrupt inputs and retry. Stage4 and integration use the already documented native-voice wait while retaining the original analytical assertions. They are qualified settled replays, not unqualified original-timing passes; S4-AR-02 remains open. Console errors from deliberate HTTP/network faults are preserved and distinguished from uncaught page exceptions; routing/centerline warnings remain visible.

The local production build passed with the existing Vite CJS deprecation and >500 kB chunk warnings. JS bundle byte sizes/hashes are in build-verification.json; equality with the remediation build is `True`. The Stage 2 artifact was not copied, the analytical launcher/fetch are absent from output, and the production flag remains false. No deployment occurred.

The immutable baseline was captured before tests. Remediation changes were identified from the genuine pre-remediation hash manifest and saved hook bytes, not Git HEAD. Recomputing the unified source diff reproduces source.diff exactly: one modified hook and three new implementation/test/browser files. During this audit, all 1379 preexisting files, prior reports, tests, scientific artifacts and configurations remain unchanged. Git metadata differences are fully recorded in integrity-verification.json. Ignored dist and node_modules/.vite outputs were regenerated by the authorized tests/build/server; they were not committed. Two preexisting unlisted ZIP containers are documented separately below.

## S4-AR-01 — HIGH — VERIFIED RESOLVED

**Requirement:** Current source proof invalidation, asynchronous safety and exports

**Exact reproduction:** Original stale-source.cjs reproduced with output redirection and console capture. Separate B01-B15 probes cover pending, late corruption, navigation, races, failures, retry and geometry identity. H01-H08 independently exercise real proof-store/validator/aggregation code with deferred completions.

**Expected:** F6 excluded on pending/failure; partial 30814.653632913716 m² for seven valid floors; recovery only after fresh success; no old completion may restore invalid proof.

**Actual:** Original stale_complete_result is false. Independent native CSV/JSON and display agree at complete, partial and unavailable states. Superseded publication attempts return false. No new blocking failure observed.

**Source / line:** src/hooks/useSpatialAnalysis.js:27, :36, :50, :64, :80, :97, :140; src/spaceAnalytics/sourceVerificationState.js:14, :22, :28, :33

**Recommendation:** Close S4-AR-01 within the reviewed scope; retain transition/race tests for future authorized QA.

**Evidence:** `review-evidence/original-reproduction/validation.json`, `review-evidence/independent-state.json`, `browser-results.json`, `export-comparison.json`.

**Blocks S4-AR-01 closure / Stage 4 acceptance / Stage 5 readiness:** NO / NO / NO.

## S4-AR-02 — MEDIUM — OPEN — NONBLOCKING

**Requirement:** Repeatable browser regression harness

**Exact reproduction:** The existing scripts compare whole correspondence-panel text while native local voice discovery can update its narration status. Original acceptance evidence retains three failures; current replay reuses the documented voice-ready wait before the same assertions.

**Expected:** Deterministic verification of stable analytical state without a device-voice timing race.

**Actual:** 77 existing scenarios pass with the disclosed wait in Stage4 and integration suites. No unqualified clean original-timing pass is claimed and no existing script was repaired.

**Source / line:** review/spatial-analysis-stage4-browser.cjs:59, :63; review/spatial-analysis-integration.cjs:40, :42; src/utils/analysisSpeech.js:12, :70

**Recommendation:** Retain as an explicit Stage 5 QA risk and authorize a focused harness correction separately; does not invalidate the independently authored closure probes.

**Evidence:** `browser-results.json`, `review-evidence/run.cjs`, `../stage-4-acceptance-review/review-evidence/stage4-initial/browser-validation.json`.

**Blocks S4-AR-01 closure / Stage 4 acceptance / Stage 5 readiness:** NO / NO / NO.

## S4-AR-03 — MEDIUM — OPEN — NONBLOCKING

**Requirement:** Historical automated regressions and Stage 5 risk disposition

**Exact reproduction:** Run the complete npm test command recorded in review-evidence/tests-execution.json; compare path/fullName, first error and first project failure site against both baselines.

**Expected:** No new or changed failure mechanisms introduced by remediation; all historical risks remain visible.

**Actual:** 456 passed / 18 failed / 0 skipped. All 465 pre-remediation identities retain statuses, nine new tests pass, all 18 errors/sites match, and no historical failure unexpectedly passes. Six F6 synchronization, one relationship, two feature-color and nine routing-anchor cases remain.

**Source / line:** src/spaceAnalytics/floorSynchronization.test.js; src/spaceAnalytics/relationships.test.js:73; src/utils/featureColors.test.js:50, :86; src/utils/routeAnchors.test.js:151; exact sites in regression-details.json

**Recommendation:** Carry all 18 as named Stage 5 QA work items under explicit authorization. Reconcile fixtures/identities and authority before changes; no waiver, suppression or production-routing approval.

**Evidence:** `REGRESSION-COMPARISON.md`, `review-evidence/regression-details.json`, `full-tests.json`.

**Blocks S4-AR-01 closure / Stage 4 acceptance / Stage 5 readiness:** NO / NO / NO.

## S4-AR-04 — LOW — OPEN — NONBLOCKING

**Requirement:** Spreadsheet import/formula-safety boundary

**Exact reproduction:** Existing serializer prefixes =, +, -, @, tab and CR text; its rule omits leading LF. Original independent source-and-export-probes.json retains the leading-LF case. Current serializer bytes are unchanged.

**Expected:** Clearly scoped spreadsheet import protection with product/import evidence before broader safety claims.

**Actual:** Native CSV/JSON correctness and current verification consistency pass. No spreadsheet-runtime import certification was performed; no new evidence establishes a more serious exploit. Protected source metadata remains pinned.

**Source / line:** src/spaceAnalytics/analysisExports.js:29, :31

**Recommendation:** Preserve the concern, define supported spreadsheet imports, and obtain separate authorization for additional tests or changes. Not a blocker to source-state remediation acceptance.

**Evidence:** `export-comparison.json`, `integrity-verification.json`, `../stage-4-acceptance-review/review-evidence/source-and-export-probes.json`.

**Blocks S4-AR-01 closure / Stage 4 acceptance / Stage 5 readiness:** NO / NO / NO.

## S4-RAC-01 — INFORMATIONAL — DOCUMENTED — NONBLOCKING

**Requirement:** Evidence inventory and provenance

**Exact reproduction:** Compare the current pre-audit files with remediation FILES.md, then CRC-test the two ZIPs and hash each entry against its existing evidence path without extracting files.

**Expected:** Every preexisting evidence container is identified and its payload traceable.

**Actual:** evidence.zip and review-evidence.zip were present before this audit but absent from the prior 92-file inventory. Both archives open, pass CRC checks and contain byte-identical existing evidence. Their creation provenance was not inferred; no implementation discrepancy results.

**Source / line:** docs/spatial-analysis-phase1/stage-4-remediation/FILES.md; evidence.zip; review-evidence.zip

**Recommendation:** Include these containers in future evidence inventories. Preserve the previous inventory rather than rewriting it.

**Evidence:** `review-evidence/preexisting-archives.json`, `review-evidence/pre-audit.json`.

**Blocks S4-AR-01 closure / Stage 4 acceptance / Stage 5 readiness:** NO / NO / NO.

## Decision and stop boundary

The independently observed correction, preserved analytical evidence and adequate regression results satisfy the requested acceptance criteria. **Stage 4 is accepted within the documented scientific and development scope; S4-AR-01 is closed.** The historical nonblocking findings are explicitly retained, not waived. Stage 5 is technically READY for separately authorized QA work. Readiness does not authorize implementation, test repairs, protected-data changes or deployment.

No application, existing test, source geometry, register, artifact or previous report was modified. No commit, merge, push, deployment or Stage 5 work was performed. Stop after this audit and await explicit authorization.
