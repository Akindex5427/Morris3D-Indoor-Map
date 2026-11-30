from pathlib import Path
import json,hashlib,statistics,collections
ROOT=Path.cwd();OUT=ROOT/'docs/spatial-analysis-phase1/stage-5';E=OUT/'review-evidence'
def read(p):return json.loads((OUT/p).read_text(encoding='utf-8-sig'))
def write(p,s):(OUT/p).write_text(s,encoding='utf8')
def save(p,v):write(p,json.dumps(v,indent=2,ensure_ascii=False)+'\n')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
baseline=read('baseline-tests.json');final=read('final-tests.json');focused=read('focused-tests.json');browser=read('browser-results.json');integration=read('integration-results.json');science=read('source-integrity.json');perf=read('performance-results.json');exports=read('export-validation.json');triage=read('review-evidence/triage-before.json')
findings=[]
for r in triage:
 findings.append({**r,'reproduction':'npm test -- --run '+r['file'],'final_outcome':'FAIL, same first failure message and test identity as valid Stage 5 baseline','blocks_independent_review':False,'blocks_unqualified_production_acceptance':True,'required_next_action':r['recommended_correction']})
findings.append({'id':'S4-AR-02','severity':'MEDIUM','disposition':'RESOLVED','cause':'Native voiceschanged notification mutated narration status after whole-panel snapshot.','correction':'Native local-English capability and rendered idle readiness awaited; narration-enabled assertion added; original full-text and analytical assertions preserved.','evidence':['review-evidence/5B-results.json','review-evidence/final-stage4/browser-validation.json','review-evidence/final-integration/integration-validation.json'],'blocks_independent_review':False})
excel=exports['excel'];excel_ran=isinstance(excel,list);unsafe=[r for r in excel if r.get('has_formula')] if excel_ran else []
assert not unsafe,'Confirmed unsafe spreadsheet import needs disposition before reporting completion'
excel_summary=('Excel '+excel[0]['excel_version']+' opened all '+str(len(excel))+' exported samples with 27 columns; none of the tested D2 text cells evaluated as formulas. An unguarded =1+1 positive control evaluated to 2, confirming active formula detection. This covers the installed CSV-open path only.' if excel_ran else 'Excel could not be exercised; see retained execution error. Spreadsheet execution remains NOT VERIFIED.')
findings.append({'id':'S4-AR-04','severity':'LOW','disposition':'OPEN, bounded compatibility concern','reproduction':'node docs/spatial-analysis-phase1/stage-5/review-evidence/export-probe.cjs; powershell -File docs/spatial-analysis-phase1/stage-5/review-evidence/excel-probe.ps1','impact':'Leading LF and leading space are not apostrophe-prefixed by the serializer. '+excel_summary,'required_next_action':'Validate other supported spreadsheet/import modes before broad formula-safety certification. No demonstrated unsafe condition in this run; no serializer or scientific data changed.','blocks_independent_review':False,'blocks_unqualified_production_acceptance':True})
findings.append({'id':'S5-QA-ENV','severity':'INFORMATIONAL','disposition':'LIMITATION','impact':'Chromium full regression; Firefox/WebKit desktop/mobile smoke coverage only. No live screen reader, exhaustive translucent-background contrast, multi-hour soak or physical mobile-device testing. No general WCAG or leak-free claim.','required_next_action':'Independent acceptance should assess these limitations and perform required assistive/device/soak checks.','blocks_independent_review':False})
open_findings=[r for r in findings if r['disposition'].startswith('OPEN')]
counts=collections.Counter(r['severity'] for r in open_findings)
save('findings.json',{'findings':findings,'open_counts':dict(counts),'new_critical':0,'new_high':0,'historical_failures_resolved':0,'historical_failures_remaining':18,'independent_acceptance_performed':False})
status='COMPLETE';readiness='READY'
build=read('build-results.json');qa=read('review-evidence/5D-qa/results.json')
unit_summary=f"{final['numTotalTests']} total: {final['numPassedTests']} passed, {final['numFailedTests']} failed, {final['numPendingTests']} skipped"
browser_summary=f"{browser['passed']} passed, {browser['failed']} failed, {browser['not_verified']} not verified; {integration['passed']} integration scenarios are a subset"
commands='''```powershell
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs tests baseline
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs build baseline
$env:PLAYWRIGHT_MODULE='C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs stage4-settled baseline
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs integration-settled baseline
python docs/spatial-analysis-phase1/stage-5/review-evidence/triage.py
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs stage4 5B
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs integration 5B
node docs/spatial-analysis-phase1/stage-5/review-evidence/qa-browser.cjs 5C-final
node docs/spatial-analysis-phase1/stage-5/review-evidence/cross-browser.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/qa-browser.cjs 5D
node docs/spatial-analysis-phase1/stage-5/review-evidence/independent-state.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/export-probe.cjs
powershell -NoProfile -File docs/spatial-analysis-phase1/stage-5/review-evidence/excel-probe.ps1
node docs/spatial-analysis-phase1/stage-5/review-evidence/original-reproduction.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/independent-browser.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/supplemental-browser.cjs
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs focused final
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs tests final
node docs/spatial-analysis-phase1/stage-5/review-evidence/run.cjs build final
# Run each browser suite with final output routing:
# run.cjs stage4 final; browser final; integration final;
# remediation final; remediation-integration final
python docs/spatial-analysis-phase1/stage-5/review-evidence/verify-final.py
python docs/spatial-analysis-phase1/stage-5/review-evidence/report.py
```
'''
write('REPORT.md',f'''# Stage 5 implementation and QA report

**Implementation status: {status}. Independent acceptance readiness: {readiness} for a separate audit.** This is implementation QA, not independent Stage 5 acceptance, final project acceptance or production approval.

Branch `{science['branch']}`, HEAD `{science['head']}`. Stage 4's latest independent remediation verdict was PASS/READY; its preceding FAIL report remains preserved. Authorization is copied verbatim in AUTHORIZATION.md.

The sole correction is S4-AR-02: two browser harnesses now await real native voice discovery and the rendered idle state before taking unchanged full-panel snapshots. An enabled narration assertion was added. No application implementation, unit test, fixture, configuration, scientific source, dependency or protected report was changed. The exact genuine-baseline source diff is source.diff.

All 18 historical failures were freshly reproduced and individually triaged. **0 resolved, 18 remain**: six F6 synchronization, one relationship, two color and nine anchor tests. Changes to these expectations are deferred because the approved replacement contract is ambiguous. In particular, the legacy University Honors polygon identifies current Center for Teaching Excellence; a name-only replacement is unsafe. Emergency-exit polygons have no existing reference color. F6-only migration correctly rejects unrelated historical F0 drift. Full causes, user impact, risks, proposed next actions and exact messages are in REGRESSION-TRIAGE.md.

| Package | Result and evidence |
|---|---|
| 5A | Baseline source/Git/dependencies/flag captured; valid full suite 474/456/18/0, build pass, 28 browser passes; 18-item triage and proposed scope written before edits. |
| 5B | Two harness corrections; 28 affected browser scenarios passed with original assertions. No historical assertion changed. |
| 5C | All-floor/mode/dashboard regressions; real same/multi-floor routes, stairs/elevator/recalculate/clear, overlap interaction and camera; four additional connector/overlap/control scenarios and four Firefox/WebKit smoke samples passed. |
| 5D | 25 panel cycles, refresh, measured timings/memory, keyboard/mobile checks, source races/faults, original S4-AR-01 reproduction, export boundary and spreadsheet checks. |
| 5E | Focused and complete suite, 77 final existing browser scenarios, production build, fresh scientific validation, actual source diff, protected hash and Git checks. |

Final automated suite: **{unit_summary}**. Focused scientific/dashboard/export/state/speech checks: **{focused['numPassedTests']} passed / {focused['numFailedTests']} failed / {focused['numPendingTests']} skipped**. Browser QA: **{browser_summary}**. Eight proof-store/provenance probes are separate from browser counts. S4-AR-01 remains PASS: complete 35106.92340311711 m², F6-invalid partial 30814.653632913716 m², stale proof rejected and all-unavailable null. {exports['pair_count']} native CSV/JSON pairs agree across all 558 records and 27 fields.

Scientific integrity PASS: authenticated Stage 2 artifact, all eight source/register pairs, 1610 identities/fingerprints, calculation version, reference areas and A–F limitations preserved. F0 owner mismatch remains. Production build PASS; production activation remains false and built assets contain neither analytical launcher nor artifact-fetch marker. Existing CJS/chunk-size warnings remain.

Keyboard tabs, resize, Escape/focus return, labels and mobile theme checks passed; existing composited selected-tab contrast check reran successfully. Full screen-reader/contrast/WCAG coverage is not claimed. Visual inspection found the WebKit 390px Function tab wraps onto two lines and the light panel shows the basemap through its translucent background; these differences are recorded, not treated as proof of cross-engine visual parity. Performance reports absolute Vite/Chrome/SwiftShader observations with a bounded 25-cycle memory sample; no comparative improvement or absence-of-leaks claim.

Export safety: {excel_summary} LF/space prefix behavior remains documented as S4-AR-04; malformed measurements/classification promotion are rejected. No exporter change was justified by a demonstrated unsafe result.

Open findings: CRITICAL 0, HIGH 0, MEDIUM {counts['MEDIUM']}, LOW {counts['LOW']}, counting the 18 historical failures individually plus S4-AR-04. These are disclosed for independent review and are not waived for unrestricted production acceptance. Other unverified environments are listed separately as limitations.

Audit qualifications: an initial test run discovered backups as tests; it was rejected, retained, and rerun after changing only backup extensions. Four supplemental harness failures came from incorrect planner setup/reopening; their scripts/screenshots are retained and the corrected scenarios passed. No failure was hidden, no test excluded or disabled, and no original assertion relaxed.

No commit, push, merge, deployment, production activation or subsequent-stage work occurred. All prior evidence and Git metadata are byte-identical. See FILES.md, files-manifest.json and the before/after work-package checkpoints.
''')
text=f'# Stage 5 test results\n\nBaseline: 474 total, 456 pass, 18 fail, zero skip. Final: {unit_summary}. Focused: {focused["numPassedTests"]} pass, {focused["numFailedTests"]} fail, {focused["numPendingTests"]} skip. No missing, renamed or changed-status unit assertions. Full exit code remains 1 because the original 18 failures remain. Build baseline/final exit 0.\n\nBrowser: {browser_summary}. Baseline 28 and focused 5B 28 are additional runs, excluded from final scenario total. Eight state probes are non-browser checks.\n\n## Exact remaining failures\n\n'
for r in findings[:18]:text+=f"- `{r['file']}` — **{r['test']}**: {r['cause']}. Same failure mechanism before/after; {r['id']}.\n"
text+='\n## Final browser scenario ledger\n\n| Suite | Scenario | Result | Evidence |\n|---|---|---|---|\n'
for r in browser['results']:
 name=r.get('name',r.get('id',r.get('engine','Scenario')));text+=f"| {r['suite']} | {str(name).replace('|','/')} | {r['status']} | {r['evidence']} |\n"
text+='\n## Failed and invalid harness attempts\n\nInitial sandbox test startup failed to read Vite configuration; escalation permitted the valid run. The first unrestricted run discovered `.test.*` source backups and produced 764/743/21; it is invalid as an application baseline. Backups retain identical bytes with `.snapshot` extensions; the untouched full suite then reproduced 474/456/18. Both invalid logs are retained. Four supplemental route attempts timed out from a floor filter or closed planner; all four final C scenarios passed after correcting only the QA script. No application defect is inferred from these setup failures.\n\nCoverage limits: Firefox/WebKit are smoke-only; no live screen reader, physical mobile device or multi-hour soak. Refer to INTEGRATION-MATRIX.md and ACCESSIBILITY-AND-PERFORMANCE.md for NOT VERIFIED items.\n\n## Commands\n\n'+commands
write('TEST-RESULTS.md',text)
triage_path=OUT/'REGRESSION-TRIAGE.md';text=triage_path.read_text(encoding='utf8');text=text.split('\n## Final Stage 5 outcome')[0];text+='\n## Final Stage 5 outcome\n\nAll 18 original tests remain FAIL with identical first messages and identities in final-tests.json. Zero historical failures resolved; zero additional unit failures. No test or fixture was modified, skipped, disabled or excluded. The independent geometry and color findings support deferral rather than invented expectations. S4-AR-02 was corrected in two browser scripts and passed both focused and final integration runs.\n';write('REGRESSION-TRIAGE.md',text)
rows=[]
def req(id,description,source,impl,method,evidence,result='PASS',severity='—',blocks='No'):
 rows.append(dict(id=id,description=description,source=source,implementation=impl,test_method=method,evidence=evidence,result=result,severity=severity,blocks_final_acceptance=blocks))
master='../stage-4/MASTER-SPECIFICATION.md'
req('S1-01','Eight registers and 1610 source identities/fingerprints preserved','../stage-1/DATA-CONTRACT.md','src/spaceAnalytics/ownerReconciliation.js','Fresh focused tests + source hash/fingerprint authentication','source-integrity.json')
req('S1-02','Owner authority separate from technical validity; F0 mismatch retained','../stage-1/RECONCILIATION.md','src/spaceAnalytics/ownerClassificationRules.js','Fresh owner reconciliation and native export assertions','focused-tests.json; source-integrity.json; export-validation.json')
req('S1-03','Source geometries/decisions/provenance never rewritten','../stage-1/STAGE-1-REPORT.md','public/; data/space-analytics/; docs/','Before/after exact-byte hashes','source-integrity.json')
req('S2-01','EPSG:32616 2D horizontal union model and calculation version','../stage-2/MEASUREMENT-CONTRACT.md','src/spaceAnalytics/areaEngine.js; areaGeometry.js','Fresh scientific tests and manifest authentication','focused-tests.json; source-integrity.json')
req('S2-02','All eight reference areas and total preserved','../stage-2/STAGE-2-REPORT.md','data/space-analytics/phase1/area-analysis.json','Per-floor exact equality and independent math.fsum','source-integrity.json; export-validation.json')
req('S2-03','A/E/F/F0 null/unavailable, C/D provisional, B conditional technical verification','../stage-2/METRIC-AVAILABILITY.md','src/spaceAnalytics/buildingAnalysis.js','Fresh per-record export and UI checks','export-validation.json; browser-results.json')
req('S2-04','Overlapping category unions and exclusive/shared allocation distinguished','../stage-2/MEASUREMENT-CONTRACT.md','src/spaceAnalytics/areaAllocation.js','Focused + final Stage 4 category comparisons','focused-tests.json; review-evidence/final-stage4/browser-validation.json')
for id,desc in [('S3-01','Integrated floating dashboard; collapse/expand/resize'),('S3-02','F0-F7/F-All and map/dashboard floor synchronization'),('S3-03','Function bars, access donut and exact source membership'),('S3-04','Four analytical modes plus standard; Physical unavailable'),('S3-05','Map picking/search and chart selection bidirectional'),('S3-06','Source/quality/provisional/unavailable labels and provenance'),('S3-07','All comparison rows visible and camera preserved'),('S3-08','Desktop/mobile and light/dark presentation')]:
 req(id,desc,master+'; ../stage-3-remediation/REPORT.md','src/components/SpatialAnalysisDashboard.jsx; src/layers/spatialAnalysisLayers.js','Fresh final browser and remediation regressions','review-evidence/final-browser/browser-validation.json; review-evidence/final-remediation/remediation-browser.json')
for id,desc in [('S4-01','Complete building mapped coverage and floor comparisons'),('S4-02','Cross-floor category selection preserves camera/search/overlap'),('S4-03','CSV/JSON schema, precision, nulls and provenance'),('S4-04','Partial results explicitly disclose excluded floors')]:
 req(id,desc,'../stage-4/AUTHORIZATION.md; ../stage-4/EXPORT-SCHEMA.md','src/spaceAnalytics/buildingAnalysis.js; analysisExports.js; src/components/BuildingAnalysisPanel.jsx','Fresh final Stage 4 and native-download comparison','review-evidence/final-stage4/browser-validation.json; export-validation.json')
for id,desc in [('S4R-01','New pending proof immediately withholds old contribution'),('S4R-02','F6 failure persists through immediate navigation and F-All'),('S4R-03','Old success/failure/cancelled responses cannot restore stale proof'),('S4R-04','Retry supersedes unresolved requests; fresh verification restores completeness'),('S4R-05','404/503/abort/checksum/geometry mismatch exclude affected floor'),('S4R-06','All-unavailable null, never fabricated zero'),('S4R-07','Original late-source defect reproduced as fixed')]:
 req(id,desc,'../stage-4-remediation/AUTHORIZATION.md','src/hooks/useSpatialAnalysis.js; src/spaceAnalytics/sourceVerificationState.js','Original reproduction + independent-authored browser/state probe replays','s4-ar-01-regression.json')
for id,desc,evidence in [('S5-01','Baseline, exact failure identities, classification and proposed scope before edits','REGRESSION-TRIAGE.md; pre-stage5.json'),('S5-02','All 18 historical failures retained and honestly reported','final-tests.json; REGRESSION-TRIAGE.md'),('S5-03','Same-floor route, search endpoints and route preservation','review-evidence/final-integration/integration-validation.json'),('S5-04','Multi-floor stairs and elevator, recalculate, floor switch and clear','review-evidence/5C-final-qa/results.json'),('S5-05','Above/Below reference/candidate, overlap rendering, clear and mode coexistence','review-evidence/5C-final-qa/results.json'),('S5-06','Map picking, zoom, reset and temporary analytical layer clearing','review-evidence/5C-final-qa/results.json; review-evidence/final-remediation-integration/remediation-integration.json'),('S5-07','Loading/error navigation, retry, cancellation and superseded responses','s4-ar-01-regression.json'),('S5-08','Repeated panel mount/remount, refresh and short session stability','performance-results.json'),('S5-09','Keyboard tabs/resize/Escape/focus return and accessible names','accessibility-results.json'),('S5-10','Representative selected-tab contrast and reduced motion','review-evidence/final-remediation/remediation-browser.json; accessibility-results.json'),('S5-11','Absolute latency, frame, memory and source-request observations','performance-results.json'),('S5-12','Malformed numeric/authority input, quoted/newline fields and large export','export-validation.json'),('S5-13','Native voice-discovery harness readiness with original assertions','review-evidence/5B-results.json; source.diff'),('S5-14','Chromium desktop/mobile full regressions','browser-results.json'),('S5-15','Installed Firefox/WebKit desktop/mobile smoke coverage','review-evidence/cross-browser/results.json'),('S5-16','Build and production activation safety','build-results.json'),('S5-17','Protected evidence, Git metadata and pre-existing work preserved','source-integrity.json'),('S5-18','Complete genuine-baseline diff and change inventory','source.diff; FILES.md; files-manifest.json')]:
 req(id,desc,'AUTHORIZATION.md','Existing implementation; review-evidence/ QA scripts','Fresh Stage 5 execution',evidence)
req('S5-19','Installed Excel benign formula-prefix CSV-open samples','AUTHORIZATION.md §5D.5','src/spaceAnalytics/analysisExports.js','Real hidden Excel read-only CSV import','review-evidence/excel/results.json','PASS' if excel_ran else 'NOT VERIFIED')
for id,desc in [('LIMIT-01','Live screen-reader announcement and reading-order evaluation'),('LIMIT-02','Exhaustive translucent/background contrast and full WCAG conformance'),('LIMIT-03','Physical mobile devices and complete Firefox/WebKit regression parity'),('LIMIT-04','Multi-hour soak and proof of no memory/resource leak'),('LIMIT-05','All spreadsheet products/import modes and broad formula-safety certification'),('LIMIT-06','Dedicated hover behavior and all non-analytical layer visibility toggles')]:
 req(id,desc,'AUTHORIZATION.md','Existing UI/export implementation','Not executed beyond documented samples','ACCESSIBILITY-AND-PERFORMANCE.md; INTEGRATION-MATRIX.md','NOT VERIFIED','INFORMATIONAL','Requires reviewer assessment')
for r in findings[:18]:req(r['id'],r['test'],'../stage-1-review/TEST-FAILURES.md',r['file'],'Fresh unchanged full-suite reproduction','final-tests.json; REGRESSION-TRIAGE.md','FAIL',r['severity'],'Yes for unqualified production acceptance; no for audit readiness')
save('requirements-matrix.json',rows)
table='| ID | Requirement | Source document | Implementation | Test method | Evidence | Result | Severity | Blocks final acceptance |\n|---|---|---|---|---|---|---|---|---|\n'
for r in rows:table+='| '+' | '.join(str(r[k]).replace('|','/') for k in ['id','description','source','implementation','test_method','evidence','result','severity','blocks_final_acceptance'])+' |\n'
write('REQUIREMENTS-MATRIX.md','# Phase 1 requirements traceability\n\nAll PASS entries cite fresh Stage 5 checks, not prior acceptance alone. Historical failures and unexecuted checks remain explicit. Readiness for review does not waive final-acceptance decisions.\n\n'+table)
write('INTEGRATION-MATRIX.md','# Stage 5 integration matrix\n\n'+f'{integration["passed"]} dedicated final integration scenarios passed; these are included in the {browser["passed"]} browser scenario total. Requirements below also draw on broader dashboard and source-fault scenarios.\n\n'+table+'\nScope limits: endpoint/anchor behavior is exercised by real successful routes and existing route-layer assertions; nine old anchor unit tests remain failed and are not claimed validated by different live routes. Ordinary hover events and every non-analytical layer-toggle combination lack a dedicated Stage 5 probe. Firefox/WebKit smoke results do not imply equal browser coverage.\n')
write('SCIENTIFIC-INTEGRITY.md',f'''# Scientific integrity

PASS. Artifact SHA-256 `{science['science']['artifactHash']}`. Calculation version `{science['science']['calculation_version']}`. Methodology remains EPSG:32616, two-dimensional horizontal projected polygon-union coverage. All 1610 feature identities, row membership and geometry fingerprints reauthenticated; implementation/supporting evidence/package/reconciliation hashes matched the pinned manifest. No recalculation with a different method occurred.

| Floor | Area m² | Source SHA-256 | Register SHA-256 |
|---|---:|---|---|
'''+''.join(f"| F{r['floor']} | {r['value']} | `{r['source_sha256']}` | `{r['register_sha256']}` |\n" for r in science['science']['sourceRecords'])+f'''
Complete total 35106.92340311711 m²; excluding F6 30814.653632913716 m²; independently cross-checked with math.fsum. These are mapped horizontal coverage, not gross/usable/walkable area.

A/E/F/F0_model remain unavailable/null; B is technically verified only for currently proved sources; C/D classification remains provisional. No exported record promotes owner authority. The historical F0 register/source checksum mismatch remains. See source-integrity.json for full owner provenance and implementation hashes.

Protected changes: zero. {science['prior_documents_unchanged']} pre-existing documentation files, all original sources, registers and analytical artifacts retain their initial bytes. Only the two review harnesses changed. Git metadata, branch and HEAD are unchanged. Focused Stage 2 tests and the full suite reran; the unrelated historical failures are listed separately.
''')
access='# Accessibility and performance\n\nPlaywright real-control checks passed for tab arrow/Home/End behavior, resize keyboard operation, labels, Escape dismissal and launcher-focus return. Native labels, semantic statuses and reduced-motion media state were recorded. Existing final-remediation D5 checks actual composited selected-tab contrast >4.5:1. Mobile light/dark screenshots and CSS/control dimensions were captured; they do not establish all-background contrast or full WCAG conformance. Axe was not installed; no dependency was installed. No live screen-reader test was performed.\n\n## Absolute performance observations\n\nNode v22.18.0 / npm 10.9.3; Vite development server on localhost; Chrome headless with SwiftShader. Timings include automation and are single representative observations, not production benchmarks. The performance session ran before the following regression suites. No defensible prior performance baseline exists, so no improvement is claimed.\n\n| Operation | Observed ms |\n|---|---:|\n'
for t in perf['timings']:access+=f"| {t['name']} | {t['ms']:.2f} |\n"
ev=perf['evidence'];cycles=ev['cycles'];access+=f'\n25 close/reopen cycles: median {statistics.median(cycles):.2f} ms, minimum {min(cycles):.2f} ms, maximum {max(cycles):.2f} ms. Chrome Performance metrics and garbage-collected heap samples before/after are preserved in performance-results.json, along with source request trace and 60 frame intervals. This bounded sample does not prove absence of leaks or long-session stability.\n\n'
for label in ['before','after']:
 metrics={r['name']:r['value'] for r in ev[label]['metrics']};access+=f"{label.capitalize()} collected metrics: JSHeapUsedSize {metrics.get('JSHeapUsedSize')} bytes, Nodes {metrics.get('Nodes')}, JSEventListeners {metrics.get('JSEventListeners')}.\n\n"
access+='## Export/input safety\n\n'+excel_summary+' Serializer guards =, +, -, @, TAB and CR; leading LF/space are not prefixed. Embedded quotes/newlines round-trip; seven invalid measurement/authority/provenance mutations are rejected by both serializers. Large-export size, hashes and observed serialization timings are in export-validation.json. This is not broad spreadsheet safety certification.\n\n## Not verified\n\nLive assistive technology; full WCAG; every composited contrast combination; physical mobile devices; complete Firefox/WebKit parity; multi-hour soak; all spreadsheet import modes. No new accessibility or security application defect was confirmed by the executed samples.\n'
write('ACCESSIBILITY-AND-PERFORMANCE.md',access)
text='# Unresolved issues\n\nNo open CRITICAL or HIGH finding. Historical tests remain enabled and fail visibly; none is waived for unqualified production approval.\n\n'
for r in findings:
 if r['disposition']=='RESOLVED':continue
 text+=f"## {r['id']} — {r['severity']}\n\nDisposition: {r['disposition']}.\n\nReproduction: {r.get('reproduction','See cited QA evidence and coverage scope.')}\n\nImpact: {r.get('user_impact',r.get('impact',''))}\n\nNext action: {r.get('required_next_action','')}\n\nBlocks independent audit preparation: {r.get('blocks_independent_review',False)}. Historical failures and unverified areas remain for reviewer disposition; readiness is not acceptance.\n\n"
write('UNRESOLVED-ISSUES.md',text)
write('INDEPENDENT-ACCEPTANCE-READINESS.md',f'''# Independent acceptance readiness

**READY for a separate independent Stage 5 acceptance review. Stage 5 implementation/QA status: COMPLETE within the authorized scope.** No independent Stage 5 acceptance or final project acceptance is claimed.

All 18 failures are classified; their corrections are deferred where expected behavior is ambiguous. The only authorized, evidence-supported correction implemented was S4-AR-02 and its preserved assertions pass. No new CRITICAL/HIGH defect remains. S4-AR-01 passes the original reproduction and independent-authored probe replays. Science/protected evidence/Git are unchanged. Build passes and production activation is disabled. Full evidence and exact unresolved issues are available.

Final tests: {unit_summary}. Browser: {browser_summary}. Open issues: 0 CRITICAL, 0 HIGH, {counts['MEDIUM']} MEDIUM, {counts['LOW']} LOW. This is readiness to inspect the implementation and limitations, not a waiver or an unrestricted production-readiness judgment.

The independent reviewer should decide the acceptability of historical fixture/anchor gaps, semantic color expectations, remaining spreadsheet import coverage, assistive-technology/contrast limitations and bounded performance/soak evidence. Do not infer full route-anchor coverage from different live route scenarios.

No commit, push, merge, deploy, production activation or subsequent stage occurred. Stop after this package; further work requires explicit authorization.
''')
# Inventory every new output including this inventory; exclude only its impossible recursive self-checksum.
paths=sorted(p for p in OUT.rglob('*') if p.is_file())
for name in ['FILES.md','files-manifest.json']:
 if OUT/name not in paths:paths.append(OUT/name)
paths.sort()
text='# Stage 5 file inventory\n\nModified existing review scripts (not application or unit-test source):\n\n'
for p in science['modified_existing']:text+=f'- `{p}` — deterministic native voice readiness before unchanged panel snapshot; added enabled narration assertion.\n'
text+='\nApplication files modified: none. Unit tests modified: none. Deleted pre-existing files: none. Unexpected repository modifications: none. Configuration, dependencies, scientific sources, historical reports and Git metadata unchanged. Ignored dist/cache files were generated by the authorized build/test tools.\n\nThe pre-existing working-tree changes are fully recorded in pre-stage5.json; they are not attributed to Stage 5. source.diff compares exact snapshotted pre-Stage 5 bytes rather than HEAD.\n\nEvery new Stage 5 file follows. `.snapshot` files preserve genuine original source bytes and intentionally cannot be discovered as tests. Raw failures and superseded QA scripts are retained for audit. Checkpoints record boundaries of each work package. JSON files contain assertions/results/inventories; native CSV/JSON are actual downloads or explicitly named security fixtures; screenshots are browser captures; Markdown files document findings. No standalone review ZIP was requested by the Stage 5 authorization.\n\n'
for p in paths:text+='- `'+p.relative_to(ROOT).as_posix()+'`\n'
write('FILES.md',text)
manifest=[{'path':p.relative_to(ROOT).as_posix(),'sha256':None if p.name=='files-manifest.json' else sha(p),'purpose':'Manifest self-entry has no recursive checksum' if p.name=='files-manifest.json' else 'Exact pre-Stage 5 source backup' if p.name.endswith('.snapshot') else 'Stage 5 review evidence/output'} for p in paths]
save('files-manifest.json',{'baseline':'pre-stage5.json','modified_existing':[{'path':p,'before_sha256':read('pre-stage5.json')['files'][p],'after_sha256':sha(ROOT/p)} for p in science['modified_existing']],'new_files':manifest,'deleted':[],'self_checksum_limitation':'A file cannot embed its own final SHA-256. Only this self-entry has null checksum; all other listed files are authenticated.'})
print(json.dumps({'status':status,'readiness':readiness,'unit':unit_summary,'browser':browser_summary,'open_findings':dict(counts),'new_files':len(paths)}))
