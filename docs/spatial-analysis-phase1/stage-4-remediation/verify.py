"""Produce remediation evidence without changing protected sources or prior reports."""
from pathlib import Path
import csv, difflib, hashlib, io, json, os, re, subprocess
ROOT=Path.cwd(); OUT=Path('docs/spatial-analysis-phase1/stage-4-remediation')
def read(p):return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(p,data):(OUT/p).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def git(*args):return subprocess.check_output(['git',*args],env={**os.environ,'GIT_OPTIONAL_LOCKS':'0'}).decode().strip()
pre=read(OUT/'pre-remediation.json')
modified=[p for p,h in pre['files'].items() if Path(p).is_file() and sha(p)!=h]
deleted=[p for p in pre['files'] if not Path(p).is_file()]
assert modified==['src/hooks/useSpatialAnalysis.js'],modified
assert not deleted,deleted
assert git('branch','--show-current')==pre['branch']=='feature/spatial-analysis-phase1'
assert git('rev-parse','HEAD')==pre['head']
paths=set(git('ls-files','--cached','--others','--exclude-standard').splitlines())
paths|={p.as_posix() for d in ['docs','data','review','src'] for p in Path(d).rglob('*') if p.is_file()}
created=sorted(p for p in paths if p not in pre['files'] and Path(p).is_file())
outside=[p for p in created if not p.startswith(OUT.as_posix()+'/')]
assert outside==['review/spatial-analysis-stage4-remediation.cjs','src/spaceAnalytics/sourceVerificationState.js','src/spaceAnalytics/sourceVerificationState.test.js'],outside
gitnow={p.as_posix():sha(p) for p in Path('.git').rglob('*') if p.is_file()}
gitdelta={'modified':[p for p in pre['git_files'] if p in gitnow and pre['git_files'][p]!=gitnow[p]],
 'added':sorted(gitnow.keys()-pre['git_files'].keys()),'deleted':sorted(pre['git_files'].keys()-gitnow.keys())}
def tests(p):
 out={}
 for suite in read(p)['testResults']:
  filename=Path(suite['name']).resolve().relative_to(ROOT).as_posix()
  for row in suite['assertionResults']:out[(filename,row['fullName'])]=row
 return out
old=tests('docs/spatial-analysis-phase1/stage-4-acceptance-review/full-tests.json');new=tests(OUT/'full-tests.json')
assert not old.keys()-new.keys()
assert all(new[k]['status']==v['status'] for k,v in old.items())
addedtests=new.keys()-old.keys();assert len(addedtests)==9 and all(new[k]['status']=='passed' for k in addedtests)
failures=[]
for key,row in new.items():
 if row['status']!='failed':continue
 oldrow=old[key]
 first=lambda a:[m.splitlines()[0] for m in a['failureMessages']]
 sites=lambda a:[re.findall(r' at .*?(src[\\/][^\n]+)',m)[:1] for m in a['failureMessages']]
 assert first(row)==first(oldrow) and sites(row)==sites(oldrow),key
 failures.append({'file':key[0],'test':key[1],'same_error_and_site':True,'baseline_errors':oldrow['failureMessages'],'current_errors':row['failureMessages']})
assert len(failures)==18
save('regression-comparison.json',{'baseline':'docs/spatial-analysis-phase1/stage-4-acceptance-review/full-tests.json','unchanged_baseline_tests':len(old),'new_passing_tests':len(addedtests),'new_failures':0,'changed_failure_mechanisms':0,'unexpected_passes':0,'failures':failures})
exports=[]
for name in ['before','invalidated','other-floor','recovered','interrupted']:
 report=read(OUT/f'evidence/{name}.json');rows=list(csv.DictReader(io.StringIO((OUT/f'evidence/{name}.csv').read_bytes().decode('utf-8'))))
 assert len(rows)==len(report['records'])
 for actual,wanted in zip(rows,report['records']):
  for field,value in wanted.items():
   if value is None or isinstance(value,(dict,list,bool,int,float)):assert json.loads(actual[field])==value,(name,field)
   else:assert actual[field]==("'"+value if value and value[0] in '=+-@\t\r' else value),(name,field)
 b=next(r for r in report['records'] if r['scope']=='building' and r['metric_id']=='B')
 assert b['completeness']==('COMPLETE' if name in ['before','recovered'] else 'PARTIAL')
 if b['completeness']=='PARTIAL':assert b['included_floors']==[0,1,2,3,4,5,7] and abs(b['value']-30814.653632913716)<1e-7
 exports.append({'sample':name,'records':len(rows),'all_fields_equal_between_csv_json':True,'coverage':b})
save('export-validation.json',exports)
suites=[]
for name,file in [('stage4-settled','browser-validation.json'),('browser','browser-validation.json'),('integration-settled','integration-validation.json'),('remediation','remediation-browser.json'),('remediation-integration','remediation-integration.json')]:
 path=OUT/'review-evidence'/name/file;j=read(path)
 assert not j['errors']
 assert all(r.get('status')!='failed' and 'failure' not in r for r in j['results']),(name,j['results'][-1])
 suites.append({'suite':name,'passed':len(j['results']),'failed':0,'skipped':0,'results':j['results'],'console':read(path.parent/'console.json')})
assert sum(s['passed'] for s in suites)==77
addedbrowser=read(OUT/'evidence/browser-results.json');assert len(addedbrowser['results'])==7 and all(r['status']=='passed' for r in addedbrowser['results'])
assert read(OUT/'evidence/audit-reproduction/validation.json')['passed']
save('browser-validation.json',{'existing_regression_scenarios':77,'new_remediation_scenarios':7,'unchanged_independent_audit_reproduction':1,'passed':85,'failed':0,'skipped':0,'suites':suites,'new_results':addedbrowser,
 'limitation':'Stage4 and integration replay the existing acceptance-audit native-voice wait, retaining original assertions. S4-AR-02 is not repaired. The original late-source audit scenario changes only its output directory and adds strict assertions.'})
build=read(OUT/'review-evidence/build-execution.json');assert build['exit_code']==0
bundles=[{'path':p.as_posix(),'bytes':p.stat().st_size,'sha256':sha(p)} for p in sorted(Path('dist/assets').glob('*.js'))]
prior=read('docs/spatial-analysis-phase1/stage-4/build-validation.json')
assert not list(Path('dist').rglob('area-analysis.json'))
assert not any(any(marker in p.read_text(encoding='utf-8') for marker in ['spatial-analysis-launch','/data/space-analytics/phase1/area-analysis.json']) for p in Path('dist/assets').glob('*.js'))
save('build-validation.json',{**build,'warnings':['Vite CJS Node API deprecation','Chunks larger than 500 kB'],'bundles':bundles,'bundles_identical_to_pre_remediation':bundles==prior['bundles'],'artifact_copied':False,'production_analysis_launcher_present':False,'production_activation':False})
integrity=read(OUT/'baseline-verification.json')
acceptance=[p for p in pre['files'] if p.startswith('docs/spatial-analysis-phase1/stage-4-acceptance-review/')]
save('source-integrity.json',{'branch':pre['branch'],'head':pre['head'],'preexisting_files':len(pre['files']),'unchanged_preexisting_files':len(pre['files'])-len(modified),
 'modified':modified,'deleted':deleted,'new_files_outside_remediation_evidence':outside,'acceptance_artifacts_unchanged':len(acceptance),'git_metadata_changes':gitdelta,
 'scientific_checks':integrity,'protected_geometry_registers_engine_artifact_and_availability_unchanged':True,
 'limitations':['F0 owner-source checksum mismatch retained.','C/D remain provisional; A/E/F/F0_model remain unavailable.','No production activation, commit, merge, push, deployment or Stage 5 work.']})
before=OUT/'evidence/useSpatialAnalysis.before.js';assert sha(before)==pre['files']['src/hooks/useSpatialAnalysis.js']
diff=''.join(difflib.unified_diff(before.read_text().splitlines(True),Path('src/hooks/useSpatialAnalysis.js').read_text().splitlines(True),fromfile='a/src/hooks/useSpatialAnalysis.js',tofile='b/src/hooks/useSpatialAnalysis.js'))
for p in outside:diff+=''.join(difflib.unified_diff([],Path(p).read_text().splitlines(True),fromfile='/dev/null',tofile='b/'+p))
(OUT/'source.diff').write_text(diff,encoding='utf-8')
print(json.dumps({'modified':modified,'added_source_test_review':outside,'historical_failures':len(failures),'new_tests':len(addedtests),'browser_passed':85,'build':build,'protected_files_preserved':True,'git_metadata_changes':gitdelta},indent=2))
