from pathlib import Path
import json,hashlib,subprocess
R=Path.cwd();O=R/'docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation';E=O/'review-evidence'
def git(*a):return subprocess.run(['git','--no-optional-locks',*a],capture_output=True)
def save(p,x):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(x,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
first='12dcc27c78e28215a287d60346dcf737d17c3382';change='25357b35b05ffb65603b43cfe7085901d9c70817';prior=git('rev-parse',change+'^').stdout.decode().strip()
revisions={'introduction':first,'before_rename':prior,'renamed':change,'current':git('rev-parse','HEAD').stdout.decode().strip()};contexts={}
for label,rev in revisions.items():
 paths=['src/utils/routeAnchors.js','src/utils/routeAnchors.test.js','src/utils/roomCatalog.js','src/App.jsx','public/rooms-level-01-WGS.geojson','public/rooms-all-WGS-v6.geojson','public/room_level_1_centerlines.geojson','public/room_level_1_walkable.geojson','public/room_level_1_obstacle_buffered.geojson']
 paths+=git('ls-tree','-r','--name-only',rev,'routing').stdout.decode().splitlines();records={}
 for path in paths:
  r=git('show',rev+':'+path)
  if r.returncode:records[path]={'available':False,'error':r.stderr.decode()};continue
  dst=E/'contexts'/label/(path+'.snapshot');dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(r.stdout);records[path]={'available':True,'sha256':hashlib.sha256(r.stdout).hexdigest(),'git_blob':git('rev-parse',rev+':'+path).stdout.decode().strip(),'snapshot':dst.relative_to(O).as_posix()}
 contexts[label]={'revision':rev,'metadata':git('show','-s','--format=%H%n%P%n%aI%n%cI%n%B',rev).stdout.decode(),'files':records}
save(E/'contexts.json',contexts)
parent=git('rev-parse',first+'^').stdout.decode().strip();p=git('cat-file','-e',parent+':src/utils/routeAnchors.test.js')
save(E/'introduction-proof.json',{'first_reachable_commit':first,'parent':parent,'test_exists_in_parent':p.returncode==0,'parent_probe_stderr':p.stderr.decode(),'pickaxe_command':['git','log','-S','uses the encoded centerline anchor for University honors','--','src/utils/routeAnchors.test.js'],'pickaxe_output':git('log','--format=%H %aI %s','-S','uses the encoded centerline anchor for University honors','--','src/utils/routeAnchors.test.js').stdout.decode(),'scope':'Earliest reachable repository evidence; pre-repository authorship date cannot be inferred from snapshot import.'})
for label,rev in [('introduction',first),('rename',change)]:
 (E/(label+'-relevant.diff')).write_bytes(git('show','--format=fuller','--no-ext-diff',rev,'--','src/utils/routeAnchors.test.js','src/utils/routeAnchors.js','public/room_level_1_centerlines.geojson').stdout)
register=json.loads((R/'data/owner-verification/F1_owner_verification_register.json').read_text());relevant=[r for r in register['decisions'] if set(r.get('objectids',[]))&{17,18,19,20,21,22,23,98,164}]
save(E/'owner-evidence.json',{'register':'data/owner-verification/F1_owner_verification_register.json','sha256':hashlib.sha256((R/'data/owner-verification/F1_owner_verification_register.json').read_bytes()).hexdigest(),'decisions':relevant,'interpretation':'These owner records govern source classification/service-area interpretation. A classification confirmation does not supply an explicit historical-name migration or entrance/anchor approval.'})
print(json.dumps({'revisions':revisions,'first_parent_has_test':p.returncode==0,'owner_decisions':len(relevant)}))
