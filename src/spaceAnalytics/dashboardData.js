import expectedManifest from '../../docs/spatial-analysis-phase1/stage-2/source-provenance.json';
import stage2Validation from '../../docs/spatial-analysis-phase1/stage-2/validation.json';
import { FLOOR_POLYGON_MAP } from '../utils/roomCatalog';
import { footprintSignature, correspondenceFloor } from '../utils/roomCorrespondenceIdentity';

export const DASHBOARD_CONTRACT = Object.freeze({
  artifactSha256: stage2Validation.generated_artifact_sha256['data/space-analytics/phase1/area-analysis.json'],
  calculationVersion: expectedManifest.calculation_version,
  manifest: expectedManifest,
});
export const canonicalGeometry = value => JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
export async function digestBytes(bytes) {
  if (!globalThis.crypto?.subtle) throw new Error('A secure local connection is required to verify analytical data.');
  const hash = await globalThis.crypto.subtle.digest('SHA-256', typeof bytes === 'string' ? new TextEncoder().encode(bytes) : bytes);
  return Array.from(new Uint8Array(hash), value => value.toString(16).padStart(2, '0')).join('');
}
const parse = bytes => JSON.parse(new TextDecoder().decode(bytes).replace(/^\uFEFF/, ''));
export async function verifiedComparisonRow(result, bytes) {
  if (result.provenance.source_dataset !== FLOOR_POLYGON_MAP[result.floor]
    || await digestBytes(bytes) !== result.provenance.source_sha256) throw new Error(`F${result.floor} source checksum mismatch. Comparison value withheld.`);
  const metric = result.metrics.B;
  if (metric.status !== 'VERIFIED' || !Number.isFinite(metric.value) || metric.value < 0) throw new Error(`F${result.floor} mapped coverage is unavailable.`);
  return { floor: result.floor, state: 'ready', value: metric.value, status: metric.status,
    sourceSha256: result.provenance.source_sha256, calculationVersion: result.provenance.calculation_version };
}
export async function validateDashboardArtifact(bytes, contract = DASHBOARD_CONTRACT) {
  if (await digestBytes(bytes) !== contract.artifactSha256) throw new Error('Analytical artifact checksum mismatch. Results are withheld.');
  const analysis = parse(bytes);
  if (analysis.schema_version !== 'morris-area-analysis/v1' || analysis.stage !== 2 || analysis.production_activation !== false
    || analysis.manifest.calculation_version !== contract.calculationVersion
    || canonicalGeometry(analysis.manifest) !== canonicalGeometry(contract.manifest)
    || analysis.floors.length !== 8 || analysis.floors.some((floor, index) => floor.floor !== index
      || floor.provenance.calculation_version !== contract.calculationVersion
      || floor.provenance.source_sha256 !== contract.manifest.sources[index].source_sha256)) {
    throw new Error('Analytical calculation version mismatch. Reconcile the source and regenerate the reviewed artifacts.');
  }
  return analysis;
}

// Byte verification precedes catalog-key joins. Geometry fingerprints protect
// the bridge to the already loaded map catalog; no historical FID-only binding.
export async function bindDashboardFloor(analysis, floor, bytes, catalogData) {
  const result = analysis.floors.find(item => item.floor === floor);
  if (!result || result.provenance.source_dataset !== FLOOR_POLYGON_MAP[floor]) throw new Error('No analytical source for this floor.');
  if (await digestBytes(bytes) !== result.provenance.source_sha256) throw new Error(`F${floor} source checksum mismatch. Measurements and highlights are withheld.`);
  const data = parse(bytes);
  if (!catalogData || data.features.length !== result.features.length || catalogData.features.length !== data.features.length) {
    throw new Error('The map catalog and analytical source have different feature membership. Reload the floor before retrying.');
  }
  const byId = new Map(), byKey = new Map();
  await Promise.all(result.features.map(async row => {
    const source = data.features[row.source_row];
    const mapped = catalogData.features[row.source_row];
    const canonical = canonicalGeometry(source?.geometry);
    if (row.source_sha256 !== result.provenance.source_sha256
      || await digestBytes(canonical) !== row.geometry_fingerprint
      || canonicalGeometry(mapped?.geometry) !== canonical
      || mapped?.properties?.__roomSearchKey !== row.catalog_key) throw new Error('Map geometry identity mismatch. Analytical highlighting is withheld.');
    const entry = { row, feature: mapped, geometryKey: canonical, horizontalKey: footprintSignature(structuredClone(source.geometry)) };
    byId.set(row.feature_id, entry); byKey.set(row.catalog_key, entry);
  }));
  if (byId.size !== data.features.length || byKey.size !== data.features.length) throw new Error('Ambiguous analytical source identity.');
  return { floor, result, byId, byKey, catalogData, calculationVersion: analysis.manifest.calculation_version };
}

export function resolveDashboardFeature(bound, feature) {
  if (!bound || !feature?.geometry) return null;
  const pickedFloor = correspondenceFloor(feature);
  if (Number.isFinite(pickedFloor) && (pickedFloor === -1 ? 0 : pickedFloor) !== bound.floor) return null;
  const key = feature.properties?.__roomSearchKey;
  // A picked display object can be reused by a renderer. Do not trust the
  // identity utility's WeakMap cache for a potentially changed display object.
  const geometryKey = footprintSignature(structuredClone(feature.geometry));
  if (!geometryKey) return null;
  if (key) {
    const entry = bound.byKey.get(key);
    return entry?.horizontalKey === geometryKey ? entry.row.feature_id : null;
  }
  // Combined exports may have different IDs. Only an unambiguous exact XY
  // footprint within the verified active floor may bridge display identities.
  const candidates = [...bound.byId.values()].filter(entry => entry.horizontalKey === geometryKey);
  return candidates.length === 1 ? candidates[0].row.feature_id : null;
}

export function selectionFeatureIds(bound, selection) {
  if (!bound || !selection) return [];
  if (selection.kind === 'feature') return bound.byId.has(selection.id) ? [selection.id] : [];
  if (selection.kind === 'coverage') return bound.result.metrics.B.feature_ids || [];
  const metric = bound.result.metrics[selection.dimension === 'access' ? 'D' : 'C'];
  if (!metric.categories) return [];
  if (selection.kind === 'category') return metric.categories.find(category => category.category === selection.category)?.feature_ids || [];
  if (selection.kind === 'shared') {
    const categoryById = new Map(metric.categories.flatMap(category => category.feature_ids.map(id => [id, category.category])));
    return [...new Set(bound.result.relationships.relationships.flatMap(pair => {
      const [a, b] = pair.feature_ids;
      return categoryById.has(a) && categoryById.has(b) && categoryById.get(a) !== categoryById.get(b) ? [a, b] : [];
    }))];
  }
  return [];
}

export function categoryPartition(metric) {
  if (!metric?.categories || ['INVALID', 'UNAVAILABLE'].includes(metric.status)
    || !Number.isFinite(metric.union_area_m2) || !(metric.union_area_m2 > 0)
    || metric.categories.some(row => !Number.isFinite(row.exclusive_area_m2) || row.exclusive_area_m2 < 0)) return [];
  const parts = metric.categories.filter(row => row.exclusive_area_m2 > 0)
    .map(row => ({ key: row.category, label: `${categoryLabel(row.category)} · exclusive`, area: row.exclusive_area_m2 }));
  const shared = metric.exclusive_allocation?.ambiguous_shared_area_m2;
  if (shared > 0) parts.push({ key: '@shared', label: 'Shared / ambiguous', area: shared });
  const total = parts.reduce((sum, part) => sum + part.area, 0);
  if (Math.abs(total - metric.union_area_m2) > Math.max(1e-6, metric.union_area_m2 * 1e-9)) return [];
  return parts;
}
export const categoryLabel = value => ({ staff_restricted: 'Staff restricted', scheduled_authorized: 'Scheduled / authorized', mixed: 'Mixed access', unknown: 'Unknown', food_service: 'Food service' })[value]
  || String(value).replaceAll('_', ' ').replace(/^./, character => character.toUpperCase());
export const formatArea = value => !Number.isFinite(value) ? 'Unavailable' : value > 0 && value < 0.01 ? '<0.01' : value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
