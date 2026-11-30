"""Assemble acceptance documentation from fresh evidence; never modify implementation."""
from pathlib import Path
import collections, hashlib, json
OUT=Path('docs/spatial-analysis-phase1/stage-4-acceptance-review'); E=OUT/'review-evidence'
def read(p): return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def write(p,text): (OUT/p).write_text(text,encoding='utf-8')
def save(p,data): write(p,json.dumps(data,ensure_ascii=False,indent=2)+'\n')
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def status(row): return 'failed' if row.get('status')=='failed' or 'failure' in row else 'passed'
names={'stage4-initial':'browser-validation.json','stage4':'browser-validation.json','browser':'browser-validation.json','integration':'integration-validation.json','remediation':'remediation-browser.json','remediation-integration':'remediation-integration.json','stage4-settled':'browser-validation.json','integration-settled':'integration-validation.json'}
attempts=[]
for directory,file in names.items():
    data=read(E/directory/file); messages=read(E/directory/'console.json')
    attempts.append({'suite':directory,'evidence':f'review-evidence/{directory}/{file}',
      'results':[{**r,'status':status(r)} for r in data['results']], 'page_errors':data['errors'],
      'console_counts':dict(collections.Counter(m['type'] for m in messages)),
      'adjustment':'Wait for native local voice discovery before the same whole-panel text assertion; no assertion or application change.' if directory.endswith('-settled') else 'Only output redirection and console capture; original scenario assertions unchanged.'})
final=[a for a in attempts if a['suite'] in ['stage4-settled','browser','integration-settled','remediation','remediation-integration']]
core=[r for a in final for r in a['results']]
assert len(core)==77 and all(r['status']=='passed' for r in core)
extra=read(E/'all-floor-result.json'); stale=read(E/'stale-source-result.json')
assert stale['stale_complete_result']
defect={'name':'A newly detected source checksum failure must invalidate current building totals and exports','status':'failed','finding':'S4-AR-01','evidence':'review-evidence/stale-source-result.json'}
results=core+extra['results']+[defect]
raw=[r for a in attempts for r in a['results']]+extra['results']+[defect]
def counts(rows):return {'executed':len(rows),'passed':sum(r['status']=='passed' for r in rows),'failed':sum(r['status']=='failed' for r in rows),'skipped':0}
browser={'final_scenario_counts':counts(results),'existing_77_counts':counts(core),'all_attempt_observations':counts(raw),
 'counting_note':'Final coverage comprises 77 existing scenarios plus F-All and late source invalidation. All-attempt observations also count repeated partial runs. Aborted runs did not execute their remaining scenarios; those were completed in disclosed settled replays. Original scripts were not edited.',
 'original_suite_coverage_before_settled_replays':{'passed_unique':53,'failed_unique':2,'not_reached':22,'total_planned':77},
 'attempts':attempts,'extra_scenarios':extra['results']+[defect],
 'page_error_count':sum(len(a['page_errors']) for a in attempts)+len(extra['errors'])+len(stale['errors']),
 'console_errors':{'count':sum(a['console_counts'].get('error',0) for a in attempts),'explanation':'Four errors occurred in integration-settled during its deliberate F1 catalog 503 fault (two resource failures and two roomCatalog errors). Full error and warning texts are preserved in each console.json. Routing fallback/disconnected-centerline warnings remain visible; they are not treated as page exceptions.'},
 'commands':['node review-evidence/run.cjs <suite> (run from repository root with full review directory prefix; PLAYWRIGHT_MODULE points to the already installed Playwright module)','node review-evidence/stale-source.cjs','node review-evidence/all-floor.cjs'],
 'browser_environment':'Installed Chrome, headless, software WebGL; local Vite application http://127.0.0.1:3004. No application state injection. DOM/Deck observations are read-only; source-fault probes intercept HTTP responses only.'}
save('browser-results.json',browser)

repo=read(E/'repository-comparison.json'); reg=read(E/'regression-details.json'); integrity=read(OUT/'integrity-verification.json'); gitmeta=read(E/'git-metadata-observation.json')
assert repo['stage4_declared_inventory_matches']
assert all(not rows for rows in repo['audit_changes_outside_evidence'].values())
assert all(r['same_error'] and r['same_failure_site'] and r['test_source_unchanged'] for r in reg['failures'])
assert not reg['missing_tests'] and not reg['changed_statuses'] and len(reg['new_tests'])==31
assert integrity['build']['execution']['exit_code']==0 and integrity['build']['matches_stage4_bundles']
matrix=[]
def req(name,result,evidence):matrix.append({'id':f'R{len(matrix)+1:02}','requirement':name,'result':result,'evidence':evidence})
P='PASS';F='FAIL';N='NOT VERIFIED'
req('Required development branch and unchanged HEAD',P,'repository-comparison.json: branch/head')
req('Stage 4 modifications confined to authorized analytical integration',P,'Pre-stage4 hash comparison: two modified, 75 added, zero deleted; declared inventory matches')
req('Protected Stage 1/2 evidence preserved',P,'All pre-stage4 evidence hashes unchanged; Stage 2 manifest/supporting hashes authenticated')
req('Original source GeoJSON and owner registers preserved',P,'probes.cjs: all eight source/register hashes and 1,610 geometry fingerprints')
req('No Stage 4 dependency, routing-engine or deployment-configuration changes',P,'Pre-stage4 hash comparison; package/App/Map3D/timeline differences from HEAD predate Stage 4')
req('No production analytical activation',P,'current.json false; build-verification.json: launcher/fetch absent and artifact not copied')
req('Historical absence of remote push/merge/deployment',N,'S4-AR-05: local repository cannot prove remote activity; host/service audit records needed')
req('Exact added/modified/deleted/untracked inventory',P,'FILES.md and repository-comparison.json; ignored evidence is included in content inventory')
req('All authenticated F0-F7 floors participate',P,'probes.cjs and stage4-settled/browser-validation.json')
req('35,106.92 m² reproducible from authenticated artifact',P,'35106.92340311711 m²; independent source-and-export-probes.json and export-comparison.json')
req('Compatible per-floor sums without vertical dissolution',P,'buildingAnalysis.js scalar reduction; independent math.fsum and automated separate-level fixture')
req('No Stage 4 geometry recalculation or repair',P,'buildingAnalysis.js only sums supplied measurements; preserved engine/artifact/source hashes')
req('Every known invalid/missing floor produces partial or unavailable totals',F,'S4-AR-01: initial fault passes, but a later detected F6 mismatch leaves COMPLETE totals')
req('Duplicate floor and feature identities rejected',P,'Fresh full suite: buildingAnalysis tests; independent duplicate-F6 mutation')
req('Source/provenance/method/unit mismatches rejected at aggregation boundary',P,'probes.cjs and buildingAnalysis.test.js; runtime cache integration failure is R13')
req('Functional/access classifications remain provisional',P,'558 native export records, source probes and browser modes; no owner promotion')
req('Overlapping category unions not added across categories',P,'buildingAnalysis.js collection null/nonadditive flags; full-suite allocation tests')
req('Exclusive/shared allocation conserves semantic union',P,'Independent per-floor sums and actual-artifact building allocation test')
req('A/E/F and historical F0 model remain unavailable',P,'Native exports all null; browser metric switching; injected numeric unsupported-metric test')
req('Units, methodology, calculation and verification status, provenance retained',P,'All 27 export fields cross-compared for 558 records; late-invalidity exception R13/R31')
req('Stage 3 dashboard controls and map modes remain usable',P,'14+8+32+3 regression scenarios completed, with integration voice wait disclosed')
req('Building values and status reflect current validation evidence',F,'S4-AR-01: simultaneous F6 checksum alert and COMPLETE VERIFIED building result')
req('Eight-floor comparison charts remain available',P,'stage4-settled: all eight rows and shared floor controls; remediation: rows simultaneously visible')
req('Cross-floor category highlights select exact source membership',P,'stage4-settled: C unknown, D mixed/unknown on F0/F1/F6; all-floor source data checks')
req('Ordinary floor changes clear stale analytical highlights',P,'stage4-settled: repeated floor switches and return; integration stale-response cancellation')
req('Same-floor category selection preserves room/search/camera/routes',P,'stage4-settled and integration-settled: unchanged camera, correspondence and route state')
req('Existing room search and representative routes remain usable',P,'Live F1/F3 routes and native map picking; 18 historical failures remain explicit S4-AR-03')
req('Existing floor/map controls authoritative including F-All',P,'All comparison buttons share App floor state; all-floor-result.json: F-All then F7')
req('Compact/expanded/mobile layouts usable',P,'Six viewport sizes 320x568 through 1440x1000, touch, resize, collapse and reachable map controls')
req('Sampled keyboard/focus/ARIA/contrast behavior acceptable',P,'Native tab/radio/select keyboard tests; F-All 3px visible outline; dark selected-tab ratio 9.792:1; screenshots. Not full assistive-technology certification.')
req('Exports derive from currently validated dashboard records',F,'S4-AR-01: same cached report is used, but remains exportable after a detected current source failure')
req('Numeric export precision preserved',P,'558 native CSV/JSON records equal independent values; no display rounding in export')
req('Null export values never substituted with zero',P,'Native CSV explicit null token parses as JSON null; unsupported metrics remain null')
req('Partial records contain included/excluded floors and reasons',P,'Actual initial F6 fault download and mutation cases; late failure does not create partial record (R13/R31)')
req('Provisional/unavailable statuses preserved in exports',P,'Native cross-format comparison and actual exporter tests')
req('Export source identifiers/checksums/method/provenance retained',P,'export-comparison.json: every field cross-compared, not just numeric totals')
req('CSV commas, quotes and embedded newlines round-trip',P,'Actual serializer probes parsed with Python csv; quoted/multiline sample preserved')
req('Spreadsheet formula protection across spreadsheet import behavior',N,'S4-AR-04: tested prefix guards pass; leading LF not prefixed; no spreadsheet-runtime import test')
req('Unchanged inputs serialize deterministically',P,'Repeated actual CSV/JSON serializer calls are byte-identical')
req('Native downloads valid and match displayed quantities',P,'Native browser streams, parsed CSV/JSON and data-value comparisons; current validity exception R31')
req('Full automated suite executed with raw output',P,'full-tests.log/full-tests.json; 465 total, 447 passed, 18 failed, zero skipped; exit 1 accurately retained')
req('Each failing identity and mechanism compared with pre-Stage4 baseline',P,'REGRESSION-COMPARISON.md and regression-details.json: all 18 match error and source site')
req('No new/missing/changed baseline test statuses or silent test repairs',P,'434 baseline identities unchanged; 31 new passing tests; original test file hashes unchanged')
req('Reported 77 successful browser scenarios reproducible with unchanged assertions and timing',F,'S4-AR-02: original suites abort on voice discovery race; all 77 complete only with disclosed audit wait in two suites')
req('Browser counts, screenshots and console errors captured',P,'browser-results.json; 79 final scenarios: 78 pass, one fail; 89 raw observations: 85 pass, four fail')
req('Local production build and warnings recorded',P,'npm run build exit 0; 1044 modules, 19.67s; same three JS bundle bytes/hashes as Stage 4')
req('Stage 2 artifact, calculation manifest and protected inputs authenticated',P,'SHA-256, canonical manifest-derived calculation version, source/register/support hashes; historical Stage 1 app edits disclosed')
req('All 1,610 source identities accounted for',P,'F0..F7 counts 148/355/243/288/199/149/138/90; row IDs and geometry fingerprints verified')
req('Known F0 owner mismatch and owner-authority limitations retained',P,'F0 actual a3de5bee… vs expected be9de3a4…; owner_source_status mismatch; no authority promotion')
req('Formal findings/readiness and evidence deliverables',P,'ACCEPTANCE-REPORT.md, STAGE-5-READINESS.md, this matrix and FILES.md')
req('Audit makes no implementation/test/config changes and starts no Stage 5',P,'1185 existing repository files unchanged; generated outputs and host Git metadata disclosed; no commit/push/deploy')
totals=dict(collections.Counter(r['result'] for r in matrix));save('review-evidence/requirements.json',{'counts':totals,'requirements':matrix})
write('REQUIREMENTS-MATRIX.md','# Stage 4 acceptance requirements\n\n'+f"{len(matrix)} review criteria: {totals[P]} PASS, {totals[F]} FAIL, {totals[N]} NOT VERIFIED. Criteria split the supplied audit requirements into independently assessable checks; a static-data pass does not override the runtime failures. Supporting JSON paths below are in review-evidence unless stated otherwise.\n\n"+'| ID | Requirement | Result | Implementation / validation evidence |\n|---|---|---|---|\n'+''.join(f"| {r['id']} | {r['requirement']} | **{r['result']}** | {r['evidence']} |\n" for r in matrix))

lines=['# Exact automated regression comparison\n\n',
'The fresh run used `npm test -- --run --reporter=verbose --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4-acceptance-review/full-tests.json`. Exit code **1** reflects the retained failures. `full-tests.log` contains complete stdout followed by stderr; streams are not interleaved chronologically.\n\n',
'| Result | Accepted pre-Stage4 Stage 3 remediation | Reported Stage 4 | Fresh audit |\n|---|---:|---:|---:|\n| Total | 434 | 465 | 465 |\n| Passed | 416 | 447 | 447 |\n| Failed | 18 | 18 | 18 |\n| Skipped | 0 | 0 | 0 |\n\n',
'Baseline: `docs/spatial-analysis-phase1/stage-3-remediation/full-tests.json`, authenticated through the pre-stage4 file manifest. All 434 baseline test identities are present with unchanged statuses. All 31 added tests pass. There are zero newly failing tests, zero changed failure mechanisms, zero missing tests and zero unexpected historical passes. Source hashes of the failing test files match pre-stage4.\n\n',
'Identity means repository-relative test path plus full test name. Mechanism comparison uses the complete first error line (including expected/actual details) and first project source failure site. Full original and new stack traces are preserved in `review-evidence/regression-details.json`; runner timing/stack differences do not constitute new mechanisms.\n\n',
'| File and exact test | Mechanism reproduced | Identity / mechanism / source |\n|---|---|---|\n']
for r in reg['failures']:
    message=r['current_messages'][0].splitlines()[0].replace('|','\\|')
    lines.append(f"| `{r['file']}` — {r['test']} | {message} | MATCH / MATCH / unchanged |\n")
lines.append('\nSix floorSynchronization, one relationships, two featureColors and nine routeAnchors failures remain. The F6 assertions reflect inventory/identity expectations, unresolved match metadata, source-change guards and provisional booth semantics. Relationship membership differs by one record; feature color expectations differ by two F6 and one F2 feature; route failures stop at absent expected room names. These are existing evidence/fixture/route-coverage risks, not proof that affected routes are safe. Do not rewrite assertions or silently update fixtures.\n\nThese 18 are acceptable as explicit, unresolved Stage 5 QA work items once S4-AR-01 is remediated and progression is authorized. They are not acceptance of production routing or permission to change owner data. No individual historical failure is newly elevated to a pre-Stage5 blocker by this review; the new runtime scientific-status defect is the blocker. Stage 5 should reconcile each expectation with current approved source identities and obtain authorization before changing protected data or tests.\n\nBrowser evidence is separate: 49 scenarios passed in three unchanged suites; original Stage 4 and integration runs stopped after three and one successes respectively because native voice discovery changed panel text. One Stage 4 attempt was repeated unchanged and failed identically. The two audit replays wait for the existing voice status to settle, retain every original assertion and complete the remaining coverage. This does not erase the three original script failures. See S4-AR-02 and browser-results.json.\n')
write('REGRESSION-COMPARISON.md',''.join(lines))

findings=[
dict(id='S4-AR-01',severity='HIGH',title='Known current source failure does not invalidate building totals or exports',requirements='R13, R22, R31; master specification 4.1 complete/partial totals and 4.3 validated reporting',
 evidence='stale-source-result.json records the F6 checksum alert while the UI and native JSON remain COMPLETE, VERIFIED, 8/8 floors, 35106.92340311711 m². stale-source.png shows both states together; stale-source-export.json preserves the actual download.',
 location='src/hooks/useSpatialAnalysis.js:24, :46, :52, :65, :67; src/components/BuildingAnalysisPanel.jsx:44',
 reproduction='Run review-evidence/stale-source.cjs against the local server: open the dashboard, wait for all eight source checks to pass, intercept only subsequent F6 GeoJSON responses and append whitespace, then select F6 and download JSON. No source file is edited. Expected: exclude F6 with an explicit partial 30814.653632913716 m² result or withhold the aggregate pending revalidation. Actual: the selected-floor alert withholds its measurements but buildingInputs retains its earlier successful F6 proof.',
 impact='The application knows the current floor source is invalid yet labels and exports its cached contribution as currently verified and complete. Static artifact arithmetic remains sound; runtime provenance assurance does not.',
 action='Under separate remediation authorization, unify or invalidate building verification when selected-floor verification fails, including pending/error transitions; revalidate before restoring complete status. Add focused integration coverage for post-load source changes and exports. Re-audit the fix.',blocks=True),
dict(id='S4-AR-02',severity='MEDIUM',title='Browser acceptance scripts race native voice discovery',requirements='R44; repeatable browser regression evidence',
 evidence='stage4-initial/browser-validation.json and stage4/browser-validation.json fail after three passes; integration/integration-validation.json fails after one pass. The only reported text difference is unavailable local voice becoming the default audio-ready message. Separate stage4-settled (20) and integration-settled (8) runs pass after waiting for the native voice-ready message.',
 location='review/spatial-analysis-stage4-browser.cjs:59 and :63; review/spatial-analysis-integration.cjs:40 and :42; src/utils/analysisSpeech.js:12 and :70',
 reproduction='Execute the original browser suites in a fresh Chrome process. They snapshot all correspondence panel text before the asynchronous voiceschanged event; category/coverage interaction then compares that snapshot after discovery. It occurred twice in Stage 4 and once in integration during this audit.',
 impact='A clean unchanged-script reproduction of the earlier 77-pass claim was not obtained. This failure does not demonstrate lost room/camera/route state, and the settled replay is explicitly qualified evidence.',
 action='Authorize a later test-harness change to await native initialization or compare the stable analytical state separately from device voice availability, retaining the functional assertions. No existing script was changed by this audit.',blocks=False),
dict(id='S4-AR-03',severity='MEDIUM',title='Eighteen historical automated failures remain unresolved',requirements='R27, R41-R43; explicit Stage 5 risk disposition',
 evidence='Full fresh suite: 465 total, 447 passed, 18 failed, 0 skipped. All 18 identities, first errors and first project failure sites match the accepted Stage 3 remediation baseline. REGRESSION-COMPARISON.md lists every exact test; regression-details.json preserves complete errors.',
 location='src/spaceAnalytics/floorSynchronization.test.js:16, :26, :36, :46, :50, :56; src/spaceAnalytics/relationships.test.js:73; src/utils/featureColors.test.js:50 and :86; src/utils/routeAnchors.test.js:151 (shared missing-room lookup; individual call sites in raw stacks)',
 reproduction='Run the full npm test command documented in REGRESSION-COMPARISON.md against unchanged inputs.',
 impact='F6 synchronization expectations, relationship inventory, color coverage and named routing anchors remain unresolved. Successful representative browser routes do not prove those historical cases work.',
 action='Carry all 18 explicitly into authorized Stage 5 QA after S4-AR-01 remediation. Reconcile source identity/fixture expectations and owner authority before any changes; do not suppress failures or treat the suite as green. Require a documented disposition before production acceptance.',blocks=False),
dict(id='S4-AR-04',severity='LOW',title='Spreadsheet formula protection has an unverified import boundary',requirements='R38; spreadsheet-formula protection',
 evidence='Actual CSV serializer outputs for =, +, -, @, tab and CR prefixes are apostrophe-protected. A leading LF followed by =1+1 is quoted but not apostrophe-prefixed. Python CSV parsing confirms the preserved LF; commas, quotes and embedded line breaks round-trip. No spreadsheet application was used to test execution/import behavior.',
 location='src/spaceAnalytics/analysisExports.js:29 and :31; review-evidence/source-and-export-probes.json; review-evidence/export-comparison.json',
 reproduction='Run probes.cjs and collect.py. Inspect the injection case whose input is a leading LF plus =1+1; compare parsed_cell with the other prefix cases.',
 impact='Serialization tests cover the implemented prefix rule, but do not establish formula safety across spreadsheet import settings or normalization. The pinned artifact contains no demonstrated malicious payload; this review does not claim an exploitable spreadsheet execution.',
 action='Specify supported spreadsheet import behavior, broaden control-prefix cases if required, and perform actual import tests under separate authorization. Keep the broad safety requirement NOT VERIFIED until that evidence exists.',blocks=False),
dict(id='S4-AR-05',severity='INFORMATIONAL',title='Local evidence cannot prove all historical remote actions or complete Git metadata preservation',requirements='R07, R51; repository provenance and preservation limitations',
 evidence=f"HEAD and branch remain unchanged; all 1185 pre-audit repository files are unchanged. Git observation records {len(repo['git_changes_since_audit']['added'])} added metadata files and {len(repo['git_changes_since_audit']['deleted'])} deleted old Codex checkpoint ref, with no modified preexisting Git file bytes. New objects belong to a Codex turn-diff capture tree: association verified={gitmeta['all_new_objects_referenced_by_capture_tree']}. No audit Git mutation command occurred.",
 location='review-evidence/repository-comparison.json; review-evidence/git-metadata-observation.json; review-evidence/pre-audit.json',
 reproduction='Compare pre-audit and final file/Git hashes, inspect the refs/codex capture tree using read-only git ls-tree/cat-file, and compare branch/HEAD. Remote hosting audit logs were not supplied.',
 impact='Host capture metadata changes must be disclosed; entire .git preservation cannot be asserted. Local hashes alone cannot prove no earlier remote push or deployment. No commit, push, merge, branch change or deployment was performed by this audit.',
 action='Retain the exact metadata inventory. If historical remote inactivity must be certified, obtain repository-host and deployment-service audit logs. No Git cleanup or reset is authorized or recommended here.',blocks=False),
dict(id='S4-AR-06',severity='INFORMATIONAL',title='Source authentication does not resolve owner authority or unavailable metrics',requirements='R16, R19, R49; scientific limitations',
 evidence='Stage 2 artifact SHA-256 is 4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb. All 1610 geometries and eight source/register hashes match authenticated provenance. F0 owner-source status remains mismatch; current source a3de5bee… differs from expected owner source be9de3a4…. C/D remain provisional; A/E/F/F0_model remain unavailable.',
 location='docs/spatial-analysis-phase1/stage-2/source-provenance.json:54 and :55; src/spaceAnalytics/buildingAnalysis.js:186; review-evidence/source-and-export-probes.json',
 reproduction='Run probes.cjs, inspect F0 source/expected-owner checksums, and inspect native JSON status and owner_authoritative fields.',
 impact='35106.92 m² is aggregate mapped horizontal coverage, not gross building, net usable, walkable, obstruction or 3D surface area. No owner approval follows from technical consistency.',
 action='Preserve these limitations in Stage 5 and all reports. Obtain independent approved evidence before enabling unavailable metrics or changing authority; do not reinterpret zero or technical verification as approval.',blocks=False)
]
save('review-evidence/findings.json',findings)
report=f'''# Stage 4 independent acceptance and Stage 5 readiness review

**Verdict: FAIL. Stage 5 readiness: NOT READY. Blocking finding: S4-AR-01 (HIGH).**

Reviewed Stage 4 — Building-Wide Analysis, Comparison and Reporting on branch `{repo['branch']}`, HEAD `{repo['head']}`. This is a fresh technical review of the actual workspace, not external certification or reliance on the earlier completion report. The supplied audit-only authorization is retained verbatim in review-evidence/AUTHORIZATION.md; the repeated attachment is byte-identical. Findings were documented without remediation.

The authenticated data reproduce **35106.92340311711 m²** (displayed **35,106.92 m²**) over F0-F7. The material failure is that a subsequently detected F6 source checksum mismatch does not invalidate the cached building result: both dashboard and native JSON still claim COMPLETE and VERIFIED for all eight floors. This violates the current-evidence requirement even though the saved Stage 2 arithmetic is correct.

| Verification | Fresh result |
|---|---|
| Requirements | {totals[P]} passed / {totals[F]} failed / {totals[N]} not verified, {len(matrix)} criteria |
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

'''
for f in findings:
    report+=f"## {f['id']} — {f['severity']}: {f['title']}\n\n"+''.join(f"**{label}:** {f[key]}\n\n" for label,key in [('Requirement affected','requirements'),('Actual evidence','evidence'),('File / line','location'),('Reproduction','reproduction'),('Impact','impact'),('Recommended corrective action','action')])+f"**Blocks Stage 5:** {'YES' if f['blocks'] else 'NO'}.\n\n"
report+='''## Baseline and preservation accounting

The actual comparison baseline is `docs/spatial-analysis-phase1/stage-4/pre-stage4.json`, not Git HEAD. It records 1110 pre-Stage4 file hashes; 1108 remain unchanged and two authorized dashboard/hook files changed. Seventy-five expected Stage 4 additions are present, including source, tests, browser scripts and documentation. All other tracked modifications and preexisting untracked files predate Stage 4; exact paths and Git status are retained in FILES.md and repository-comparison.json. The manifest supplies hashes, not original source contents, so no reconstructed historical diff is asserted.

The original Stage 1 protected-input snapshot differs at App.jsx, Map3D.jsx and MultiFloorRouteTimeline.jsx because of earlier integration. All three differences already exist identically in the accepted pre-Stage4 baseline; none changed during Stage 4 or this audit. The remaining 170 original protected-input hashes match. All Stage 1/2 evidence, source geometry, owner registers and current configurations match the applicable pre-Stage4 snapshot.

No application source, existing test/review script, configuration, protected evidence, owner register or source geometry was edited by this audit. Build/test/server commands generated ignored `dist/**` and `node_modules/.vite/**` outputs. Their exact present inventory is in review-evidence/generated-outputs.json; ignored outputs were not snapshotted before the audit, so individual byte changes within those directories cannot be reconstructed. These outputs were not committed. Host-associated Codex Git metadata additions/removal are separately inventoried; no Git cleanup was attempted. Branch, HEAD, index and the bytes of all remaining preexisting Git files are unchanged.

The report's failures do not imply that the Stage 2 source artifact is corrupt or that the historical 18 failures are new. Conversely, static source checks and successful representative routes do not excuse the reproduced invalid-status export. The prior report's successful checks did not exercise this transition. Remediation requires separate authorization. Stage 5 has not started; no push, merge or deployment was performed in the audit. Historical remote inactivity remains NOT VERIFIED.
'''
write('ACCEPTANCE-REPORT.md',report)
write('STAGE-5-READINESS.md','''# Stage 5 readiness

**NOT READY. Stage 4 acceptance is FAIL. One blocking finding: S4-AR-01 (HIGH).**

Before progression, obtain separate Stage 4 remediation authorization for the stale building-validation defect. A current floor checksum failure must promptly invalidate its building contribution and every affected export, or withhold them while revalidating. Acceptance evidence must reproduce the late failure, show explicit partial/unavailable status and exclusion reasons, verify both download formats, and prove restoration only after successful source verification. Re-run relevant regression and integrity checks without rewriting protected geometry or the historical baseline to obtain green results.

S4-AR-02 is a nonblocking reproducibility defect in the browser harness. Its eventual repair must preserve the original analytical assertions and explicitly await native voice initialization. The audit's separate settled replays provide qualified evidence, not permission to modify existing scripts. S4-AR-04 leaves broad spreadsheet import safety unverified; define supported import behavior and add the corresponding evidence. S4-AR-05 requires remote audit records only if historical push/deployment inactivity must be certified. S4-AR-06 preserves scientific and owner-authority limits.

The 18 historical test failures are acceptable as explicitly retained Stage 5 QA risks once the new blocker is remediated and progression is authorized. None of the 18 acquired a new failure mechanism. They are not waived, suppressed, or classified as successful tests, and are not approval of production routing. Stage 5 should address all six F6 synchronization cases, the relationship inventory case, two feature-color cases and nine routing-anchor cases individually. Source/fixture expectations and owner authority must be reconciled before any authorized code, test or data repair; do not make destructive fixture updates merely to satisfy old names or counts.

Recommended later Stage 5 scope: regression and asynchronous validation transitions; precise partial-result and export checks; the enumerated historical failures; routing fallback warnings; mobile/keyboard/assistive-technology coverage; supported spreadsheet import behavior; production bundle and feature-gate verification. Acceptance criteria should retain authenticated source hashes, all 1610 identities, provisional C/D, unavailable A/E/F/F0 metrics, the F0 owner mismatch, and a documented disposition for every failed test. No deployment is implied.

This document is a readiness recommendation only. No remediation, Stage 5 implementation, commit, push, merge or production deployment has been performed. Await explicit authorization.
''')

# Exact paths, checksum every other artifact; FILES.md cannot contain its own stable hash.
files=sorted({p for p in OUT.rglob('*') if p.is_file()} | {OUT/'FILES.md'})
inventory=['# Review artifact inventory\n\n',f'All {len(files)} review artifacts are under `{OUT.as_posix()}/`. Paths below are repository-relative. Existing repository-file changes by this audit: none (1185 pre-audit hashes preserved).\n\n',
'Outside review evidence, unavoidable ignored build/test/server outputs exist in `dist/**` and `node_modules/.vite/**`; every present generated path is listed in review-evidence/generated-outputs.json. Host-associated Codex Git metadata changes (127 objects plus one capture ref added, one old checkpoint ref removed) are listed exactly in review-evidence/git-metadata-observation.json; no audit Git mutation command occurred. No source/configuration/protected evidence was changed.\n\n',
'| Created artifact | SHA-256 |\n|---|---|\n']
for p in files: inventory.append(f"| `{p.as_posix()}` | {sha(p) if p.name!='FILES.md' else 'Self-inventory; checksum intentionally omitted to avoid self-reference'} |\n")
inventory.append('\n## Stage 4 changes relative to actual pre-stage4 baseline\n\n')
for kind,paths in repo['pre_stage4'].items():
    inventory.append(f'### {kind.title()} ({len(paths)})\n\n'+(''.join(f'- `{p}`\n' for p in paths) if paths else 'None.\n')+'\n')
inventory.append('## Git status and untracked interpretation\n\nThe following is the exact pre-audit porcelain status, before new review outputs. Existing tracked modifications and earlier-stage additions are not attributed to Stage 4. The hash-based inventory above is authoritative for Stage 4; ignored screenshots are included there even though Git does not list them as untracked. Final Git status including this review is in repository-comparison.json.\n\n```text\n'+read(E/'pre-audit.json')['status']+'\n```\n')
write('FILES.md',''.join(inventory))
print(json.dumps({'requirements':totals,'browser':browser['final_scenario_counts'],'all_browser_attempts':browser['all_attempt_observations'],'files':len(files),'verdict':'FAIL','blocking':['S4-AR-01']},indent=2))
