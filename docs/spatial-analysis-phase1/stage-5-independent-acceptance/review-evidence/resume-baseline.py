from pathlib import Path
import datetime, hashlib, json, platform, subprocess
R=Path.cwd(); O=R/'docs/spatial-analysis-phase1/stage-5-independent-acceptance'
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def run(args):
    p=subprocess.run(args,capture_output=True,text=True)
    return {'command':args,'exit':p.returncode,'stdout':p.stdout,'stderr':p.stderr}
b=json.loads((O/'audit-baseline.json').read_text())
changed=[p for p,h in b['files'].items() if not (R/p).is_file() or sha(R/p)!=h]
git_now={p.relative_to(R).as_posix():sha(p) for p in (R/'.git').rglob('*') if p.is_file()}
inventory={p.relative_to(R).as_posix():sha(p) for p in O.rglob('*') if p.is_file()}
data={'resumed_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'user_date':'2026-11-15 America/Chicago','original_baseline_changed':changed,'git_metadata_matches_original':git_now==b['git_metadata'],'files':inventory,'status':run(['git','--no-optional-locks','status','--short','--untracked-files=all']),'ignored_status':run(['git','--no-optional-locks','status','--short','--ignored']),'branch':run(['git','branch','--show-current']),'head':run(['git','rev-parse','HEAD']),'versions':{'os':platform.platform(),'node':run(['node','--version']),'npm':run(['cmd','/c','npm.cmd','--version'])},'existing_ignored_configuration_hashes':{p:sha(R/p) for p in ['.env','package-lock.json'] if (R/p).is_file()}}
dest=O/'review-evidence/resume-baseline.json'
assert not dest.exists()
dest.write_text(json.dumps(data,indent=2)+'\n',encoding='utf8')
print(json.dumps({'changed':changed,'git_metadata_unchanged':data['git_metadata_matches_original'],'existing_audit_files':len(inventory),'versions':data['versions']}))
assert not changed
assert data['git_metadata_matches_original']
