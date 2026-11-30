"""Read-only repository audit; writes only inside the acceptance evidence directory."""
import csv, hashlib, io, json, math, os, re, subprocess
from pathlib import Path

ROOT = Path.cwd()
OUT = ROOT / 'docs/spatial-analysis-phase1/stage-4-acceptance-review'
E = OUT / 'review-evidence'
def read(p): return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(name, value): (OUT/name).write_text(json.dumps(value, ensure_ascii=False, indent=2)+'\n',encoding='utf-8')
def git(*args): return subprocess.check_output(['git',*args],env={**os.environ,'GIT_OPTIONAL_LOCKS':'0'}).decode('utf-8').strip()
def delta(before,after): return dict(modified=sorted(p for p in before.keys()&after.keys() if before[p]!=after[p]),added=sorted(after.keys()-before.keys()),deleted=sorted(before.keys()-after.keys()))
before=read(E/'pre-audit.json')
baseline=read(ROOT/'docs/spatial-analysis-phase1/stage-4/pre-stage4.json')
# Same scope as the snapshot: Git-visible paths, including explicitly captured ignored evidence.
paths=set(git('ls-files','--cached','--others','--exclude-standard').splitlines()) | set(before['files'])
paths |= {p.as_posix() for directory in ['docs','data','review','src'] for p in Path(directory).rglob('*') if p.is_file()}
paths={p for p in paths if p and not p.startswith('docs/spatial-analysis-phase1/stage-4-acceptance-review/')}
current={p:sha(p) for p in sorted(paths) if Path(p).is_file()}
gitnow={p.as_posix():sha(p) for p in Path('.git').rglob('*') if p.is_file()}
protected=read(ROOT/'docs/spatial-analysis-phase1/stage-1/protected-inputs.json')['files']
protected_failures=[p for p,h in protected.items() if not Path(p).is_file() or sha(p)!=h]
stage4=delta(baseline['files'],current)
declared=read(ROOT/'docs/spatial-analysis-phase1/stage-4/FILES.json')
scope={'branch':git('branch','--show-current'),'head':git('rev-parse','HEAD'),'pre_stage4':stage4,
       'stage4_declared_inventory_matches':stage4['modified']==sorted(declared['modified']) and stage4['added']==sorted(declared['created']) and not stage4['deleted'],
       'audit_changes_outside_evidence':delta(before['files'],current),'git_changes_since_audit':delta(before['git_files'],gitnow),
       'git_changes_since_pre_stage4':delta(baseline['git_files'],gitnow),'protected_input_count':len(protected),'differences_from_original_stage1_snapshot':protected_failures,
       'stage1_snapshot_differences_already_present_pre_stage4':all(baseline['files'].get(p)==current.get(p) for p in protected_failures),
       'protected_data_or_geometry_failures':[p for p in protected_failures if not p.startswith('src/')],
       'pre_audit_files':len(before['files']),'git_files':len(gitnow),'status_porcelain':git('status','--porcelain=v1','-uall'),
       'untracked_at_audit_start':[s[3:] for s in before['status'].splitlines() if s.startswith('?? ')],
       'remote_push_or_deployment_history':'Not independently verifiable from local hashes; no push, merge or deployment command performed in this audit.',
       'ignored_generated_outputs':'dist/** and node_modules/.vite/** are build/test/server outputs; not part of source snapshot. No dependency install performed.'}
save('review-evidence/repository-comparison.json',scope)
generated=[{'path':p.as_posix(),'bytes':p.stat().st_size,'sha256':sha(p)} for folder in ['dist','node_modules/.vite','node_modules/.vite-temp'] for p in Path(folder).rglob('*') if p.is_file()]
save('review-evidence/generated-outputs.json',{'files':generated,'note':'Inventory of unavoidable ignored build/test/server outputs. No pre-audit byte snapshot exists for ignored output directories, so this is not a claim that every listed file changed. They are not committed.'})
capture='refs/codex/turn-diffs/captures/1794617095178/fed1ab35-77e6-44e8-a9ed-09d7f6e7d6a1/base'
tree=git('ls-tree','-r','-t',capture)
oids={line.split()[2] for line in tree.splitlines()} | {git('rev-parse',capture)}
new_objects=[p for p in scope['git_changes_since_audit']['added'] if p.startswith('.git/objects/')]
save('review-evidence/git-metadata-observation.json',{'capture_ref':capture,'object_type':git('cat-file','-t',capture),'capture_oid':git('rev-parse',capture),
 'new_object_count':len(new_objects),'all_new_objects_referenced_by_capture_tree':all(''.join(p.split('/')[-2:]) in oids for p in new_objects),
 'changes':scope['git_changes_since_audit'],'interpretation':'Changes are consistent with host-managed Codex turn-diff capture metadata. The audit issued no Git mutation command. HEAD, branch, index and preexisting Git file bytes did not change; one old Codex checkpoint ref disappeared. Entire .git byte-for-byte preservation cannot be claimed.'})

def assertions(p):
    out={}
    for suite in read(p)['testResults']:
        file=Path(suite['name']).resolve().relative_to(ROOT).as_posix()
        for a in suite['assertionResults']: out[(file,a['fullName'])]=a
    return out
old=assertions(ROOT/'docs/spatial-analysis-phase1/stage-3-remediation/full-tests.json')
new=assertions(OUT/'full-tests.json')
failure_rows=[]
for key,a in new.items():
    if a['status']!='failed':continue
    prior=old.get(key,{})
    first=lambda x:[m.splitlines()[0] for m in x.get('failureMessages',[])]
    sites=lambda x:[re.findall(r' at .*?(src[\\/][^\n]+)',m)[:1] for m in x.get('failureMessages',[])]
    failure_rows.append(dict(file=key[0],test=key[1],historical_status=prior.get('status'),current_status=a['status'],
       historical_messages=prior.get('failureMessages'),current_messages=a['failureMessages'],
       same_error=first(a)==first(prior),same_failure_site=sites(a)==sites(prior),
       test_source_unchanged=baseline['files'].get(key[0])==sha(key[0])))
regression={'baseline':'docs/spatial-analysis-phase1/stage-3-remediation/full-tests.json',
 'counts':{k:read(OUT/'full-tests.json')[k] for k in ['numTotalTests','numPassedTests','numFailedTests','numPendingTests']},
 'failures':failure_rows,'new_tests':[list(k) for k in new.keys()-old.keys()],
 'missing_tests':[list(k) for k in old.keys()-new.keys()],
 'changed_statuses':[{'file':k[0],'test':k[1],'before':old[k]['status'],'after':new[k]['status']} for k in old.keys()&new.keys() if old[k]['status']!=new[k]['status']]}
save('review-evidence/regression-details.json',regression)

probe=read(E/'source-and-export-probes.json')
artifact=read(ROOT/'data/space-analytics/phase1/area-analysis.json')
exports=[]
for dirname in ['stage4','stage4-settled']:
    base=E/dirname
    if not (base/'browser-export.json').exists():continue
    report=read(base/'browser-export.json'); rows=list(csv.DictReader(io.StringIO((base/'browser-export.csv').read_bytes().decode('utf-8'))))
    assert len(rows)==len(report['records'])
    for actual,wanted in zip(rows,report['records']):
        for field,value in wanted.items():
            raw=actual[field]
            if isinstance(value,(dict,list)) or value is None or isinstance(value,(bool,int,float)):
                assert json.loads(raw)==value,(field,raw,value)
            else:
                expected="'"+value if value and value[0] in '=+-@\t\r' else value
                assert raw==expected,(field,raw,value)
    b=next(r for r in report['records'] if r['scope']=='building' and r['metric_id']=='B')
    assert math.isclose(b['value'],math.fsum(f['metrics']['B']['value'] for f in artifact['floors']),abs_tol=1e-9)
    independent=read(E/'independent-export.json')
    assert [r['value'] for r in independent['records']]==[r['value'] for r in report['records']]
    exports.append({'directory':dirname,'records':len(rows),'all_csv_json_fields_equal':True,'values_match_independent_export':True})
injection=[]
for case in probe['injections']:
    cell=list(csv.DictReader(io.StringIO(case['csv'])))[0]['metric_name']
    injection.append({'input':case['input'],'parsed_cell':cell,'apostrophe_prefixed':cell=="'"+case['input'],'text_round_trip':cell==case['input']})
save('review-evidence/export-comparison.json',{'downloads':exports,'formula_and_escaping':injection,'spreadsheet_runtime_execution':'Not tested; no claim about execution in any spreadsheet product.'})
bundles=[{'path':p.as_posix(),'bytes':p.stat().st_size,'sha256':sha(p)} for p in sorted(Path('dist/assets').glob('*.js'))]
priorbuild=read(ROOT/'docs/spatial-analysis-phase1/stage-4/build-validation.json')
build={'execution':read(E/'build-execution.json') if (E/'build-execution.json').exists() else None,'bundles':bundles,
 'matches_stage4_bundles':bundles==sorted(priorbuild['bundles'],key=lambda b:b['path']),
 'production_activation':read(ROOT/'data/space-analytics/current.json')['production_activation'],
 'launcher_or_artifact_fetch_in_bundles':any(any(marker in p.read_text(encoding='utf-8') for marker in ['spatial-analysis-launch','/data/space-analytics/phase1/area-analysis.json']) for p in Path('dist/assets').glob('*.js')),
 'artifact_copied':bool(list(Path('dist').rglob('area-analysis.json')))}
save('review-evidence/build-verification.json',build)
save('integrity-verification.json',{'repository':scope,'independent_probes':probe,'exports':exports,'build':build,
 'limitations':['F0 owner-source checksum mismatch retained.','Technical verification is not owner authority.','Runtime stale validation finding is separately recorded; preserved source bytes do not imply runtime correctness.']})
print(json.dumps({'scope':{k:v for k,v in scope.items() if k not in ['status_porcelain','untracked_at_audit_start']},'tests':regression['counts'],'failure_mechanisms_match':all(r['same_error'] and r['same_failure_site'] for r in failure_rows),'exports':exports,'build':build},indent=2))
