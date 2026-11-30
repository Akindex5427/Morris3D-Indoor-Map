from pathlib import Path
import json,collections
O=Path('docs/spatial-analysis-phase1/stage-5-independent-acceptance')
def read(p):return json.loads((O/p).read_text(encoding='utf-8-sig'))
rows=[]
def add(id,section,requirement,evidence,method,status='PASS',severity='—',impact='Satisfied within stated scope'):
 rows.append(dict(id=id,source='AUTHORIZATION.md §'+section,requirement=requirement,evidence=evidence,independent_method=method,result=status,severity=severity,acceptance_impact=impact))
add('SCOPE-01','1/14','Independent review; audit evidence only; no implementation fixes or final owner decision','audit-baseline.json; source-integrity.json; ACCEPTANCE-REPORT.md','Separate network/model/identity/export/geometry probes and final hash comparison')
for i,(req,evi,method) in enumerate([
 ('Branch and HEAD verified','audit-baseline.json; review-evidence/resume-baseline.json','Read-only Git branch/revision inspection'),
 ('Full dirty tracked/untracked/ignored status preserved','audit-baseline.json; source-integrity.json','git status with all untracked files and ignored inventory'),
 ('Runtime, dependency, OS and browser versions recorded','audit-baseline.json; performance.json; independent-browser.json','Local executable/package versions and real browser.version observations'),
 ('Mandatory Stage5 authorization and reports inspected','audit-baseline.json; REGRESSION-COMPARISON.md','Report reading and source snapshot/hash audit'),
 ('Latest Stage4 independent remediation acceptance inspected','../stage-4-remediation-acceptance/ACCEPTANCE-REPORT.md; REGRESSION-COMPARISON.md','Latest PASS distinguished from preceding FAIL'),
 ('Production flags/deployment configuration recorded','audit-baseline.json; build-results.json','Read flags and compare original configuration bytes'),
 ('Protected checksums verified before tests','scientific-integrity.json; audit-baseline.json','Canonical manifest and byte-hash authentication'),
 ('Initial inventory/hash baseline and resumption inventory retained','audit-baseline.json; review-evidence/resume-baseline.json; files-manifest.json','Original baseline not overwritten; resumption snapshots separated')],1):add(f'BASE-{i:02}','2',req,evi,method)
add('SCI-01','3.1','Stage2 artifact SHA-256 matches required value','scientific-integrity.json','Independent SHA-256 of actual artifact bytes')
add('SCI-02','3.1','Calculation version, implementation, EPSG32616/2D horizontal union unchanged','scientific-integrity.json; focused-tests.json','Canonical manifest digest, pinned implementation hashes, focused geometry/area tests')
add('SCI-03','3.1','All1610 feature identities, fingerprints and source/register associations preserved','scientific-integrity.json; focused-tests.json','Per-source row/identity/geometry authentication, eight register checksums, reconciliation tests')
add('SCI-04','3.1/3.3','F0 owner-source mismatch and owner authority limitations preserved','SCIENTIFIC-INTEGRITY-AUDIT.md; export-security.json','Pinned association mismatch and every-record owner-authoritative check')
for r in read('scientific-integrity.json')['sources']:add(f"SCI-F{r['floor']}",'3.2',f"F{r['floor']} mapped coverage {r['expected']!r} m²",'scientific-integrity.json; review-evidence/ui/results.json','Compare authenticated artifact, displayed data attributes and native exports at1e-9 m² tolerance')
add('SCI-TOTAL','3.2','Complete35106.92340311711 and F6-excluded30814.653632913716 totals','export-security.json; s4-ar-01-regression.json','Independent math.fsum, actual deltas and controlled full/partial display/export comparison')
for metric,status in [('A','UNAVAILABLE/null'),('B','VERIFIED only for currently authenticated sources'),('C','PROVISIONAL'),('D','PROVISIONAL'),('E','UNAVAILABLE/null'),('F','UNAVAILABLE/null')]:add('SCI-'+metric,'3.3',f'Metric{metric} remains {status}','scientific-integrity.json; export-security.json; independent-tests.json','Artifact restrictions and every native record plus focused test assertions')
add('SCI-OVERLAP','3.3','Overlapping category unions not added as mutually exclusive; classifications not physical obstruction','review-evidence/replay-stage4-2/browser-validation.json; review-evidence/ui/results.json','Existing category/shared allocation replay and independent physical-unavailable UI check')
add('HIST-REPRO','4/4.1','All18 unchanged failures reproduced with exact identities/messages/provenance','historical-failures.json; independent-tests.json','Full suite identity comparison against Stage5 and Stage1 master reproduction')
for r in read('historical-failures.json')['rows']:
 add('HIST-'+r['id'],'4.1–4.6',r['file']+' :: '+r['test'],r['evidence']+'; historical-failures.json',r['independent_verification'],'NOT VERIFIED' if r['decision']=='INCONCLUSIVE' else 'PASS',r['severity'],r['blocks_stage5']+'; original automated test remains FAIL')
add('HIST-F6','4.2','F6 individual/combined ID delta, XY/elevation, F0 drift, approvals and booth constraints','review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json','Raw-ID sets, exact versus overlap matching and in-memory current-context approval/booth probes')
add('HIST-REL','4.3','790/791 positive relationships explained by exact changed identities and geometry','review-evidence/relationship-investigation.json','Second overlay validates791 exact current positives;155current-only/154historical-only identities listed')
add('HIST-COLOR','4.4','F2:266/F6:143/144 source colors, fallback and naming convention assessed','review-evidence/identity-and-color-investigation.json; 18-FAILURE-ACCEPTANCE-MATRIX.md','Actual source/reference scan and default RGB output; no semantic color invented',impact='Bounded presentation convention unresolved; no demonstrated unsafe color meaning')
add('HIST-ROUTES','4.5','Current-source anchors, inline precedence, obstacle checks and connectors independently probed','review-evidence/route-investigation.json','Eight exact-ID probes; nonempty route/segment assertions; F4 centerline-only limitation disclosed')
ar=[('Eight authentic sources COMPLETE','R01'),('Pending F6 excludes old proof','R02'),('Checksum mismatch excludes F6','R03'),('Seven valid sources PARTIAL at reference sum','R03'),('Displayed membership matches included sources','R03/R04/R05'),('JSON/CSV agree with display','ten native pairs'),('Navigation away does not restore invalid contribution','R04/R05'),('Restored source revalidation COMPLETE','R06'),('Older success cannot replace newer failure','R07 + independent model'),('Older failure cannot replace newer success','R08 + independent model'),('404/503/abort fail safely','R09 variants'),('No valid sources unavailable/null','R10'),('Source transition does not expose stale committed total','R02/R03 transition trace'),('No stale proof exported as current','R02 + ten native pairs')]
for i,(req,method) in enumerate(ar,1):add(f'AR01-{i:02}','5',req,'s4-ar-01-regression.json; review-evidence/runtime-final/; export-security.json',method)
for i,(req,method) in enumerate([
 ('Only authorized two-harness correction','Recomputed genuine pre-Stage5 source.diff; original snapshot hashes match'),
 ('Native voice discovery and rendered idle state awaited','Source read and four successful native-capable executions'),
 ('Existing full-panel snapshot assertions retained','Exact added-lines-only diff inspection'),
 ('Enabled narration assertion exercised without audio mocking','Real local en-US voices, idle text and enabled=true captured in execution.json'),
 ('Repeated runs challenge timing race','Two Stage4 plus two integration complete runs;56 scenario executions'),
 ('Unavailable environments not misreported as voice PASS','Firefox/WebKit empty-voice observations disclosed; no affected narration assertion skipped to manufacture success')],1):add(f'AR02-{i:02}','6',req,'review-evidence/stage5-source-diff-verified.diff; independent-browser.json; REGRESSION-COMPARISON.md',method)
groups={
'7.1':[
 ('F0–F7 and all-floor comparison','review-evidence/ui/results.json','UI-floor-* and UI-modes, R05'),
 ('Rapid changes and changes during pending/failed verification','review-evidence/runtime-final/results.json','R07/R08 switch away while requests are held; R04 failure persistence'),
 ('Different UI controls and returning to prior floors','review-evidence/ui/results.json; review-evidence/replay-stage4-2/browser-validation.json','Alternating dashboard/comparison controls, stale-selection replay'),
 ('Failure persistence and retry','review-evidence/runtime-final/results.json','R03–R09 and each network-retry recovery')],
'7.2':[
 ('Four analytical modes and exact feature highlighting','review-evidence/ui/results.json','UI-floor-* exact authenticated keys and UI-modes'),
 ('Functional/access classifications and physical unavailable','review-evidence/ui/results.json; export-security.json','Mode labels and geometry absence plus per-record statuses'),
 ('Verification provenance, building summary/comparison','review-evidence/runtime-final/results.json; review-evidence/ui/results.json','Source labels, actual totals and exact floor membership'),
 ('Category allocation/shared ambiguous contributions','review-evidence/replay-stage4-2/browser-validation.json','Independent supporting category-allocation assertions'),
 ('Collapsed/expanded and keyboard/pointer/touch use','review-evidence/ui/results.json; review-evidence/replay-remediation-1/remediation-browser.json','UI-keyboard/UI-camera-touch and actual pointer/touch resize replay')],
'7.3':[
 ('Same-floor and multi-floor routes','review-evidence/ui/results.json; review-evidence/route-investigation.json','Three UI routes and exact-ID same/multi-floor probes'),
 ('Stairs and elevator connectors','review-evidence/ui/results.json','UI-route-stairs_first and UI-route-elevator_first inspect transition text'),
 ('Current endpoint identities and anchor placement','review-evidence/route-investigation.json','Authenticated source IDs and final graph endpoint comparisons; legacy exceptions HIST-F10–F12'),
 ('Recalculation and clearing','review-evidence/ui/results.json','Replan identical current route then clear route status'),
 ('Floor changes with active routes and dashboard overlays','review-evidence/ui/results.json','Route status preserved across floor/mode changes'),
 ('Search-to-route behavior','review-evidence/ui/results.json','Source-named keyboard search/selected route endpoints')],
'7.4':[
 ('Above/below reference and candidate selection','review-evidence/ui/results.json','UI-selection-overlap'),
 ('Positive and absent intersections','review-evidence/overlap-reference-probes.json','Actual available adjacent-floor positive/absent results, not missing-data absence'),
 ('Rendered overlap geometry and clearing','review-evidence/ui/results.json','Inspect layer geometry, then clear selection'),
 ('Floor/mode switching and no stale overlay/shared-state corruption','review-evidence/ui/results.json; review-evidence/replay-remediation-integration-1/remediation-integration.json','Mode coexistence and floor-selection replay assertions')],
'7.5':[
 ('Room search and feature selection','review-evidence/ui/results.json; review-evidence/replay-dashboard-1/browser-validation.json','Authenticated search selection plus actual map pick replay'),
 ('Camera/zoom/reset','review-evidence/ui/results.json','UI-camera-touch zoom change and reset'),
 ('Legends and both themes','review-evidence/ui/results.json; review-evidence/replay-dashboard-1/browser-validation.json','Legend membership/counts and light/dark captures'),
 ('Narrow layouts','review-evidence/resume-engines.json; review-evidence/ui/results.json','390px independent checks and existing320–1440px replay'),
 ('Refresh and repeated panel opening/closing','performance.json','Reload to verified state and30 reopen cycles')],
'8':[
 ('Native CSV/JSON schema, included/excluded floors, fields/records','export-security.json','10native pairs×558records×27fields checked individually'),
 ('Provenance, precision, nulls, provisional authority','export-security.json','Per-field native equality, full-precision independent deltas, null and authority assertions'),
 ('Quotes/newlines/formula-leading and malformed text','export-security.json; review-evidence/spreadsheet/','15in-memory presentation mutations through actual serializer; byte-preserving CSV parse'),
 ('Spaces/tabs/CRLF/quoting/boundaries/import normalization','review-evidence/spreadsheet/excel-results.json','Two real Excel16.0 pathways and two successful unsafe controls'),
 ('CSV threat-model disposition and exploit evidence if observed','EXPORT-AND-SECURITY-AUDIT.md','Pinned controlled native data boundary; no formula exploit observed; untested import paths expressly excluded')],
'9':[
 ('Keyboard/focus/names/dismissal/restoration/tabs/radios','accessibility.json','Independent real-control and computed-focus/label checks'),
 ('Information not solely color and sampled text/contrast','accessibility.json; review-evidence/replay-remediation-1/remediation-browser.json','Labels/unavailable/provisional statuses and composited selected-tab contrast replay'),
 ('Responsive controls and reduced motion','accessibility.json; performance.json','390px reachability, active preference and source inspection; exhaustive timing not claimed'),
 ('Chromium/Firefox/WebKit representative independent samples','independent-browser.json','32independent groups, Firefox/WebKit smoke only with versions'),
 ('390px WebKit wrapping and translucent light panel inspected','review-evidence/resume-webkit-390.png; ACCESSIBILITY-PERFORMANCE-AUDIT.md','Manual screenshot review and measured tab width/height'),
 ('Activation/floor/mode/aggregation/export/reopen timing','performance.json','Absolute wall-clock automation observations in recorded environment'),
 ('Memory/soak/baseline limitations accurately stated','ACCESSIBILITY-PERFORMANCE-AUDIT.md','30cycles/twoGC samples; no leak-free or comparative improvement claim')],
'10':[
 ('Complete unchanged automated suite','independent-tests.json; review-evidence/full-execution.json','474identities,456pass/18fail/0skip, exit1 retained'),
 ('Scientific/dashboard/aggregation/export/state focused tests','focused-tests.json; regression-comparison.json','156pass: all148prior focused tests plus8existing component assertions'),
 ('Speech/harness/routing/relationship checks','independent-tests.json; independent-browser.json; historical-failures.json','Full suite plus repeated native harness and independent route/overlay probes'),
 ('Independent browser checks','independent-browser.json','Fresh controlled browser paths plus separate supporting replays'),
 ('Production build/feature flags/artifact exclusion','build-results.json','Exit0; JS marker checks, artifact-file absence, production_activation=false'),
 ('Counts compared by exact identity/assertion mechanism','regression-comparison.json; historical-failures.json','No missing/new/renamed/skipped full-suite assertions;18first errors identical'),
 ('No test discovery manipulation; evidence backups remain snapshots','source-integrity.json; audit-baseline.json','Original tests/config bytes unchanged; new audit script filenames not discoverable tests'),
 ('Raw logs/exit codes/commands preserved','review-evidence/full.log; review-evidence/focused.log; review-evidence/build.log; review-evidence/resume-executions.json','Execution metadata plus complete output and disclosed failed attempts')],
'11':[
 ('Genuine pre-Stage5 snapshot/source.diff/files-manifest boundary','audit-baseline.json; review-evidence/stage5-source-diff-verified.diff','Independent hashes and exact unified-diff recomputation'),
 ('Pre-existing changes separated from authorized Stage5 changes and audit additions','source-integrity.json; files-manifest.json; FILES.md','1994 original repository hashes unchanged; audit-only file inventory'),
 ('Unexpected metadata changes preserved and disclosed','source-integrity.json; review-evidence/resume-git-metadata.json','Tool refs/gk config/newblob/tree inventory; branch/HEAD/index/ordinaryhistory unchanged'),
 ('No reset/clean/stage/commit/push/merge/deploy','ACCEPTANCE-REPORT.md; source-integrity.json','Action boundary and final history/source preservation inspection')],
'12':[
 ('Severity definitions and verdict rules applied','findings.json; ACCEPTANCE-REPORT.md','INCONCLUSIVE for3owner-contract gaps; no NOT VERIFIED converted to PASS'),
 ('Separate scientific acceptance, Stage5 verdict, final owner approval and production readiness','FINAL-ACCEPTANCE-READINESS.md','Explicit distinct decisions and stop boundary')],
'13':[
 ('A–L reports and machine-readable evidence provided','FILES.md; files-manifest.json','Final required-file inventory and validation'),
 ('Raw scripts/logs/screenshots/exports confined to review-evidence','FILES.md; files-manifest.json','Audit inventory and external source hashes')],
'14':[
 ('Final outcome covers16requested items and stops without remediation','ACCEPTANCE-REPORT.md; FINAL-ACCEPTANCE-READINESS.md','Final response/report cross-reference; no subsequent development initiated')]}
for section,items in groups.items():
 for i,(req,evi,method) in enumerate(items,1):add(section.replace('.','-')+f'-{i:02}',section,req,evi,method)
for id,req,evi,impact in [
 ('LIMIT-SR','Live screen reader and full WCAG conformance','accessibility.json','Explicitly unavailable coverage; no compliance certification; retained for final owner scope decision'),
 ('LIMIT-CONTRAST','All translucent-map-background contrast combinations','accessibility.json','Sampled controls only; complete contrast coverage unverified'),
 ('LIMIT-ENGINES','Complete Firefox/WebKit functional/narration parity and physical mobile hardware','independent-browser.json','Smoke-only acceptance; no broad compatibility certification'),
 ('LIMIT-SOAK','Multi-hour stability, absence of memory leaks and improvement against matched baseline','performance.json','Bounded absolute observations only; no such performance claims'),
 ('LIMIT-SHEETS','Every spreadsheet/import normalization pathway','export-security.json','Bounded current-data CSV disposition; universal safety not established')]:add(id,'8/9',req,evi,'Available-environment scope review','NOT VERIFIED','INFORMATIONAL',impact)
counts=dict(collections.Counter(r['result'] for r in rows));(O/'requirements-matrix.json').write_text(json.dumps({'verdict':'INCONCLUSIVE','counts':counts,'rows':rows},indent=2,ensure_ascii=False)+'\n',encoding='utf8')
lines=['# Acceptance requirements matrix','','Source is the preserved Stage5 independent authorization. PASS applies to the stated independent verification requirement, not to the original18 tests (all remain FAIL). HIST-F10–F12 are NOT VERIFIED and prevent acceptance. Other explicit NOT VERIFIED rows delimit environmental/claim scope. No blank or unexecuted check is counted as PASS.','','| ID | Source | Requirement | Evidence | Independent method | Result | Severity | Acceptance impact |','|---|---|---|---|---|---|---|---|']
for r in rows:lines.append('| '+' | '.join(str(r[k]).replace('|','\\|').replace('\n',' ') for k in ['id','source','requirement','evidence','independent_method','result','severity','acceptance_impact'])+' |')
(O/'REQUIREMENTS-MATRIX.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
print(json.dumps({'requirements':len(rows),'results':counts}))
