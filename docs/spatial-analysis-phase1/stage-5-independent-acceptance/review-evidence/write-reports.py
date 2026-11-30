from pathlib import Path
import json,hashlib,collections,statistics,datetime
R=Path.cwd();O=R/'docs/spatial-analysis-phase1/stage-5-independent-acceptance';E=O/'review-evidence'
def read(p):return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def save(name,data):(O/name).write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
def doc(name,text):(O/name).write_text(text.strip()+'\n',encoding='utf8')
def table(headers,rows):
 def cell(x):return str(x).replace('|','\\|').replace('\n','<br>')
 return '\n'.join(['| '+' | '.join(headers)+' |','|'+'|'.join(['---']*len(headers))+'|']+['| '+' | '.join(cell(v) for v in r)+' |' for r in rows])
h=read(O/'historical-failures.json');s=read(O/'scientific-integrity.json');b=read(O/'independent-browser.json');p=read(O/'performance.json');x=read(O/'export-security.json');integrity=read(O/'source-integrity.json');base=read(O/'audit-baseline.json')
full=read(O/'independent-tests.json');focus=read(O/'focused-tests.json');oldfocus=read(O.parent/'stage-5/focused-tests.json')
def identities(j):return {(Path(f['name']).relative_to(R).as_posix(),a['fullName']):a for f in j['testResults'] for a in f['assertionResults']}
fi=identities(focus);ofi=identities(oldfocus);assert ofi.keys()<=fi.keys();assert all(a['status']=='passed' for a in fi.values())
save('regression-comparison.json',{'total':full['numTotalTests'],'passed':full['numPassedTests'],'failed':full['numFailedTests'],'pending':full['numPendingTests'],'focused_total':focus['numTotalTests'],'focused_baseline':oldfocus['numTotalTests'],'focused_additional':[{'file':a,'test':n} for a,n in sorted(fi.keys()-ofi.keys())],'test_identity_comparison':h,'full_execution':read(E/'full-execution.json'),'focused_execution':read(E/'focused-execution.json')})
# Bind each nonblocking route decision to its particular invariant, not a generic live-route claim.
specific={
'F13':('Legacy combined SIU Press 876 exactly matches current F3 OBJECTID239; Lerner 906 matches current270. route-F3-239-270 independently asserts success, nonempty obstacle-valid segments and final endpoint equality.','Named service wording changed; the physical-footprint crosswalk is unique for these two destinations.'),
'F14':('Legacy Circulation Desk 355 exactly matches current F1 OBJECTID240. F1-F4-connector independently asserts elevator selection and connector-bound destination start; saved route also retains two F4 connector access options.','The renamed service footprint is unique. F4 is centerline-only; this does not prove obstacle clearance on F4.'),
'F15':('Legacy Study Group 0580B 1327 exactly matches current F5 OBJECTID121 Faculty Research 0580B. Saved endpoint uses level5_centerline_anchor and has snappedTarget; route-F5-138-121 reaches it.','This accepts the explicit-anchor normalization invariant, not an owner-approved change of room use.'),
'F16':('inline-precedence verifies the current authenticated Honors geometry resolves to an explicit centerline anchor, then a cloned inline door coordinate overrides that anchor.','The invariant is precedence on a room with an explicit anchor. It does not require acceptance of the legacy Honors destination contract.'),
'F17':('fallback-current-geometry resolves current information-desk OBJECTID17 without an anchor index and asserts a non-room_centroid target. The first old desk footprint uniquely maps to17; other desk subfeatures are recorded in the crosswalk.','The invariant is fallback selection; this probe does not certify every multipart desk approach.'),
'F18':('fallback-current-geometry and fallback-alternate-identity test both current Honors98 and current CTE164 from desk17 with no anchor index, nonempty routes and obstacle-valid segments.','The generic geometry-fallback invariant is checked for both physical interpretations; neither historical named destination is silently chosen.')}
routes=read(E/'route-investigation.json');by={r['id']:r for r in routes['results']};end={(r['floor'],r['id']):r['target'] for r in routes['endpoints']}
assert all(r['status']=='PASS' for r in routes['results'])
assert by['F1-F4-connector']['evidence']['route']['debug']['connectorAccessOptionCounts']['4']==2
assert end[(5,121)]['debug']['source']=='level5_centerline_anchor' and end[(5,121)]['debug']['snappedTarget']
for row in h['rows']:
 row['stage5_finding']='S5-H'+row['id'][1:]
 if row['id'] in specific:row['independent_verification'],row['nonblocking_reason']=specific[row['id']]
save('historical-failures.json',h)
findings=[]
for row in h['rows']:
 findings.append({'id':row['stage5_finding'],'audit_row':row['id'],'severity':row['severity'],'status':'OPEN','reproduction':'npm test -- --run '+row['file']+'; select exact fullName in historical-failures.json','user_impact':row['user_visible_defect'],'evidence':row['evidence'],'acceptance_status':row['decision'],'blocks_PASS':row['decision']=='INCONCLUSIVE','required_action':row['required_action']})
findings += [
 {'id':'S4-AR-04','severity':'LOW','status':'OPEN','reproduction':'state-and-export.cjs produces 15 native-serializer samples; spreadsheet.ps1 imports via Open and OpenText-UTF8-General.','user_impact':'Leading LF/spaces are not apostrophe-prefixed. No exploit in tested Excel pathways; other spreadsheet normalization behavior remains unverified.','evidence':'export-security.json; review-evidence/spreadsheet/','acceptance_status':'NONBLOCKING within authenticated current-data scope','blocks_PASS':False,'required_action':'Define supported spreadsheet/import modes and validate before using untrusted text or claiming universal formula safety.'},
 {'id':'S5IA-P01','severity':'LOW','status':'OPEN','reproduction':'Open Spatial Analysis at 390px in WebKit26.0; Function tab wraps Function as Functio/n.','user_impact':'Minor awkward tab label; keyboard and activation work, no clipping demonstrated.','evidence':'review-evidence/resume-webkit-390.png; review-evidence/resume-engines.json','acceptance_status':'NONBLOCKING','blocks_PASS':False,'required_action':'Consider a separately authorized responsive label/layout correction.'},
 {'id':'S5IA-G01','severity':'INFORMATIONAL','status':'DISCLOSED','reproduction':'Compare audit-baseline.json Git hashes against source-integrity.json and resume-git-metadata.json.','user_impact':'Cannot claim all Git metadata byte-identical across interruption. Changes are tool-specific gk config, Codex capture refs and new blobs/trees; branch, HEAD, index, branch refs and ordinary reflogs unchanged.','evidence':'source-integrity.json; review-evidence/resume-object-types.txt; review-evidence/resume-git-metadata.json','acceptance_status':'NONBLOCKING; no scientific/source/history mutation demonstrated','blocks_PASS':False,'required_action':'Preserve metadata observations; do not attribute the writer without process evidence.'},
 {'id':'S5IA-E01','severity':'INFORMATIONAL','status':'LIMITATION','reproduction':'Initial WebKit1440 page closed; separate-browser 1440/390 retries pass. Initial runtime/replay attempts encountered reload/resource failures.','user_impact':'Sampled engine smoke coverage; no complete Firefox/WebKit parity, screen-reader, all-background contrast or long-soak certification.','evidence':'independent-browser.json; accessibility.json; performance.json','acceptance_status':'NONBLOCKING scope limitation','blocks_PASS':False,'required_action':'Require targeted assistive-technology, supported-device and long-session checks before wider production consideration.'}]
counts=dict(collections.Counter(r['severity'] for r in findings));save('findings.json',{'verdict':'INCONCLUSIVE','counts':{k:counts.get(k,0) for k in ['CRITICAL','HIGH','MEDIUM','LOW','INFORMATIONAL']},'findings':findings})

doc('18-FAILURE-ACCEPTANCE-MATRIX.md', '# Individual acceptance decisions for all 18 failures\n\nAll 18 original tests remain FAIL. Earliest independently evidenced failing revision is `c7d3b5ca17266527eec266a3b4bb122568b2cc9e`, reproduced during Stage 1 review; this is not a claim that it was the introducing commit. Current full-suite exit is 1. Test sources still match that revision after CRLF normalization. Original/current messages and stacks are preserved in historical-failures.json. No test was repaired, renamed, skipped or waived as passing.\n\n**15 nonblocking within this development-stage audit; 0 confirmed blocking implementation defects; 3 inconclusive and preventing PASS.** Nonblocking does not authorize production or fixture replacement.\n\n'+table(['ID / prior ID','Exact file and full test name','Classification','Severity','Does this unresolved failure block Stage 5 acceptance?'],[[r['id']+' / '+r['stage5_finding'],r['file']+' — '+r['test'],r['classification'],r['severity'],r['blocks_stage5']+': '+(r.get('nonblocking_reason') or r['required_action'])] for r in h['rows']])+'\n\n'+'\n\n'.join('## '+r['id']+' — '+r['test']+'\n\n'+f"Original first error: `{r['original_failure'].splitlines()[0]}`\n\nCurrent first error: `{r['current_failure'].splitlines()[0]}`\n\nCause: {r['cause']}\n\nBehavior reached: {r['behavior_reached']}\n\nIndependent evidence: {r['independent_verification']}\n\nContract: {r['contract']}\n\nCoverage gap: {r['coverage_gap']}\n\nUser impact: {r['user_visible_defect']}\n\nDecision: **{r['decision']}**. {r['blocks_stage5']}.\n\nRequired action: {r['required_action']}\n\nEvidence: {r['evidence']}; `historical-failures.json` row {r['id']}; `independent-tests.json`; `../stage-1-review/test-comparison.json`." for r in h['rows']))

science_rows=[[f"F{r['floor']}",r['count'],repr(r['expected']),repr(r['actual']),repr(r['difference']),r['source_sha256'],r['register_sha256']] for r in s['sources']]
doc('SCIENTIFIC-INTEGRITY-AUDIT.md',f'''# Scientific integrity — PASS

Artifact bytes authenticate to `{s['artifact_sha256']}`. Calculation version remains `{s['calculation_version']}`. Independent canonical manifest reconstruction, implementation/supporting-evidence hashes, eight source checksums, eight register checksums, package and reconciliation hashes match. The artifact was not regenerated. `authenticate.cjs` and `scientific-integrity.json` are the reproducible checks; original source hashes still match at completion in `source-integrity.json`.

The model remains EPSG:32616 projected **two-dimensional horizontal polygon-union coverage**. It does not measure gross floor area, actual obstruction-free area or walkable space. The building sum combines per-floor union coverage on vertically distinct floors. No category-overlap sum is substituted for mapped coverage.

{table(['Floor','Identities','Expected m²','Artifact m²','Difference m²','Source SHA-256','Register SHA-256'],science_rows)}

All 1,610 source rows, identities and canonical geometry fingerprints are accounted for. Each feature identity includes its catalog key, source hash and geometry fingerprint; source row/name linkage and uniqueness were checked. Source-to-register associations remain the authenticated manifest associations, not inferred owner approval. Focused owner-reconciliation tests and unchanged reconciliation bytes preserve the existing authority limitations.

Complete: {s['complete']['actual']!r} m²; expected {s['complete']['expected']!r}; difference {s['complete']['difference']!r} m². Without F6: {s['without_f6']['actual']!r} m²; expected {s['without_f6']['expected']!r}; difference {s['without_f6']['difference']!r} m². Absolute tolerance is **1e-9 m²**. `export-security.json` records actual differences against independent Python math.fsum for each of ten native export pairs; display data attributes and native numbers agree. UI text rounds to 35,106.92 / 30,814.65 while exports preserve full precision.

A gross area, E physical obstruction and F net usable/walkable area remain null/UNAVAILABLE; F0_model is also unavailable. B is technically VERIFIED only for included current authenticated sources. C and D remain PROVISIONAL even when their geometric calculation succeeds. Every native export record was checked for absent owner-authority promotion. F0's current source hash `{s['sources'][0]['source_sha256']}` differs from the owner register's expected source `{s['sources'][0]['expected_owner_source_sha256']}`; this mismatch remains disclosed.

Shared/ambiguous allocation is separate from overlapping category unions; supporting Stage4 scenarios and focused aggregation tests exercise the distinction. Invalid/pending F6 cannot contribute to verified totals. No valid sources returns null, not zero. The legacy relationship investigation uses a separate overlay on its existing relationship projection: it corroborates 791 positive pairs (maximum area difference 5.684341886080802e-14 m²) and does not replace the protected UTM area methodology.
''')

runtime=b['fresh_independent']['runtime']
doc('S4-AR-01-REGRESSION-AUDIT.md','''# S4-AR-01 — PASS within independently executed scope

The original defect's input condition was reconstructed through a fresh network interception path: warm genuine F6, navigate away, hold a new selected-floor F6 request, then return valid JSON with altered bytes. Source files were never changed. The complete total immediately becomes partial while F6 is pending; checksum failure preserves exclusion through F0 and F-All navigation. Genuine revalidation restores completeness.

'''+table(['Scenario','Actual assertion','Result','Evidence'],[[r['id'],r['assertion'],r['result'],'review-evidence/runtime-final/results.json'] for r in runtime['results']])+'''

The 14 authorization requirements map to: complete total R01; pending exclusion R02; mismatch and partial total R03; membership R01/R03/R04/R05; native JSON/CSV agreement R01/R03/R04/R06–R10 and export-security.json; navigation persistence R04/R05; restored bytes R06; old success/new failure R07; old failure/new success R08; 404/503/abort R09 variants; null with no sources R10; stale transition prevention R02/R03 and transition-trace.json; stale export prevention R02 plus all ten native pairs. Expected totals are 35106.92340311711 and 30814.653632913716 m² with 1e-9 m² tolerance.

`sourceVerificationState.js` replaces prior proof on begin, advances a per-floor generation and accepts only current-token completion. Cancellation invalidates that generation. `useSpatialAnalysis.js` shares the proof store across initial building and selected-floor verification, authenticates source bytes and catalog identity, and masks a selected/retried proof during render before effects execute. The panel and both exporters consume the same aggregate. There is no separate stale export cache.

The independent state model applies 300 deterministic operations against separately maintained floor generations/states and explicitly attempts stale publication into the real store. Browser requests alone may be cancelled before transport delivery; these model probes supply actual callback-publication coverage. No assertion claims every possible scheduler interleaving. MutationObserver evidence covers committed DOM, not every internal React state. Pending downloads are disabled and programmatic button clicks produce no downloads. Expected injected HTTP errors remain in console logs; final runtime has zero page exceptions.

Evidence: `s4-ar-01-regression.json`, `review-evidence/runtime-audit.cjs`, `review-evidence/state-and-export.cjs`, `review-evidence/state-model.json`, `review-evidence/runtime-final/transition-trace.json`, ten CSV/JSON pairs and screenshots. The interrupted initial runtime attempt remains in `review-evidence/runtime/`; it is not counted as a passing complete suite.
''')

doc('EXPORT-AND-SECURITY-AUDIT.md',f'''# Export integrity and CSV security

**Native data integrity PASS. S4-AR-04 remains a bounded nonblocking LOW limitation.** Ten independent browser-download pairs each contain 558 records and 27 fields. Every CSV field is compared to its native JSON counterpart, including nested provenance, included/excluded membership, nulls, precision, provisional classifications and owner-authoritative=false. Evidence: `export-security.json` and `review-evidence/runtime-final/`.

{table(['State','Records','Fields','Mapped coverage m²','Difference from independent sum m²'],[[r['name'],r['records'],r['fields'],r['value'],r['difference_from_independent_sum']] for r in x['native_pairs']])}

The real serializer always quotes fields, doubles embedded quotes, uses CRLF record boundaries and writes null explicitly. Synthetic in-memory metric_name mutations cover =, +, -, @, leading spaces, tab, CR, LF, CRLF, mixed whitespace, quotes, embedded newlines and attempted field boundaries. Existing source/artifact data is untouched. CSV bytes and hashes are saved for all 15 samples; JSON preserves original text. During report assembly Python read_text normalized CR/CRLF and caused a false comparison failure; changing only the audit reader to raw bytes plus newline-preserving CSV input verified exact strings. The unfinished assembler is preserved; no exporter/test assertion was changed.

Excel {x['excel'][0]['excel_version']} build {x['excel'][0]['build']} imported all 15 samples through **Workbooks.Open** and **OpenText UTF-8 General**, giving 30 nonformula text results, 27 columns and 559 rows including the header. The deliberately unguarded benign =1+1 control evaluated to 2 through both pathways. No native CSV exploit was demonstrated. A formula injection claim would need actual affected bytes, normalization pathway and executing cell; none was observed. Saved D2 Formula/Value/Text/HasFormula data is in `review-evidence/spreadsheet/excel-results.json`.

The regex guards strings beginning with =,+,-,@,TAB,CR; leading LF and spaces are not prefixed. Current native reports consume the authenticated pinned artifact and controlled aggregation labels, not arbitrary user-entered metric/provenance text. This limits the demonstrated exposure. These observations do not certify LibreOffice, Google Sheets, copy/paste, all import normalization settings or future untrusted inputs. Owner/product must define supported import paths before broad safety claims or a changed data-source boundary. No external links, DDE or macros were tested or executed.

Focused export tests cover invalid numeric measurements, schema/field presence and classification-authority constraints. Available evidence supports data correctness and the scoped nonblocking disposition, not universal spreadsheet safety.
''')

repeat=[r['milliseconds'] for r in p['timings'] if r['name'].startswith('reopen_')];perf_rows=[[r['name'],f"{r['milliseconds']:.2f}"] for r in p['timings'] if not r['name'].startswith('reopen_')]
doc('ACCESSIBILITY-PERFORMANCE-AUDIT.md',f'''# Accessibility, browser and performance observations

Independent real-control automation verifies keyboard tab Arrow/Home/End behavior, native radio selection, visible 3px focus outline, resize separator operation, Escape dismissal and launcher-focus return. Visible mobile buttons/inputs/selects have accessible labeling in the sampled panel. Programmatic checks and manual screenshot inspection are bounded checks, not WCAG certification. Supporting remediation D5 reruns composited selected-tab contrast >4.5:1. Every translucent background contrast combination and live screen-reader behavior are **NOT VERIFIED**. Reduced-motion preference was enabled; source CSS/camera logic respect it in inspected paths, but every animation was not timed.

Chromium {b['fresh_independent']['integration']['browser']} runs cover independent integration and source failures. Firefox140.0.2 and WebKit26.0 each pass desktop1440/mobile390 smoke checks for activation, complete total, F6 and keyboard tab. Full functional parity is **NOT VERIFIED**. Initial WebKit1440 page closure is preserved in ui/engines.json; separate-browser retries pass at both widths and no root cause is asserted. Native voice availability was observed in Chromium, while Firefox/WebKit smoke samples exposed no voices; narration parity is not inferred.

Manual inspection of `review-evidence/resume-webkit-390.png` confirms the Function label wraps to Functio/n and the light panel is translucent over map content. The label is operable and not clipped; S5IA-P01 is LOW/nonblocking. Translucency alone is not a measured contrast failure. Physical touch hardware, all focus paths and complete assistive-technology compatibility remain unverified.

Environment: {base['versions']['os']}; Node22.18.0/npm10.9.3; headless Chrome {p['browser']}, SwiftShader, Vite development server, 1440×1000, reduced-motion preference. Absolute single-run wall-clock observations include automation. The completed performance session ({p['started']}–{p['ended']}) preceded the resumed WebKit session; no matched performance baseline exists and no improvement is claimed.

{table(['Operation','Observed ms'],perf_rows)}

Thirty panel reopen cycles: minimum {min(repeat):.2f} ms, median {statistics.median(repeat):.2f} ms, maximum {max(repeat):.2f} ms. After explicit GC, JS heap used changed from 46,690,504 to 45,075,240 bytes; nodes1608→1586; listeners358→358. Raw CDP metrics, requests and 60 frame intervals are in `performance.json`. Two heap samples and thirty cycles do not demonstrate absence of memory leaks or multi-hour stability. Activation and refresh take seconds in this environment; no production latency budget or performance acceptance threshold was supplied. Aggregation timing is observed as disclosure-to-complete latency, not isolated CPU time.
''')

ledger=[]
for group,path in [('runtime','review-evidence/runtime-final/results.json'),('integration','review-evidence/ui/results.json')]:
 for row in read(O/path)['results']:ledger.append({'group':group,'id':row['id'],'assertion':row['assertion'],'result':row['result'],'evidence':path})
for row in b['fresh_independent']['engine_smoke']['results']:ledger.append({'group':'engine smoke','id':row['engine']+'-'+str(row['width']),'assertion':row['scope'],'result':row['result'],'evidence':'review-evidence/resume-engines.json' if row['engine']=='webkit' else 'review-evidence/ui/engines.json'})
ledger.append({'group':'performance','id':'30-cycle/performance','assertion':'Activation, floor/mode switches, aggregation disclosure, native exports, thirty panel cycles and refresh complete; absolute timings recorded','result':p['status'],'evidence':'performance.json'})
for suite in b['supporting_replays']:
 for i,row in enumerate(read(O/suite['path'])['results']):
  ledger.append({'group':'supporting replay','id':suite['suite']+'-'+str(suite['iteration'])+'-'+str(i+1),'assertion':row.get('assertion') or row.get('test') or row.get('name') or row.get('scenario') or row.get('id') or str(row),'result':'PASS','evidence':suite['path']})
save('integration-acceptance.json',{'ledger':ledger,'independent_groups':32,'independent_additional_mobile_replay':1,'supporting_distinct':77,'supporting_executions':105,'scope':'Counts refer to selected completed suites; earlier failed attempts remain explicitly retained, not erased.'})
doc('INTEGRATION-ACCEPTANCE-MATRIX.md','''# Independent integration acceptance ledger

32 independent scenario groups pass: 12 source-state, 15 UI/integration, four cross-engine smoke and one performance group. The resumed WebKit mobile check is an additional passing repetition. Supporting replays contribute 77 distinct existing scenarios, 105 passing executions including 28 repeated voice-harness scenarios. Counts are not directly comparable to the implementer's 107 differently grouped browser scenarios. Earlier incomplete/failed attempts are retained and not counted as passing complete suites.

The ledger includes actual assertions and evidence paths. Independent geometry/routing probes add eight current-ID checks outside browser counts in route-investigation.json. Independent positive/absent above/below results are in overlap-reference-probes.json; rendered selected overlap is checked by UI-selection-overlap. Current live routes do not mark the nine historical route tests PASS. F10–F12 remain inconclusive. Firefox/WebKit cover smoke behavior, not full parity; live screen readers and physical mobile devices are NOT VERIFIED.

'''+table(['Group','Scenario','Actual assertion','Result','Evidence'],[[r[k] for k in ['group','id','assertion','result','evidence']] for r in ledger]))

doc('REGRESSION-COMPARISON.md',f'''# Regression comparison

The complete independent suite reproduces **474 total, 456 passed, 18 failed, 0 skipped**, exit1. Exact file/fullName sets and statuses match all474 Stage5 final assertions; no additions, disappearances, renames or skips. All18 first failure messages also match the earlier Stage1 master reproduction. Test source comparisons normalize only CRLF. Historical assertions remain failed and are individually dispositioned in `18-FAILURE-ACCEPTANCE-MATRIX.md`.

Focused run: **156 passed**, including all148 Stage5 focused identities plus eight existing dashboard/component assertions. This is an expanded focused selection, not eight new tests or an altered discovery configuration. Exact added identities, commands, exit codes and selections are in `regression-comparison.json`, `review-evidence/focused-execution.json` and `review-evidence/execute.cjs`. Full raw stdout/stderr is `review-evidence/full.log`; focused raw output is `review-evidence/focused.log`. Initial environmental build/focused errors are retained separately.

S4-AR-01 independently PASS; the previous Stage4 remediation acceptance was PASS/READY, distinct from the preceding failed acceptance review. Stage3/4 dashboard, remediation and integration suites supply77 distinct passing replay scenarios. New independent probes supply32 scenario groups; browser counts have different granularity than Stage5's107 and are not treated as one-to-one scenario identity equality.

**S4-AR-02 PASS for native-capable Chromium.** The genuine pre-Stage5 snapshots and source.diff show only seven added lines in each of two review scripts: await native local English voices and rendered idle status, then assert the narration button enabled. Full-panel text equality, route, overlap and camera assertions remain unchanged. No audio mock, override, artificial success or disabled assertion is present. Two completed Stage4 runs and two completed integration runs exercise the native requirement: 40+16=56 passing scenario executions. Each execution.json captures actual local en-US voices, rendered “Audio starts only when requested” status and enabled=true. No listening/audio-output or cross-engine narration parity claim is made. Unsupported native environments can time out; a timeout is not treated as PASS. The initial interrupted Stage4 run is preserved.

Production build PASS, exit0, with existing Vite CJS and large-chunk warnings. Build output was redirected to this audit's review-evidence/production-build; no deployment configuration was changed. Production activation remains false. Built JavaScript contains neither analytical-launcher nor artifact-fetch marker; no area-analysis.json is copied. `build-results.json` records bundle bytes/hashes. The initial Windows copyfile failure is preserved; successful retry does not establish its root cause.

All {integrity['preexisting_files']} original nonignored repository files remain byte-identical, including protected data, source, tests, fixtures and previous reports. Stage5 changed exactly review/spatial-analysis-integration.cjs and review/spatial-analysis-stage4-browser.cjs relative to actual pre-Stage5 hashes/snapshots; independently recomputed source.diff matches. Stage5's {base['stage5_inventory_verified']} manifest entries were checked. Git HEAD, branch, index, ordinary branch refs/reflogs are unchanged; tool-specific Git metadata differs as explicitly recorded in source-integrity.json. Do not claim every Git metadata byte is unchanged. No agent commit, push, merge, reset, clean, staging, deployment or production activation occurred.
''')

doc('UNRESOLVED-ISSUES.md','# Unresolved findings\n\n'+table(['Severity','Count'],[[k,counts.get(k,0)] for k in ['CRITICAL','HIGH','MEDIUM','LOW','INFORMATIONAL']])+'\n\nNo CRITICAL/HIGH defect was confirmed. Three MEDIUM historical routing-contract decisions prevent PASS and final-acceptance readiness. All18 original failures remain enabled. Counts include historical failures individually, CSV limitation and the newly explicit LOW WebKit presentation issue; information-only limitations are separate.\n\n'+'\n\n'.join('## '+r['id']+' — '+r['severity']+'\n\n'+f"Status: {r['status']}. Acceptance disposition: {r['acceptance_status']}. Prevents PASS: {r['blocks_PASS']}.\n\nReproduction: {r['reproduction']}\n\nUser impact: {r['user_impact']}\n\nEvidence: {r['evidence']}\n\nRequired action: {r['required_action']}" for r in findings))

doc('ACCEPTANCE-REPORT.md',f'''# Stage 5 independent acceptance report

**Verdict: INCONCLUSIVE. Audit work is complete; Stage5 acceptance is not granted.** Scientific integrity, S4-AR-01, the native-capable S4-AR-02 correction, native export integrity and the production build pass within documented scope. Three unresolved historical route/destination contracts prevent a defensible PASS. No CRITICAL or HIGH implementation defect was confirmed. Remaining findings:16 MEDIUM,4 LOW,2 INFORMATIONAL.

The Stage5 implementation/QA package was complete before this audit. The interrupted independent audit had saved tests, probes and exports but had not written its required reports or finished performance/WebKit follow-up. This continuation authenticated the unchanged application/evidence baseline, completed those checks, validated all retained results and wrote the required acceptance package. This is an independent review of implementation claims, not final owner acceptance.

Method: actual pre-Stage5 hashes and snapshots/source.diff establish change scope; Git HEAD alone does not. Independent byte/canonical identity authentication, separate arithmetic, native download field comparison, a separately maintained proof-state model, controlled browser network requests, exact-ID routing probes, a second relationship overlay and native Excel import probes establish fresh evidence. Existing review-script replays are supporting evidence and counted separately. No original application, test, fixture, protected artifact or preceding report was edited.

Evidence inspected includes Stage5 AUTHORIZATION, REPORT, TEST-RESULTS, REGRESSION-TRIAGE, INTEGRATION-MATRIX, ACCESSIBILITY-AND-PERFORMANCE, SCIENTIFIC-INTEGRITY, REQUIREMENTS-MATRIX, UNRESOLVED-ISSUES, FILES and readiness reports; pre-stage5.json, source.diff and files-manifest.json; Stage4 remediation acceptance; Stage1 historical reproduction; Stage2 manifest/artifact and source/register inputs. Paths/hashes are in audit-baseline.json. The branch is `{base['branch']}` at `{base['head']}`.

Full suite:474/456/18/0 (total/pass/fail/skip). Expanded focused suite:156/156/0/0, including all148 previous focused identities. Exact18 failure identities and first errors match earlier evidence. Individual decisions:15 nonblocking,0 confirmed blocking implementation failures,3 inconclusive (S5-H10/H11/H12). All18 remain failing; no blanket waiver or passing replacement test is claimed.

Legacy combined University Honors287 matches current CTE164; legacy CTE227 matches current Honors98. Name-only replacement can change physical destination. Three tests intend historical named routes/anchors whose owner-approved interpretation is unresolved. Current routes to both geometries succeed with configured-obstacle checks, but cannot settle that contract. An owner must identify the intended current source IDs/anchors or authoritatively retire the old contracts before a separately authorized fixture correction and acceptance rerun.

Scientific integrity: all1610 identities, eight source/register pairs and expected areas authenticate. Complete mapped coverage35106.92340311711m²; withoutF6 30814.653632913716m². A/E/F remain unavailable/null; C/D provisional; F0 owner mismatch and lack of inferred owner authority remain. Source-state tests reject stale success/failure and produce null with no valid sources. See scientific-integrity.json and S4-AR-01-REGRESSION-AUDIT.md.

Browser:32 independent scenario groups pass, plus one extra mobile repeat;77 distinct existing scenarios pass across105 replay executions. Three categories of failed/incomplete attempts remain disclosed: initial runtime resource/reload failure, initial Stage4 replay disruption, and initial WebKit desktop page closure. Separate-browser WebKit retries pass; no unsupported root-cause claim is made. Firefox/WebKit coverage is smoke only.

Exports: ten native CSV/JSON pairs,558 records×27fields each, match field-by-field. Fifteen text samples across two Excel16.0 import paths show no formula execution; two unsafe controls do evaluate. S4-AR-04 is LOW/nonblocking for pinned current-data exports; wider spreadsheet safety is not certified. Keyboard/focus/labels and sampled contrast pass; live screen reader/fullWCAG/all-background contrast remain NOT VERIFIED. Thirty-cycle performance observations are absolute, bounded development-environment samples, not proof of leak absence or improvement.

Source/configuration preservation PASS: all{integrity['preexisting_files']} initial nonignored files unchanged. Tool-specific Git metadata differences are disclosed; branch, HEAD, index and ordinary history remain unchanged. Build PASS; production flag false; artifact absent from built output. All audit work is confined to this directory. No fixes, Git history changes or deployment were performed by the auditor.

Recommendation: **not yet eligible for an affirmative separate final project acceptance decision**. Resolve S5-H10/H11/H12 owner contracts, then authorize narrowly scoped remediation/reverification as appropriate. Remaining accepted limitations still require explicit consideration in any final decision. Production readiness and deployment remain unapproved. Stop at this audit boundary.
''')

doc('FINAL-ACCEPTANCE-READINESS.md','''# Final acceptance readiness

| Decision | Result |
|---|---|
| Independent Stage5 audit work | Complete; required reports/evidence delivered |
| Independent Stage5 acceptance | INCONCLUSIVE: S5-H10/H11/H12 historical destination/anchor contracts unresolved |
| Eligibility for affirmative final project acceptance | NOT READY pending those owner decisions and any separately authorized corrective verification |
| Production build | PASS; production_activation=false; analytical artifact absent from output |
| Production readiness/deployment approval | NOT GRANTED; development-only audit does not approve production |

Owner must establish intended current source IDs and anchor requirements for the three legacy Honors/CTE scenarios, or formally retire those contracts. Current live routes do not authorize a name-only historical fixture substitution. Any subsequent code/test remediation needs separate authorization. All18 historical tests still fail;15 are individually accepted as nonblocking for this audit scope,3 remain inconclusive,0 are demonstrated blocking implementation defects. Remaining16MEDIUM/4LOW findings and unverified assistive-technology/device/import/soak coverage stay visible.

Scientific integrity and S4-AR-01 pass; S4-AR-02 passes native-capable Chromium verification. No production activation, deployment, implementation change, commit, push, merge, reset, clean or staging was performed by this audit. Tool-specific metadata changes across the interruption are separately recorded rather than denied. Stop here; no next stage or remediation is initiated.
''')
print(json.dumps({'reports_written':10,'verdict':'INCONCLUSIVE','findings':counts,'integration_rows':len(ledger)}))
