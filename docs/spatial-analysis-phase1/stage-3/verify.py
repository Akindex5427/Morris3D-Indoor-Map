"""Check Stage 3 regressions and hashes without regenerating Stage 1/2 artifacts."""
import collections
import hashlib
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent
MODIFIED = {'src/App.jsx', 'src/components/Map3D.jsx', 'src/components/MultiFloorRouteTimeline.jsx'}


def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8-sig'))


def digest(path):
    return hashlib.sha256((ROOT / path).read_bytes()).hexdigest()


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, text=True).strip()


def indexed(report):
    result = {}
    for suite in report['testResults']:
        path = suite['name'].replace('\\', '/').removeprefix(ROOT.as_posix() + '/')
        require(not Path(path).is_absolute(), 'Unexpected test checkout: ' + path)
        require(suite['assertionResults'] or suite['status'] != 'failed', 'Test file failed to load: ' + path)
        for test in suite['assertionResults']:
            key = (path, test['fullName'])
            require(key not in result, 'Duplicate test identity')
            result[key] = test
    return result


def main():
    before = read('docs/spatial-analysis-phase1/stage-3/pre-stage3-inputs.json')
    require(git('branch', '--show-current') == before['branch'] == 'feature/spatial-analysis-phase1', 'Wrong branch')
    require(git('rev-parse', 'HEAD') == before['head'], 'HEAD changed')
    changed = {path for path, sha in before['files'].items() if digest(path) != sha}
    require(changed == MODIFIED, 'Unexpected preexisting changes: ' + repr(changed))
    protected = read('docs/spatial-analysis-phase1/stage-1/protected-inputs.json')['files']
    protected_changes = {path for path, sha in protected.items() if digest(path) != sha}
    require(protected_changes == MODIFIED, 'Protected input changed outside authorized app integration: ' + repr(protected_changes))
    stage2 = read('docs/spatial-analysis-phase1/stage-2/validation.json')
    for path, sha in stage2['generated_artifact_sha256'].items():
        require(digest(path) == sha, 'Stage 2 artifact changed: ' + path)
    provenance = read('docs/spatial-analysis-phase1/stage-2/source-provenance.json')
    for group in ['implementation_sha256', 'supporting_evidence_sha256']:
        require(all(digest(path) == sha for path, sha in provenance[group].items()), 'Calculation inputs changed')
    require(digest('package.json') == provenance['package_sha256'], 'Package changed since Stage 2')
    analysis = read('data/space-analytics/phase1/area-analysis.json')
    require(analysis['manifest'] == provenance, 'Calculation manifest differs')
    require(analysis['production_activation'] is False and read('data/space-analytics/current.json')['production_activation'] is False, 'Production activation changed')
    sources = []
    for floor in analysis['floors']:
        path = 'public' + floor['provenance']['source_dataset']
        require(digest(path) == floor['provenance']['source_sha256'], 'Current source mismatch')
        require(floor['provenance']['calculation_version'] == provenance['calculation_version'], 'Calculation version mismatch')
        sources.append({'floor': floor['floor'], 'source': path, 'sha256': digest(path), 'mapped_polygon_coverage_m2': floor['metrics']['B']['value']})

    old_path = stage2['raw_results']['stage2']['path']
    require(digest(old_path) == stage2['raw_results']['stage2']['sha256'], 'Stage 2 raw baseline altered')
    raw = {'stage2': old_path, 'stage3': '.tmp/stage3-regression-tests.json', 'dashboard': '.tmp/stage3-dashboard-tests.json'}
    reports = {label: read(path) for label, path in raw.items()}
    tests = {label: indexed(report) for label, report in reports.items()}
    require(all(tests['stage3'].get(key, {}).get('status') == test['status'] for key, test in tests['stage2'].items()), 'Existing test status changed')
    new = {key: test for key, test in tests['stage3'].items() if key not in tests['stage2']}
    require(new and set(new) == set(tests['dashboard']), 'Focused/full test membership differs')
    require(all(test['status'] == 'passed' for test in [*new.values(), *tests['dashboard'].values()]), 'Dashboard test failed')
    failures = []
    for key, test in tests['stage3'].items():
        if test['status'] == 'failed':
            message = test['failureMessages'][0].splitlines()[0]
            require(message == tests['stage2'][key]['failureMessages'][0].splitlines()[0], 'Baseline failure changed')
            failures.append({'file': key[0], 'name': key[1], 'message': message})
    require(len(failures) == 18, 'Expected 18 established failures')
    browser = {}
    for name in ['browser-validation.json', 'integration-validation.json']:
        data = read('docs/spatial-analysis-phase1/stage-3/' + name)
        require(data['results'] and not data['errors'] and not any('failure' in case for case in data['results']), 'Browser check failed: ' + name)
        browser[name] = {'passed_cases': len(data['results']), 'uncaught_page_errors': len(data['errors']), 'sha256': digest('docs/spatial-analysis-phase1/stage-3/' + name)}
    require(not list((ROOT / 'dist').rglob('area-analysis*.json')), 'Local-only audit artifact copied into production output')
    build = read('docs/spatial-analysis-phase1/stage-3/build-validation.json')
    require(build['exit_code'] == 0, 'Build failed')
    bundled = '\n'.join(path.read_text(encoding='utf-8') for path in (ROOT / 'dist/assets').glob('*.js'))
    require('spatial-analysis-launch' not in bundled and '/data/space-analytics/phase1/area-analysis.json' not in bundled,
            'Local-only launcher or audit fetch retained in production JavaScript')
    node = subprocess.check_output(['node', '--version'], cwd=ROOT, text=True).strip()
    require(node == stage2['environment']['node'], 'Node version differs from baseline')
    versions = {name: read('node_modules/' + name + '/package.json')['version'] for name in stage2['environment']['shared_baseline_dependencies']}
    require(versions == stage2['environment']['shared_baseline_dependencies'], 'Baseline dependencies differ')
    output = {
        'stage': 3, 'branch': before['branch'], 'head': before['head'], 'production_activation': False,
        'local_availability': 'Vite development only; import.meta.env.DEV',
        'calculation_version': provenance['calculation_version'],
        'integrity': {'protected_files_checked': len(protected), 'protected_files_unchanged': len(protected) - len(protected_changes),
                      'authorized_runtime_integration_changes': sorted(protected_changes),
                      'pre_stage3_files_checked': len(before['files']), 'only_preexisting_files_modified': sorted(changed),
                      'stage1_and_stage2_unchanged': True, 'original_tests_unchanged': True,
                      'netlify_configuration_unchanged': True, 'sources': sources},
        'tests': {label: {'files': len(report['testResults']), 'passed': report['numPassedTests'], 'failed': report['numFailedTests'], 'pending': report['numPendingTests']} for label, report in reports.items()},
        'existing_test_statuses_unchanged': len(tests['stage2']), 'additional_regressions': 0,
        'failures': failures, 'failure_counts_by_file': dict(collections.Counter(item['file'] for item in failures)),
        'dashboard_tests': [{'file': key[0], 'name': key[1], 'status': test['status']} for key, test in new.items()],
        'raw_results': {label: {'path': path, 'sha256': digest(path)} for label, path in raw.items()},
        'browser': browser, 'build': build,
        'build_asset_sha256': {path.relative_to(ROOT).as_posix(): digest(path.relative_to(ROOT)) for path in (ROOT / 'dist/assets').iterdir() if path.is_file()},
        'environment': {'node': node, 'shared_baseline_dependencies': versions},
        'production_artifact_omitted': True,
        'limitations': ['18 established baseline failures remain; no new failures.',
                       'Browser QA is automated Chrome with software WebGL and emulated touch; not manual assistive-technology or device certification.',
                       'Stages 4 and 5 are not implemented.']}
    (OUT / 'validation.json').write_text(json.dumps(output, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    inventory_path = 'docs/spatial-analysis-phase1/stage-3/FILES.json'
    current_files = set(git('ls-files', '--cached', '--others', '--exclude-standard').splitlines())
    created = sorted((current_files - set(before['files'])) | {inventory_path})
    inventory = {'stage': 3, 'comparison': 'pre-stage3-inputs.json', 'modified': sorted(MODIFIED), 'created': created,
                 'sha256': {path: digest(path) for path in sorted(MODIFIED | set(created)) if path != inventory_path},
                 'excluded_generated_outputs': ['.tmp/', 'dist/'], 'self_hash_omitted': inventory_path}
    (ROOT / inventory_path).write_text(json.dumps(inventory, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({key: output[key] for key in ['tests', 'additional_regressions', 'browser']}, indent=2))


if __name__ == '__main__':
    main()
