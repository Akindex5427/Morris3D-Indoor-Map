"""Collect Stage 4 validation and report evidence without changing application/data/Git."""
import csv
import hashlib
import io
import json
import math
import os
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent
PREFIX = OUT.relative_to(ROOT).as_posix()
def read(path): return json.loads((ROOT / path).read_text(encoding='utf-8-sig'))
def sha(path): return hashlib.sha256((ROOT / path).read_bytes()).hexdigest()
def save(name, data): (OUT / name).write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
def git(*args): return subprocess.check_output(['git', *args], cwd=ROOT, env=dict(os.environ, GIT_OPTIONAL_LOCKS='0'), text=True).strip()
before = read(PREFIX + '/pre-stage4.json')
changed = sorted(p for p,h in before['files'].items() if sha(p) != h)
assert changed == ['src/components/SpatialAnalysisDashboard.jsx', 'src/hooks/useSpatialAnalysis.js'], changed
assert all(sha(p) == h for p,h in before['git_files'].items())
assert git('branch', '--show-current') == before['branch'] == 'feature/spatial-analysis-phase1'
assert git('rev-parse', 'HEAD') == before['head']
assert sha('docs/spatial-analysis-phase1/stage-3-remediation/STAGE-3-INDEPENDENT-REVIEW.zip') == '8111f806d6b3e99c2a85eb7d714054dea66abdfc629b21af35f6b2b0bdf78b76'

baseline = read('docs/spatial-analysis-phase1/stage-3-remediation/full-tests.json')
current = read(PREFIX + '/full-tests.json')
def index(report):
    indexed = {}
    for suite in report['testResults']:
        assert suite['assertionResults'] or suite['status'] != 'failed', suite['name']
        path = suite['name'].replace('\\','/').removeprefix(ROOT.as_posix() + '/')
        for test in suite['assertionResults']: indexed[(path,test['fullName'])] = test
    return indexed
old, now = index(baseline), index(current)
assert len(old) == 434 and all(now[k]['status'] == t['status'] for k,t in old.items())
failures = [{'file':k[0],'name':k[1],'message':t['failureMessages'][0].splitlines()[0]} for k,t in now.items() if t['status'] == 'failed']
assert len(failures) == 18
assert all(f['message'] == old[(f['file'],f['name'])]['failureMessages'][0].splitlines()[0] for f in failures)
new_tests = [{'file':k[0],'name':k[1],'status':t['status']} for k,t in now.items() if k not in old]
assert all(t['status'] == 'passed' for t in new_tests)
assert current['numPendingTests'] == current['numTodoTests'] == 0

browser = {}
for path in sorted(OUT.rglob('*validation.json')):
    if path.name == 'build-validation.json': continue
    result = json.loads(path.read_bytes())
    if 'results' not in result: continue
    assert not result['errors'] and all(row.get('status') != 'failed' for row in result['results']), path
    browser[path.relative_to(OUT).as_posix()] = {'passed_scenarios':len(result['results']), 'page_errors':result['errors']}
# Remediation suites use other result filenames.
for name, file in [('remediation','remediation-browser.json'),('remediation-integration','remediation-integration.json')]:
    path = OUT/'regression'/name/file
    result = json.loads(path.read_bytes())
    assert not result['errors'] and all(row.get('status') != 'failed' for row in result['results'])
    browser[path.relative_to(OUT).as_posix()] = {'passed_scenarios':len(result['results']), 'page_errors':result['errors']}
assert browser['regression/browser/browser-validation.json']['passed_scenarios'] == 14
assert browser['regression/integration/integration-validation.json']['passed_scenarios'] == 8
assert browser['regression/remediation/remediation-browser.json']['passed_scenarios'] == 32
assert browser['regression/remediation-integration/remediation-integration.json']['passed_scenarios'] == 3

export = read(PREFIX + '/browser-export.json')
artifact_path = 'data/space-analytics/phase1/area-analysis.json'
artifact = read(artifact_path)
assert export['artifact_sha256'] == sha(artifact_path)
assert export['calculation_version'] == artifact['manifest']['calculation_version']
assert not export['production_activation'] and not read('data/space-analytics/current.json')['production_activation']
def record(key, component='scalar', category=None, floor=None):
    return next(row for row in export['records'] if row['metric_id'] == key and row['component'] == component
        and row['category'] == category and row['floor'] == floor and row['scope'] == ('building' if floor is None else 'floor'))
assert math.isclose(record('B')['value'], math.fsum(f['metrics']['B']['value'] for f in artifact['floors']), abs_tol=1e-7)
assert record('B')['included_floors'] == list(range(8)) and record('B')['completeness'] == 'COMPLETE'
for floor in artifact['floors']:
    n = floor['floor']
    assert record('B', floor=n)['value'] == floor['metrics']['B']['value']
    for key in ['C','D']:
        assert record(key,'semantic_union',floor=n)['value'] == floor['metrics'][key]['union_area_m2']
        for cat in floor['metrics'][key]['categories']:
            assert record(key,'category_union',cat['category'],n)['value'] == cat['value']
            assert record(key,'exclusive',cat['category'],n)['value'] == cat['exclusive_area_m2']
for row in export['records']:
    if row['metric_id'] in ['A','E','F','F0_model']: assert row['value'] is None
    if row['metric_id'] in ['C','D'] and row['value'] is not None: assert row['verification_status'] == 'PROVISIONAL'
    assert not row['owner_authoritative']
with (OUT/'browser-export.csv').open(encoding='utf-8', newline='') as stream:
    csv_rows = list(csv.DictReader(stream))
assert len(csv_rows) == len(export['records'])
for actual, expected in zip(csv_rows, export['records']):
    for key,value in expected.items():
        text = actual[key]
        if isinstance(value,str):
            if value and value[0] in '=+-@\t\r': assert text == "'" + value
            else: assert text == value
        else: assert json.loads(text) == value, key
partial = read(PREFIX+'/partial-export.json')
partial_b = next(row for row in partial['records'] if row['scope']=='building' and row['metric_id']=='B')
assert partial_b['completeness']=='PARTIAL' and partial_b['included_floors']==[0,1,2,3,4,5,7]
assert math.isclose(partial_b['value'],record('B')['value']-artifact['floors'][6]['metrics']['B']['value'],abs_tol=1e-7)

build_log = (OUT/'build.log').read_text(encoding='utf-8')
assert re.search(r'built in [\d.]+s', build_log), 'Build completion not recorded'
bundles = sorted((ROOT/'dist').rglob('*.js'))
assert bundles
bundle_text = '\n'.join(p.read_text(encoding='utf-8') for p in bundles)
assert 'spatial-analysis-launch' not in bundle_text and '/data/space-analytics/phase1/area-analysis.json' not in bundle_text
assert not list((ROOT/'dist').rglob('area-analysis.json'))
build = {'command':'npm run build','exit_code':0,'completion':re.search(r'built in [\d.]+s',build_log).group(),
    'warnings':['Existing Vite CJS Node API deprecation','Existing chunks larger than 500 kB warning'],
    'production_activation':False,'launcher_and_artifact_fetch_absent':True,'artifact_not_copied':True,
    'bundles':[{'path':p.relative_to(ROOT).as_posix(),'bytes':p.stat().st_size,'sha256':sha(p.relative_to(ROOT))} for p in bundles]}
save('build-validation.json',build)
validation = {'branch':before['branch'],'head':before['head'],'preexisting_files_checked':len(before['files']),
    'preexisting_files_unchanged':len(before['files'])-len(changed),'modified_files':changed,
    'protected_stage1_stage2_sources_artifacts_evidence_unchanged':True,'all_preexisting_tests_unchanged':True,
    'accepted_stage3_evidence_and_zip_unchanged':True,'git_files_unchanged':len(before['git_files']),
    'package_and_deployment_configuration_unchanged':True,'production_activation':False,
    'baseline_tests':434,'all_accepted_baseline_statuses_unchanged':True,'baseline_failures':failures,
    'new_tests':new_tests,'new_failures':0,'tests':{k:current[k] for k in ['numTotalTests','numPassedTests','numFailedTests','numPendingTests','numTodoTests']},
    'test_files':len(current['testResults']),'test_exit_code':1,'browser':browser,
    'csv_json_all_records_agree':True,'export_records':len(export['records']),
    'all_exported_floor_measurements_match_stage2':True,'building_mapped_horizontal_coverage':record('B'),
    'partial_source_mismatch_case':partial_b,'build':build}
save('integrity-and-regression.json',validation)

lines=['# Stage 4 analytical results','',
    'All area values below are horizontal projected grid m² (EPSG:32616). Coverage is the sum of distinct floor-level dissolved unions, never gross building, usable, walkable or 3D surface area. Two decimals are presentation, not survey accuracy.','',
    f"**Aggregate mapped horizontal floor-level coverage: {record('B')['value']:,.2f} m².** COMPLETE for F0–F7 mapped coverage (8/8 floors), technically VERIFIED, owner_authoritative=false. No floors excluded. Full precision: {record('B')['value']!r}.",'',
    '| Floor | Mapped coverage B (m²), VERIFIED | Gross A | Function C | Access D | Obstruction E | Net usable F |',
    '| --- | ---: | --- | --- | --- | --- | --- |']
for f in artifact['floors']:lines.append(f"| F{f['floor']} | {f['metrics']['B']['value']:,.2f} | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |")
lines += ['', 'Gross, obstruction, net usable and the historical F0 uncovered measurement remain null. No owner-authoritative area metric is established.', '',
    f"The controlled F6 checksum-mismatch browser case reports **{partial_b['value']:,.2f} m²**, PARTIAL, including F0–F5 and F7, with F6 explicitly excluded. Restoring and retrying the source returns the complete coverage result.",'',
    '## Functional and access comparisons','',
    'Category union columns overlap across categories; do not sum them. Exclusive values exclude shared regions. Only the separate exclusive buckets plus the shared/ambiguous bucket conserve the semantic union. Every C/D value remains PROVISIONAL. Unknown and mixed are retained.','']
for key,title in [('C','Functional'),('D','Access')]:
    lines += [f'### {title} classification','',
        '| Category | F0 | F1 | F2 | F3 | F4 | F5 | F6 | F7 | Sum across floors | Exclusive sum |',
        '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |']
    categories=[row['category'] for row in export['records'] if row['scope']=='building' and row['metric_id']==key and row['component']=='category_union']
    for cat in categories:
        values=[record(key,'category_union',cat,f)['value'] for f in range(8)]
        lines.append('| '+cat+' | '+' | '.join(f'{v:,.2f}' for v in values)+f" | {record(key,'category_union',cat)['value']:,.2f} | {record(key,'exclusive',cat)['value']:,.2f} |")
    lines += ['',f"Shared/ambiguous allocation: **{record(key,'shared','@shared')['value']:,.2f} m²**. Conserved semantic union: **{record(key,'semantic_union')['value']:,.2f} m²**, PROVISIONAL. These quantities are distinct from gross area.",'']
lines += ['## Machine-readable values and provenance','',
    'The actual native downloads are `browser-export.json` and `browser-export.csv`; `partial-export.json` preserves the missing-source case. All records include source hashes, calculation version, artifact identity, contribution references, statuses and warnings. See `EXPORT-SCHEMA.md`.','',
    'The artifact and manifest are unchanged; identity verification is in `baseline-verification.json`. Scientific limitations and baseline dependencies are documented separately.','']
(OUT/'ANALYTICAL-RESULTS.md').write_text('\n'.join(lines),encoding='utf-8')

lines=['# Stage 4 test and browser results','',
    f"Full automated run: **{current['numPassedTests']} passed, {current['numFailedTests']} failed, 0 skipped, 0 todo** across {len(current['testResults'])} files; exit 1. All 434 accepted Stage 3 assertion statuses are preserved. All {len(new_tests)} new assertions pass. The 18 existing failure names and first-line messages match the accepted baseline; no new final automated failures.",'',
    'Command: `npm test -- --run --silent --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4/full-tests.json`.', '',
    '## Existing failures','']
for i,f in enumerate(failures,1): lines += [f"{i}. `{f['file']}` — {f['name']}", '', '   '+f['message'], '']
lines += ['## Added assertions','']
for t in new_tests:lines.append(f"- **{t['status']}** — `{t['file']}`: {t['name']}")
lines += ['', '## Browser evidence','', '| Suite | Passing scenarios | Uncaught page errors |', '| --- | ---: | ---: |']
for path,result in browser.items():lines.append(f"| {path} | {result['passed_scenarios']} | 0 |")
lines += ['', 'Browser runs use installed Chrome with headless SwiftShader, touch emulation and real DOM controls/downloads. Deck observations are read-only. The existing 57 scenarios run through a wrapper that redirects all output into Stage 4; original scripts and Stage 3 evidence remain unchanged. This is not an exhaustive device, screen-reader or performance certification.', '',
    '## Execution history','',
    'The initial full-suite result is retained in `full-tests-initial.json`: 445 passed and 20 failed. It exposed a missing unavailable-state message and a 15-second timeout in an unchanged Stage 2 binding test while browser work ran concurrently. The UI now distinguishes an unavailable building artifact from established mapped coverage, without rewriting the existing test. Running the same full command without concurrent browser validation produced the final 447/18 result. No baseline assertion was deleted, skipped or altered.', '',
    'The first focused run had one assertion that did not account for the documented CSV spreadsheet escape of @shared. That new assertion was corrected; all 31 focused tests passed. Initial sandbox restrictions prevented Vite/esbuild configuration access; approved execution succeeded. Native downloaded files also had a transient Windows read lock, so the browser harness validates download streams through Playwright before retaining the files. These harness/environment attempts are not concealed as passing application checks.','']
lines += ['An initial concurrent timeline browser run timed out waiting for a native map pick. The unchanged suite passed all three scenarios when rerun alone. The initial result is retained at regression/remediation-integration/initial-attempt.json; this timing sensitivity remains a validation limitation. New browser-harness selectors were also corrected for the existing Fit building / Reset view accessible name and CSS capitalization of the partial status. No application change or assertion suppression was used to bypass those browser attempts.', '']
(OUT/'TEST-RESULTS.md').write_text('\n'.join(lines),encoding='utf-8')
report_lines = [
    '# Stage 4 implementation report', '',
    '**Stage completed:** Stage 4 - Building-Wide Analysis, Comparison and Reporting.', '',
    'Implemented and validated for the authorized local-development scope. This is an implementation report for independent review, not independent acceptance or production approval. Stage 5 has not started.', '',
    '## Implementation completed', '',
    '- Integrated building-wide B/C/D comparisons and data-quality indicators into the existing floating/collapsible dashboard. The original Stage 3 comparison, map modes, compact summary and chart/map interactions remain available.',
    '- Added a reusable arithmetic adapter over authenticated Stage 2 outputs, with identity/version/unit/method checks, source membership validation, exclusive/shared conservation, separate floor identities, explicit exclusions and partial results.',
    '- Added cross-floor category/coverage selection through the existing App floor handler. Same-floor selections preserve room search, camera and Floor Above/Below state. Ordinary floor changes clear stale analytical selections.',
    '- Added native CSV and JSON downloads of the same records used by the comparison view, preserving precision, nulls, provisional status, source checksums, artifact/calculation versions, warnings and contribution references.', '',
    f"The validated aggregate is **{record('B')['value']:,.2f} m2 of mapped horizontal floor-level coverage**, including F0-F7, COMPLETE for this quantity and technically VERIFIED. It is not gross building area, net usable area, walkability, physical occupancy or 3D surface area. No owner-authoritative area metric is established.", '',
    '## Files created and modified', '',
    'The exact complete inventory, including every report, screenshot and machine-readable result, is in [FILES.md](FILES.md) and [FILES.json](FILES.json). The latter supplies current checksums. Only two preexisting application files changed:', '',
    '- `src/hooks/useSpatialAnalysis.js` - authenticated all-floor inputs, aggregation state and pending floor-scoped comparison selection.',
    '- `src/components/SpatialAnalysisDashboard.jsx` - integrated building section and source-verification-aware combined-floor message.', '',
    'New implementation files:', '',
    '- `src/spaceAnalytics/buildingAnalysis.js`',
    '- `src/spaceAnalytics/buildingSource.js`',
    '- `src/spaceAnalytics/analysisExports.js`',
    '- `src/components/BuildingAnalysisPanel.jsx`',
    '- `src/components/BuildingAnalysisPanel.css`', '',
    'New tests/fixtures and review scripts:', '',
    '- `src/spaceAnalytics/buildingAnalysis.test.js`',
    '- `src/spaceAnalytics/analysisExports.test.js`',
    '- `src/spaceAnalytics/__fixtures__/buildingAnalysisFixture.js`',
    '- `src/components/BuildingAnalysisPanel.test.jsx`',
    '- `review/spatial-analysis-stage4-baseline.cjs`',
    '- `review/spatial-analysis-stage4-browser.cjs`',
    '- `review/spatial-analysis-stage4-regression.cjs`',
    '- `docs/spatial-analysis-phase1/stage-4/verify.py`', '',
    '## Validation and regression status', '',
    f"The actual full suite reports **{current['numPassedTests']} passed, 18 existing failures, 0 skipped and 0 todo**, exit 1. All 434 accepted Stage 3 assertion statuses and all 18 failure messages are preserved; all {len(new_tests)} new assertions pass. The suite is not entirely green. The six F6 synchronization, one relationship, two color and nine routing-anchor failures remain visible.", '',
    f"Browser validation records **{sum(r['passed_scenarios'] for r in browser.values())} successful scenarios**: the accepted 57 Stage 3 cases plus the new Stage 4 cases. All final runs report zero uncaught page errors. New checks cover native downloads, full/partial totals, eight floor selections, category membership, camera/room/correspondence preservation, stale selection clearing, live two-floor routing, source mismatch/retry, dark theme, keyboard focus and touch layouts at 320x568, 390x844, 768x1024, 1024x768, 1440x1000 and 844x390. Desktop and mobile screenshots were visually inspected.", '',
    f"Production build: exit 0, {build['completion']}, with existing Vite CJS deprecation and large-chunk warnings. Production activation remains false; compiled JavaScript has neither the analytical launcher marker nor the artifact-fetch URL, and the analytical artifact is not copied to dist.", '',
    'Commands executed:', '',
    '- `node review/spatial-analysis-stage4-baseline.cjs`',
    '- `npm test -- --run src/spaceAnalytics/buildingAnalysis.test.js src/spaceAnalytics/analysisExports.test.js src/components/BuildingAnalysisPanel.test.jsx --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4/focused-tests.json`',
    '- `npm test -- --run --silent --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-4/full-tests.json`',
    '- `node review/spatial-analysis-server.cjs` (local QA server)',
    '- `node review/spatial-analysis-stage4-browser.cjs` (installed Playwright module supplied through PLAYWRIGHT_MODULE)',
    '- `node review/spatial-analysis-stage4-regression.cjs <browser|integration|remediation|remediation-integration>`',
    '- `npm run build`',
    '- `python docs/spatial-analysis-phase1/stage-4/verify.py`', '',
    'Initial failed attempts and the final regression comparison are disclosed in TEST-RESULTS.md. The initial full result is retained. A browser-harness selector was corrected to the existing map control accessible name, and native downloads are read through Playwright streams to avoid a temporary Windows file lock. No existing test was edited or suppressed.', '',
    '## Deliverables and evidence', '',
    '- [Architecture and calculation contracts](ARCHITECTURE.md)',
    '- [F0-F7 metric matrix, totals and category comparisons](ANALYTICAL-RESULTS.md)',
    '- [CSV/JSON schema and provenance](EXPORT-SCHEMA.md)',
    '- Native export examples: [JSON](browser-export.json), [CSV](browser-export.csv), [partial-source JSON](partial-export.json)',
    '- [Test and browser results](TEST-RESULTS.md), [full test output](full-tests.json), [browser integration evidence](browser-validation.json)',
    '- [Build validation](build-validation.json), [build log](build.log)',
    '- [Integrity and regression comparison](integrity-and-regression.json), [baseline source verification](baseline-verification.json)',
    '- [Known-failure dependency assessment](BASELINE-DEPENDENCIES.md), original specification/authorization copies and pre-stage snapshot.', '',
    '## Data limitations and remaining risks', '',
    'A/E/F remain UNAVAILABLE for every floor. C/D stay PROVISIONAL; category unions overlap, while the separate exclusive/shared allocation conserves semantic coverage. Unknown and mixed allocations are not redistributed. Historical F0 uncovered area is not reused. F0 source adoption and F1-F7 owner archive binding remain unresolved. Access classifications establish neither accessibility nor physical obstruction.', '',
    'The legacy migration/relationship failures are isolated from the saved B/C/D arithmetic; this does not resolve or dismiss them. No source geometry, owner decision, Stage 2 engine/methodology/artifact, production pointer, existing test, routing engine, package/deployment configuration or protected evidence was changed. All 1,108 other snapshotted existing repository files and all 2,903 Git files retain their checksums. Branch and HEAD remain unchanged.', '',
    'Highlights show source polygons, not newly clipped exclusive/shared regions. Browser evidence is Chrome/SwiftShader with touch emulation, not a manual assistive-technology or cross-device certification. The source artifact and verification work have not received a new performance benchmark; large build chunks remain. Source checks describe the bytes verified for the current load/retry, not continuous filesystem monitoring.', '',
    '## Next stage: proposed work only', '',
    'After separate explicit authorization, Stage 5 can broaden browser/device and assistive-technology testing, assess performance/export ergonomics, review the baseline failures and unresolved source/owner dependencies, and perform final integration review. Any source, geometry, engine or owner-authority correction requires its own approved scope. No Stage 5 work, production activation, merge, push or deployment was performed. Stop for independent review.', ''
]
(OUT/'REPORT.md').write_text('\n'.join(report_lines),encoding='utf-8')

paths=sorted(git('ls-files','--cached','--others','--exclude-standard').splitlines())
created=sorted(set(paths)-set(before['files']))
for name in ['FILES.json','FILES.md']:
    p=PREFIX+'/'+name
    if p not in created:created.append(p)
created.sort()
file_lines=['# Exact Stage 4 file inventory','','## Modified existing files','']+['- '+p for p in changed]+['','## Created files','']+['- '+p for p in created]+['','Generated ignored dist/cache outputs are not source changes. No package, protected evidence, preexisting test, Git or deployment configuration was changed.','']
(OUT/'FILES.md').write_text('\n'.join(file_lines),encoding='utf-8')
save('FILES.json',{'comparison':PREFIX+'/pre-stage4.json','modified':changed,'created':created,
    'sha256':{p:sha(p) for p in sorted(changed+created) if p!=PREFIX+'/FILES.json'},
    'note':'FILES.json excludes its own checksum. dist and dependency caches are ignored generated output.'})
print(json.dumps({'preserved_existing_files':len(before['files'])-len(changed),'modified':changed,'created':len(created),
    'passed':current['numPassedTests'],'baseline_failures':len(failures),'new_failures':0,'browser_scenarios':sum(r['passed_scenarios'] for r in browser.values()),'build_exit_code':0}))
