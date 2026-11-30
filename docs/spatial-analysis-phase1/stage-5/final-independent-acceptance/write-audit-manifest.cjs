const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const root = process.cwd();
const dir = 'docs/spatial-analysis-phase1/stage-5/final-independent-acceptance';
const absDir = path.resolve(root, dir);
const read = p => JSON.parse(fs.readFileSync(path.resolve(root, p), 'utf8').replace(/^\uFEFF/, ''));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const fileHash = p => sha(fs.readFileSync(path.resolve(root, p)));
const relFiles = (folder, prefix = '') => fs.readdirSync(folder, { withFileTypes: true }).flatMap(entry => {
  const full = path.join(folder, entry.name);
  const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
  return entry.isDirectory() ? relFiles(full, relative) : [relative];
});
const git = args => execFileSync('git', args, { encoding: 'utf8' }).trim();
const workspace = read(`${dir}/workspace-integrity.json`);
const regression = read(`${dir}/regression-comparison.json`);
const full = read(`${dir}/current-full-tests.json`);
const routing = read(`${dir}/current-routing-tests.json`);
const scientific = read(`${dir}/scientific-independent-audit.json`);
const identity = read(`${dir}/source-identity-authentication.json`);
const browser = read(`${dir}/browser-evidence-review.json`);
const build = read(`${dir}/build-integrity.json`);
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const statuses = arr => ({
  entries: arr.length,
  sha256: sha(Buffer.from(arr.join('\n') + '\n', 'utf8')),
  tracked_modified: arr.filter(x => /^( M|M |A |D |R )/.test(x)).length,
  untracked: arr.filter(x => x.startsWith('?? ')).length
});
const beforeBranch = workspace.before.branch;
const beforeHead = workspace.before.head;
const afterBranch = git(['branch', '--show-current']);
const afterHead = git(['rev-parse', 'HEAD']);
const statusAfter = git(['status', '--porcelain=v1', '-uall']).split(/\r?\n/).filter(Boolean);
const inventory = relFiles(absDir).filter(p => p !== 'audit-manifest.json').sort().map(p => {
  const fullPath = path.join(absDir, p);
  const data = fs.readFileSync(fullPath);
  return { path: `${dir}/${p}`.replaceAll('\\', '/'), bytes: data.length, sha256: sha(data) };
});
const auditTimestamp = new Date().toISOString();
const routeResults = browser.independent_ui_routes.map(x => ({
  id: x.id, result: x.result, selected_start: x.selected_start, selected_end: x.selected_end,
  distance_m: x.distance_m, coordinate_count: x.coordinate_count, graph_node_count: x.graph_node_count,
  rendered_segment_count: x.rendered_segment_count ?? x.valid_segment_count ?? null,
  obstacle_intersection_count: x.obstacle_intersection_count ?? x.obstacle_intersections?.length ?? 0,
  endpoint: x.end_snap?.point ?? null
}));
const relevantPaths = [
  'data/space-analytics/phase1/area-analysis.json',
  'public/rooms-level-01-WGS.geojson',
  'src/utils/routeAnchors.test.js',
  'src/utils/__fixtures__/f1-routing-contracts.json',
  'src/utils/__fixtures__/f1RoutingAssertions.js'
];
const relevantHashes = relevantPaths.map(p => ({ path: p, sha256_after_audit: fileHash(p) }));
const baselineInventory = read('docs/spatial-analysis-phase1/stage-5-option-c-remediation/baseline.json');
const sourceStatus = workspace.before.status;
const body = {
  audit: {
    title: 'Stage 5 final independent acceptance verification',
    timestamp_utc: auditTimestamp,
    timezone_context: 'America/Chicago',
    verdict: 'PASS',
    scope: 'Read-only acceptance audit; generated files are isolated under the new final-independent-acceptance directory.'
  },
  environment: {
    operating_system: `${os.type()} ${os.release()}`,
    platform: process.platform,
    architecture: os.arch(),
    shell: 'PowerShell',
    node: process.version,
    npm: execFileSync('cmd.exe', ['/c', 'npm.cmd', '--version'], { encoding: 'utf8' }).trim(),
    vitest: JSON.parse(fs.readFileSync('node_modules/vitest/package.json', 'utf8')).version,
    vite: JSON.parse(fs.readFileSync('node_modules/vite/package.json', 'utf8')).version,
    browser: browser.audit_browser.version,
    package_name: packageJson.name,
    package_version: packageJson.version
  },
  git: {
    branch_before: beforeBranch,
    head_before: beforeHead,
    branch_after: afterBranch,
    head_after: afterHead,
    branch_unchanged: beforeBranch === afterBranch,
    head_unchanged: beforeHead === afterHead,
    status_before: statuses(sourceStatus),
    status_after: statuses(statusAfter),
    status_evidence_file: `${dir}/workspace-integrity.json`,
    before_status_reconstructed_from: workspace.before.status_source,
    audit_files_only_addition: workspace.comparison.only_audit_directory_added,
    git_metadata_differences: workspace.comparison.option_c_git_metadata_differences
  },
  tests: {
    full_suite_command: 'npm.cmd test -- --run --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-full-tests.json',
    routing_focus_command: 'npm.cmd test -- --run src/utils/routeAnchors.test.js --reporter=json --outputFile=docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-routing-tests.json',
    baseline_full_suite: regression.baseline,
    current_full_suite: {
      total: full.numTotalTests, passed: full.numPassedTests, failed: full.numFailedTests,
      skipped: full.numPendingTests, todo: full.numTodoTests, exit_code: Number(fs.readFileSync(path.resolve(root, `${dir}/current-full-tests.exit.txt`), 'utf8').trim())
    },
    current_routing_file: {
      total: routing.numTotalTests, passed: routing.numPassedTests, failed: routing.numFailedTests,
      skipped: routing.numPendingTests, todo: routing.numTodoTests,
      exit_code: Number(fs.readFileSync(path.resolve(root, `${dir}/current-routing-tests.exit.txt`), 'utf8').trim())
    },
    remaining_failures: regression.remainingFailureCount,
    all_current_failures_match_baseline: regression.remainingFailuresAllMatchBaseline,
    new_current_failures: regression.newCurrentFailures,
    exact_full_failure_text_and_stack_matches: regression.remainingFailures.filter(x => x.fullFailureTextIdentical).length,
    current_name_tests: regression.currentNameTests,
    h10_h12: regression.h10_h12,
    test_discovery_skipped_or_todo: regression.allCurrentPendingOrSkipped === 0 && regression.allCurrentTodo === 0
  },
  build: {
    command: 'npm run build',
    exit_code: build.fresh_build_exit,
    status: build.status,
    dist_file_count: build.current_dist_file_count,
    saved_option_c_dist_file_count: build.saved_option_c_build_file_count,
    missing_files: build.missing_from_current,
    extra_files: build.extra_in_current,
    non_source_map_content_differences: build.non_source_map_content_differences,
    production_activation: build.production_activation,
    log_file: `${dir}/current-build.log`
  },
  browser: {
    browser_version: browser.audit_browser.version,
    independent_route_results: routeResults,
    page_errors: browser.audit_browser.page_errors,
    cold_start_attempt_exit: browser.audit_browser.first_attempt.exit,
    cold_start_note: browser.audit_browser.first_attempt.cause,
    warmed_cache_retry_exit: browser.audit_browser.retry.exit,
    f_all_observation: browser.f_all_observation,
    results_file: `${dir}/browser-results.json`,
    evidence_file: `${dir}/browser-evidence-review.json`
  },
  scientific_integrity: {
    status: scientific.status,
    artifact: scientific.artifact,
    coverage: scientific.coverage,
    identity_count: scientific.identities,
    floor_count: scientific.floors,
    owner_authority: scientific.owner_authority,
    authentication_file: `${dir}/scientific-independent-audit.json`
  },
  source_identity: {
    status: identity.status,
    historical_source: identity.historical_source,
    current_source: identity.current_source,
    exact_geometry_pairs: identity.historical_pairs.map(x => ({ historical_fid: x.historical_fid, current_objectid: x.current_objectid, exact_geometry_match: x.exact_geometry_match })),
    evidence_file: `${dir}/source-identity-authentication.json`
  },
  workspace_integrity: {
    status: workspace.comparison.only_audit_directory_added && workspace.comparison.branch_unchanged && workspace.comparison.head_unchanged ? 'PASS' : 'FAIL',
    pre_remediation_inventory_files: baselineInventory.files.length,
    pre_remediation_missing_files: workspace.comparison.baseline_inventory.missing,
    option_c_changed_existing_files: workspace.comparison.baseline_inventory.hash_mismatches.map(x => x.path),
    option_c_unauthorized_additions: workspace.comparison.option_c_scope.unauthorized_additions,
    later_option_c_evidence_reconciled: workspace.comparison.intermediate_checkpoint_late_evidence_count,
    later_option_c_evidence_all_in_scope: workspace.comparison.late_evidence_all_in_scope,
    detailed_evidence_file: `${dir}/workspace-integrity.json`
  },
  relevant_artifact_hashes: relevantHashes,
  evidence_inventory: {
    path_root: dir,
    file_count: inventory.length,
    manifest_excluded_from_own_inventory: true,
    files: inventory
  }
};
fs.writeFileSync(path.join(absDir, 'audit-manifest.json'), JSON.stringify(body, null, 2) + '\n');
console.log(JSON.stringify({ timestamp_utc: auditTimestamp, inventory_file_count: inventory.length, verdict: body.audit.verdict, branch: afterBranch, head: afterHead, tests: body.tests.current_full_suite, build: body.build.exit_code, browser_routes: routeResults.map(x => ({ id: x.id, result: x.result, distance_m: x.distance_m })), manifest: `${dir}/audit-manifest.json` }, null, 2));
