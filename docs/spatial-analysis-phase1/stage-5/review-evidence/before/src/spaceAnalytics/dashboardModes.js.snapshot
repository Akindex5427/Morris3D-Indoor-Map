import { categoryLabel, selectionFeatureIds } from './dashboardData';

export const ANALYTICAL_MODES = Object.freeze([
  ['standard', 'Standard map'], ['functional', 'Function'], ['access', 'Access'],
  ['physical', 'Physical obstruction'], ['verification', 'Verification'],
]);
export const VERIFICATION_LABELS = Object.freeze({
  '@confirmed': 'All dimensions owner-confirmed on current source',
  '@partial': 'Some dimensions owner-confirmed; others unresolved',
  '@provisional': 'Provisional register evidence',
  '@historical': 'Historical owner meaning; not current approval',
  '@conflicting': 'Conflicting owner assertions',
  '@unresolved': 'No current owner-confirmed evidence',
});
const DIMENSIONS = ['functional', 'access', 'physical', 'accessibility', 'area_role'];

// Read explicit evidence already carried by the checksum-verified Stage 2 artifact.
// A VERIFIED measurement, a room name or a display color is never owner evidence.
export function verificationCategory(row, provenance) {
  if (row.source_sha256 !== provenance.source_sha256) return '@unresolved';
  const claims = DIMENSIONS.map(key => row.dimensions?.[key]);
  const referenced = claim => claim?.assertion_ids?.length > 0;
  const currentSource = provenance.owner_expected_source_sha256 === provenance.source_sha256;
  const confirmed = claim => currentSource && referenced(claim) && claim.verification_status === 'owner_confirmed' && claim.value !== 'unknown';
  if (claims.some(claim => referenced(claim) && claim.verification_status === 'conflicting')) return '@conflicting';
  if (claims.every(confirmed)) return '@confirmed';
  if (claims.some(confirmed)) return '@partial';
  if (claims.some(claim => referenced(claim) && ['provisional', 'owner_confirmed'].includes(claim.verification_status))) return '@provisional';
  const historical = row.historical_evidence;
  if (historical?.reconciliation_status === 'owner_verified_matched'
    && historical.geometry_fingerprint === row.geometry_fingerprint
    && historical.evidence_path && /^[a-f0-9]{64}$/.test(historical.evidence_sha256 || '')) return '@historical';
  return '@unresolved';
}

export function modeLegend(bound, mode) {
  if (!bound || ['standard', 'physical'].includes(mode)) return [];
  if (mode === 'verification') {
    const groups = Object.keys(VERIFICATION_LABELS).map(key => ({ key, label: VERIFICATION_LABELS[key], feature_ids: [] }));
    for (const row of bound.result.features) groups.find(group => group.key === verificationCategory(row, bound.result.provenance)).feature_ids.push(row.feature_id);
    return groups;
  }
  const metric = bound.result.metrics[mode === 'access' ? 'D' : 'C'];
  if (!metric.categories || ['INVALID', 'UNAVAILABLE'].includes(metric.status)) return [];
  return [...metric.categories.map(row => ({ key: row.category, label: categoryLabel(row.category), feature_ids: row.feature_ids })),
    { key: '@shared', label: 'Shared / ambiguous contributors (overlapping membership)', feature_ids: selectionFeatureIds(bound, { kind: 'shared', dimension: mode }) }];
}

export function analyticalOverlayFeatures(bound, mode, selection) {
  if (!bound || mode === 'physical') return [];
  const annotate = (id, category, layer) => {
    const entry = bound.byId.get(id);
    return entry?.feature ? { ...entry.feature, properties: { ...entry.feature.properties, __saCategory: category, __saLayer: layer } } : null;
  };
  const themes = modeLegend(bound, mode).filter(group => group.key !== '@shared')
    .flatMap(group => group.feature_ids.map(id => annotate(id, group.key, 'theme'))).filter(Boolean);
  // Larger source polygons first so smaller overlapping source polygons stay visible.
  // This is drawing order only; no allocation or precedence is inferred.
  const areaByKey = new Map([...bound.byId.values()].map(entry => [entry.row.catalog_key, entry.row.measurement.value || 0]));
  themes.sort((a, b) => areaByKey.get(b.properties.__roomSearchKey) - areaByKey.get(a.properties.__roomSearchKey));
  const selected = selectionFeatureIds(bound, selection).map(id => {
    const row = bound.byId.get(id)?.row;
    const category = selection.kind === 'category' ? selection.category : selection.kind === 'shared' ? '@shared'
      : selection.kind === 'coverage' ? '@coverage' : mode === 'verification' ? verificationCategory(row, bound.result.provenance)
        : ['functional', 'access'].includes(mode) ? row?.classification[mode] : '@coverage';
    return annotate(id, category, 'selection');
  }).filter(Boolean);
  return [...themes, ...selected];
}
