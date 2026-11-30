from pathlib import Path
import collections,hashlib,json,re
OUT=Path('docs/spatial-analysis-phase1/stage-4-remediation-acceptance');E=OUT/'review-evidence'
def read(p):return json.loads((OUT/p).read_text(encoding='utf-8-sig'))
def write(p,s):(OUT/p).write_text(s,encoding='utf-8')
def save(p,j):write(p,json.dumps(j,ensure_ascii=False,indent=2)+'\n')
integrity=read('integrity-verification.json');browser=read('browser-results.json');exports=read('export-comparison.json');reg=read('review-evidence/regression-details.json');build=read('build-verification.json')
assert browser['passed']==95 and browser['failed']==0 and not integrity['audit_modified_files'] and build['exit_code']==0
assert len(browser['harness_execution_errors'])==1
requirements=[]
def row(title,evidence):requirements.append({'id':f'R{len(requirements)+1:02}','requirement':title,'status':'PASS','evidence':evidence})
row('Immutable audit baseline, correct branch and HEAD','review-evidence/pre-audit.json; integrity-verification.json')
row('Exact remediation changes against genuine pre-remediation snapshot','One existing hook, one new proof-store module, one new test file and one new browser script; source.diff recomputed and matched')
row('Original acceptance and all pre-audit files preserved','1379 existing files unchanged, including 97 original acceptance artifacts and all remediation documents')
row('Complete verification-to-export lifecycle traced','useSpatialAnalysis.js:27, :36, :50, :64, :80, :97, :140; sourceVerificationState.js; BuildingAnalysisPanel.jsx:23, :44; analysisExports.js')
row('Old proof invalidated when newer verification starts','H01; B02 pending display, disabled native export attempts and DOM trace')
row('Superseded successful responses rejected','H02/H06 actual deferred publication; B07/B11 real browser network races')
row('Superseded failed responses rejected','H03 actual deferred publication; B08 current complete result survives old failure')
row('Known F6 failure persists across immediate navigation to F7','B04 persistence; B14 immediate navigation is the first action after the checksum alert')
row('Recovery requires successful fresh source verification','B06 native recovered exports; H03 latest proof generation')
row('Display and both export formats share current contribution set','export-comparison.json; native before/partial/recovered/unavailable samples')
row('Missing and HTTP-error F6 source withheld','B10-404 and B10-503; explicit exclusion reasons and native exports')
row('Network failure withheld without fabricated zero','B10-abort; remaining seven floors preserved')
row('Syntactically valid wrong-checksum source rejected','B03 original-style whitespace change; H08 actual source validator')
row('Incorrect geometry/fingerprint evidence rejected','H07 isolated actual validator; B13 pinned artifact rejection; B15 end-to-end map catalog identity rejection')
row('Cancelled pending verification cannot restore prior success','B07 rapid navigation and H04 explicit cancellation/publication attempt')
row('Retry supersedes still-unresolved requests','B09 genuine F0 error enables Retry while F6 remains held; H05 reset generation')
row('Observed render/effect transitions do not expose stale complete proof','B02/B03 MutationObserver trace of DOM commits and disabled download activation; source guards audited')
row('Correction introduces no geometry recalculation or scientific promotion','Preserved engine/artifact/register hashes; numeric reducer only; export status assertions')
row('Original independent failure reproduction retained and freshly executed','review-evidence/original-reproduction: only output/console instrumentation, added strict partial assertions')
row('Separately constructed independent runtime verification','17 independently authored browser scenarios plus eight separately authored state/provenance probes; remediation browser script not used for independent closure')
row('All eight valid sources yield complete expected coverage','B01; independent-arithmetic.json uses authenticated floor values and math.fsum')
row('Seven valid floors excluding F6 yield 30814.653632913716 m²','B03 and native export samples; independent arithmetic')
row('No valid contributions yields UNAVAILABLE/null','B12 real all-source HTTP failure and actual CSV/JSON; H05')
row('F-All retains partial contribution set','B05 native all-floor-partial exports')
row('Repeated export attempts respect pending/failure/recovery','B02 three rounds of native disabled-button activation produce no downloads; downloaded pairs at subsequent states')
row('Presentation rounding does not change export precision','DOM raw data-value equals JSON value; CSV numeric values parse identically; 558 records per pair')
row('Included/excluded floors, reasons and source versions retained','All fields cross-compared in export-comparison.json; F6 contributes no numeric value after failure')
row('Unavailable metrics, provisional classifications and owner limits preserved','Actual downloads: A/E/F/F0_model null, numeric C/D provisional, all owner_authoritative false')
row('Consistent export schema and record counts','27 fields and 558 records per native export pair, including unavailable records')
row('Full automated suite independently executed','full-tests.json and review-evidence/full-tests.log; 474 total / 456 pass / 18 fail / 0 skipped')
row('Each historical failure mechanism and identity compared','REGRESSION-COMPARISON.md; full baseline/reported/fresh error arrays in regression-details.json')
row('Floors, comparison, four modes and category highlighting regressions','77 fresh existing scenarios: browser, remediation, stage4-settled suites')
row('Search, camera, map picking and Floor Above/Below preserved','browser and integration-settled suites; same analytical assertions retained')
row('Same-floor and multi-floor routing regressions','integration-settled: 0174 to 0181; stage4/remediation-integration: F1 to F3')
row('Responsive layouts, dark theme, keyboard, loading and retry regressions','Six viewport sizes; existing accessibility/mode checks; error/retry scenarios')
row('Native voice race reported transparently','S4-AR-02 remains OPEN; two suites reuse explicitly disclosed voice-ready wait, not unqualified original-script passes')
row('Protected sources/registers and all 1610 identities authenticated','independent-state.json: SHA-256 and canonical geometry checks, all eight sources/registers')
row('F0 owner mismatch and metric availability preserved','Manifest F0 mismatch retained; no owner authority promoted; original availability files unchanged')
row('Stage 2 artifact, calculation version and projection authenticated','Reference artifact hash, embedded/external manifest equality, canonical version hash, methodology and supporting hashes')
row('Production build executed without activation or artifact copying','build-verification.json and review-evidence/build.log; production flag false, launcher/fetch absent')
row('Audit-only boundary preserved; no Stage 5 or Git/deployment mutation','Pre/post repository and Git metadata hashes; only new review files plus ignored generated outputs')
row('Findings, readiness, evidence and exact inventory delivered','ACCEPTANCE-REPORT.md, STAGE-5-READINESS.md, FILES.md and machine-readable evidence')
row('Spreadsheet concern and preexisting archive discrepancy preserved separately','S4-AR-04 retained; S4-RAC-01 documents two pre-audit ZIPs with identical existing evidence payloads')
save('requirements.json',{'counts':{'passed':len(requirements),'failed':0,'not_verified':0},'scope':'Checks requested for S4-AR-01 closure. Full spreadsheet import certification remains outside closure scope and is not claimed.', 'requirements':requirements})
write('REQUIREMENTS-MATRIX.md','# Remediation acceptance requirements\n\n'+f'{len(requirements)} PASS / 0 FAIL / 0 NOT VERIFIED for the requested closure checks. S4-AR-04 spreadsheet-runtime certification remains unverified and is retained as a separate nonblocking limitation, not counted as a completed certification.\n\n'+'| ID | Requirement | Status | Evidence / implementation |\n|---|---|---|---|\n'+''.join(f"| {r['id']} | {r['requirement']} | PASS | {r['evidence']} |\n" for r in requirements))

findings=[
 {'id':'S4-AR-01','severity':'HIGH','status':'VERIFIED RESOLVED','requirement':'Current source proof invalidation, asynchronous safety and exports',
  'reproduction':'Original stale-source.cjs reproduced with output redirection and console capture. Separate B01-B15 probes cover pending, late corruption, navigation, races, failures, retry and geometry identity. H01-H08 independently exercise real proof-store/validator/aggregation code with deferred completions.',
  'expected':'F6 excluded on pending/failure; partial 30814.653632913716 m² for seven valid floors; recovery only after fresh success; no old completion may restore invalid proof.',
  'actual':'Original stale_complete_result is false. Independent native CSV/JSON and display agree at complete, partial and unavailable states. Superseded publication attempts return false. No new blocking failure observed.',
  'source':'src/hooks/useSpatialAnalysis.js:27, :36, :50, :64, :80, :97, :140; src/spaceAnalytics/sourceVerificationState.js:14, :22, :28, :33',
  'evidence':['review-evidence/original-reproduction/validation.json','review-evidence/independent-state.json','browser-results.json','export-comparison.json'],
  'recommendation':'Close S4-AR-01 within the reviewed scope; retain transition/race tests for future authorized QA.'},
 {'id':'S4-AR-02','severity':'MEDIUM','status':'OPEN — NONBLOCKING','requirement':'Repeatable browser regression harness',
  'reproduction':'The existing scripts compare whole correspondence-panel text while native local voice discovery can update its narration status. Original acceptance evidence retains three failures; current replay reuses the documented voice-ready wait before the same assertions.',
  'expected':'Deterministic verification of stable analytical state without a device-voice timing race.',
  'actual':'77 existing scenarios pass with the disclosed wait in Stage4 and integration suites. No unqualified clean original-timing pass is claimed and no existing script was repaired.',
  'source':'review/spatial-analysis-stage4-browser.cjs:59, :63; review/spatial-analysis-integration.cjs:40, :42; src/utils/analysisSpeech.js:12, :70',
  'evidence':['browser-results.json','review-evidence/run.cjs','../stage-4-acceptance-review/review-evidence/stage4-initial/browser-validation.json'],
  'recommendation':'Retain as an explicit Stage 5 QA risk and authorize a focused harness correction separately; does not invalidate the independently authored closure probes.'},
 {'id':'S4-AR-03','severity':'MEDIUM','status':'OPEN — NONBLOCKING','requirement':'Historical automated regressions and Stage 5 risk disposition',
  'reproduction':'Run the complete npm test command recorded in review-evidence/tests-execution.json; compare path/fullName, first error and first project failure site against both baselines.',
  'expected':'No new or changed failure mechanisms introduced by remediation; all historical risks remain visible.',
  'actual':'456 passed / 18 failed / 0 skipped. All 465 pre-remediation identities retain statuses, nine new tests pass, all 18 errors/sites match, and no historical failure unexpectedly passes. Six F6 synchronization, one relationship, two feature-color and nine routing-anchor cases remain.',
  'source':'src/spaceAnalytics/floorSynchronization.test.js; src/spaceAnalytics/relationships.test.js:73; src/utils/featureColors.test.js:50, :86; src/utils/routeAnchors.test.js:151; exact sites in regression-details.json',
  'evidence':['REGRESSION-COMPARISON.md','review-evidence/regression-details.json','full-tests.json'],
  'recommendation':'Carry all 18 as named Stage 5 QA work items under explicit authorization. Reconcile fixtures/identities and authority before changes; no waiver, suppression or production-routing approval.'},
 {'id':'S4-AR-04','severity':'LOW','status':'OPEN — NONBLOCKING','requirement':'Spreadsheet import/formula-safety boundary',
  'reproduction':'Existing serializer prefixes =, +, -, @, tab and CR text; its rule omits leading LF. Original independent source-and-export-probes.json retains the leading-LF case. Current serializer bytes are unchanged.',
  'expected':'Clearly scoped spreadsheet import protection with product/import evidence before broader safety claims.',
  'actual':'Native CSV/JSON correctness and current verification consistency pass. No spreadsheet-runtime import certification was performed; no new evidence establishes a more serious exploit. Protected source metadata remains pinned.',
  'source':'src/spaceAnalytics/analysisExports.js:29, :31',
  'evidence':['export-comparison.json','integrity-verification.json','../stage-4-acceptance-review/review-evidence/source-and-export-probes.json'],
  'recommendation':'Preserve the concern, define supported spreadsheet imports, and obtain separate authorization for additional tests or changes. Not a blocker to source-state remediation acceptance.'},
 {'id':'S4-RAC-01','severity':'INFORMATIONAL','status':'DOCUMENTED — NONBLOCKING','requirement':'Evidence inventory and provenance',
  'reproduction':'Compare the current pre-audit files with remediation FILES.md, then CRC-test the two ZIPs and hash each entry against its existing evidence path without extracting files.',
  'expected':'Every preexisting evidence container is identified and its payload traceable.',
  'actual':'evidence.zip and review-evidence.zip were present before this audit but absent from the prior 92-file inventory. Both archives open, pass CRC checks and contain byte-identical existing evidence. Their creation provenance was not inferred; no implementation discrepancy results.',
  'source':'docs/spatial-analysis-phase1/stage-4-remediation/FILES.md; evidence.zip; review-evidence.zip',
  'evidence':['review-evidence/preexisting-archives.json','review-evidence/pre-audit.json'],
  'recommendation':'Include these containers in future evidence inventories. Preserve the previous inventory rather than rewriting it.'}
]
for f in findings:f.update(blocks_s4_ar_01_closure=False,blocks_stage4_acceptance=False,blocks_stage5_readiness=False)
save('findings.json',{'verdict':'PASS','s4_ar_01':'VERIFIED RESOLVED','stage5_readiness':'READY','stage5_authorized':False,'blocking_findings':[],'findings':findings})
bl=(E/'build.log').read_text(encoding='utf-8');completion=re.findall(r'built in [^\r\n]+',bl)
report=f'''# Independent Stage 4 remediation acceptance

**PASS — S4-AR-01 independently verified as resolved; Stage 4 accepted within the documented scope.**

**Stage 5 readiness: READY. Stage 5 authorization: NONE. Stage 5 has not started.**

Reviewed on 2026-11-14 (America/Chicago), branch `{integrity['branch']}`, HEAD `{integrity['head']}`. This is a fresh technical acceptance audit using independently constructed probes in the shared repository; it is not an external human certification. Earlier remediation conclusions were treated as claims to test. The original FAIL report remains unchanged; this new decision records the subsequent remediation acceptance.

| Evidence | Fresh result |
|---|---|
| Closure requirements | {len(requirements)} passed / 0 failed / 0 not verified, within the defined closure scope |
| Full automated suite | 474 total; 456 passed / 18 unchanged historical failures / 0 skipped |
| Browser scenarios | 95 passed / 0 application failures / 0 skipped: original reproduction 1, separate independent scenarios 17, existing regressions 77 |
| Independent non-browser state/provenance probes | 8 passed, reported separately from browser counts |
| Audit harness attempts | One preserved setup timeout; 96 raw observations including 95 passes and that one harness failure |
| Native download comparison | {exports['native_download_pairs']} CSV/JSON pairs, 558 records and 27 fields each |
| Production build | Passed, exit 0; {completion[-1] if completion else 'see build.log'}; existing warnings |
| Preserved repository files | All {integrity['preexisting_files']} pre-audit files unchanged; original 97 acceptance artifacts preserved |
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

The local production build passed with the existing Vite CJS deprecation and >500 kB chunk warnings. JS bundle byte sizes/hashes are in build-verification.json; equality with the remediation build is `{build['matches_remediation_build']}`. The Stage 2 artifact was not copied, the analytical launcher/fetch are absent from output, and the production flag remains false. No deployment occurred.

The immutable baseline was captured before tests. Remediation changes were identified from the genuine pre-remediation hash manifest and saved hook bytes, not Git HEAD. Recomputing the unified source diff reproduces source.diff exactly: one modified hook and three new implementation/test/browser files. During this audit, all 1379 preexisting files, prior reports, tests, scientific artifacts and configurations remain unchanged. Git metadata differences are fully recorded in integrity-verification.json. Ignored dist and node_modules/.vite outputs were regenerated by the authorized tests/build/server; they were not committed. Two preexisting unlisted ZIP containers are documented separately below.

'''
for f in findings:
 report+=f"## {f['id']} — {f['severity']} — {f['status']}\n\n"+''.join(f"**{label}:** {f[key]}\n\n" for label,key in [('Requirement','requirement'),('Exact reproduction','reproduction'),('Expected','expected'),('Actual','actual'),('Source / line','source'),('Recommendation','recommendation')])+f"**Evidence:** {', '.join('`'+p+'`' for p in f['evidence'])}.\n\n**Blocks S4-AR-01 closure / Stage 4 acceptance / Stage 5 readiness:** NO / NO / NO.\n\n"
report+='''## Decision and stop boundary

The independently observed correction, preserved analytical evidence and adequate regression results satisfy the requested acceptance criteria. **Stage 4 is accepted within the documented scientific and development scope; S4-AR-01 is closed.** The historical nonblocking findings are explicitly retained, not waived. Stage 5 is technically READY for separately authorized QA work. Readiness does not authorize implementation, test repairs, protected-data changes or deployment.

No application, existing test, source geometry, register, artifact or previous report was modified. No commit, merge, push, deployment or Stage 5 work was performed. Stop after this audit and await explicit authorization.
'''
write('ACCEPTANCE-REPORT.md',report)
lines=['# Automated and browser regression comparison\n\n','| Run | Total | Passed | Failed | Skipped |\n|---|---:|---:|---:|---:|\n| Accepted pre-remediation | 465 | 447 | 18 | 0 |\n| Reported remediation | 474 | 456 | 18 | 0 |\n| Fresh independent audit | 474 | 456 | 18 | 0 |\n\n',
'All 465 baseline identities are present with unchanged statuses; all nine added tests pass. No missing tests, new failures, changed mechanisms or unexpected historical passes. Comparison keys are relative file path plus full test name. Mechanisms compare the first complete error line and first project source failure site; full before/reported/fresh errors are preserved in review-evidence/regression-details.json.\n\n',
'Command: `npm test -- --run --reporter=verbose --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4-remediation-acceptance/full-tests.json`. Exit 1 reflects the retained failures. review-evidence/full-tests.log contains full stdout followed by stderr, not chronologically interleaved streams.\n\n',
'| File and exact test | Classification and reproduced error |\n|---|---|\n']
for f in reg['failures']:lines.append(f"| `{f['file']}` — {f['test']} | Unchanged historical failure: {f['fresh'][0].splitlines()[0].replace('|','/')} |\n")
lines.append('\nSix F6 synchronization, one relationship, two feature-color and nine routing-anchor failures remain. These are acceptable as explicit Stage 5 QA risks within the previously accepted baseline, not as production correctness or permission to alter source data/fixtures. Each needs a documented future disposition; no test was suppressed or rewritten.\n\nBrowser coverage: 95 passing final scenarios (77 regressions, 17 separately authored independent cases, one original reproduction), zero application failures/skips. Eight independent state/provenance probes are additional and are not counted as browser scenarios. One preserved audit setup timeout produces 96 raw browser observations: 95 passes and one harness failure. The retry condition was corrected to include an actual error plus an unresolved request; no existing assertion changed. Two existing regression suites use the documented voice-discovery wait; the known harness race remains open. B04 checks navigation after export; B14 separately verifies navigation as the first action after failure detection.\n')
write('REGRESSION-COMPARISON.md',''.join(lines))
write('STAGE-5-READINESS.md','''# Stage 5 readiness reassessment

**READY — technically eligible for separately authorized Stage 5 QA. Authorization remains NONE.**

S4-AR-01 is independently VERIFIED RESOLVED; Stage 4 is accepted within its documented mapped-coverage and development scope. No remaining finding blocks closure, Stage 4 acceptance or Stage 5 readiness. The original historical FAIL report was not rewritten; the new acceptance decision records the later correction.

Readiness is not implementation permission. Do not begin Stage 5, repair existing tests, change source data, enable unsupported metrics, commit, merge, push or deploy until explicitly authorized.

Carry S4-AR-02 as a browser-harness reproducibility task: preserve analytical assertions while addressing asynchronous native voice discovery under future authorization. Carry S4-AR-03 as 18 individually named failures (six synchronization, one relationship, two colors, nine routing anchors), with baseline identities and failure sites preserved. They are neither waived nor production-approved. Reconcile authoritative source identity/fixture expectations before any data or test repair. Carry S4-AR-04 as a supported spreadsheet-import verification task; broad formula-safety certification remains unverified. Include the two existing evidence archives in future inventories.

Recommended Stage 5 QA scope, only after authorization: retained invalidation/race regression coverage, explicit retry/cancellation behavior, every historical failing test, same/multi-floor routing, keyboard/responsive/assistive-technology coverage, supported spreadsheet import cases and production feature gating. Source and owner evidence must remain protected unless separately authorized. Preserve F0 owner mismatch, provisional C/D, unavailable A/E/F/F0, the 1610 identities and the distinction between mapped coverage and gross/usable/walkable area.

No Stage 5 work or deployment was performed during this audit.
''')
files=sorted({p for p in OUT.rglob('*') if p.is_file()}|{OUT/'FILES.md'})
text=f'# Independent audit file inventory\n\nAll {len(files)} newly generated audit files are under `{OUT.as_posix()}/`. No preexisting repository file changed. Generated ignored build/test/server outputs in dist and node_modules/.vite are disclosed; no Git mutation, commit or deployment occurred. Git metadata deltas are in integrity-verification.json.\n\nThe two remediation ZIPs predate this audit and are not new audit outputs. Their entry hashes and CRC checks are in review-evidence/preexisting-archives.json.\n\n| Created path | SHA-256 |\n|---|---|\n'
for p in files:text+=f"| `{p.as_posix()}` | {hashlib.sha256(p.read_bytes()).hexdigest() if p.name!='FILES.md' else 'Self-inventory; hash omitted to avoid circular reference'} |\n"
write('FILES.md',text)
print(json.dumps({'verdict':'PASS','s4_ar_01':'VERIFIED RESOLVED','stage5':'READY (not authorized)','requirements':len(requirements),'browser_passed':95,'state_probes':8,'artifacts':len(files)},indent=2))
