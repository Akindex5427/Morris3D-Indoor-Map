from pathlib import Path
import hashlib,json,subprocess,datetime,platform
R=Path.cwd();O=R/'docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation';E=O/'review-evidence'
def sha(b):return hashlib.sha256(b).hexdigest()
def git(*args):return subprocess.run(['git','--no-optional-locks',*args],capture_output=True)
def save(p,x):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(x,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
assert not (O/'investigation-baseline.json').exists()
paths=git('ls-files','--cached','--others','--exclude-standard','-z').stdout.decode().split('\0')
files={p:sha((R/p).read_bytes()) for p in sorted(set(paths)-{''}) if (R/p).is_file() and not p.startswith(O.relative_to(R).as_posix()+'/')}
metadata={p.relative_to(R).as_posix():sha(p.read_bytes()) for p in (R/'.git').rglob('*') if p.is_file()}
baseline={'recorded_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'user_date':'2026-11-16 America/Chicago','branch':git('branch','--show-current').stdout.decode().strip(),'head':git('rev-parse','HEAD').stdout.decode().strip(),'status':git('status','--short','--untracked-files=all').stdout.decode(),'ignored_status':git('status','--short','--ignored').stdout.decode(),'files':files,'git_metadata':metadata,'os':platform.platform(),'ignored_configuration':{p:sha((R/p).read_bytes()) for p in ['.env','package-lock.json'] if (R/p).is_file()},'scope':'Only new reconciliation directory writable for this investigation; pre-existing live localhost server is not modified.'}
assert baseline['branch']=='feature/spatial-analysis-phase1'
save(O/'investigation-baseline.json',baseline)
(O/'AUTHORIZATION.md').write_bytes(Path('C:/Users/ChristDNA/.codex/attachments/6cc41197-97c5-459e-8490-d793dd585633/Pasted text.txt').read_bytes())
artifact=json.loads((R/'data/space-analytics/phase1/area-analysis.json').read_text());assert sha((R/'data/space-analytics/phase1/area-analysis.json').read_bytes())=='4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb'
protected=[]
for row in artifact['manifest']['sources']:
 for path,expected in [('public'+row['source_dataset'],row['source_sha256']),(row['register_path'],row['register_sha256'])]:
  actual=sha((R/path).read_bytes());assert actual==expected;protected.append({'path':path,'sha256':actual})
save(E/'protected-baseline.json',{'files':protected,'artifact_sha256':sha((R/'data/space-analytics/phase1/area-analysis.json').read_bytes()),'identity_count':sum(len(f['features']) for f in artifact['floors']),'f0_owner_source_status':artifact['manifest']['sources'][0]['owner_source_status']})
targets=['src/utils/routeAnchors.test.js','src/utils/routeAnchors.js','public/rooms-level-01-WGS.geojson','public/rooms-all-WGS-v6.geojson','public/room_level_1_centerlines.geojson','public/room_level_1_walkable.geojson','public/room_level_1_obstacle_buffered.geojson','routing.js']
history={}
for path in targets:
 result=git('log','--follow','--format=%H%x09%P%x09%aI%x09%cI%x09%s','--',path)
 rows=[]
 for line in result.stdout.decode('utf8').splitlines():
  rev,parents,author_date,commit_date,subject=line.split('\t',4);blob=git('show',rev+':'+path)
  row={'commit':rev,'parents':parents.split(),'author_date':author_date,'commit_date':commit_date,'subject':subject,'file':path,'available':blob.returncode==0}
  if blob.returncode==0:
   dest=E/'history'/rev[:12]/(path+'.snapshot');dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(blob.stdout);row.update(sha256=sha(blob.stdout),bytes=len(blob.stdout),snapshot=dest.relative_to(O).as_posix(),git_blob=git('rev-parse',rev+':'+path).stdout.decode().strip())
   if path.endswith('.geojson'):
    data=json.loads(blob.stdout.decode('utf-8-sig'));row['features']=len(data['features']);row['relevant_names']=[{'source_row':i,'properties':f['properties']} for i,f in enumerate(data['features']) if any(n in str(f['properties'].get('name','')).lower() for n in ['honor','teaching excellence','information desk'])]
   if path.endswith('.test.js'):row['three_test_titles_present']=[name in blob.stdout.decode() for name in ['uses the encoded centerline anchor for University honors','routes University honors to its centerline anchor without crossing obstacles','keeps Center for Teaching Excellence routes on the graph and stops at its anchor']]
  rows.append(row)
 history[path]=rows
save(E/'history-index.json',history)
print(json.dumps({'baseline_files':len(files),'protected_files':len(protected),'history_versions':{p:len(rows) for p,rows in history.items()}}))
