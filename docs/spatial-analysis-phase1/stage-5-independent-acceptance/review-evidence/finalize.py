from pathlib import Path
import json,hashlib,datetime,subprocess,collections
R=Path.cwd();O=R/'docs/spatial-analysis-phase1/stage-5-independent-acceptance';E=O/'review-evidence'
def read(p):return json.loads(Path(p).read_text(encoding='utf-8-sig'))
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(p,x):Path(p).write_text(json.dumps(x,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
base=read(O/'audit-baseline.json');resume=read(E/'resume-baseline.json')
attachment=Path('C:/Users/ChristDNA/.codex/attachments/448594a5-bdc8-410e-987c-b4d613e5b670/Pasted text.txt')
auth_equal=attachment.read_bytes()==(O/'AUTHORIZATION.md').read_bytes()
if not auth_equal:(E/'resumed-authorization.md').write_bytes(attachment.read_bytes())
execution={'source':'Continuation tool-execution outputs; prior complete raw suite logs remain in their original audit paths. This is a transcription of observed command outcomes, not reconstructed missing stdout.','authorization_matches_saved':auth_equal,'commands':[
 {'command':'python docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/resume-baseline.py','exit':1,'output':'Original source changes=[]; Git metadata match=false; final strict metadata equality assertion failed. Exact metadata differences subsequently inventoried.','evidence':'resume-baseline.json; resume-git-metadata.json'},
 {'command':'node docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/server.cjs','exit':1,'output':'Sandbox: Cannot read directory ../..: Access is denied; could not resolve existing vite.config.js.','follow_up':'Same command approved outside sandbox; local server on127.0.0.1:3004. Server stopped with Ctrl-C after checks; stop exit1 is intentional.'},
 {'command':"$env:PLAYWRIGHT_MODULE='C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'; node docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/performance-audit.cjs",'exit':0,'output':'Independent timing and 30-cycle memory sample complete.','evidence':'../performance.json'},
 {'command':"$env:PLAYWRIGHT_MODULE='C:/Users/ChristDNA/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright'; node docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/resume-browser.cjs",'exit':0,'output':read(E/'resume-engines.json'),'evidence':'resume-engines.json'},
 {'command':'python docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/assemble-resumed.py (first attempt)','exit':1,'output':'AssertionError comparing CR/CRLF spreadsheet sample strings after Python universal-newline normalization. Four affected samples07/09/12/13. Raw CSV bytes preserve expected values.','follow_up':'Only audit reader changed to byte decoding and newline-preserving CSV parsing; original assembler preserved.'},
 {'command':'python docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/assemble-resumed.py (corrected audit reader)','exit':0,'output':{'source':'PASS','unit_total':474,'passed':456,'failed':18,'focused':156,'historical_nonblocking':15,'historical_inconclusive':3,'fresh_browser':32,'supporting_passed_executions':105,'native_pairs':10,'excel':32}},
 {'command':'python docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/write-reports.py','exit':0},
 {'command':'python docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/write-requirements.py','exit':0,'output':{'requirements':130,'PASS':122,'NOT VERIFIED':8}}
]}
save(E/'resume-executions.json',execution)
changed=[p for p,h in base['files'].items() if not (R/p).is_file() or sha(R/p)!=h]
assert not changed,changed
paths=set(subprocess.check_output(['git','--no-optional-locks','ls-files','--cached','--others','--exclude-standard','-z']).decode().split('\0'))-{''}
unexpected=[p for p in paths if p not in base['files'] and not p.startswith(O.relative_to(R).as_posix()+'/')];assert not unexpected,unexpected
branch=subprocess.check_output(['git','branch','--show-current'],text=True).strip();head=subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip();assert branch==base['branch'] and head==base['head']
git_now={p.relative_to(R).as_posix():sha(p) for p in (R/'.git').rglob('*') if p.is_file()}
diff=[{'path':p,'before':base['git_metadata'].get(p),'after':git_now.get(p)} for p in sorted(set(git_now)|set(base['git_metadata'])) if git_now.get(p)!=base['git_metadata'].get(p)]
ordinary_changes=[r for r in diff if not r['path'].startswith(('.git/gk/','.git/refs/codex/','.git/objects/'))];assert not ordinary_changes,ordinary_changes
source=read(O/'source-integrity.json');source.update(final_checked_utc=datetime.datetime.now(datetime.timezone.utc).isoformat(),branch=branch,head=head,changed_existing=changed,new_outside_audit=unexpected,git_metadata_differences=diff,git_metadata_unchanged=not diff,ordinary_git_metadata_changes=ordinary_changes,ignored_configuration_resumption_hashes_unchanged=all(sha(R/p)==h for p,h in resume['existing_ignored_configuration_hashes'].items()),ignored_scope='Original baseline listed ignored paths but did not hash all ignored bytes. .env/package-lock hashes compare resumption to completion only; no claim of full node_modules/ignored-file byte preservation across the interruption. Recorded dependency versions and production flags remain available.',status_after=subprocess.check_output(['git','--no-optional-locks','status','--short','--untracked-files=all'],text=True))
assert source['ignored_configuration_resumption_hashes_unchanged'];save(O/'source-integrity.json',source)
required=['ACCEPTANCE-REPORT.md','18-FAILURE-ACCEPTANCE-MATRIX.md','SCIENTIFIC-INTEGRITY-AUDIT.md','S4-AR-01-REGRESSION-AUDIT.md','INTEGRATION-ACCEPTANCE-MATRIX.md','EXPORT-AND-SECURITY-AUDIT.md','ACCESSIBILITY-PERFORMANCE-AUDIT.md','REGRESSION-COMPARISON.md','REQUIREMENTS-MATRIX.md','UNRESOLVED-ISSUES.md','FINAL-ACCEPTANCE-READINESS.md','audit-baseline.json','independent-tests.json','independent-browser.json','historical-failures.json','scientific-integrity.json','source-integrity.json','s4-ar-01-regression.json','export-security.json','accessibility.json','performance.json','build-results.json','requirements-matrix.json','findings.json']
assert all((O/p).is_file() and (O/p).stat().st_size for p in required)
h=read(O/'historical-failures.json');assert len(h['rows'])==18 and collections.Counter(r['decision'] for r in h['rows'])=={'NONBLOCKING':15,'INCONCLUSIVE':3}
assert read(O/'findings.json')['counts']=={'CRITICAL':0,'HIGH':0,'MEDIUM':16,'LOW':4,'INFORMATIONAL':2}
assert read(O/'requirements-matrix.json')['counts']=={'PASS':122,'NOT VERIFIED':8}
assert read(O/'scientific-integrity.json')['status']=='PASS';assert read(O/'build-results.json')['status']=='PASS'
assert 'INCONCLUSIVE' in (O/'ACCEPTANCE-REPORT.md').read_text(encoding='utf8')
# Every accepted browser ledger evidence path must exist; supporting assertions must not be empty.
ledger=read(O/'integration-acceptance.json')['ledger'];assert len(ledger)==137
for row in ledger:assert row['assertion'] and (O/row['evidence']).is_file(),row
validation={'status':'PASS','checked_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'scope':'Audit-package consistency and preservation validation, not Stage5 acceptance','required_artifacts_checked':required,'initial_repository_files_unchanged':len(base['files']),'new_nonignored_files_outside_audit':unexpected,'historical_decisions':{'nonblocking':15,'confirmed_blocking_implementation_defects':0,'inconclusive':3},'requirements':130,'source_flags_build_status':'PASS','git_metadata_differences':len(diff),'ordinary_git_metadata_changes':ordinary_changes,'audit_verdict':'INCONCLUSIVE'}
save(E/'package-validation.json',validation)
allpaths={p.relative_to(O).as_posix() for p in O.rglob('*') if p.is_file()}|{'FILES.md','files-manifest.json'}
header='''# Audit file inventory

All audit-created and modified files are under `docs/spatial-analysis-phase1/stage-5-independent-acceptance/`. No application, original test/fixture, protected data, Stage1–5 report or configuration file was changed. All1,994 original nonignored files match the original baseline. The original working tree was already dirty; audit additions are not attributed to Stage5 implementation.

`files-manifest.json` gives exact paths, byte counts, SHA-256 hashes and resumption disposition for every file. FILES.md is hashed in that manifest. The manifest lists itself with null hash/size to avoid a circular self-hash. `audit-baseline.json` preserves original source inventory; `review-evidence/resume-baseline.json` preserves existing audit files before continuation. Audit cache files are included; no audit evidence has a discoverable .test.js/.test.jsx filename.

Stage5's original two review-harness edits predate this audit and are verified against its actual pre-stage snapshot. Across interruption, tool-specific Git metadata changed (gk/config, Codex capture refs and new object blobs/trees); no branch, HEAD, index or ordinary-history difference was found. Those bytes are inventoried in source-integrity.json and resume-git-metadata.json. Their writer is not independently attributed. No commit, push, merge, reset, clean, stage or deployment was executed by the audit.

Ignored-file scope: original ignored paths were listed, but their full bytes were not all hashed; .env/package-lock hashes are verified from resumption through completion only. There is no blanket preservation claim for ignored dependency/cache bytes. Production configuration files, actual flags, dependency versions and protected artifact authentication are independently covered.

The preserved unfinished assemble.py is not an acceptance report. assemble-resumed.py completes it with actual engine retry/metadata observations and a byte-preserving audit CSV reader. write-reports.py, write-requirements.py and finalize.py reproduce the report package from retained evidence. Failed/incomplete attempts and their actual limitations remain retained. The local audit server was stopped at completion.

## All files

'''
header=header.replace('All1,994',f"All {len(base['files']):,}")
(O/'FILES.md').write_text(header+'\n'.join('- `'+p+'`' for p in sorted(allpaths))+'\n',encoding='utf8')
inventory=[]
for rel in sorted(allpaths):
 p=O/rel;full=p.relative_to(R).as_posix();old=resume['files'].get(full)
 if rel=='files-manifest.json':entry={'path':full,'bytes':None,'sha256':None,'resumption_disposition':'created on continuation; self-hash excluded'}
 else:
  digest=sha(p);entry={'path':full,'bytes':p.stat().st_size,'sha256':digest,'resumption_disposition':'unchanged since resumption' if old==digest else 'modified within audit on continuation' if old else 'created on continuation'}
 inventory.append(entry)
save(O/'files-manifest.json',{'scope':'Every file under the authorized audit directory, including caches/failed attempts. No external source modification.','self_hash_policy':'Manifest lists itself with null hash/size to avoid circular hashing.','files':inventory,'counts':dict(collections.Counter(r['resumption_disposition'] for r in inventory))})
assert set(p.relative_to(O).as_posix() for p in O.rglob('*') if p.is_file())==allpaths
for row in inventory:
 if row['sha256']:assert sha(R/row['path'])==row['sha256']
print(json.dumps({'audit_verdict':'INCONCLUSIVE','required_artifacts':'complete','audit_files':len(inventory),'original_repository_files_unchanged':len(base['files']),'git_metadata_differences':len(diff),'ordinary_git_changes':ordinary_changes,'inventory':dict(collections.Counter(r['resumption_disposition'] for r in inventory))}))
