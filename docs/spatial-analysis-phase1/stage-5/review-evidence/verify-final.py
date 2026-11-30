from pathlib import Path
import json,hashlib,difflib,math,csv,io,subprocess
ROOT=Path.cwd();OUT=ROOT/'docs/spatial-analysis-phase1/stage-5';E=OUT/'review-evidence'
def read(p):return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(p,v):(OUT/p).write_text(json.dumps(v,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
base=read(OUT/'pre-stage5.json')
modified=[p for p,h in base['files'].items() if not (ROOT/p).is_file() or sha(ROOT/p)!=h]
assert modified==['review/spatial-analysis-integration.cjs','review/spatial-analysis-stage4-browser.cjs'],modified
git_files={p.relative_to(ROOT).as_posix():sha(p) for p in (ROOT/'.git').rglob('*') if p.is_file() and p.name!='index.lock'}
assert git_files==base['git_metadata']
assert subprocess.check_output(['git','--no-optional-locks','branch','--show-current'],text=True).strip()==base['branch']
assert subprocess.check_output(['git','--no-optional-locks','rev-parse','HEAD'],text=True).strip()==base['head']
diff=''
for p in modified:
 before=E/'before'/(p+'.snapshot');assert sha(before)==base['files'][p]
 diff+=''.join(difflib.unified_diff(before.read_text().splitlines(True),(ROOT/p).read_text().splitlines(True),fromfile='a/'+p,tofile='b/'+p))
(OUT/'source.diff').write_text(diff,encoding='utf8')
def tests(p):
 j=read(p);return {(Path(s['name']).relative_to(ROOT).as_posix(),r['fullName']):r for s in j['testResults'] for r in s['assertionResults']}
baseline=tests(OUT/'baseline-tests.json');final=tests(OUT/'final-tests.json');assert baseline.keys()==final.keys()
assert len(final)==474 and sum(t['status']=='failed' for t in final.values())==18
assert all(t['status']==final[k]['status'] for k,t in baseline.items())
assert all(t['failureMessages'][0].splitlines()[0]==final[k]['failureMessages'][0].splitlines()[0] for k,t in baseline.items() if t['status']=='failed')
probe=read(E/'independent-state.json');expected=[5630.92474451664,5569.212031039911,4335.906537076231,2883.862927776302,2384.5888022828735,5697.771013230615,4292.269770203395,4312.387576991141]
assert probe['identities']==1610 and [r['value'] for r in probe['sourceRecords']]==expected
assert abs(math.fsum(expected)-35106.92340311711)<1e-9
assert abs(math.fsum(v for i,v in enumerate(expected) if i!=6)-30814.653632913716)<1e-9
save('source-integrity.json',{'branch':base['branch'],'head':base['head'],'baseline_files':len(base['files']),'modified_existing':modified,'deleted':[],'git_metadata_unchanged':True,'protected_changed':[],'prior_documents_unchanged':sum(p.startswith('docs/') for p in base['files']),'science':probe,'production_activation':read(ROOT/'data/space-analytics/current.json')['production_activation'],'diff_baseline':'Exact bytes captured before Stage 5 in review-evidence/before/*.snapshot, authenticated by pre-stage5.json; not Git HEAD','generated_ignored':'Local dist and node_modules/.vite outputs only; no dependency install or configuration changes.'})
assert not read(ROOT/'data/space-analytics/current.json')['production_activation']
build=read(E/'final-build-execution.json');assert build['exit_code']==0
bundles=[{'path':p.relative_to(ROOT).as_posix(),'bytes':p.stat().st_size,'sha256':sha(p)} for p in sorted((ROOT/'dist/assets').glob('*.js'))]
assert not any(any(marker in p.read_text(encoding='utf8') for marker in ['spatial-analysis-launch','/data/space-analytics/phase1/area-analysis.json']) for p in (ROOT/'dist/assets').glob('*.js'))
assert not list((ROOT/'dist').rglob('area-analysis.json'))
save('build-results.json',{'baseline':read(E/'baseline-build-execution.json'),'final':build,'bundles':bundles,'production_launcher_or_artifact_fetch':False,'artifact_copied':False,'production_activation':False,'warnings':['Vite CJS Node API deprecated','Bundle chunk exceeds 500 kB'],'log':'review-evidence/final-build.log'})
suite_files=[('stage4','browser-validation.json'),('browser','browser-validation.json'),('integration','integration-validation.json'),('remediation','remediation-browser.json'),('remediation-integration','remediation-integration.json')]
browser_results=[]
for name,file in suite_files:
 p=E/('final-'+name)/file;j=read(p);assert not j['errors']
 for r in j['results']:
  assert r.get('status') not in ['failed','FAIL'] and not r.get('failure'),(name,r)
  browser_results.append({'suite':name,'name':r.get('name',r.get('case')),'status':'PASS','evidence':p.relative_to(OUT).as_posix()})
assert len(browser_results)==77
for name in ['independent-browser','supplemental-browser','5C-final-qa','5D-qa','cross-browser']:
 p=E/name/'results.json';j=read(p)
 for r in j['results']:browser_results.append({'suite':name,**r,'evidence':p.relative_to(OUT).as_posix()})
original=read(E/'original-reproduction/stale-source-result.json');assert original['stale_complete_result'] is False
assert read(E/'original-reproduction/validation.json')['passed']
browser_results.append({'suite':'original-reproduction','name':'Original S4-AR-01 late-source reproduction','status':'PASS','evidence':'review-evidence/original-reproduction/validation.json'})
assert not any(r['status']=='FAIL' for r in browser_results),[r for r in browser_results if r['status']=='FAIL']
attempts=[]
for name in ['5C-qa','5C-retry-qa']:
 for r in read(E/name/'results.json')['results']:
  if r['status']=='FAIL':attempts.append({'suite':name,**r,'classification':'Harness setup: floor filter not cleared or planner not reopened before recalculation; screenshots and corrected final run retained.'})
save('browser-results.json',{'passed':sum(r['status']=='PASS' for r in browser_results),'failed':sum(r['status']=='FAIL' for r in browser_results),'not_verified':sum(r['status']=='NOT VERIFIED' for r in browser_results),'results':browser_results,'prior_harness_attempt_failures':attempts,'baseline_browser_passed':28,'5B_focused_browser_passed':28,'counting':'Final existing 77 plus original reproduction, 17 reused independent scenarios, new C/D probes and cross-engine samples. Repeated earlier passes excluded from final scenario count. Eight non-browser proof probes counted separately.'})
integration=[r for r in browser_results if r['suite'] in ['integration','remediation-integration','5C-final-qa']]
save('integration-results.json',{'passed':sum(r['status']=='PASS' for r in integration),'failed':sum(r['status']=='FAIL' for r in integration),'results':integration,'subset_of_browser_total':True})
qa=read(E/'5D-qa/results.json');save('accessibility-results.json',{'results':[r for r in qa['results'] if r['id']!='D-performance'],'additional_contrast':'Fresh final-remediation/browser includes actual composited selected-tab contrast >4.5:1. Not general UI contrast certification.','automated_tool':'Playwright semantic/keyboard checks; axe not installed; no dependency installed.','not_verified':['Live screen-reader use','Full WCAG conformance','All translucent/background contrast combinations']})
perf=next(r for r in qa['results'] if r['id']=='D-performance');save('performance-results.json',{'status':perf['status'],'timings':qa['timings'],'evidence':perf.get('evidence'),'relative_improvement_claimed':False})
export_pairs=[]
for name in ['independent-browser','supplemental-browser','5D-qa','final-stage4']:
 for p in sorted((E/name).glob('*.json')):
  cp=p.with_suffix('.csv')
  if not cp.exists():continue
  report=read(p)
  if not isinstance(report,dict) or 'records' not in report:continue
  rows=list(csv.DictReader(io.StringIO(cp.read_text(encoding='utf8'))));assert len(rows)==len(report['records'])==558
  for actual,wanted in zip(rows,report['records']):
   assert set(actual)==set(wanted)
   for field,value in wanted.items():
    if isinstance(value,str):assert actual[field]==("'"+value if value and value[0] in '=+-@\t\r' else value),(p,field)
    else:assert json.loads(actual[field])==value,(p,field)
  b=next(r for r in report['records'] if r['scope']=='building' and r['metric_id']=='B')
  if b['value'] is not None:assert abs(b['value']-math.fsum(expected[i] for i in b['included_floors']))<1e-9
  assert not any(r['owner_authoritative'] for r in report['records'])
  assert all(r['value'] is None for r in report['records'] if r['metric_id'] in ['A','E','F','F0_model'])
  assert all(r['verification_status']=='PROVISIONAL' for r in report['records'] if r['metric_id'] in ['C','D'] and r['value'] is not None)
  export_pairs.append({'path':p.relative_to(OUT).as_posix(),'rows':len(rows),'fields':len(rows[0]),'csv_sha256':sha(cp),'json_sha256':sha(p),'value':b['value'],'included_floors':b['included_floors']})
control=read(E/'excel-control/results.json');assert control['has_formula'] and control['value']==2 and control['columns']==27
save('export-validation.json',{'excel_positive_control':control,'pairs':export_pairs,'pair_count':len(export_pairs),'all_fields_match':True,'serializer_probe':read(E/'export-safety.json'),'excel':read(E/'excel/results.json') if (E/'excel/results.json').exists() else {'status':'NOT VERIFIED','error':'review-evidence/excel/execution-error.log'}})
save('s4-ar-01-regression.json',{'status':'PASS','original':original,'original_validation':read(E/'original-reproduction/validation.json'),'state_probes':probe['results'],'browser_evidence':['review-evidence/independent-browser/results.json','review-evidence/supplemental-browser/results.json'],'scenarios':17,'state_probes_count':8,'complete':35106.92340311711,'partial_excluding_F6':30814.653632913716,'unavailable_value':None,'limitation':'These are Stage 5 implementation QA replays of independently authored Stage 4 probes, not independent Stage 5 acceptance.'})
print(json.dumps({'modified':modified,'tests':474,'failed':18,'browser_passed':sum(r['status']=='PASS' for r in browser_results),'integration_passed':len(integration),'exports':len(export_pairs),'science':'PASS','build':'PASS'}))
