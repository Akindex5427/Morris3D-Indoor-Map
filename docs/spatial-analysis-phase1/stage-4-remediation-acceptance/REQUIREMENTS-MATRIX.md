# Remediation acceptance requirements

43 PASS / 0 FAIL / 0 NOT VERIFIED for the requested closure checks. S4-AR-04 spreadsheet-runtime certification remains unverified and is retained as a separate nonblocking limitation, not counted as a completed certification.

| ID | Requirement | Status | Evidence / implementation |
|---|---|---|---|
| R01 | Immutable audit baseline, correct branch and HEAD | PASS | review-evidence/pre-audit.json; integrity-verification.json |
| R02 | Exact remediation changes against genuine pre-remediation snapshot | PASS | One existing hook, one new proof-store module, one new test file and one new browser script; source.diff recomputed and matched |
| R03 | Original acceptance and all pre-audit files preserved | PASS | 1379 existing files unchanged, including 97 original acceptance artifacts and all remediation documents |
| R04 | Complete verification-to-export lifecycle traced | PASS | useSpatialAnalysis.js:27, :36, :50, :64, :80, :97, :140; sourceVerificationState.js; BuildingAnalysisPanel.jsx:23, :44; analysisExports.js |
| R05 | Old proof invalidated when newer verification starts | PASS | H01; B02 pending display, disabled native export attempts and DOM trace |
| R06 | Superseded successful responses rejected | PASS | H02/H06 actual deferred publication; B07/B11 real browser network races |
| R07 | Superseded failed responses rejected | PASS | H03 actual deferred publication; B08 current complete result survives old failure |
| R08 | Known F6 failure persists across immediate navigation to F7 | PASS | B04 persistence; B14 immediate navigation is the first action after the checksum alert |
| R09 | Recovery requires successful fresh source verification | PASS | B06 native recovered exports; H03 latest proof generation |
| R10 | Display and both export formats share current contribution set | PASS | export-comparison.json; native before/partial/recovered/unavailable samples |
| R11 | Missing and HTTP-error F6 source withheld | PASS | B10-404 and B10-503; explicit exclusion reasons and native exports |
| R12 | Network failure withheld without fabricated zero | PASS | B10-abort; remaining seven floors preserved |
| R13 | Syntactically valid wrong-checksum source rejected | PASS | B03 original-style whitespace change; H08 actual source validator |
| R14 | Incorrect geometry/fingerprint evidence rejected | PASS | H07 isolated actual validator; B13 pinned artifact rejection; B15 end-to-end map catalog identity rejection |
| R15 | Cancelled pending verification cannot restore prior success | PASS | B07 rapid navigation and H04 explicit cancellation/publication attempt |
| R16 | Retry supersedes still-unresolved requests | PASS | B09 genuine F0 error enables Retry while F6 remains held; H05 reset generation |
| R17 | Observed render/effect transitions do not expose stale complete proof | PASS | B02/B03 MutationObserver trace of DOM commits and disabled download activation; source guards audited |
| R18 | Correction introduces no geometry recalculation or scientific promotion | PASS | Preserved engine/artifact/register hashes; numeric reducer only; export status assertions |
| R19 | Original independent failure reproduction retained and freshly executed | PASS | review-evidence/original-reproduction: only output/console instrumentation, added strict partial assertions |
| R20 | Separately constructed independent runtime verification | PASS | 17 independently authored browser scenarios plus eight separately authored state/provenance probes; remediation browser script not used for independent closure |
| R21 | All eight valid sources yield complete expected coverage | PASS | B01; independent-arithmetic.json uses authenticated floor values and math.fsum |
| R22 | Seven valid floors excluding F6 yield 30814.653632913716 m² | PASS | B03 and native export samples; independent arithmetic |
| R23 | No valid contributions yields UNAVAILABLE/null | PASS | B12 real all-source HTTP failure and actual CSV/JSON; H05 |
| R24 | F-All retains partial contribution set | PASS | B05 native all-floor-partial exports |
| R25 | Repeated export attempts respect pending/failure/recovery | PASS | B02 three rounds of native disabled-button activation produce no downloads; downloaded pairs at subsequent states |
| R26 | Presentation rounding does not change export precision | PASS | DOM raw data-value equals JSON value; CSV numeric values parse identically; 558 records per pair |
| R27 | Included/excluded floors, reasons and source versions retained | PASS | All fields cross-compared in export-comparison.json; F6 contributes no numeric value after failure |
| R28 | Unavailable metrics, provisional classifications and owner limits preserved | PASS | Actual downloads: A/E/F/F0_model null, numeric C/D provisional, all owner_authoritative false |
| R29 | Consistent export schema and record counts | PASS | 27 fields and 558 records per native export pair, including unavailable records |
| R30 | Full automated suite independently executed | PASS | full-tests.json and review-evidence/full-tests.log; 474 total / 456 pass / 18 fail / 0 skipped |
| R31 | Each historical failure mechanism and identity compared | PASS | REGRESSION-COMPARISON.md; full baseline/reported/fresh error arrays in regression-details.json |
| R32 | Floors, comparison, four modes and category highlighting regressions | PASS | 77 fresh existing scenarios: browser, remediation, stage4-settled suites |
| R33 | Search, camera, map picking and Floor Above/Below preserved | PASS | browser and integration-settled suites; same analytical assertions retained |
| R34 | Same-floor and multi-floor routing regressions | PASS | integration-settled: 0174 to 0181; stage4/remediation-integration: F1 to F3 |
| R35 | Responsive layouts, dark theme, keyboard, loading and retry regressions | PASS | Six viewport sizes; existing accessibility/mode checks; error/retry scenarios |
| R36 | Native voice race reported transparently | PASS | S4-AR-02 remains OPEN; two suites reuse explicitly disclosed voice-ready wait, not unqualified original-script passes |
| R37 | Protected sources/registers and all 1610 identities authenticated | PASS | independent-state.json: SHA-256 and canonical geometry checks, all eight sources/registers |
| R38 | F0 owner mismatch and metric availability preserved | PASS | Manifest F0 mismatch retained; no owner authority promoted; original availability files unchanged |
| R39 | Stage 2 artifact, calculation version and projection authenticated | PASS | Reference artifact hash, embedded/external manifest equality, canonical version hash, methodology and supporting hashes |
| R40 | Production build executed without activation or artifact copying | PASS | build-verification.json and review-evidence/build.log; production flag false, launcher/fetch absent |
| R41 | Audit-only boundary preserved; no Stage 5 or Git/deployment mutation | PASS | Pre/post repository and Git metadata hashes; only new review files plus ignored generated outputs |
| R42 | Findings, readiness, evidence and exact inventory delivered | PASS | ACCEPTANCE-REPORT.md, STAGE-5-READINESS.md, FILES.md and machine-readable evidence |
| R43 | Spreadsheet concern and preexisting archive discrepancy preserved separately | PASS | S4-AR-04 retained; S4-RAC-01 documents two pre-audit ZIPs with identical existing evidence payloads |
