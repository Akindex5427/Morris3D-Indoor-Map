# Stage 4 acceptance requirements

51 review criteria: 45 PASS, 4 FAIL, 2 NOT VERIFIED. Criteria split the supplied audit requirements into independently assessable checks; a static-data pass does not override the runtime failures. Supporting JSON paths below are in review-evidence unless stated otherwise.

| ID | Requirement | Result | Implementation / validation evidence |
|---|---|---|---|
| R01 | Required development branch and unchanged HEAD | **PASS** | repository-comparison.json: branch/head |
| R02 | Stage 4 modifications confined to authorized analytical integration | **PASS** | Pre-stage4 hash comparison: two modified, 75 added, zero deleted; declared inventory matches |
| R03 | Protected Stage 1/2 evidence preserved | **PASS** | All pre-stage4 evidence hashes unchanged; Stage 2 manifest/supporting hashes authenticated |
| R04 | Original source GeoJSON and owner registers preserved | **PASS** | probes.cjs: all eight source/register hashes and 1,610 geometry fingerprints |
| R05 | No Stage 4 dependency, routing-engine or deployment-configuration changes | **PASS** | Pre-stage4 hash comparison; package/App/Map3D/timeline differences from HEAD predate Stage 4 |
| R06 | No production analytical activation | **PASS** | current.json false; build-verification.json: launcher/fetch absent and artifact not copied |
| R07 | Historical absence of remote push/merge/deployment | **NOT VERIFIED** | S4-AR-05: local repository cannot prove remote activity; host/service audit records needed |
| R08 | Exact added/modified/deleted/untracked inventory | **PASS** | FILES.md and repository-comparison.json; ignored evidence is included in content inventory |
| R09 | All authenticated F0-F7 floors participate | **PASS** | probes.cjs and stage4-settled/browser-validation.json |
| R10 | 35,106.92 m² reproducible from authenticated artifact | **PASS** | 35106.92340311711 m²; independent source-and-export-probes.json and export-comparison.json |
| R11 | Compatible per-floor sums without vertical dissolution | **PASS** | buildingAnalysis.js scalar reduction; independent math.fsum and automated separate-level fixture |
| R12 | No Stage 4 geometry recalculation or repair | **PASS** | buildingAnalysis.js only sums supplied measurements; preserved engine/artifact/source hashes |
| R13 | Every known invalid/missing floor produces partial or unavailable totals | **FAIL** | S4-AR-01: initial fault passes, but a later detected F6 mismatch leaves COMPLETE totals |
| R14 | Duplicate floor and feature identities rejected | **PASS** | Fresh full suite: buildingAnalysis tests; independent duplicate-F6 mutation |
| R15 | Source/provenance/method/unit mismatches rejected at aggregation boundary | **PASS** | probes.cjs and buildingAnalysis.test.js; runtime cache integration failure is R13 |
| R16 | Functional/access classifications remain provisional | **PASS** | 558 native export records, source probes and browser modes; no owner promotion |
| R17 | Overlapping category unions not added across categories | **PASS** | buildingAnalysis.js collection null/nonadditive flags; full-suite allocation tests |
| R18 | Exclusive/shared allocation conserves semantic union | **PASS** | Independent per-floor sums and actual-artifact building allocation test |
| R19 | A/E/F and historical F0 model remain unavailable | **PASS** | Native exports all null; browser metric switching; injected numeric unsupported-metric test |
| R20 | Units, methodology, calculation and verification status, provenance retained | **PASS** | All 27 export fields cross-compared for 558 records; late-invalidity exception R13/R31 |
| R21 | Stage 3 dashboard controls and map modes remain usable | **PASS** | 14+8+32+3 regression scenarios completed, with integration voice wait disclosed |
| R22 | Building values and status reflect current validation evidence | **FAIL** | S4-AR-01: simultaneous F6 checksum alert and COMPLETE VERIFIED building result |
| R23 | Eight-floor comparison charts remain available | **PASS** | stage4-settled: all eight rows and shared floor controls; remediation: rows simultaneously visible |
| R24 | Cross-floor category highlights select exact source membership | **PASS** | stage4-settled: C unknown, D mixed/unknown on F0/F1/F6; all-floor source data checks |
| R25 | Ordinary floor changes clear stale analytical highlights | **PASS** | stage4-settled: repeated floor switches and return; integration stale-response cancellation |
| R26 | Same-floor category selection preserves room/search/camera/routes | **PASS** | stage4-settled and integration-settled: unchanged camera, correspondence and route state |
| R27 | Existing room search and representative routes remain usable | **PASS** | Live F1/F3 routes and native map picking; 18 historical failures remain explicit S4-AR-03 |
| R28 | Existing floor/map controls authoritative including F-All | **PASS** | All comparison buttons share App floor state; all-floor-result.json: F-All then F7 |
| R29 | Compact/expanded/mobile layouts usable | **PASS** | Six viewport sizes 320x568 through 1440x1000, touch, resize, collapse and reachable map controls |
| R30 | Sampled keyboard/focus/ARIA/contrast behavior acceptable | **PASS** | Native tab/radio/select keyboard tests; F-All 3px visible outline; dark selected-tab ratio 9.792:1; screenshots. Not full assistive-technology certification. |
| R31 | Exports derive from currently validated dashboard records | **FAIL** | S4-AR-01: same cached report is used, but remains exportable after a detected current source failure |
| R32 | Numeric export precision preserved | **PASS** | 558 native CSV/JSON records equal independent values; no display rounding in export |
| R33 | Null export values never substituted with zero | **PASS** | Native CSV explicit null token parses as JSON null; unsupported metrics remain null |
| R34 | Partial records contain included/excluded floors and reasons | **PASS** | Actual initial F6 fault download and mutation cases; late failure does not create partial record (R13/R31) |
| R35 | Provisional/unavailable statuses preserved in exports | **PASS** | Native cross-format comparison and actual exporter tests |
| R36 | Export source identifiers/checksums/method/provenance retained | **PASS** | export-comparison.json: every field cross-compared, not just numeric totals |
| R37 | CSV commas, quotes and embedded newlines round-trip | **PASS** | Actual serializer probes parsed with Python csv; quoted/multiline sample preserved |
| R38 | Spreadsheet formula protection across spreadsheet import behavior | **NOT VERIFIED** | S4-AR-04: tested prefix guards pass; leading LF not prefixed; no spreadsheet-runtime import test |
| R39 | Unchanged inputs serialize deterministically | **PASS** | Repeated actual CSV/JSON serializer calls are byte-identical |
| R40 | Native downloads valid and match displayed quantities | **PASS** | Native browser streams, parsed CSV/JSON and data-value comparisons; current validity exception R31 |
| R41 | Full automated suite executed with raw output | **PASS** | full-tests.log/full-tests.json; 465 total, 447 passed, 18 failed, zero skipped; exit 1 accurately retained |
| R42 | Each failing identity and mechanism compared with pre-Stage4 baseline | **PASS** | REGRESSION-COMPARISON.md and regression-details.json: all 18 match error and source site |
| R43 | No new/missing/changed baseline test statuses or silent test repairs | **PASS** | 434 baseline identities unchanged; 31 new passing tests; original test file hashes unchanged |
| R44 | Reported 77 successful browser scenarios reproducible with unchanged assertions and timing | **FAIL** | S4-AR-02: original suites abort on voice discovery race; all 77 complete only with disclosed audit wait in two suites |
| R45 | Browser counts, screenshots and console errors captured | **PASS** | browser-results.json; 79 final scenarios: 78 pass, one fail; 89 raw observations: 85 pass, four fail |
| R46 | Local production build and warnings recorded | **PASS** | npm run build exit 0; 1044 modules, 19.67s; same three JS bundle bytes/hashes as Stage 4 |
| R47 | Stage 2 artifact, calculation manifest and protected inputs authenticated | **PASS** | SHA-256, canonical manifest-derived calculation version, source/register/support hashes; historical Stage 1 app edits disclosed |
| R48 | All 1,610 source identities accounted for | **PASS** | F0..F7 counts 148/355/243/288/199/149/138/90; row IDs and geometry fingerprints verified |
| R49 | Known F0 owner mismatch and owner-authority limitations retained | **PASS** | F0 actual a3de5bee… vs expected be9de3a4…; owner_source_status mismatch; no authority promotion |
| R50 | Formal findings/readiness and evidence deliverables | **PASS** | ACCEPTANCE-REPORT.md, STAGE-5-READINESS.md, this matrix and FILES.md |
| R51 | Audit makes no implementation/test/config changes and starts no Stage 5 | **PASS** | 1185 existing repository files unchanged; generated outputs and host Git metadata disclosed; no commit/push/deploy |
