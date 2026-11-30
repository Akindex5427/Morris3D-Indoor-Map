from pathlib import Path
import collections,csv,difflib,hashlib,io,json,math,os,re,subprocess,zipfile
ROOT=Path.cwd();OUT=Path('docs/spatial-analysis-phase1/stage-4-remediation-acceptance');E=OUT/'review-evidence'
def read(p):return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(name,data):(OUT/name).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def git(*args):return subprocess.check_output(['git',*args],env={**os.environ,'GIT_OPTIONAL_LOCKS':'0'}).decode().strip()
base=read(E/'pre-audit.json');pre=read('docs/spatial-analysis-phase1/stage-4-remediation/pre-remediation.json')
changed=[p for p,h in base['files'].items() if not Path(p).is_file() or sha(p)!=h];assert not changed,changed
assert git('branch','--show-current')==base['branch']=='feature/spatial-analysis-phase1';assert git('rev-parse','HEAD')==base['head']
gitnow={p.as_posix():sha(p) for p in Path('.git').rglob('*') if p.is_file()}
gitdelta={'modified':[p for p,h in base['git_files'].items() if p in gitnow and gitnow[p]!=h],'added':sorted(gitnow.keys()-base['git_files'].keys()),'deleted':sorted(base['git_files'].keys()-gitnow.keys())}
modified=[p for p,h in pre['files'].items() if base['files'].get(p)!=h];assert modified==['src/hooks/useSpatialAnalysis.js']
added=sorted(base['files'].keys()-pre['files'].keys());outside=[p for p in added if not p.startswith('docs/spatial-analysis-phase1/stage-4-remediation/')]
assert outside==['review/spatial-analysis-stage4-remediation.cjs','src/spaceAnalytics/sourceVerificationState.js','src/spaceAnalytics/sourceVerificationState.test.js']
oldhook=Path('docs/spatial-analysis-phase1/stage-4-remediation/evidence/useSpatialAnalysis.before.js');assert sha(oldhook)==pre['files'][modified[0]]
diff=''.join(difflib.unified_diff(oldhook.read_text().splitlines(True),Path(modified[0]).read_text().splitlines(True),fromfile='a/'+modified[0],tofile='b/'+modified[0]))
for p in outside:diff+=''.join(difflib.unified_diff([],Path(p).read_text().splitlines(True),fromfile='/dev/null',tofile='b/'+p))
assert diff==Path('docs/spatial-analysis-phase1/stage-4-remediation/source.diff').read_text()
archives=[]
for name in ['evidence.zip','review-evidence.zip']:
 p=Path('docs/spatial-analysis-phase1/stage-4-remediation')/name
 with zipfile.ZipFile(p) as archive:
  assert archive.testzip() is None
  entries=[]
  for item in archive.infolist():
   if item.is_dir():continue
   dest=p.parent/item.filename
   assert dest.resolve().is_relative_to(p.parent.resolve())
   assert dest.is_file() and hashlib.sha256(archive.read(item)).hexdigest()==sha(dest),str(dest)
   entries.append({'path':item.filename,'sha256':sha(dest)})
 archives.append({'path':p.as_posix(),'sha256':sha(p),'entries':entries,'all_entries_match_existing_evidence':True,'listed_in_prior_FILES_md':False})
save('review-evidence/preexisting-archives.json',archives)
def assertions(p):
 result={}
 for suite in read(p)['testResults']:
  name=Path(suite['name']).resolve().relative_to(ROOT).as_posix()
  for row in suite['assertionResults']:result[(name,row['fullName'])]=row
 return result
prior=assertions('docs/spatial-analysis-phase1/stage-4-acceptance-review/full-tests.json');reported=assertions('docs/spatial-analysis-phase1/stage-4-remediation/full-tests.json');current=assertions(OUT/'full-tests.json')
assert current.keys()==reported.keys();assert not prior.keys()-current.keys()
assert all(current[k]['status']==v['status'] for k,v in reported.items())
assert all(current[k]['status']==v['status'] for k,v in prior.items())
failure=[]
for k,v in current.items():
 if v['status']!='failed':continue
 first=lambda a:[m.splitlines()[0] for m in a['failureMessages']]
 sites=lambda a:[re.findall(r' at .*?(src[\\/][^\n]+)',m)[:1] for m in a['failureMessages']]
 assert first(v)==first(prior[k])==first(reported[k]);assert sites(v)==sites(prior[k])==sites(reported[k])
 failure.append({'file':k[0],'test':k[1],'classification':'Unchanged historical failure','before':prior[k]['failureMessages'],'reported':reported[k]['failureMessages'],'fresh':v['failureMessages']})
assert len(failure)==18
save('review-evidence/regression-details.json',{'baseline_total':len(prior),'reported_total':len(reported),'fresh_total':len(current),'new_passing_since_465':len(current.keys()-prior.keys()),'changed_mechanisms':0,'new_failures':0,'unexpected_passes':0,'missing_tests':0,'failures':failure})

probe=read(E/'independent-state.json');assert probe['identities']==1610
expected=[5630.92474451664,5569.212031039911,4335.906537076231,2883.862927776302,2384.5888022828735,5697.771013230615,4292.269770203395,4312.387576991141]
assert [r['value'] for r in probe['sourceRecords']]==expected
sums={'floors':expected,'math_fsum_complete':math.fsum(expected),'math_fsum_excluding_f6':math.fsum(v for i,v in enumerate(expected) if i!=6),'expected_complete':35106.92340311711,'expected_excluding_f6':30814.653632913716}
assert abs(sums['math_fsum_complete']-sums['expected_complete'])<1e-9;assert abs(sums['math_fsum_excluding_f6']-sums['expected_excluding_f6'])<1e-9
save('review-evidence/independent-arithmetic.json',sums)
export_checks=[];independent_results=[];harness_errors=[]
for dirname in ['independent-browser','independent-browser-resume','supplemental-browser']:
 j=read(E/dirname/'results.json');independent_results.extend(r for r in j['results'] if r['status']=='PASS');harness_errors.extend(r for r in j['results'] if r['status']!='PASS')
 for sample in j['samples']:
  name=sample['name'];report=read(E/dirname/(name+'.json'));rows=list(csv.DictReader(io.StringIO((E/dirname/(name+'.csv')).read_bytes().decode('utf-8'))))
  assert len(rows)==len(report['records'])==558
  for actual,wanted in zip(rows,report['records']):
   for field,value in wanted.items():
    if value is None or isinstance(value,(dict,list,bool,int,float)):assert json.loads(actual[field])==value,(name,field)
    else:assert actual[field]==("'"+value if value and value[0] in '=+-@\t\r' else value),(name,field)
  b=next(r for r in report['records'] if r['scope']=='building' and r['metric_id']=='B')
  assert b==sample['coverage'];assert sample['state']['value']==(None if b['value'] is None else str(b['value']))
  if b['value'] is not None:assert abs(b['value']-math.fsum(expected[i] for i in b['included_floors']))<1e-9
  assert not any(r['owner_authoritative'] for r in report['records'])
  assert all(r['value'] is None for r in report['records'] if r['metric_id'] in ['A','E','F','F0_model'])
  assert all(r['verification_status']=='PROVISIONAL' for r in report['records'] if r['metric_id'] in ['C','D'] and r['value'] is not None)
  if 6 not in b['included_floors']:
   assert not any(c['floor']==6 for c in b['contributions'])
   assert all(r['value'] is None for r in report['records'] if r['scope']=='floor' and r['floor']==6)
  export_checks.append({'sample':f'review-evidence/{dirname}/{name}','records':len(rows),'all_fields_match':True,'display_and_export_match':True,'coverage':b,'sha256':{'csv':sha(E/dirname/(name+'.csv')),'json':sha(E/dirname/(name+'.json'))}})
save('export-comparison.json',{'native_download_pairs':len(export_checks),'pairs':export_checks,'schema_fields':list(report['records'][0]),'limitation':'Existing spreadsheet import/formula-safety concern remains separate; no spreadsheet-runtime certification.'})
assert len(independent_results)==17,(len(independent_results),harness_errors)
assert read(E/'original-reproduction/validation.json')['passed']
original=read(E/'original-reproduction/stale-source-result.json');assert not original['stale_complete_result']
suites=[]
for name,file in [('stage4-settled','browser-validation.json'),('browser','browser-validation.json'),('integration-settled','integration-validation.json'),('remediation','remediation-browser.json'),('remediation-integration','remediation-integration.json')]:
 j=read(E/name/file);assert not j['errors'];assert all(r.get('status')!='failed' and 'failure' not in r for r in j['results']),(name,j['results'][-1])
 suites.append({'name':name,'passed':len(j['results']),'results':j['results'],'console':read(E/name/'console.json')})
assert sum(s['passed'] for s in suites)==77
save('browser-results.json',{'passed':95,'failed':0,'skipped':0,'executed':95,'breakdown':{'original_audit_reproduction':1,'separate_independent_browser':17,'existing_regressions':77},
 'independent_state_harness':{'passed':8,'failed':0,'counted_as_browser':False},'independent_scenarios':independent_results,'suites':suites,
 'harness_execution_errors':harness_errors,'all_attempt_observations':{'passed':95,'failed':len(harness_errors),'total':95+len(harness_errors)},
 'qualifications':['Original scenario uses only output redirection and console instrumentation, with added strict partial assertions.','Independent browser scenarios are separately authored, not remediation-suite replays.','One audit harness timeout targeted retry without an error; preserved initial run, continued remaining scenarios with an actual F0 error and pending F6.','Existing Stage4/integration suites use the previously documented voice-discovery wait. No original assertions were changed.','Delayed selected-floor responses can be aborted by the transport; H02/H03 also attempt actual stale store publication after deferred completion.','Fingerprint-specific rejection is isolated in H07 with cloned in-memory metadata; B13 verifies the real pinned artifact boundary rejects fingerprint tampering.']})
execbuild=read(E/'build-execution.json');assert execbuild['exit_code']==0
bundles=[{'path':p.as_posix(),'bytes':p.stat().st_size,'sha256':sha(p)} for p in sorted(Path('dist/assets').glob('*.js'))]
priorbuild=read('docs/spatial-analysis-phase1/stage-4-remediation/build-validation.json')
markers=any(any(s in p.read_text(encoding='utf-8') for s in ['spatial-analysis-launch','/data/space-analytics/phase1/area-analysis.json']) for p in Path('dist/assets').glob('*.js'))
assert not markers and not list(Path('dist').rglob('area-analysis.json'));assert not read('data/space-analytics/current.json')['production_activation']
save('build-verification.json',{**execbuild,'log':'review-evidence/build.log','warnings':['Vite CJS Node API deprecation','Chunks exceed 500 kB'],'bundles':bundles,'matches_remediation_build':bundles==priorbuild['bundles'],'artifact_copied':False,'production_launcher_or_artifact_fetch_present':False,'production_activation':False})
save('integrity-verification.json',{'branch':base['branch'],'head':base['head'],'preexisting_files':len(base['files']),'audit_modified_files':changed,'audit_deleted_files':[],
 'remediation_modified_files':modified,'remediation_created_outside_documentation':outside,'prior_acceptance_files_unchanged':97,'remediation_source_diff_matches_actual_snapshot':True,
 'stage2_artifact_sha256':probe['artifactHash'],'scientific_validation':probe,'independent_arithmetic':sums,'git_metadata_changes':gitdelta,
 'original_acceptance_report_verdict_preserved':'FAIL','preexisting_unlisted_archives':archives,
 'generated_outputs':'Ignored dist/** and node_modules/.vite/** are unavoidable build/test/server outputs; not committed. Source snapshot excludes generated outputs.'})
print(json.dumps({'source_files_unchanged':len(base['files']),'historical_failures':18,'browser':95,'native_export_pairs':len(export_checks),'state_probes':8,'git_changes':gitdelta,'build_exit':0},indent=2))
