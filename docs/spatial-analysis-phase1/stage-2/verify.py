"""Validate saved Stage 2 results, baseline regression comparison and input integrity.

Run the commands in STAGE-2-REPORT.md first, then run this file from any directory.
Does not rewrite Stage 1 evidence, historical tests, sources or application code.
"""
import collections
import hashlib
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent


def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8-sig'))


def digest(path):
    return hashlib.sha256((ROOT / path).read_bytes()).hexdigest()


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT).decode().strip()


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def tests(report):
    result = {}
    snapshot = read('docs/spatial-analysis-phase1/stage-1-review/baseline-manifest.json')['baseline_snapshot']
    for suite in report['testResults']:
        path = suite['name'].replace('\\', '/')
        path = path.removeprefix((ROOT / snapshot).as_posix() + '/').removeprefix(ROOT.as_posix() + '/')
        require(not Path(path).is_absolute(), 'Test is outside the known checkout/snapshot: ' + path)
        require(suite['assertionResults'] or suite['status'] != 'failed', 'Suite loading failed: ' + path)
        for test in suite['assertionResults']:
            key = (path, test['fullName'])
            require(key not in result, 'Duplicate test identity')
            result[key] = test
    return result


def totals(report):
    return {'files': len(report['testResults']), 'passed': report['numPassedTests'],
            'failed': report['numFailedTests'], 'pending': report['numPendingTests']}


def main():
    before = read('docs/spatial-analysis-phase1/stage-2/pre-stage2-inputs.json')
    require(git('branch', '--show-current') == before['branch'] == 'feature/spatial-analysis-phase1', 'Branch changed')
    require(git('rev-parse', 'HEAD') == before['head'], 'HEAD changed')
    protected = read('docs/spatial-analysis-phase1/stage-1/protected-inputs.json')['files']
    for path, sha in protected.items():
        require(digest(path) == sha, 'Protected input changed: ' + path)
    for path, sha in before['files'].items():
        if path != 'package.json':
            require(digest(path) == sha, 'Preexisting file changed: ' + path)
    expected_package = json.loads(git('show', 'HEAD:package.json'))
    expected_package['dependencies']['proj4'] = '2.22.0'
    require(read('package.json') == expected_package, 'Unexpected package change')
    require(git('diff', '--name-only', 'HEAD') == 'package.json', 'Unexpected tracked change')
    require(read('data/space-analytics/current.json')['production_activation'] is False, 'Production activated')

    baseline_comparison = read('docs/spatial-analysis-phase1/stage-1-review/test-comparison.json')
    raw_files = {label: '.tmp/stage1-readiness/' + name for label, name in
                 [('master', 'master-tests-corrected.json'), ('stage1', 'stage1-tests.json')]}
    for path in raw_files.values():
        require(digest(path) == baseline_comparison['raw_result_sha256'][Path(path).name], 'Saved baseline evidence changed')
    raw_files.update(stage2='.tmp/stage2-regression-tests.json', numerical='.tmp/stage2-numerical-tests.json')
    reports = {label: read(path) for label, path in raw_files.items()}
    indexed = {label: tests(report) for label, report in reports.items()}
    current = indexed['stage2']
    for label in ['master', 'stage1']:
        require(all(current.get(key, {}).get('status') == value['status'] for key, value in indexed[label].items()), 'Existing test statuses changed versus ' + label)
    new_tests = [{'file': key[0], 'name': key[1], 'status': value['status']}
                 for key, value in current.items() if key not in indexed['stage1']]
    require(new_tests and all(test['status'] == 'passed' for test in new_tests), 'Stage 2 test failed or missing')
    require(set(indexed['numerical']) == {key for key in current if key not in indexed['stage1']}, 'Numerical/full suite membership differs')
    require(all(test['status'] == 'passed' for test in indexed['numerical'].values()), 'Numerical test failed')
    failures = []
    prior_failure = {(test['file'], test['test_name']): test for test in baseline_comparison['failures']}
    for key, test in current.items():
        if test['status'] != 'failed':
            continue
        message = test['failureMessages'][0].splitlines()[0]
        old = prior_failure.get(key)
        require(old and message == old['master_failure'], 'New or changed failure: ' + str(key))
        failures.append({'file': key[0], 'name': key[1], 'failure': message, 'same_as_master': True, 'cause': old['cause']})
    require(len(failures) == 18, 'Expected 18 unchanged baseline failures')

    manifest = read('docs/spatial-analysis-phase1/stage-2/source-provenance.json')
    for group in ['implementation_sha256', 'supporting_evidence_sha256']:
        for path, sha in manifest[group].items():
            require(digest(path) == sha, 'Stale calculation provenance: ' + path)
    require(digest('package.json') == manifest['package_sha256'], 'Package provenance changed')
    require(digest('data/space-analytics/phase1/owner-reconciliation.json') == manifest['reconciliation_sha256'], 'Ledger provenance changed')
    analysis = read('data/space-analytics/phase1/area-analysis.json')
    require(analysis['manifest'] == manifest, 'Output manifests differ')
    require(analysis['production_activation'] is False, 'Analysis activation changed')
    require([f['floor'] for f in analysis['floors']] == list(range(8)), 'Missing/duplicated floor')
    baseline_manifest = read('docs/spatial-analysis-phase1/stage-1-review/baseline-manifest.json')
    baseline_hashes = {f['path']: f['baseline_sha256'] for f in baseline_manifest['files']}
    source_integrity = []
    for f in analysis['floors']:
        source_path = 'public' + f['provenance']['source_dataset']
        source_sha = digest(source_path)
        require(source_sha == baseline_hashes[source_path] == f['provenance']['source_sha256'], 'Source differs from master/provenance')
        require(f['quality']['geometry_invalid_count'] == f['quality']['operation_errors'] == 0, 'Geometry/operation validation failed')
        require(f['coordinate_validation']['status'] == 'VERIFIED', 'Coordinate interpretation failed')
        require(f['quality']['verified_classification_features'] == 0, 'Owner authority promoted')
        for metric in f['metrics'].values():
            require(metric['owner_authoritative'] is False, 'Area promoted to owner authority')
        require(f['metrics']['B']['status'] == 'VERIFIED', 'Mapped coverage unavailable')
        require(f['metrics']['raw_sum']['value'] >= f['metrics']['B']['value'] - 1e-6, 'Coverage exceeds raw area')
        for key in ['A', 'E', 'F']:
            require(f['metrics'][key]['status'] == 'UNAVAILABLE' and f['metrics'][key]['value'] is None, 'Unsupported floor total')
        for key in ['C', 'D']:
            metric = f['metrics'][key]
            require(metric['status'] == 'PROVISIONAL' and metric['calculation_status'] == 'VERIFIED', 'Category result status changed')
            require(abs(metric['exclusive_allocation']['conservation_error_m2']) <= max(1e-6, metric['union_area_m2'] * 1e-9), 'Allocation does not conserve area')
        source_integrity.append({'floor': f['floor'], 'path': source_path, 'sha256': source_sha, 'byte_identical_to_master': True})
    f0 = analysis['floors'][0]
    require(f0['quality']['historical_owner_meaning_matches'] == 42, 'Historical owner meaning lost')
    fid96 = next(f for f in f0['features'] if f['historical_evidence']['current_fid'] == 96)
    require(fid96['historical_evidence']['predecessor_fid'] == 97 and fid96['historical_evidence']['secondary_fid'] == 106, 'FID 96 historical identity conflated')
    require(f0['metrics']['F0_model']['value'] is None, 'Historical model area reused')

    installed = {name: read('node_modules/' + name + '/package.json')['version'] for name in baseline_comparison['environment']['shared_installed_dependencies']}
    require(installed == baseline_comparison['environment']['shared_installed_dependencies'], 'Baseline runtime dependencies changed')
    node = subprocess.check_output(['node', '--version'], cwd=ROOT, text=True).strip()
    require(node == baseline_comparison['environment']['node'], 'Baseline Node version changed')
    summary = {
        'stage': 2, 'branch': before['branch'], 'head': before['head'], 'baseline_commit': baseline_comparison['baseline_commit'],
        'calculation_version': manifest['calculation_version'],
        'integrity': {'protected_files_checked': len(protected), 'protected_files_unchanged': True,
                      'pre_stage2_files_checked': len(before['files']), 'only_preexisting_change': 'package.json: add proj4 2.22.0',
                      'all_8_source_files_byte_identical_to_master': True, 'source_files': source_integrity,
                      'stage1_evidence_and_tests_unchanged': True, 'production_activation': False,
                      'historical_F0_meaning_matches': 42, 'current_FID96_predecessor_FID': 97},
        'tests': {label: totals(report) for label, report in reports.items()},
        'same_existing_test_statuses': {'master': len(indexed['master']), 'stage1': len(indexed['stage1'])},
        'additional_regressions': 0, 'failure_counts_by_file': dict(collections.Counter(f['file'] for f in failures)),
        'failures': failures, 'new_tests': new_tests,
        'stage2_test_file_sha256': {path: digest(path) for path in sorted({test['file'] for test in new_tests})},
        'generated_artifact_sha256': {path: digest(path) for path in [
            'data/space-analytics/phase1/area-analysis.json',
            *['docs/spatial-analysis-phase1/stage-2/' + name for name in
              ['source-provenance.json', 'geometry-validation.json', 'metric-availability.json', 'unresolved-issues.json', 'METRIC-AVAILABILITY.md']]]},
        'raw_results': {label: {'path': path, 'sha256': digest(path)} for label, path in raw_files.items()},
        'environment': {'node': node, 'shared_baseline_dependencies': installed, 'geometry_dependencies': manifest['installed_versions']},
        'limitations': ['Baseline comparison reuses SHA-256-verified Stage 1 raw master/Stage 1 runs in the same Node and shared dependency versions.',
                       'The full suite still has 18 established baseline failures. No live browser or manual accessibility certification is implied.']}
    (OUT / 'validation.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'tests': summary['tests'], 'protected_files': len(protected), 'additional_regressions': 0}, indent=2))


if __name__ == '__main__':
    main()
