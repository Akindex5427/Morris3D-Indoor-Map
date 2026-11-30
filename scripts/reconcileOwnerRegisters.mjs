import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { FLOOR_POLYGON_MAP, ROOM_FLOORS } from '../src/utils/roomCatalog.js';
import { reconcileOwnerData, sha256 } from '../src/spaceAnalytics/ownerReconciliation.js';

const args = process.argv.slice(2);
if (args.some(arg => arg !== '--check')) throw new Error('Usage: node scripts/reconcile-owner-registers.cjs [--check]');
const check = args.includes('--check');
const inputs = ROOM_FLOORS.map(floor => {
  const source_dataset = FLOOR_POLYGON_MAP[floor];
  const register_path = `data/owner-verification/F${floor}_owner_verification_register.json`;
  let register_bytes, register_error;
  try { register_bytes = fs.readFileSync(register_path); } catch (error) { register_error = error.message; }
  return { floor, source_dataset, register_path, register_bytes, register_error, source_bytes: fs.readFileSync(`public${source_dataset}`) };
});
const result = reconcileOwnerData(inputs);
const implementationPaths = ['src/spaceAnalytics/classificationSchema.js', 'src/spaceAnalytics/ownerClassificationRules.js', 'src/spaceAnalytics/ownerReconciliation.js', 'scripts/reconcileOwnerRegisters.mjs', 'scripts/reconcile-owner-registers.cjs'];
result.implementation_sha256 = Object.fromEntries(implementationPaths.map(path => [path, sha256(fs.readFileSync(path))]));

const requestedSupport = ['F0_reconstruction_evidence_report.md', 'F0_area_audit_summary.json', 'F0_area_reconciliation_report.md', 'F0_structural_inventory_and_walkability_report.md', 'F0-F7_Verification_Rulebook.md'];
const trackedFiles = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const supportingPaths = [
  'docs/space-analytics-stage-2b-f0/SUPERSESSION.md',
  'docs/space-analytics-stage-2b-f0/LATEST-REFRESH.md',
  'docs/space-analytics-stage-2b-f0/inventory-refresh/F0-ID-CROSSWALK.csv',
  'docs/space-analytics-stage-2b-f0/unclassified-residual-audit-2026-10-29/README.md',
  'docs/space-analytics-stage-2b-f0/unclassified-residual-audit-2026-10-29/FOOTPRINT-VERIFICATION.json',
];
result.supporting_evidence = supportingPaths.map(path => ({ path, sha256: sha256(fs.readFileSync(path)), authority: 'historical_support_only_not_imported_as_new_owner_approval' }));
for (const name of requestedSupport) {
  const paths = trackedFiles.filter(path => path.split('/').at(-1) === name);
  if (!paths.length) result.issues.push({ issue_id: `SUPPORT-${name}`, floor: 0, code: 'missing_supporting_document', message: `${name} is referenced by the reconstructed register but is absent from the tracked checkout (also checked locally during audit).` });
  else result.supporting_evidence.push(...paths.map(path => ({ path, sha256: sha256(fs.readFileSync(path)), authority: 'support_only' })));
}
result.issues.push({ issue_id: 'F0-HISTORICAL-CONFLICT', floor: 0, code: 'contradictory_historical_evidence',
  message: 'The reconstructed register describes historical FID 96 as a door. LATEST-REFRESH.md records deletion of preceding FID 96 / FID_ 105 and reuse of FID 96 by a different retained Structure / FID_ 106. No same-ID transfer is approved. The October audit also withholds residual allocation; the November model rule is conditional on source reconciliation and does not approve a measurement.' });

// Hash only protected project inputs; never read environment secrets into artifacts.
const protectedPaths = trackedFiles.filter(path => path.startsWith('public/') || path.startsWith('routing/') || path.startsWith('data/owner-verification/') || path === 'data/space-analytics/current.json' ||
  /^src\/(App\.|components\/|hooks\/|layers\/|utils\/|workers\/)/.test(path) || /(^|\/)netlify(?:\.toml|\/)/i.test(path));
const protection = { branch: 'feature/spatial-analysis-phase1', baseline_commit: '6e68f42de4ec8f1ec02316af25d6478d68e309b6', production_activation: JSON.parse(fs.readFileSync('data/space-analytics/current.json', 'utf8')).production_activation,
  files: Object.fromEntries(protectedPaths.map(path => [path, sha256(fs.readFileSync(path))])) };
const summary = { schema_version: result.schema_version, importer_version: result.importer_version, input_version: result.input_version, implementation_sha256: result.implementation_sha256,
  methodology: result.methodology, floors: result.floors, totals: { source_features: result.features.length, owner_decisions: result.decisions.length, assertions: result.assertions.length, issues: result.issues.length },
  production_activation: false, geometry_analysis_performed: false };
const issueRegister = { input_version: result.input_version, policy: 'Issues are retained, not silently resolved. Counts are records, not areas.', issues: result.issues };
const reportRows = result.floors.map(floor => `| F${floor.floor} | ${floor.source_features ?? 'invalid'} | ${floor.owner_decisions ?? 'invalid'} | ${floor.features_covered_by_confirmed_decisions ?? 0} | ${floor.features_with_version_verified_confirmed_binding ?? 0} | ${floor.unmatched_decisions ?? 0} | ${floor.ambiguous_decisions ?? 0} | ${floor.pending_identity_decisions ?? 0} | ${floor.unresolved_classifications ?? 'invalid'} |`).join('\n');
const markdown = `# Stage 1 reconciliation results\n\nGenerated by \`node scripts/reconcile-owner-registers.cjs\`. Input version: \`${result.input_version}\`. No area calculations or production activation.\n\n| Floor | Source features | Owner decisions | Confirmed decision coverage* | Version-verified coverage | Unmatched decisions | Ambiguous decisions | Pending identity decisions | Incomplete classifications** |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |\n${reportRows}\n\n*Coverage counts unique features linked to a confirmed whole-feature decision using source dataset, floor, ID and name. Unpinned source versions remain provisional; this is not verified classification coverage. Decision and feature counts are not interchangeable.\n\n**At least one independent dimension remains unknown. This does not mean every feature has unknown function. See unresolved_by_dimension in the JSON report. Unmatched means no source candidate; pending also includes identifier-only, name mismatch, name-only group and stale-source cases. Policy-only decisions are counted separately.\n\nAll current files lack a CRS member. F0's register checksum differs; F1–F7 supply no source checksums. No register provides reference geometry fingerprints, so zero geometry mismatches means no comparison was possible. The full ledger preserves raw decisions, source labels, independent dimensional claims, source hashes and catalog keys.\n\nF0-P01 remains an owner-reconfirmed, conditional mapped-model rule. The register's historical area values are retained only inside raw register metadata; they are not current analytical results.\n`;
const outputs = {
  'data/space-analytics/phase1/owner-reconciliation.json': JSON.stringify(result, null, 2) + '\n',
  'docs/spatial-analysis-phase1/stage-1/reconciliation-report.json': JSON.stringify(summary, null, 2) + '\n',
  'docs/spatial-analysis-phase1/stage-1/unresolved-issues.json': JSON.stringify(issueRegister, null, 2) + '\n',
  'docs/spatial-analysis-phase1/stage-1/protected-inputs.json': JSON.stringify(protection, null, 2) + '\n',
  'docs/spatial-analysis-phase1/stage-1/RECONCILIATION.md': markdown,
};
for (const [path, content] of Object.entries(outputs)) {
  if (check) {
    if (!fs.existsSync(path) || fs.readFileSync(path, 'utf8') !== content) throw new Error(`Stale or missing generated artifact: ${path}`);
  } else {
    fs.mkdirSync(path.slice(0, path.lastIndexOf('/')), { recursive: true });
    fs.writeFileSync(path, content);
  }
}
console.log(JSON.stringify({ mode: check ? 'checked' : 'generated', ...summary.totals, floors: summary.floors.map(({ floor, source_features, owner_decisions, features_covered_by_confirmed_decisions }) => ({ floor, source_features, owner_decisions, features_covered_by_confirmed_decisions })) }, null, 2));
if (result.floors.length !== 8 || result.floors.some(floor => floor.import_status !== 'reconciled_with_review_items')) process.exitCode = 1;
