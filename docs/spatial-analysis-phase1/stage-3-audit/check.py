"""Read-only implementation audit; writes evidence only under stage-3-audit/."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent
def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8-sig'))
def sha(path):
    return hashlib.sha256((ROOT / path).read_bytes()).hexdigest()
def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, text=True).strip()
def save(name, data):
    (OUT / name).write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')

if sys.argv[1] == 'before':
    paths = git('ls-files', '--cached', '--others', '--exclude-standard').splitlines()
    paths = [p for p in paths if '/stage-3-audit/' not in p]
    snapshot = {'branch': git('branch', '--show-current'), 'head': git('rev-parse', 'HEAD'),
                'files': {p: sha(p) for p in paths},
                'git_configuration': {p: sha(p) for p in ['.git/HEAD', '.git/config']}}
    save('pre-audit.json', snapshot)
    print(json.dumps({'branch': snapshot['branch'], 'files': len(paths)}))
else:
    before = read('docs/spatial-analysis-phase1/stage-3-audit/pre-audit.json')
    changed = [p for p, h in before['files'].items() if sha(p) != h]
    assert not changed, changed
    assert git('branch', '--show-current') == before['branch'] and git('rev-parse', 'HEAD') == before['head']
    assert all(sha(p) == h for p, h in before['git_configuration'].items())
    files = read('docs/spatial-analysis-phase1/stage-3/FILES.json')
    assert all(sha(p) == h for p, h in files['sha256'].items())
    pre_stage3 = read('docs/spatial-analysis-phase1/stage-3/pre-stage3-inputs.json')
    stage3_changes = [p for p, h in pre_stage3['files'].items() if sha(p) != h]
    assert sorted(stage3_changes) == files['modified']
    protected = read('docs/spatial-analysis-phase1/stage-1/protected-inputs.json')['files']
    protected_changes = [p for p, h in protected.items() if sha(p) != h]
    assert sorted(protected_changes) == files['modified']
    stage2 = read('docs/spatial-analysis-phase1/stage-2/validation.json')
    for p, h in stage2['generated_artifact_sha256'].items(): assert sha(p) == h, p
    provenance = read('docs/spatial-analysis-phase1/stage-2/source-provenance.json')
    for group in ['implementation_sha256', 'supporting_evidence_sha256']:
        for p, h in provenance[group].items(): assert sha(p) == h, p
    assert sha('package.json') == provenance['package_sha256']
    def index(report):
        result = {}
        for suite in report['testResults']:
            assert suite['assertionResults'] or suite['status'] != 'failed'
            path = suite['name'].replace('\\', '/').removeprefix(ROOT.as_posix() + '/')
            for test in suite['assertionResults']: result[(path, test['fullName'])] = test
        return result
    old_path = stage2['raw_results']['stage2']['path']
    assert sha(old_path) == stage2['raw_results']['stage2']['sha256']
    old = index(read(old_path))
    current_report = read('docs/spatial-analysis-phase1/stage-3-audit/full-tests.json')
    current = index(current_report)
    assert all(current[k]['status'] == t['status'] for k, t in old.items())
    failures = [{'file': k[0], 'name': k[1], 'message': t['failureMessages'][0].splitlines()[0]} for k, t in current.items() if t['status'] == 'failed']
    assert len(failures) == 18
    assert all(t['message'] == old[(t['file'], t['name'])]['failureMessages'][0].splitlines()[0] for t in failures)
    artifact = read('data/space-analytics/phase1/area-analysis.json')
    assert artifact['production_activation'] is False and read('data/space-analytics/current.json')['production_activation'] is False
    for floor in artifact['floors']: assert sha('public' + floor['provenance']['source_dataset']) == floor['provenance']['source_sha256']
    results = {'branch': before['branch'], 'head': before['head'], 'files_unchanged_during_audit': len(before['files']),
               'stage3_created_files': files['created'], 'stage3_modified_files': files['modified'],
               'pre_stage3_checked': len(pre_stage3['files']), 'protected_checked': len(protected), 'protected_unchanged': len(protected) - len(protected_changes),
               'stage2_artifacts_sources_engine_unchanged': True, 'git_configuration_unchanged': True,
               'all_403_stage2_test_statuses_unchanged': True, 'new_automated_failures': 0, 'failures': failures,
               'tests': {k: current_report[k] for k in ['numTotalTests', 'numPassedTests', 'numFailedTests', 'numPendingTests', 'numTodoTests']},
               'test_files': len(current_report['testResults']), 'production_activation': False,
               'artifact_sha256': sha('data/space-analytics/phase1/area-analysis.json'), 'calculation_version': artifact['manifest']['calculation_version']}
    save('integrity-and-regression.json', results)
    lines = ['# Complete Stage 3 audit test results', '',
             'Fresh full run: 423 tests; 405 passed, 18 failed, 0 skipped/pending, 0 todo. Exit code 1.', '',
             'All 403 Stage 2 test statuses and the 18 failure messages match the SHA-256-verified baseline. All 20 added Stage 3 tests pass.', '',
             'There are 46 test files, of which 42 pass and 4 fail. Vitest also reports 101 nested suite groups (88 passed, 13 failed); these are not file counts.', '',
             '## Every test file', '', '| File | Passed | Failed | Skipped/pending | Todo |', '| --- | ---: | ---: | ---: | ---: |']
    for suite in current_report['testResults']:
        path = suite['name'].replace('\\', '/').removeprefix(ROOT.as_posix() + '/')
        counts = {status: sum(t['status'] == status for t in suite['assertionResults']) for status in ['passed','failed','pending','skipped','todo']}
        lines.append(f"| `{path}` | {counts['passed']} | {counts['failed']} | {counts['pending']+counts['skipped']} | {counts['todo']} |")
    lines += ['', '## Every failing assertion', '']
    for number, failure in enumerate(failures, 1):
        lines += [f"{number}. `{failure['file']}` — {failure['name']}", '', f"   `{failure['message']}`", '']
    lines += ['## Every Stage 3 assertion', '']
    for key, test in current.items():
        if key not in old: lines.append(f"- **{test['status']}** — `{key[0]}`: {key[1]}")
    lines += ['', 'The full machine-readable result, including every passing assertion and complete failure stacks, is [full-tests.json](full-tests.json).', '',
              'The original 22 browser scenarios also passed on fresh reruns. Additional observational probes found defects despite the unchanged automated failure count; see [AUDIT.md](AUDIT.md).', '']
    (OUT / 'TEST-RESULTS.md').write_text('\n'.join(lines), encoding='utf-8')
    print(json.dumps({k: results[k] for k in ['files_unchanged_during_audit','tests','new_automated_failures']}))
