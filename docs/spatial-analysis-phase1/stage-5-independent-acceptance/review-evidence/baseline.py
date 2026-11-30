from pathlib import Path
import json,hashlib,subprocess,platform,datetime,difflib
R=Path.cwd();O=R/'docs/spatial-analysis-phase1/stage-5-independent-acceptance';E=O/'review-evidence'
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def run(args):
 p=subprocess.run(args,capture_output=True,text=True);return {'command':args,'exit':p.returncode,'stdout':p.stdout,'stderr':p.stderr}
def read(p):return json.loads(p.read_text(encoding='utf-8-sig'))
paths=set(subprocess.check_output(['git','--no-optional-locks','ls-files','--cached','--others','--exclude-standard','-z']).decode().split('\0'))-{''}
files={p:sha(R/p) for p in sorted(paths) if (R/p).is_file() and not p.startswith(O.relative_to(R).as_posix()+'/')}
git={p.relative_to(R).as_posix():sha(p) for p in (R/'.git').rglob('*') if p.is_file()}
stage5=R/'docs/spatial-analysis-phase1/stage-5';old=read(stage5/'pre-stage5.json');inventory=read(stage5/'files-manifest.json')
changed=[p for p,h in old['files'].items() if files.get(p)!=h]
assert changed==['review/spatial-analysis-integration.cjs','review/spatial-analysis-stage4-browser.cjs'],changed
for row in inventory['new_files']:
 assert (R/row['path']).is_file()
 if row['sha256']:assert sha(R/row['path'])==row['sha256'],row['path']
diff=''
for p in changed:
 snapshot=stage5/'review-evidence/before'/(p+'.snapshot');assert sha(snapshot)==old['files'][p]
 diff+=''.join(difflib.unified_diff(snapshot.read_text().splitlines(True),(R/p).read_text().splitlines(True),fromfile='a/'+p,tofile='b/'+p))
assert diff==(stage5/'source.diff').read_text()
reports=['AUTHORIZATION.md','REPORT.md','TEST-RESULTS.md','REGRESSION-TRIAGE.md','INTEGRATION-MATRIX.md','ACCESSIBILITY-AND-PERFORMANCE.md','SCIENTIFIC-INTEGRITY.md','FILES.md','UNRESOLVED-ISSUES.md','INDEPENDENT-ACCEPTANCE-READINESS.md','REQUIREMENTS-MATRIX.md']
documents=[]
for name in reports:
 p=stage5/name;s=p.read_text(encoding='utf8');documents.append({'path':p.relative_to(R).as_posix(),'sha256':sha(p),'bytes':p.stat().st_size,'headings':[line for line in s.splitlines() if line.startswith('#')]})
data={'recorded_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'user_date':'2026-11-15 America/Chicago','branch':run(['git','branch','--show-current'])['stdout'].strip(),'head':run(['git','rev-parse','HEAD'])['stdout'].strip(),'status':run(['git','--no-optional-locks','status','--short','--untracked-files=all']),'ignored_status':run(['git','--no-optional-locks','status','--short','--ignored']),'files':files,'git_metadata':git,'versions':{'os':platform.platform(),'node':run(['node','--version']),'npm':run(['cmd','/c','npm.cmd','--version']),'dependencies':run(['cmd','/c','npm.cmd','ls','--depth=0','--json'])},'stage5_modified_existing':changed,'stage5_diff_recomputed':True,'stage5_inventory_verified':len(inventory['new_files']),'stage5_reports':documents,'production_flags':read(R/'data/space-analytics/current.json'),'deployment_configuration':{p:h for p,h in files.items() if p.endswith(('netlify.toml','vite.config.js','package.json','package-lock.json')) or p.startswith('.github/')},'ignored_outputs_policy':'Test cache and production build redirected under this audit. Existing dist/node_modules are not source evidence. Temporary tool-generated config modules may be created and removed by Vite.'}
assert data['branch']=='feature/spatial-analysis-phase1'
dest=O/'audit-baseline.json';assert not dest.exists();dest.write_text(json.dumps(data,indent=2)+'\n',encoding='utf8')
(O/'AUTHORIZATION.md').write_bytes(Path('C:/Users/ChristDNA/.codex/attachments/9a26883c-1376-4563-85a6-beab2c2e456b/Pasted text.txt').read_bytes())
(E/'stage5-source-diff-verified.diff').write_text(diff)
print(json.dumps({'branch':data['branch'],'head':data['head'],'existing_files':len(files),'stage5_changes':changed,'stage5_inventory':len(inventory['new_files'])}))
