"""Read-only authentication; outputs only inside this investigation directory."""
from pathlib import Path
import hashlib, json, subprocess, datetime
R = Path.cwd()
O = R / 'docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation'
E = O / 'review-evidence'
def sha(b): return hashlib.sha256(b).hexdigest()
def read(p): return json.loads((O / p).read_text(encoding='utf-8-sig'))
def git(*args):
    p = subprocess.run(['git', '--no-optional-locks', *args], capture_output=True)
    if p.returncode: raise RuntimeError(p.stderr.decode())
    return p.stdout
def save(p, x): p.write_text(json.dumps(x, indent=2, ensure_ascii=False) + '\n', encoding='utf8')
baseline = read('investigation-baseline.json')
resume_path = E / 'resume-baseline.json'
if not resume_path.exists():
    save(resume_path, {
        'recorded_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'user_date': '2026-11-19 America/Chicago',
        'head': git('rev-parse', 'HEAD').decode().strip(),
        'branch': git('branch', '--show-current').decode().strip(),
        'status': git('status', '--short', '--untracked-files=all').decode(),
        'preexisting_investigation_files': {p.relative_to(O).as_posix(): sha(p.read_bytes()) for p in O.rglob('*') if p.is_file()},
        'git_metadata': {p.relative_to(R).as_posix(): sha(p.read_bytes()) for p in (R / '.git').rglob('*') if p.is_file()},
    })
comparisons = [{'path': p, 'before': h, 'after': sha((R / p).read_bytes()) if (R / p).is_file() else None} for p, h in baseline['files'].items()]
changed = [p for p in comparisons if p['before'] != p['after']]
snapshot_checks = []
for label, context in read('review-evidence/contexts.json').items():
    for p, f in context['files'].items():
        if not f['available']: continue
        saved = sha((O / f['snapshot']).read_bytes())
        actual = sha(git('show', context['revision'] + ':' + p))
        snapshot_checks.append({'context': label, 'path': p, 'sha256': saved, 'matches_record': saved == f['sha256'], 'matches_git': saved == actual})
for p, rows in read('review-evidence/history-index.json').items():
    for row in rows:
        if not row['available']: continue
        saved = sha((O / row['snapshot']).read_bytes())
        snapshot_checks.append({'context': row['commit'], 'path': p, 'sha256': saved, 'matches_record': saved == row['sha256'], 'matches_git': saved == sha(git('show', row['commit'] + ':' + p))})
current_checks = []
for p, f in read('review-evidence/contexts.json')['current']['files'].items():
    if f['available']:
        current_checks.append({'path': p, 'working_sha256': sha((R/p).read_bytes()), 'head_sha256': f['sha256'], 'same': sha((R/p).read_bytes()) == f['sha256']})
checks = {'recorded_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'original_baseline_count': len(comparisons), 'changed_original_files': changed,
          'historical_snapshot_checks': snapshot_checks, 'current_context_checks': current_checks,
          'head_unchanged': git('rev-parse','HEAD').decode().strip() == baseline['head'], 'branch_unchanged': git('branch','--show-current').decode().strip() == baseline['branch']}
save(E/'resume-authentication.json', checks)
assert not changed
assert all(x['matches_record'] and x['matches_git'] for x in snapshot_checks)
assert checks['head_unchanged'] and checks['branch_unchanged']
print(json.dumps({'unchanged_original_files': len(comparisons), 'authenticated_snapshots': len(snapshot_checks), 'head_working_differences': [x['path'] for x in current_checks if not x['same']]}))
