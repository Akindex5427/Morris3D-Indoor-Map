# Stage 4 independent acceptance and Stage 5 readiness review

**Verdict: FAIL. Stage 5 readiness: NOT READY. Blocking finding: S4-AR-01 (HIGH).**

Reviewed Stage 4 — Building-Wide Analysis, Comparison and Reporting on branch `feature/spatial-analysis-phase1`, HEAD `6e68f42de4ec8f1ec02316af25d6478d68e309b6`. This is a fresh technical review of the actual workspace, not external certification or reliance on the earlier completion report. The supplied audit-only authorization is retained verbatim in review-evidence/AUTHORIZATION.md; the repeated attachment is byte-identical. Findings were documented without remediation.

The authenticated data reproduce **35106.92340311711 m²** (displayed **35,106.92 m²**) over F0-F7. The material failure is that a subsequently detected F6 source checksum mismatch does not invalidate the cached building result: both dashboard and native JSON still claim COMPLETE and VERIFIED for all eight floors. This violates the current-evidence requirement even though the saved Stage 2 arithmetic is correct.

| Verification | Fresh result |
|---|---|
| Requirements | 45 passed / 4 failed / 2 not verified, 51 criteria |
| Automated tests | 447 passed / 18 failed / 0 skipped; 465 total, all 18 historical mechanisms match |
| Existing browser coverage | 77 passed with disclosed native-voice wait in two audit replays; original script failures retained |
| Final browser scenarios including independent probes | 78 passed / 1 failed / 0 skipped; 79 executed |
| All browser attempt observations | 85 passed / 4 failed / 0 skipped; 89 observations, including repeats |
| Production build | Passed, npm run build, exit 0, 1044 modules, 19.67s; existing warnings |
| Stage 2 source/artifact integrity | Verified at rest; runtime validation propagation fails S4-AR-01 |
| Scope relative to pre-stage4 | Two modified files, 75 added, zero deleted; exact declared inventory matches |
| Existing repository files changed by audit | Zero of 1185; ignored outputs and host Git metadata disclosed below |

The browser counts do not claim 77 unchanged scripts passed cleanly. The three original aborted runs recorded 7 successful observations and 3 assertion failures; the 77-case final coverage includes separate, fully executed replays with a wait before taking the same correspondence snapshot. No assertion was removed or weakened. The independent F-All probe passed; the late-source-invalidation probe failed. Four captured browser console errors came from the deliberate 503 catalog test, with zero uncaught page errors. Console messages were captured for every regression-suite attempt and the F-All probe; the separate stale-source probe captured page exceptions and its application alert, but did not attach a console-message listener. Routing fallback/disconnected-component warnings remain in the console evidence and are not hidden. The local QA server also reported an old Browserslist database; no dependency update was made.

The production build emitted the Vite CJS API deprecation and chunks-over-500-kB warnings. Main JS is 1,549,395 bytes, Mapbox JS 1,677,627 bytes, and the correspondence worker 273,741 bytes. All three byte counts and SHA-256 hashes match the prior Stage 4 build. The analytical launcher/fetch are absent from the production JS and the analysis artifact was not copied. No new build regression was observed; this was not a deployment or production browser certification.

Independent checks authenticated the artifact, the exact embedded/external manifest, its canonical calculation-version hash, implementation/supporting hashes, all eight source and owner-register hashes, and every geometry fingerprint. The integrity probes did not recalculate polygon unions or regenerate the saved Stage 2 artifact. The required full automated suite does exercise existing engine tests in memory; all saved Stage 2 files remain unchanged. Floor identity counts are 148, 355, 243, 288, 199, 149, 138 and 90, totaling 1610. Independent per-floor arithmetic conserves C/D allocations; actual aggregation tests conserve the building partition. The native 558-record downloads cross-match all CSV/JSON fields and independently generated values. Missing/duplicate/hash/unit/method perturbations correctly produce partial results when supplied to the aggregator. The failure is the later hook-state transition.

Representative F0, F1, F3, F6, F7 and F-All interactions were exercised. Six viewport sizes, keyboard/tab/radio behavior, native map picks, room search, two-floor routing, camera preservation, compact/expanded mode, source errors, retry and stale-response cancellation were tested. Screenshot inspection covered the late mismatch, 320px layout and dark dashboard. Sampled dark selected-tab contrast was 9.792:1; native comparison focus showed a visible 3px outline. This is scoped accessibility evidence, not a full screen-reader or every-color WCAG certification.

## S4-AR-01 — HIGH: Known current source failure does not invalidate building totals or exports

**Requirement affected:** R13, R22, R31; master specification 4.1 complete/partial totals and 4.3 validated reporting

**Actual evidence:** stale-source-result.json records the F6 checksum alert while the UI and native JSON remain COMPLETE, VERIFIED, 8/8 floors, 35106.92340311711 m². stale-source.png shows both states together; stale-source-export.json preserves the actual download.

**File / line:** src/hooks/useSpatialAnalysis.js:24, :46, :52, :65, :67; src/components/BuildingAnalysisPanel.jsx:44

**Reproduction:** Run review-evidence/stale-source.cjs against the local server: open the dashboard, wait for all eight source checks to pass, intercept only subsequent F6 GeoJSON responses and append whitespace, then select F6 and download JSON. No source file is edited. Expected: exclude F6 with an explicit partial 30814.653632913716 m² result or withhold the aggregate pending revalidation. Actual: the selected-floor alert withholds its measurements but buildingInputs retains its earlier successful F6 proof.

**Impact:** The application knows the current floor source is invalid yet labels and exports its cached contribution as currently verified and complete. Static artifact arithmetic remains sound; runtime provenance assurance does not.

**Recommended corrective action:** Under separate remediation authorization, unify or invalidate building verification when selected-floor verification fails, including pending/error transitions; revalidate before restoring complete status. Add focused integration coverage for post-load source changes and exports. Re-audit the fix.

**Blocks Stage 5:** YES.

## S4-AR-02 — MEDIUM: Browser acceptance scripts race native voice discovery

**Requirement affected:** R44; repeatable browser regression evidence

**Actual evidence:** stage4-initial/browser-validation.json and stage4/browser-validation.json fail after three passes; integration/integration-validation.json fails after one pass. The only reported text difference is unavailable local voice becoming the default audio-ready message. Separate stage4-settled (20) and integration-settled (8) runs pass after waiting for the native voice-ready message.

**File / line:** review/spatial-analysis-stage4-browser.cjs:59 and :63; review/spatial-analysis-integration.cjs:40 and :42; src/utils/analysisSpeech.js:12 and :70

**Reproduction:** Execute the original browser suites in a fresh Chrome process. They snapshot all correspondence panel text before the asynchronous voiceschanged event; category/coverage interaction then compares that snapshot after discovery. It occurred twice in Stage 4 and once in integration during this audit.

**Impact:** A clean unchanged-script reproduction of the earlier 77-pass claim was not obtained. This failure does not demonstrate lost room/camera/route state, and the settled replay is explicitly qualified evidence.

**Recommended corrective action:** Authorize a later test-harness change to await native initialization or compare the stable analytical state separately from device voice availability, retaining the functional assertions. No existing script was changed by this audit.

**Blocks Stage 5:** NO.

## S4-AR-03 — MEDIUM: Eighteen historical automated failures remain unresolved

**Requirement affected:** R27, R41-R43; explicit Stage 5 risk disposition

**Actual evidence:** Full fresh suite: 465 total, 447 passed, 18 failed, 0 skipped. All 18 identities, first errors and first project failure sites match the accepted Stage 3 remediation baseline. REGRESSION-COMPARISON.md lists every exact test; regression-details.json preserves complete errors.

**File / line:** src/spaceAnalytics/floorSynchronization.test.js:16, :26, :36, :46, :50, :56; src/spaceAnalytics/relationships.test.js:73; src/utils/featureColors.test.js:50 and :86; src/utils/routeAnchors.test.js:151 (shared missing-room lookup; individual call sites in raw stacks)

**Reproduction:** Run the full npm test command documented in REGRESSION-COMPARISON.md against unchanged inputs.

**Impact:** F6 synchronization expectations, relationship inventory, color coverage and named routing anchors remain unresolved. Successful representative browser routes do not prove those historical cases work.

**Recommended corrective action:** Carry all 18 explicitly into authorized Stage 5 QA after S4-AR-01 remediation. Reconcile source identity/fixture expectations and owner authority before any changes; do not suppress failures or treat the suite as green. Require a documented disposition before production acceptance.

**Blocks Stage 5:** NO.

## S4-AR-04 — LOW: Spreadsheet formula protection has an unverified import boundary

**Requirement affected:** R38; spreadsheet-formula protection

**Actual evidence:** Actual CSV serializer outputs for =, +, -, @, tab and CR prefixes are apostrophe-protected. A leading LF followed by =1+1 is quoted but not apostrophe-prefixed. Python CSV parsing confirms the preserved LF; commas, quotes and embedded line breaks round-trip. No spreadsheet application was used to test execution/import behavior.

**File / line:** src/spaceAnalytics/analysisExports.js:29 and :31; review-evidence/source-and-export-probes.json; review-evidence/export-comparison.json

**Reproduction:** Run probes.cjs and collect.py. Inspect the injection case whose input is a leading LF plus =1+1; compare parsed_cell with the other prefix cases.

**Impact:** Serialization tests cover the implemented prefix rule, but do not establish formula safety across spreadsheet import settings or normalization. The pinned artifact contains no demonstrated malicious payload; this review does not claim an exploitable spreadsheet execution.

**Recommended corrective action:** Specify supported spreadsheet import behavior, broaden control-prefix cases if required, and perform actual import tests under separate authorization. Keep the broad safety requirement NOT VERIFIED until that evidence exists.

**Blocks Stage 5:** NO.

## S4-AR-05 — INFORMATIONAL: Local evidence cannot prove all historical remote actions or complete Git metadata preservation

**Requirement affected:** R07, R51; repository provenance and preservation limitations

**Actual evidence:** HEAD and branch remain unchanged; all 1185 pre-audit repository files are unchanged. Git observation records 128 added metadata files and 1 deleted old Codex checkpoint ref, with no modified preexisting Git file bytes. New objects belong to a Codex turn-diff capture tree: association verified=True. No audit Git mutation command occurred.

**File / line:** review-evidence/repository-comparison.json; review-evidence/git-metadata-observation.json; review-evidence/pre-audit.json

**Reproduction:** Compare pre-audit and final file/Git hashes, inspect the refs/codex capture tree using read-only git ls-tree/cat-file, and compare branch/HEAD. Remote hosting audit logs were not supplied.

**Impact:** Host capture metadata changes must be disclosed; entire .git preservation cannot be asserted. Local hashes alone cannot prove no earlier remote push or deployment. No commit, push, merge, branch change or deployment was performed by this audit.

**Recommended corrective action:** Retain the exact metadata inventory. If historical remote inactivity must be certified, obtain repository-host and deployment-service audit logs. No Git cleanup or reset is authorized or recommended here.

**Blocks Stage 5:** NO.

## S4-AR-06 — INFORMATIONAL: Source authentication does not resolve owner authority or unavailable metrics

**Requirement affected:** R16, R19, R49; scientific limitations

**Actual evidence:** Stage 2 artifact SHA-256 is 4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb. All 1610 geometries and eight source/register hashes match authenticated provenance. F0 owner-source status remains mismatch; current source a3de5bee… differs from expected owner source be9de3a4…. C/D remain provisional; A/E/F/F0_model remain unavailable.

**File / line:** docs/spatial-analysis-phase1/stage-2/source-provenance.json:54 and :55; src/spaceAnalytics/buildingAnalysis.js:186; review-evidence/source-and-export-probes.json

**Reproduction:** Run probes.cjs, inspect F0 source/expected-owner checksums, and inspect native JSON status and owner_authoritative fields.

**Impact:** 35106.92 m² is aggregate mapped horizontal coverage, not gross building, net usable, walkable, obstruction or 3D surface area. No owner approval follows from technical consistency.

**Recommended corrective action:** Preserve these limitations in Stage 5 and all reports. Obtain independent approved evidence before enabling unavailable metrics or changing authority; do not reinterpret zero or technical verification as approval.

**Blocks Stage 5:** NO.

## Baseline and preservation accounting

The actual comparison baseline is `docs/spatial-analysis-phase1/stage-4/pre-stage4.json`, not Git HEAD. It records 1110 pre-Stage4 file hashes; 1108 remain unchanged and two authorized dashboard/hook files changed. Seventy-five expected Stage 4 additions are present, including source, tests, browser scripts and documentation. All other tracked modifications and preexisting untracked files predate Stage 4; exact paths and Git status are retained in FILES.md and repository-comparison.json. The manifest supplies hashes, not original source contents, so no reconstructed historical diff is asserted.

The original Stage 1 protected-input snapshot differs at App.jsx, Map3D.jsx and MultiFloorRouteTimeline.jsx because of earlier integration. All three differences already exist identically in the accepted pre-Stage4 baseline; none changed during Stage 4 or this audit. The remaining 170 original protected-input hashes match. All Stage 1/2 evidence, source geometry, owner registers and current configurations match the applicable pre-Stage4 snapshot.

No application source, existing test/review script, configuration, protected evidence, owner register or source geometry was edited by this audit. Build/test/server commands generated ignored `dist/**` and `node_modules/.vite/**` outputs. Their exact present inventory is in review-evidence/generated-outputs.json; ignored outputs were not snapshotted before the audit, so individual byte changes within those directories cannot be reconstructed. These outputs were not committed. Host-associated Codex Git metadata additions/removal are separately inventoried; no Git cleanup was attempted. Branch, HEAD, index and the bytes of all remaining preexisting Git files are unchanged.

The report's failures do not imply that the Stage 2 source artifact is corrupt or that the historical 18 failures are new. Conversely, static source checks and successful representative routes do not excuse the reproduced invalid-status export. The prior report's successful checks did not exercise this transition. Remediation requires separate authorization. Stage 5 has not started; no push, merge or deployment was performed in the audit. Historical remote inactivity remains NOT VERIFIED.
