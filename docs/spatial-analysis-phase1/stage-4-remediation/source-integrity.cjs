// Read-only checks of accepted inputs. Writes Stage 4 evidence only; never recalculates areas.
const fs = require('node:fs');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const out = 'docs/spatial-analysis-phase1/stage-4-remediation';
const read = path => JSON.parse(fs.readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const sha = path => hash(fs.readFileSync(path));
const canonical = value => JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
const branch = execFileSync('git', ['branch', '--show-current'], { encoding:'utf8', env:{...process.env,GIT_OPTIONAL_LOCKS:'0'} }).trim();
assert.equal(branch, 'feature/spatial-analysis-phase1');
const manifest = read('docs/spatial-analysis-phase1/stage-2/source-provenance.json');
const validation = read('docs/spatial-analysis-phase1/stage-2/validation.json');
for (const [path, expected] of Object.entries(validation.generated_artifact_sha256)) assert.equal(sha(path), expected, path);
for (const group of ['implementation_sha256','supporting_evidence_sha256'])
  for (const [path, expected] of Object.entries(manifest[group])) assert.equal(sha(path), expected, path);
assert.equal(sha('package.json'), manifest.package_sha256);
assert.equal(sha('data/space-analytics/phase1/owner-reconciliation.json'), manifest.reconciliation_sha256);
const {calculation_version, ...versionInputs} = manifest;
assert.equal(calculation_version, `${manifest.engine_version}:sha256:${hash(canonical(versionInputs))}`);
const artifact = read('data/space-analytics/phase1/area-analysis.json');
assert.deepEqual(artifact.manifest, manifest);
assert.equal(artifact.production_activation, false);
assert.equal(read('data/space-analytics/current.json').production_activation, false);
const floors = artifact.floors.map(result => {
  const source = manifest.sources.find(s => s.floor === result.floor);
  assert.equal(sha('public'+source.source_dataset), source.source_sha256);
  assert.equal(sha(source.register_path), source.register_sha256);
  assert.equal(result.provenance.source_sha256, source.source_sha256);
  const data = read('public'+source.source_dataset);
  assert.equal(data.features.length, result.features.length);
  assert.equal(new Set(result.features.map(row => row.feature_id)).size, result.features.length);
  for (const [index,row] of result.features.entries()) {
    assert.equal(row.source_row,index);
    assert.equal(row.source_sha256,source.source_sha256);
    assert.equal(hash(canonical(data.features[index].geometry)),row.geometry_fingerprint);
  }
  assert.deepEqual(Object.fromEntries(['A','B','C','D','E','F'].map(k=>[k,result.metrics[k].status])),
    {A:'UNAVAILABLE',B:'VERIFIED',C:'PROVISIONAL',D:'PROVISIONAL',E:'UNAVAILABLE',F:'UNAVAILABLE'});
  return {floor:result.floor,source_dataset:source.source_dataset,source_sha256:source.source_sha256,
    geometry_fingerprints_verified:result.features.length,metric_statuses_verified:true};
});
const accepted = read('docs/spatial-analysis-phase1/stage-3-remediation/full-tests.json');
assert.equal(accepted.numPassedTests,416); assert.equal(accepted.numFailedTests,18);
assert.equal(accepted.numPendingTests,0); assert.equal(accepted.numTodoTests,0);
const browser = ['browser-validation','integration-validation','remediation-browser','remediation-integration']
  .map(name=>read(`docs/spatial-analysis-phase1/stage-3-remediation/${name}.json`));
assert.equal(browser.reduce((n,r)=>n+r.results.length,0),57);
assert(browser.every(r=>r.errors.length===0 && r.results.every(t=>t.status!=='failed')));
assert.equal(read('docs/spatial-analysis-phase1/stage-3-remediation/build-validation.json').exit_code,0);
const report = {branch,stage2_artifact_sha256:sha('data/space-analytics/phase1/area-analysis.json'),
  stage2_manifest_sha256:sha('docs/spatial-analysis-phase1/stage-2/source-provenance.json'),
  calculation_version,stage2_manifest_and_protected_inputs_verified:true,floors,
  stage3_baseline:{passed:416,failed:18,skipped:0,browser_scenarios:57,build_exit_code:0},
  source_geometry_and_area_recalculation:false,production_activation:false};
fs.writeFileSync(`${out}/baseline-verification.json`,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
