import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { bindAreaSource, analyzeAreaFloor, AREA_ENGINE_VERSION } from '../src/spaceAnalytics/areaEngine';
import { AREA_METHOD } from '../src/spaceAnalytics/areaGeometry';

const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const read = path => JSON.parse(fs.readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
const canonical = value => JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
const args = process.argv.slice(2);
if (args.some(arg => arg !== '--check')) throw new Error('Usage: node scripts/analyze-area-engine.cjs [--check]');
const check = args.includes('--check');
const docs = 'docs/spatial-analysis-phase1/stage-2';
const ledgerPath = 'data/space-analytics/phase1/owner-reconciliation.json';
const ledger = read(ledgerPath);
const protectedInputs = read('docs/spatial-analysis-phase1/stage-1/protected-inputs.json');
const before = read(`${docs}/pre-stage2-inputs.json`);
for (const [path, expected] of Object.entries(before.files)) {
  if (path !== 'package.json' && hash(fs.readFileSync(path)) !== expected) throw new Error(`Preexisting file changed: ${path}`);
}
for (const [path, expected] of Object.entries(protectedInputs.files)) if (hash(fs.readFileSync(path)) !== expected) throw new Error(`Protected file changed: ${path}`);
if (read('data/space-analytics/current.json').production_activation !== false) throw new Error('Production activation must remain false');
const historyPath = 'docs/space-analytics-stage-2b-f0/F0-LATEST-INVENTORY.json';
const priorPath = 'docs/space-analytics-stage-2b-f0/history/preceding-9be596896c68/F0-AUTHORITATIVE-SNAPSHOT.geojson';
const footprintPath = 'docs/space-analytics-stage-2b-f0/unclassified-residual-audit-2026-10-29/FOOTPRINT-VERIFICATION.json';
const supportPaths = [historyPath, priorPath, footprintPath,
  'docs/spatial-analysis-phase1/stage-1-review/source-review.json', 'docs/spatial-analysis-phase1/stage-1-review/READINESS.md'];
const readinessEvidence = read('docs/spatial-analysis-phase1/stage-1-review/source-review.json');
const implementationPaths = ['src/spaceAnalytics/areaGeometry.js', 'src/spaceAnalytics/areaAllocation.js', 'src/spaceAnalytics/areaEngine.js',
  'scripts/analyze-area-engine.cjs', 'scripts/analyzeAreaEngine.mjs'];
const versions = Object.fromEntries(['proj4', 'mgrs', 'wkt-parser', 'jsts', 'polyclip-ts', 'bignumber.js', 'splaytree-ts'].map(name => [name, read(`node_modules/${name}/package.json`).version]));
const manifest = { engine_version: AREA_ENGINE_VERSION, methodology: AREA_METHOD,
  reconciliation_sha256: hash(fs.readFileSync(ledgerPath)), reconciliation_input_version: ledger.input_version,
  implementation_sha256: Object.fromEntries(implementationPaths.map(path => [path, hash(fs.readFileSync(path))])),
  supporting_evidence_sha256: Object.fromEntries(supportPaths.map(path => [path, hash(fs.readFileSync(path))])),
  package_sha256: hash(fs.readFileSync('package.json')), installed_versions: versions,
  protected_file_count: Object.keys(protectedInputs.files).length, protected_files_unchanged: true,
  production_activation: false, sources: ledger.sources.map(source => ({ floor: source.floor, source_dataset: source.source_dataset,
    source_sha256: source.source_sha256, register_path: source.register_path, register_sha256: source.register_sha256,
    expected_owner_source_sha256: source.expected_source_sha256, owner_source_status: source.source_version_status })) };
manifest.calculation_version = `${AREA_ENGINE_VERSION}:sha256:${hash(canonical(manifest))}`;

async function main() {
  const floors = [];
  for (const source of ledger.sources) {
    const input = await bindAreaSource({ bytes: fs.readFileSync(`public${source.source_dataset}`), ledger, floor: source.floor });
    const options = { calculationVersion: manifest.calculation_version };
    if (source.floor === 0) {
      const history = read(historyPath), previous = read(priorPath), footprint = read(footprintPath);
      const priorByGeometry = new Map();
      for (const feature of previous.features) {
        const key = canonical(feature.geometry);
        priorByGeometry.set(key, [...(priorByGeometry.get(key) || []), feature]);
      }
      options.historicalMeanings = {};
      for (const binding of input.bindings) {
        const feature = input.data.features[binding.source_row];
        const prior = priorByGeometry.get(canonical(feature.geometry));
        const record = history.find(row => row.feature_id === binding.catalog_key);
        if (prior?.length !== 1 || !record || record.source_sha256 !== source.source_sha256
          || record.source_attributes.FID_ !== feature.properties.FID_) throw new Error('Historical F0 identity evidence changed');
        options.historicalMeanings[binding.feature_id] = { reconciliation_status: record.reconciliation_status,
          meaning: record.owner_statement ?? null, reason: record.reason, current_fid: feature.properties.FID,
          predecessor_fid: prior[0].properties.FID, secondary_fid: feature.properties.FID_,
          geometry_fingerprint: binding.geometry_fingerprint, evidence_path: historyPath,
          evidence_sha256: manifest.supporting_evidence_sha256[historyPath],
          authority: 'Retained historical meaning; not a newly verified reconstructed-register classification' };
      }
      const matches = input.bindings.filter(binding => hash(JSON.stringify(input.data.features[binding.source_row].geometry)) === footprint.current_raw_geometry_sha256);
      if (matches.length !== 1 || footprint.source_hashes['public/rooms-basement-WGS.geojson'] !== source.source_sha256) throw new Error('F0 footprint geometry evidence changed');
      options.footprintCandidateIds = matches.map(binding => binding.feature_id);
      // Historical meaning is retained, while current complete-boundary adoption
      // and F0-P01 application remain separate outstanding evidence decisions.
      options.footprintEvidence = { source_sha256: source.source_sha256, feature_ids: options.footprintCandidateIds,
        complete_boundary_verified: false, owner_authoritative: false,
        evidence_refs: [{ path: footprintPath, sha256: manifest.supporting_evidence_sha256[footprintPath] }],
        reason: 'Historical footprint identity supported; current boundary completeness/applicability requires review' };
    }
    console.log(`Analyzing F${source.floor} (${input.bindings.length} source features)...`);
    const result = analyzeAreaFloor(input, options);
    result.issues = result.issues.map(issue => ({ ...issue }));
    // Preserve the original Stage 1 record verbatim, adding the later review
    // disposition instead of continuing to present superseded findings as open.
    for (const issue of result.issues) {
      if (issue.code === 'source_crs_not_declared' && result.coordinate_validation.status === 'VERIFIED') {
        issue.stage2_review = { disposition: 'RESOLVED_TECHNICAL',
          reason: 'CRS84 interpretation validated for this source. Missing crs is not an invalidity; source survey accuracy remains uncertified.' };
      }
      if (issue.code === 'missing_supporting_document') {
        const filename = issue.issue_id.replace(/^SUPPORT-/, '');
        const located = readinessEvidence.supporting_files.find(file => file.path.replaceAll('\\', '/').endsWith(`/${filename}`));
        if (located) issue.stage2_review = { disposition: 'LOCATED_IN_STAGE1_REVIEW', evidence: located,
          reason: 'External supporting file was located and hashed in the binding Stage 1 readiness review. This does not recover the missing owner source archive or establish current applicability.' };
      }
    }
    result.quality.inherited_stage1_issue_count = input.stage1_issues.length;
    result.quality.reviewed_inherited_issue_count = result.issues.filter(issue => issue.stage2_review).length;
    result.quality.unresolved_stage1_records = input.stage1_issues.length - result.quality.reviewed_inherited_issue_count;
    if (source.floor === 4) result.issues.push({ code: 'F4_DESK_SCOPE_CONFLICT', floor: 4,
      message: 'Historical Help Desk 7 counter claim and F4-002 whole-zone interpretation require scope reconciliation before obstruction allocation.',
      evidence: 'docs/spatial-analysis-phase1/stage-1-review/source-review.json#/f4_counter_scope_review' });
    floors.push(result);
    console.log(JSON.stringify({ floor: result.floor, ...result.quality, mapped_coverage_m2: result.metrics.B.value }));
  }
  const analysis = { schema_version: 'morris-area-analysis/v1', stage: 2, production_activation: false, manifest, floors };
  const geometry = { calculation_version: manifest.calculation_version, methodology: AREA_METHOD,
    floors: floors.map(floor => ({ floor: floor.floor, provenance: floor.provenance, coordinate_validation: floor.coordinate_validation,
      quality: floor.quality, footprint_validation: floor.footprint_validation,
      operation_audit: floor.operation_audit,
      rejected_features: floor.features.filter(f => f.geometry_status !== 'VERIFIED'),
      winding_warning_features: floor.features.filter(f => f.validation_warnings.length).map(f => ({ feature_id: f.feature_id, warnings: f.validation_warnings })) })) };
  const matrix = { calculation_version: manifest.calculation_version, floors: floors.map(f => ({ floor: f.floor, source_version: f.provenance.source_sha256,
    metrics: Object.fromEntries(['A', 'B', 'C', 'D', 'E', 'F', ...(f.floor === 0 ? ['F0_model'] : [])].map(key => [key, {
      status: f.metrics[key].status, calculation_status: f.metrics[key].calculation_status, owner_authoritative: f.metrics[key].owner_authoritative,
      value: f.metrics[key].value, reasons: f.metrics[key].reasons, ...(f.metrics[key].categories ? { categories: f.metrics[key].categories.length, category_union_m2: f.metrics[key].union_area_m2 } : {}) }])),
    G: f.quality })) };
  const issues = { calculation_version: manifest.calculation_version, floors: floors.map(f => ({ floor: f.floor,
    issues: f.issues, unavailable_metrics: Object.fromEntries(Object.entries(f.metrics).filter(([, m]) => ['UNAVAILABLE', 'INVALID'].includes(m.status)).map(([key, m]) => [key, m.reasons])),
    out_of_candidate_footprint: f.footprint_validation.outside_features })) };
  const table = floors.map(f => `| F${f.floor} | ${f.quality.geometry_valid_count}/${f.quality.source_feature_count} | ${f.metrics.A.status} | ${f.metrics.B.status}: ${f.metrics.B.value?.toFixed(2) ?? 'null'} | ${f.metrics.C.status} | ${f.metrics.D.status} | ${f.metrics.E.status} | ${f.metrics.F.status} | None |`).join('\n');
  const markdown = `# Stage 2 metric availability\n\nCalculated from exact current source bytes; horizontal projected grid square metres. VERIFIED technical measurement never implies owner-authoritative classification. No dashboard or production activation.\n\n| Floor | Valid geometry | A Gross | B Mapped coverage (m²) | C Function | D Access | E Obstruction | F Net usable | Owner-authoritative area metrics |\n| --- | ---: | --- | ---: | --- | --- | --- | --- | --- |\n${table}\n\nC/D are non-additive category collections, with separate exclusive and ambiguous-shared allocations. Their numerical calculations are VERIFIED; classifications remain PROVISIONAL, including explicit unknown categories. No complete building total is calculated. Candidate-boundary measurements are diagnostics, not gross area. F0-P01 model-uncovered area is UNAVAILABLE: current-source adoption and a verified complete footprint are missing. No historical area is reused. See metric-availability.json and the full area-analysis.json for reasons, membership, source versions and owner-authority flags.\n`;
  const outputs = {
    'data/space-analytics/phase1/area-analysis.json': JSON.stringify(analysis, null, 2) + '\n',
    [`${docs}/source-provenance.json`]: JSON.stringify(manifest, null, 2) + '\n',
    [`${docs}/geometry-validation.json`]: JSON.stringify(geometry, null, 2) + '\n',
    [`${docs}/metric-availability.json`]: JSON.stringify(matrix, null, 2) + '\n',
    [`${docs}/unresolved-issues.json`]: JSON.stringify(issues, null, 2) + '\n',
    [`${docs}/METRIC-AVAILABILITY.md`]: markdown,
  };
  for (const [path, content] of Object.entries(outputs)) {
    if (check) { if (!fs.existsSync(path) || fs.readFileSync(path, 'utf8') !== content) throw new Error(`Stale Stage 2 artifact: ${path}`); }
    else { fs.mkdirSync(path.slice(0, path.lastIndexOf('/')), { recursive: true }); fs.writeFileSync(path, content); }
  }
  console.log(`${check ? 'Checked' : 'Generated'} Stage 2 outputs. Protected inputs unchanged.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
