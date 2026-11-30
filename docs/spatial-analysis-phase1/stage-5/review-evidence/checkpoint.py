import hashlib, json, pathlib, subprocess, sys, datetime
ROOT=pathlib.Path.cwd()
OUT=ROOT/'docs/spatial-analysis-phase1/stage-5'
def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def git(*args): return subprocess.check_output(['git','--no-optional-locks',*args],text=True).strip()
def snapshot(label):
    paths=set(subprocess.check_output(['git','--no-optional-locks','ls-files','--cached','--others','--exclude-standard','-z']).decode().split('\0'))-{''}
    files={p:digest(ROOT/p) for p in sorted(paths) if not p.startswith('docs/spatial-analysis-phase1/stage-5/') and (ROOT/p).is_file()}
    metadata={p.relative_to(ROOT).as_posix():digest(p) for p in (ROOT/'.git').rglob('*') if p.is_file() and p.name!='index.lock'}
    data=dict(time=datetime.datetime.now(datetime.timezone.utc).isoformat(),branch=git('branch','--show-current'),head=git('rev-parse','HEAD'),status=git('status','--short','--untracked-files=all'),files=files,git_metadata=metadata)
    assert data['branch']=='feature/spatial-analysis-phase1'
    baseline=OUT/'pre-stage5.json'
    if baseline.exists():
        old=json.loads(baseline.read_text())
        data['changed_existing']=[p for p,h in old['files'].items() if files.get(p)!=h]
        data['new_outside_evidence']=sorted(set(files)-set(old['files']))
        data['git_metadata_unchanged']=metadata==old['git_metadata']
        protected=[p for p in old['files'] if p.startswith(('docs/','data/','public/')) or p in ['package.json','package-lock.json'] or 'areaEngine' in p or 'areaGeometry' in p]
        data['protected_changed']=[p for p in protected if files.get(p)!=old['files'][p]]
        assert not data['protected_changed'],data['protected_changed']
        assert data['git_metadata_unchanged'],'Git metadata changed'
    dest=baseline if label=='baseline' else OUT/'review-evidence'/('checkpoint-'+label+'.json')
    if dest.exists(): raise RuntimeError('Refusing to overwrite checkpoint '+str(dest))
    dest.write_text(json.dumps(data,indent=2)+'\n',encoding='utf8')
    if label=='baseline':
        for p in files:
            if p.startswith(('src/','review/','routing/')):
                target=OUT/'review-evidence/before'/(p+'.snapshot')
                target.parent.mkdir(parents=True,exist_ok=True)
                target.write_bytes((ROOT/p).read_bytes())
        attachment=pathlib.Path('C:/Users/ChristDNA/.codex/attachments/b1adb65f-37c3-42c1-884d-38cfa5fea919/Pasted text.txt')
        (OUT/'AUTHORIZATION.md').write_bytes(attachment.read_bytes())
    print(json.dumps({k:v for k,v in data.items() if k not in ['files','git_metadata','status']}))
if __name__=='__main__': snapshot(sys.argv[1])
