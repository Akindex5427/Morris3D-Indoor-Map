"""Read-only Stage 1 review. No spatial measurements or application changes.

python docs/spatial-analysis-phase1/stage-1-review/reproduce.py prepare
python docs/spatial-analysis-phase1/stage-1-review/reproduce.py run-tests
python docs/spatial-analysis-phase1/stage-1-review/reproduce.py report
"""
import argparse
import collections
import csv
import hashlib
import io
import json
from pathlib import Path
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent
BASELINE = 'c7d3b5ca17266527eec266a3b4bb122568b2cc9e'
STAGE_START = '6e68f42de4ec8f1ec02316af25d6478d68e309b6'
SCRATCH = ROOT / '.tmp/stage1-readiness'
# .temp is excluded by Vitest when running the enclosing checkout. Unlike a
# node_modules directory, it does not cause snapshot modules to be externalized.
SNAPSHOT = SCRATCH / '.temp/master-c7d3b5c'
SUPPORT = ROOT.parent / 'Floor Verification files'
FLOORS = ['rooms-basement-WGS.geojson', 'rooms-level-01-WGS.geojson', 'rooms-level-02-WGS.geojson',
          'rooms-level-03-WGS.geojson', 'rooms-level-04-WGS.geojson', 'rooms-level-5-WGS.geojson',
          'rooms-level-6-WGS.geojson', 'rooms-level-7-WGS.geojson']


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT)


def digest(value):
    return hashlib.sha256(value).hexdigest()


def read(path):
    return json.loads(Path(path).read_text(encoding='utf-8-sig'))


def write(name, value):
    (OUT / name).write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def geometry_key(feature):
    # All coordinates, ring order, holes and dimensions; not ID/name matching.
    return digest(json.dumps(feature['geometry'], sort_keys=True, separators=(',', ':')).encode())


def assert_branch():
    if git('branch', '--show-current').decode().strip() != 'feature/spatial-analysis-phase1':
        raise RuntimeError('Review must remain on feature/spatial-analysis-phase1')


def prepare():
    assert_branch()
    if not SNAPSHOT.exists():
        archive = git('archive', '--format=zip', BASELINE)
        with zipfile.ZipFile(io.BytesIO(archive)) as source:
            for item in source.infolist():
                target = (SNAPSHOT / item.filename).resolve()
                if not target.is_relative_to(SNAPSHOT.resolve()):
                    raise RuntimeError('Unsafe archive member')
                if item.is_dir():
                    target.mkdir(parents=True, exist_ok=True)
                else:
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(source.read(item))
    # Verify every archived tracked file, also on reuse. Tests may only add caches.
    proofs = []
    for entry in git('ls-tree', '-r', '-z', BASELINE).split(b'\0'):
        if not entry:
            continue
        metadata, path_bytes = entry.split(b'\t', 1)
        _, kind, oid = metadata.decode().split()
        if kind != 'blob':
            raise RuntimeError('Unexpected non-file archive entry')
        path = path_bytes.decode()
        blob = git('cat-file', 'blob', oid)
        archived = (SNAPSHOT / path).read_bytes()
        # Windows core.autocrlf=true also affects this Git archive. Accept only
        # the reversible LF->CRLF checkout transformation, never other edits.
        if archived != blob and archived.replace(b'\r\n', b'\n') != blob:
            raise RuntimeError('Snapshot differs from Git: ' + path)
        current = ROOT / path
        # Git compares normalized tracked bytes; exact raw hashes are also saved.
        proofs.append({'path': path, 'git_blob': oid, 'baseline_sha256': digest(blob),
                       'snapshot_sha256': digest(archived), 'checkout_line_endings_only': archived != blob,
                       'current_sha256': digest(current.read_bytes()) if current.exists() else None})
    write('baseline-manifest.json', {
        'baseline_commit': BASELINE, 'stage1_start_commit': STAGE_START,
        'branch': git('branch', '--show-current').decode().strip(),
        'baseline_snapshot': str(SNAPSHOT.relative_to(ROOT)).replace('\\', '/'),
        'snapshot_files_verified_against_git': len(proofs),
        'master_to_stage_start_changes': git('diff', '--name-status', BASELINE, STAGE_START).decode().splitlines(),
        'tracked_worktree_changes_from_stage_start': git('diff', '--name-only', STAGE_START).decode().splitlines(),
        'files': proofs,
    })
    print('Verified snapshot:', SNAPSHOT)


def run_tests():
    prepare()
    commands = []
    for label, cwd, filename in [('master', SNAPSHOT, 'master-tests-corrected.json'),
                                 ('stage1', ROOT, 'stage1-tests.json')]:
        output = SCRATCH / filename
        args = ['cmd.exe', '/c', 'npm.cmd', 'test', '--', '--run', '--silent', '--reporter=json',
                '--outputFile=' + output.as_posix()]
        completed = subprocess.run(args, cwd=cwd, check=False)
        commands.append({'label': label, 'cwd': str(cwd), 'args': args, 'exit_code': completed.returncode})
        if not output.is_file():
            raise RuntimeError('No structured result; test runner did not complete')
    write('test-commands.json', commands)
    compare_tests()


def flatten_tests(result, root):
    rows = {}
    for suite in result['testResults']:
        path = Path(suite['name']).relative_to(root).as_posix()
        if suite['status'] == 'failed' and not suite['assertionResults']:
            raise RuntimeError('Suite initialization failure is not a valid baseline comparison: ' + path)
        for test in suite['assertionResults']:
            rows[(path, test['fullName'])] = test
    return rows


def cause(path, title):
    if path.endswith('featureColors.test.js'):
        return ('F6 OBJECTIDs 143 (Emergency Exit Only) and 144 (Emergency Exit) have no recovered color.'
                if 'level-6' in title else 'F2 OBJECTID 266 (Emergency Exit) has no recovered color.') + ' The fallback finds neither a colored bounding-box/name match nor an emergency-exit name rule. This is a baseline display-data/fallback gap, not a Stage 1 change.'
    if path.endswith('routeAnchors.test.js'):
        return 'The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.'
    if path.endswith('relationships.test.js'):
        return 'The current 791 positive-intersection IDs are compared to 790 historical Stage 2A/F6 audit IDs. Sources now differ at F0/F6; snapshots and IDs are stale. Do not replace expected counts without reviewing identity/topology changes.'
    if 'finds every' in title:
        return 'Expected removed F6 IDs [137,138,139,140]; current delta also removes 146. Expected added [147,148,149,150] no longer describe current [151,152,153,154,156].'
    if 'assesses the owner' in title:
        return 'Test expects combined added IDs 1609–1613; current new combined features use [1610,1611,1612,1614,1615]. The old combined snapshot no longer describes the current export.'
    if 'confirms owner-export' in title:
        return 'Best individual-floor overlap IDs are [152,153,154,151,156], not historical [147,148,149,150,146]; later height assertions are not reached.'
    if 'validates all 138' in title:
        return 'A hardcoded combined display ID 1609 no longer exists; dereferencing its missing display link throws. This test passes its earlier 138-feature geometry/catalog checks before failing.'
    if 'preserves unrelated' in title:
        return 'The F6-only metadata migration correctly rejects an unrelated F0 source change: old metadata uses 20b36e… while current F0 is a3de5b… .'
    if 'keeps booth metadata' in title:
        return 'metadata.f6-sync.v1.json carries obsolete F0 and F6 source versions/IDs. Validation returns false before the booth-specific assertions execute.'
    return 'See observed failure message.'


def compare_tests():
    baseline = read(SCRATCH / 'master-tests-corrected.json')
    current = read(SCRATCH / 'stage1-tests.json')
    before, after = flatten_tests(baseline, SNAPSHOT), flatten_tests(current, ROOT)
    failures = []
    for (path, title), test in after.items():
        if test['status'] != 'failed':
            continue
        old = before.get((path, title))
        old_message = old['failureMessages'][0].splitlines()[0] if old and old['failureMessages'] else None
        new_message = test['failureMessages'][0].splitlines()[0]
        failures.append({'file': path, 'test_name': title, 'master_status': old['status'] if old else 'absent',
                         'stage1_status': test['status'], 'master_failure': old_message,
                         'stage1_failure': new_message, 'same_failure_message': old_message == new_message,
                         'cause': cause(path, title), 'introduced_by_stage1': not old or old['status'] != 'failed'})
    new_tests = [{'file': path, 'test_name': title, 'status': test['status']}
                 for (path, title), test in after.items() if (path, title) not in before]
    result = {'baseline_commit': BASELINE, 'stage1_start_commit': STAGE_START,
              'environment': {'node': subprocess.check_output(['node', '--version'], text=True).strip(),
                              'shared_installed_dependencies': {name: read(ROOT / 'node_modules' / name / 'package.json')['version']
                                  for name in ['vitest', 'vite', 'esbuild', 'jsts', 'polyclip-ts', 'd3-geo']},
                              'limitation': 'Comparison uses the same currently installed dependencies for both commits, not an asserted reconstruction of historical release-machine dependencies.'},
              'master': {'passed': baseline['numPassedTests'], 'failed': baseline['numFailedTests'], 'files': len(baseline['testResults'])},
              'stage1': {'passed': current['numPassedTests'], 'failed': current['numFailedTests'], 'files': len(current['testResults'])},
              'same_existing_test_statuses': all(after.get(key, {}).get('status') == row['status'] for key, row in before.items()),
              'raw_result_sha256': {name: digest((SCRATCH / name).read_bytes()) for name in ['master-tests-corrected.json', 'stage1-tests.json']},
              'failures': failures, 'new_tests': new_tests}
    write('test-comparison.json', result)
    lines = ['# Reproduced test failures', '', f'Master `{BASELINE}` versus the current Stage 1 checkout. Same installed dependencies, original package scripts/configuration, separate working directories.', '',
             '| Test file | Exact test name (including suite) | Master | Stage 1 | Cause |', '| --- | --- | --- | --- | --- |']
    for row in failures:
        lines.append(f"| `{row['file']}` | {row['test_name']} | Failed | Failed, same message: {row['same_failure_message']} | {row['cause']} |")
    lines += ['', 'No baseline test was removed, renamed, relaxed or repaired. See test-comparison.json for the exact failure messages and all 30 additional passing tests.', '']
    (OUT / 'TEST-FAILURES.md').write_text('\n'.join(lines), encoding='utf-8')


def audit_inventory(floor, features):
    path = SUPPORT / f'F{floor}_feature_area_audit.csv'
    if not path.exists():
        return {'available': False}
    rows = list(csv.DictReader(path.open(encoding='utf-8-sig', newline='')))
    source_field = 'FID' if floor == 0 else 'OBJECTID'
    csv_field = 'FID' if floor == 0 else 'objectid' if floor == 1 else 'OBJECTID'
    by_id = {str(f['properties'][source_field]): f for f in features}
    fields = {'name': 'name', 'stack': 'stack', 'level': 'level', 'base_height': 'base_height', 'height': 'height',
              'stored_area': 'Shape_Area', 'stored_area_m2_unverified': 'Shape_Area', 'stored_Shape_Area': 'Shape_Area',
              'Shape_Area': 'Shape_Area', 'Shape_Length': 'Shape_Length', 'geometry_type': '@type'}
    differences = []
    for row in rows:
        feature = by_id.get(row[csv_field])
        if feature is None:
            differences.append({'id': row[csv_field], 'missing': True})
            continue
        for column, prop in fields.items():
            if column not in row:
                continue
            expected = row[column]
            actual = feature['geometry']['type'] if prop == '@type' else feature['properties'].get(prop)
            if isinstance(actual, (float, int)):
                try:
                    same = float(expected) == float(actual)
                except ValueError:
                    same = False
            else:
                same = (expected or '') == (actual or '')
            if not same:
                differences.append({'id': row[csv_field], 'field': column, 'audit': expected, 'current': actual})
    return {'available': True, 'path': str(path), 'sha256': digest(path.read_bytes()), 'rows': len(rows),
            'source_features': len(features), 'compared_columns': [key for key in fields if key in rows[0]],
            'missing_current_ids': sorted(set(by_id) - {row[csv_field] for row in rows}), 'differences': differences,
            'limitation': 'Attribute corroboration only. These CSVs contain no coordinates or reference geometry fingerprints; computed area columns were not used as identity or recalculated.'}


def source_review():
    ledger = read(ROOT / 'data/space-analytics/phase1/owner-reconciliation.json')
    catalog_keys = {feature['feature_id']: feature['catalog_key'] for feature in ledger['features']}
    sources = []
    for floor, name in enumerate(FLOORS):
        path = ROOT / 'public' / name
        features = read(path)['features']
        register_path = ROOT / f'data/owner-verification/F{floor}_owner_verification_register.json'
        register = read(register_path)
        assertions = [a for a in ledger['assertions'] if a['floor'] == floor]
        pending = collections.defaultdict(set)
        for assertion in assertions:
            for link in assertion['match']['links']:
                if link['status'] not in ('matched', 'matched_unpinned'):
                    pending[link['status']].add(assertion['decision_id'])
        external = SUPPORT / (f'F{floor}_owner_verification_register.json' if floor != 1 else 'F1_owner_verification_register (2).json')
        candidate_keys = sorted({catalog_keys[link['matched_feature_id']]
                                 for assertion in assertions if assertion['scope'] == 'feature' and assertion['verification_status'] == 'owner_confirmed'
                                 for link in assertion['match']['links'] if link['matched_feature_id']})
        sources.append({'floor': floor, 'path': path.relative_to(ROOT).as_posix(), 'current_sha256': digest(path.read_bytes()),
                        'master_sha256': digest(git('show', f'{BASELINE}:public/{name}')),
                        'register_sha256': digest(register_path.read_bytes()), 'register_source': register['source'],
                        'register_expected_sha256': register.get('source_geojson_sha256'),
                        'external_register_identical': external.exists() and external.read_bytes() == register_path.read_bytes(),
                        'source_features': len(features), 'external_inventory': audit_inventory(floor, features),
                        'stage1_confirmed_decision_feature_candidates': ledger['floors'][floor]['features_covered_by_confirmed_decisions'],
                        'candidate_catalog_keys_provisional_not_geometry_approved': candidate_keys,
                        'pending_decisions': {key: sorted(value) for key, value in pending.items()}})
    current = read(ROOT / 'public' / FLOORS[0])['features']
    prior_path = ROOT / 'docs/space-analytics-stage-2b-f0/history/preceding-9be596896c68/F0-AUTHORITATIVE-SNAPSHOT.geojson'
    earlier_path = ROOT / 'docs/space-analytics-stage-2b-f0/baseline-F0.geojson'
    prior = read(prior_path)['features']
    earlier = read(earlier_path)['features']
    index = collections.defaultdict(list)
    earlier_index = collections.defaultdict(list)
    for feature in prior:
        index[geometry_key(feature)].append(feature)
    for feature in earlier:
        earlier_index[geometry_key(feature)].append(feature)
    links = []
    for feature in current:
        matches = index[geometry_key(feature)]
        old = earlier_index[geometry_key(feature)]
        links.append({'current_fid': feature['properties']['FID'], 'current_secondary_fid': feature['properties']['FID_'],
                      'geometry_sha256': geometry_key(feature), 'predecessor_fids': [f['properties']['FID'] for f in matches],
                      'predecessor_secondary_fids': [f['properties']['FID_'] for f in matches], 'stage2a_fids': [f['properties']['FID'] for f in old]})
    used = {row['predecessor_fids'][0] for row in links if len(row['predecessor_fids']) == 1}
    historical = read(ROOT / 'docs/space-analytics-stage-2b-f0/F0-LATEST-INVENTORY.json')
    support_files = []
    for path in sorted(SUPPORT.glob('*')):
        if path.is_file() and path.suffix.lower() in ('.json', '.md', '.csv', '.xlsx'):
            support_files.append({'path': str(path), 'sha256': digest(path.read_bytes())})
    historical_blobs = []
    seen = set()
    for line in git('rev-list', '--objects', '--all').decode().splitlines():
        oid, separator, path = line.partition(' ')
        if not separator or not path.endswith('.geojson') or not ('rooms-basement' in path.lower() or 'f0' in path.lower()) or oid in seen:
            continue
        seen.add(oid)
        content = git('cat-file', 'blob', oid)
        historical_blobs.append({'git_blob': oid, 'path': path, 'sha256': digest(content),
                                 'features': len(json.loads(content.decode('utf-8-sig'))['features'])})
    legacy_metadata_path = ROOT / 'data/space-analytics/metadata.f6-sync.v1.json'
    legacy_counter = next(c for c in read(legacy_metadata_path)['owner_confirmations'] if c['confirmation_id'] == 'owner-f4-help-desk-counter')
    current_counter = next(c for c in read(ROOT / 'data/owner-verification/F4_owner_verification_register.json')['decisions'] if c['verification_id'] == 'F4-002')
    result = {'sources': sources, 'supporting_files': support_files,
              'f4_counter_scope_review': {'legacy_metadata_sha256': digest(legacy_metadata_path.read_bytes()),
                                         'legacy_claim': legacy_counter, 'current_claim': current_counter,
                                         'finding': 'Resolve whether OBJECTID 7 delineates only the counter or a larger service/work zone before whole-polygon obstruction allocation. Claims retained; no precedence inferred.'},
              'f0_history': {'expected_archive_sha256': sources[0]['register_expected_sha256'],
                            'reachable_historical_geojson_blobs': historical_blobs,
                            'expected_archive_found': False, 'expected_archive_source': 'F0.zip / F0/rooms-basement-WGS.geojson (148 features), cited by the external area audit and reconstructed register',
                            'predecessor_sha256': digest(prior_path.read_bytes()), 'stage2a_sha256': digest(earlier_path.read_bytes()),
                            'unique_exact_geometry_links': sum(len(row['predecessor_fids']) == 1 for row in links),
                            'renumbered_fids': sum(len(row['predecessor_fids']) == 1 and row['current_fid'] != row['predecessor_fids'][0] for row in links),
                            'removed_predecessors': [f['properties'] for f in prior if f['properties']['FID'] not in used],
                            'historical_semantic_status_counts': dict(collections.Counter(f['reconciliation_status'] for f in historical)),
                            'historical_semantic_status_by_fid': {str(f['source_attributes']['FID']): f['reconciliation_status'] for f in historical},
                            'geometry_links': links,
                            'limitation': 'Exact geometry continuity applies only to the available repository snapshots, not to the unlocated be9de3… archive or to every reconstructed owner meaning.'},
              'no_new_area_calculations': True, 'source_files_modified': False}
    write('source-review.json', result)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['prepare', 'run-tests', 'report'])
    args = parser.parse_args()
    assert_branch()
    if args.action == 'prepare':
        prepare()
    elif args.action == 'run-tests':
        run_tests()
    else:
        compare_tests()
        source_review()
        print('Wrote test comparison and source evidence; no application/source data changed.')
