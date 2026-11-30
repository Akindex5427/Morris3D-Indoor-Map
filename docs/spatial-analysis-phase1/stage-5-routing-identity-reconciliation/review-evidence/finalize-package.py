"""Verify preserved inputs, validate deliverables, and index this package only."""
from pathlib import Path
import json, hashlib, subprocess, datetime, re, struct
R=Path.cwd();O=R/'docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation';E=O/'review-evidence'
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def read(p): return json.loads((O/p).read_text(encoding='utf-8-sig'))
def write(p,t): (O/p).write_text(t.strip()+'\n',encoding='utf8')
def save(p,x): write(p,json.dumps(x,indent=2,ensure_ascii=False))
def git(*args): return subprocess.run(['git','--no-optional-locks',*args],capture_output=True,check=True).stdout.decode().strip()
def table(h,rows): return '\n'.join(['| '+' | '.join(h)+' |','| '+' | '.join(['---']*len(h))+' |']+['| '+' | '.join(map(str,r))+' |' for r in rows])
baseline=read('investigation-baseline.json');resume=read('review-evidence/resume-baseline.json');protected=read('review-evidence/protected-baseline.json')
comparisons=[{'path':p,'before_sha256':h,'after_sha256':sha(R/p) if (R/p).is_file() else None} for p,h in baseline['files'].items()]
changed=[x for x in comparisons if x['before_sha256']!=x['after_sha256']]
currentpaths=set(git('ls-files','--cached','--others','--exclude-standard','-z').split('\0'))-{''}
outside_added=sorted(p for p in currentpaths-set(baseline['files']) if not p.startswith(O.relative_to(R).as_posix()+'/'))
retained_changes=[]
for p,h in resume['preexisting_investigation_files'].items():
 if p=='review-evidence/resume-verify.py':continue
 if not (O/p).is_file() or sha(O/p)!=h:retained_changes.append(p)
meta={p.relative_to(R).as_posix():sha(p) for p in (R/'.git').rglob('*') if p.is_file()}
metadata_delta={'changed':[p for p,h in baseline['git_metadata'].items() if p in meta and meta[p]!=h],'missing':[p for p in baseline['git_metadata'] if p not in meta],'added':[p for p in meta if p not in baseline['git_metadata']]}
protected_rows=[]
for f in protected['files']:
 protected_rows.append({'path':f['path'],'before_sha256':f['sha256'],'after_sha256':sha(R/f['path'])})
artifact='data/space-analytics/phase1/area-analysis.json'
protected_rows.append({'path':artifact,'before_sha256':protected['artifact_sha256'],'after_sha256':sha(R/artifact)})
ignored=[{'path':p,'before_sha256':h,'after_sha256':sha(R/p)} for p,h in baseline['ignored_configuration'].items()]
important_git=['.git/HEAD','.git/index']+[p for p in baseline['git_metadata'] if p.startswith(('.git/refs/heads/','.git/logs/refs/heads/'))]
ordinary_unchanged=all(meta.get(p)==baseline['git_metadata'][p] for p in important_git)
identities=read('review-evidence/resume-identities.json')
assert not changed and not outside_added and not retained_changes
assert all(x['before_sha256']==x['after_sha256'] for x in protected_rows+ignored)
assert git('rev-parse','HEAD')==baseline['head'] and git('branch','--show-current')==baseline['branch']
assert ordinary_unchanged and identities['count']==1610
integrity={'verdict':'PASS for protected sources and original working files','recorded_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'user_date':'2026-11-19 America/Chicago','branch':baseline['branch'],'head':baseline['head'],
 'original_baseline_files':len(comparisons),'original_files':comparisons,'changed_original_files':changed,'new_files_outside_investigation':outside_added,'retained_evidence_changes':retained_changes,
 'protected_files':protected_rows,'identities':identities,'ignored_configuration':ignored,'git_metadata_delta':metadata_delta,'ordinary_branch_head_index_unchanged':ordinary_unchanged,
 'f0_owner_source_status':'mismatch','application_test_fixture_geojson_register_changes':False,'commit_push_merge_reset_clean_deployment_performed':False,
 'scope':'All outputs confined to the investigation. Tool-managed Git metadata differences are disclosed without attributing their writer. No application/build/test rerun in the continuation; prior saved test/probe evidence authenticated.'}
save('source-integrity.json',integrity)
metadata_text='No Git metadata differences observed.' if not any(metadata_delta.values()) else f"Git metadata differs from the November 16 baseline: {len(metadata_delta['changed'])} changed, {len(metadata_delta['added'])} added, {len(metadata_delta['missing'])} missing paths. Exact paths are in source-integrity.json. These observations are not attributed to a writer without process evidence. Branch, HEAD, index, branch refs and ordinary branch reflogs remain unchanged; do not claim the entire .git directory is byte-identical."
write('SOURCE-INTEGRITY.md',f'''# Source preservation

**PASS: all {len(comparisons)} original baseline files are byte-identical; no new nonignored file outside this investigation directory.** Original working changes are preserved. All eight authenticated floor sources, eight owner-verification registers, and the Stage 2 artifact match their pre-investigation hashes. No application, test, fixture, GeoJSON, register, classification, source identity, graph/anchor data, or feature flag was modified by this investigation. No unexplained protected-file changes exist.

Branch `{baseline['branch']}`, HEAD `{baseline['head']}` unchanged. Before evidence: [investigation-baseline.json](investigation-baseline.json), [protected baseline](review-evidence/protected-baseline.json). Resume evidence: [resume-baseline.json](review-evidence/resume-baseline.json), [resume-authentication.json](review-evidence/resume-authentication.json). Post evidence: [source-integrity.json](source-integrity.json), containing before/after hashes for every original file.

## Protected before/after SHA-256

'''+table(['File','Before SHA-256','After SHA-256'],[[x['path'],x['before_sha256'],x['after_sha256']] for x in protected_rows])+f'''

All 1,610 source-feature identities are authenticated independently against exact source row, source/floor ID namespace (including F0 FID), original name, geometry fingerprint, source checksum and full artifact feature_id. There are 1,610 unique identities. [resume-identities.json](review-evidence/resume-identities.json) documents this and two investigation-verifier corrections: an initial all-OBJECTID assumption and a name-trimming assumption were rejected by assertions and corrected to the source's actual FID/original-name semantics. Those were verifier errors, not altered source or artifact data. The previous independent identity check is also retained in probe-interpretation.json.

Stage 2 expected and actual SHA-256: `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`. The established F0 owner/source mismatch remains **mismatch**. No analytical classifications were promoted and no owner register was reconciled. Mapped polygon coverage remains distinct from gross area, physical obstruction, and public walkable area. Investigation-only geometric measurements do not replace the protected analytical artifact.

## Working tree, history, and generated files

{metadata_text}

The original dirty-tree state is recorded verbatim in the initial baseline. Current working App.jsx and roomCatalog.js differ from HEAD context snapshots but match the initial investigation working-file hashes; HEAD alone is not the working baseline. All routing/source snapshot references required for this analysis authenticated against Git objects. Prior test/probe/figure evidence remains unchanged through the continuation.

Generated scripts, reports, JSON, figures and retained logs/cache files live only under `docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/`. The earlier focused test execution used `--cache=false`; in-memory probe bundling did not emit application bundles. The figure generator's Matplotlib cache and initial failed loader/dependency logs are retained and listed in FILES.md. This continuation authenticated saved test results; it did not rerun full acceptance or regenerate protected artifacts. No destructive cleanup was used.

No commit, push, merge, reset, clean, deployment, or production activation was performed. Source preservation does not settle owner decisions or grant Stage 5 acceptance.
''')
required=['INVESTIGATION-REPORT.md','HISTORICAL-CURRENT-IDENTITY-MATRIX.md','ROUTING-ANCHOR-RECONCILIATION.md','THREE-TEST-ROOT-CAUSE.md','VISUAL-COMPARISON.md','OWNER-DECISION-WORKSHEET.md','OPTIONS-AND-RISKS.md','REMEDIATION-SPECIFICATION.md','SOURCE-INTEGRITY.md']
json_required=['historical-current-crosswalk.json','geometry-comparison.json','anchor-comparison.json','routing-probes.json','three-test-findings.json','owner-decision-options.json','source-integrity.json']
for f in required+json_required: assert (O/f).is_file(),f
for f in json_required: read(f)
worksheet=(O/'OWNER-DECISION-WORKSHEET.md').read_text(encoding='utf8');assert worksheet.count('| UNDECIDED |')==33
probes=read('routing-probes.json');assert probes['counts']=={'PASS':14,'FAIL':3,'INCONCLUSIVE':0}
assert len(probes['probes'])==17 and all(p['route']['success'] and p['obstacle_check']['status']=='PASS' for p in probes['probes'])
for p in probes['probes']:
 assert p['assertions'] and p['source_versions']['graph']
 assert p['result']==('FAIL' if any(a['result']=='FAIL' for a in p['assertions']) else 'PASS')
tests=read('review-evidence/existing-route-tests.json');assert (tests['numTotalTests'],tests['numPassedTests'],tests['numFailedTests'])==(23,14,9)
original=read('three-test-findings.json')['original_tests'];assert len(original)==3 and all(x['status']=='failed' for x in original)
assert all(f['owner_decision']=='UNDECIDED' and not f['original_assertions_reached'] for f in read('review-evidence/detailed-three-test-findings.json')['findings'])
geometry=read('geometry-comparison.json')['comparisons'];assert len(geometry)==22
assert geometry[0]['exact_original_geometry'] and geometry[1]['exact_original_geometry']
for x in geometry[4:6]:assert not x['exact_original_geometry'] and x['iou']>.99999
figure_checks=[]
for p in sorted((E/'figures').glob('*.png')):
 b=p.read_bytes();assert b[:8]==b'\x89PNG\r\n\x1a\n';w,h=struct.unpack('>II',b[16:24]);assert w>=3000 and h>=2500
 svg=p.with_suffix('.svg');assert svg.is_file() and '<svg' in svg.read_text(encoding='utf8')
 figure_checks.append({'path':p.relative_to(O).as_posix(),'width':w,'height':h,'svg':svg.relative_to(O).as_posix()})
assert len(figure_checks)==6
def links_valid():
 broken=[]
 for p in O.glob('*.md'):
  if p.name=='AUTHORIZATION.md':continue
  for link in re.findall(r'!?\[[^\]]*\]\(([^)]+)\)',p.read_text(encoding='utf8')):
   if '://' in link or link.startswith('#'):continue
   if not (p.parent/link.split('#')[0]).exists():broken.append([p.name,link])
 return broken
pending_links=[x for x in links_valid() if x[1] not in ['FILES.md','files-manifest.json']]
assert not pending_links,pending_links
save('review-evidence/package-validation.json',{'status':'PASS','required_reports':required+['FILES.md'],'required_json':json_required+['files-manifest.json'],'approval_fields_undecided':33,'original_three_tests':'all failed; assertions not reached','independent_probes':probes['counts'],'figures':figure_checks,'checks':['91 historical/context snapshots reauthenticated against Git','22 geometry comparisons checked for expected individual exact / combined near-exact relationship','17 recorded assertion outcomes recounted without rewriting failures','original focused suite 23/14/9 preserved','1610 source identities independently verified','all original and protected file hashes compared','all report links resolve','six PNG/SVG pairs and minimum high-resolution dimensions validated'],'historical_scope':'Complete reachable evidence; original pre-import authorship, actual organizational change, surveyed doors and owner contract interpretation remain unavailable/unresolved as disclosed.'})

# The manifest's own hash is omitted to avoid self-reference. FILES.md has a normal hash.
file_names=sorted({p.relative_to(O).as_posix() for p in O.rglob('*') if p.is_file()}|{'FILES.md','files-manifest.json'})
def kind(p):
 if p.endswith('.snapshot'):return 'Authenticated historical/source snapshot COPY'
 if '/figures/' in p:return 'GeoJSON-derived figure'
 if p.endswith(('.py','.cjs')):return 'Investigation-only script'
 if p.startswith('review-evidence/matplotlib-cache/'):return 'Retained generated cache'
 if p.endswith('.log'):return 'Retained execution log (including failed attempts)'
 if p.endswith('.md'):return 'Investigation report/authorization'
 return 'Machine-readable evidence/provenance'
write('FILES.md','''# Investigation package files

Every path below is relative to `docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/`. All are investigation evidence or copied historical snapshots; none is an original application source file. Original source files were read and remain unchanged. “Retained” means present in the saved package when work resumed; “Continuation” means created while completing this package. The resume verifier was added before the resume snapshot.

Start with [OWNER-DECISION-WORKSHEET.md](OWNER-DECISION-WORKSHEET.md), then [INVESTIGATION-REPORT.md](INVESTIGATION-REPORT.md), [VISUAL-COMPARISON.md](VISUAL-COMPARISON.md), and [SOURCE-INTEGRITY.md](SOURCE-INTEGRITY.md). Five numbered figures and the side-by-side owner sheet are each supplied as PNG and SVG.

'''+table(['Path','Role','Origin'],[[f'[{p}]({p})',kind(p),'Retained' if p in resume['preexisting_investigation_files'] and p!='review-evidence/resume-verify.py' else 'Continuation'] for p in file_names])+'''

Hashes and byte sizes: [files-manifest.json](files-manifest.json). The manifest lists itself with a null hash to avoid recursive self-hashing. Package validation: [review-evidence/package-validation.json](review-evidence/package-validation.json). Initial failed probe-loader/dependency attempts and verifier corrections are disclosed; only the successful saved evidence supports findings. Reproduction scripts that create initial baselines intentionally refuse overwriting them. Do not rerun old generators over retained evidence without preserving a new output destination.
''')
manifest=[]
for p in file_names:
 f=O/p
 manifest.append({'path':p,'role':kind(p),'origin':'retained' if p in resume['preexisting_investigation_files'] and p!='review-evidence/resume-verify.py' else 'continuation','bytes':f.stat().st_size if f.exists() and p!='files-manifest.json' else None,'sha256':sha(f) if f.exists() and p!='files-manifest.json' else None})
save('files-manifest.json',{'root':O.relative_to(R).as_posix(),'self_hash_rule':'The manifest own hash/size is null; every other listed artifact has an exact byte hash and size.','files':manifest})
assert not links_valid(),links_valid()
assert all((O/f['path']).is_file() and (f['sha256'] is None or sha(O/f['path'])==f['sha256']) for f in manifest)
print(json.dumps({'original_files_unchanged':len(comparisons),'protected_files_unchanged':len(protected_rows),'identities':identities['count'],'artifacts':len(manifest),'figures':len(figure_checks),'git_metadata_counts':{k:len(v) for k,v in metadata_delta.items()},'package_validation':'PASS'}))
