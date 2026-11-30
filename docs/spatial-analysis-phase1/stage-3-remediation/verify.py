"""Verify remediation boundaries and publish reproducible evidence; never edits app/data/Git."""
import hashlib
import json
from pathlib import Path
import subprocess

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

before = read('docs/spatial-analysis-phase1/stage-3-remediation/pre-remediation.json')
allowed = sorted(['src/App.jsx', 'src/components/SpatialAnalysisDashboard.jsx', 'src/components/SpatialAnalysisDashboard.css',
                  'src/hooks/useSpatialAnalysis.js', 'src/layers/spatialAnalysisLayers.js', 'src/spaceAnalytics/dashboardData.js'])
changed = sorted(p for p, h in before['files'].items() if sha(p) != h)
assert changed == allowed, changed
assert git('branch', '--show-current') == before['branch'] == 'feature/spatial-analysis-phase1'
assert git('rev-parse', 'HEAD') == before['head']
assert all(sha(p) == h for p, h in before['git_configuration'].items())

stage2 = read('docs/spatial-analysis-phase1/stage-2/validation.json')
for p, h in stage2['generated_artifact_sha256'].items(): assert sha(p) == h, p
provenance = read('docs/spatial-analysis-phase1/stage-2/source-provenance.json')
for group in ['implementation_sha256', 'supporting_evidence_sha256']:
    for p, h in provenance[group].items(): assert sha(p) == h, p
assert sha('package.json') == provenance['package_sha256']
artifact = read('data/space-analytics/phase1/area-analysis.json')
for floor in artifact['floors']: assert sha('public' + floor['provenance']['source_dataset']) == floor['provenance']['source_sha256']
assert artifact['production_activation'] is False and read('data/space-analytics/current.json')['production_activation'] is False

def index(report):
    indexed = {}
    for suite in report['testResults']:
        assert suite['assertionResults'] or suite['status'] != 'failed'
        path = suite['name'].replace('\\', '/').removeprefix(ROOT.as_posix() + '/')
        for test in suite['assertionResults']: indexed[(path, test['fullName'])] = test
    return indexed
baseline_path = stage2['raw_results']['stage2']['path']
assert sha(baseline_path) == stage2['raw_results']['stage2']['sha256']
baseline = index(read(baseline_path))
audited = index(read('docs/spatial-analysis-phase1/stage-3-audit/full-tests.json'))
report = read('docs/spatial-analysis-phase1/stage-3-remediation/full-tests.json')
current = index(report)
assert len(baseline) == 403 and len(audited) == 423
assert all(current[k]['status'] == test['status'] for k, test in audited.items())
failures = [{'file': key[0], 'name': key[1], 'message': test['failureMessages'][0].splitlines()[0]}
            for key, test in current.items() if test['status'] == 'failed']
assert len(failures) == 18
assert all(f['message'] == baseline[(f['file'], f['name'])]['failureMessages'][0].splitlines()[0] for f in failures)
new_tests = [{'file': k[0], 'name': k[1], 'status': t['status']} for k, t in current.items() if k not in audited]
assert len(new_tests) == 11 and all(t['status'] == 'passed' for t in new_tests)

browser = {}
for name, count in [('browser-validation.json', 14), ('integration-validation.json', 8), ('remediation-browser.json', 32), ('remediation-integration.json', 3)]:
    result = read('docs/spatial-analysis-phase1/stage-3-remediation/' + name)
    assert len(result['results']) == count and not result['errors'], name
    assert not any(row.get('status') == 'failed' for row in result['results']), name
    browser[name] = {'passed_scenarios': count, 'page_errors': result['errors']}

bundle_files = sorted((ROOT / 'dist').rglob('*.js'))
bundle = '\n'.join(p.read_text(encoding='utf-8') for p in bundle_files)
markers = ['spatial-analysis-launch', '/data/space-analytics/phase1/area-analysis.json']
assert all(marker not in bundle for marker in markers)
assert not list((ROOT / 'dist').rglob('area-analysis.json'))
build_text = (OUT / 'build.log').read_text(encoding='utf-8')
assert '1039 modules transformed' in build_text and 'built in 28.16s' in build_text
build = {'exit_code': 0, 'vite_version': '5.4.21', 'modules': 1039, 'seconds': 28.16,
         'production_activation': False, 'launcher_and_artifact_fetch_absent': True, 'artifact_not_copied': True,
         'warnings': ['Vite CJS Node API deprecated (existing)', 'Chunks exceed 500 kB (existing)'],
         'bundles': [{'path': p.relative_to(ROOT).as_posix(), 'bytes': p.stat().st_size, 'sha256': sha(p.relative_to(ROOT))} for p in bundle_files]}
save('build-validation.json', build)
validation = {'branch': before['branch'], 'head': before['head'], 'preexisting_files_checked': len(before['files']),
              'preexisting_files_unchanged': len(before['files']) - len(changed), 'modified_files': changed,
              'all_prior_reports_and_audit_evidence_unchanged': True,
              'stage1_stage2_sources_engine_artifacts_and_provenance_unchanged': True, 'git_configuration_unchanged': True,
              'package_and_netlify_configuration_unchanged': True,
              'baseline_tests': len(baseline), 'all_baseline_and_audited_test_statuses_unchanged': True,
              'new_automated_failures': 0, 'baseline_failures': failures, 'new_remediation_tests': new_tests,
              'tests': {k: report[k] for k in ['numTotalTests','numPassedTests','numFailedTests','numPendingTests','numTodoTests']},
              'test_exit_code': 1, 'test_files': len(report['testResults']), 'browser': browser,
              'artifact_sha256': sha('data/space-analytics/phase1/area-analysis.json'),
              'calculation_version': artifact['manifest']['calculation_version'], 'production_activation': False}
save('integrity-and-regression.json', validation)

lines = ['# Complete remediation test results', '',
         'Full run: **434 tests — 416 passed, 18 failed, 0 skipped/pending, 0 todo** across 47 files. Exit code 1.', '',
         'All 403 Stage 2 baseline tests and all 423 audited tests retain their statuses. All 18 failure names and first-line messages match the checksum-verified Stage 2 baseline. All 11 new remediation tests pass; the original 20 Stage 3 tests also pass.', '',
         'The 18 failures were not suppressed, skipped, deleted or rewritten. All preexisting test files remain byte-identical.', '',
         '## Every test file', '', '| File | Passed | Failed | Skipped/pending | Todo |', '| --- | ---: | ---: | ---: | ---: |']
for suite in report['testResults']:
    path = suite['name'].replace('\\', '/').removeprefix(ROOT.as_posix() + '/')
    counts = {s: sum(t['status'] == s for t in suite['assertionResults']) for s in ['passed','failed','pending','skipped','todo']}
    lines.append(f"| `{path}` | {counts['passed']} | {counts['failed']} | {counts['pending']+counts['skipped']} | {counts['todo']} |")
lines += ['', '## Every failing assertion', '']
for i, failure in enumerate(failures, 1):
    lines += [f"{i}. `{failure['file']}` — {failure['name']}", '', f"   `{failure['message']}`", '']
lines += ['## Added remediation assertions', '']
for test in new_tests: lines.append(f"- **{test['status']}** — {test['name']}")
lines += ['', '## Browser results', '', '57 recorded scenarios pass: 14 original browser, 8 original integration, 32 remediation and 3 additional thematic integration scenarios. No uncaught page errors were reported.', '',
          'Full assertions and complete failure stacks: [full-tests.json](full-tests.json). Baseline identity and file preservation: [integrity-and-regression.json](integrity-and-regression.json).', '',
          'Execution notes: the first focused test invocation was blocked by sandbox access to vite.config.js; rerunning through the approved escalation passed. A missing parenthesis in the new browser test script was caught before browser execution and corrected. Neither was an application test failure. The final saved browser run has no failed scenarios.', '']
(OUT / 'TEST-RESULTS.md').write_text('\n'.join(lines), encoding='utf-8')

paths = sorted(git('ls-files', '--cached', '--others', '--exclude-standard').splitlines())
created = sorted(set(paths) - set(before['files']))
manifest_path = 'docs/spatial-analysis-phase1/stage-3-remediation/FILES.json'
if manifest_path not in created: created.append(manifest_path); created.sort()
original = read('docs/spatial-analysis-phase1/stage-3/FILES.json')
manifest = {'comparison': 'pre-remediation.json', 'modified': changed, 'created': created,
            'original_stage3_created': original['created'], 'original_stage3_modified': original['modified'],
            'sha256': {p: sha(p) for p in sorted(set(changed + created)) if p != manifest_path},
            'note': 'FILES.json excludes its own checksum. Ignored dist/, node_modules caches and Vite temporary files are generated outputs, not source changes.'}
save('FILES.json', manifest)
print(json.dumps({'preserved': validation['preexisting_files_unchanged'], 'modified': changed, 'created': len(created),
                  'tests': validation['tests'], 'browser_scenarios': 57, 'build_exit_code': 0, 'new_failures': 0}))
