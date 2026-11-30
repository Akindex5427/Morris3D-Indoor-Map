import { AREA_METHOD, prepareAreaGeometry, validateSourceCoordinates, metricBounds, overlay, planarArea, measureRelationships, withOverlayAudit } from './areaGeometry';
import { allocateCategories, isAuthoritative, validateFootprint, netAreaFromEvidence, conditionalModelUncovered } from './areaAllocation';
import { validateClassification } from './classificationSchema';

export const AREA_ENGINE_VERSION = 'morris-area-engine/v1';
export const RESULT_STATUSES = Object.freeze({
  VERIFIED: 'Validated for the stated technical quantity and source. Owner authority is a separate explicit field.',
  PROVISIONAL: 'A numeric result exists, but source association, semantics or completeness has unresolved conditions.',
  UNAVAILABLE: 'Evidence or geometry is insufficient for this metric; value is null, never an invented zero.',
  INVALID: 'Input validation, provenance or an operation failed; affected metric has null value.',
});
const canonical = value => JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
export async function sha256AreaInput(bytes) {
  const hash = await globalThis.crypto.subtle.digest('SHA-256', typeof bytes === 'string' ? new TextEncoder().encode(bytes) : bytes);
  return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
}
const boundInputs = new WeakSet();

// Byte/hash verification belongs at the ingestion boundary, before any ID join.
// Uses Web Crypto, so future browser workers can use the same pure engine.
export async function bindAreaSource({ bytes, ledger, floor }) {
  const source = ledger.sources.find(item => item.floor === floor);
  const sha = await sha256AreaInput(bytes);
  if (!source || sha !== source.source_sha256) throw new Error(`F${floor} source checksum differs from Stage 1 reconciliation`);
  const data = JSON.parse(new TextDecoder().decode(bytes).replace(/^\uFEFF/, ''));
  const bindings = ledger.features.filter(feature => feature.floor === floor).sort((a, b) => a.source_row - b.source_row);
  if (bindings.length !== data.features?.length || new Set(bindings.map(b => b.feature_id)).size !== bindings.length) throw new Error('Source membership differs from Stage 1');
  for (let i = 0; i < bindings.length; i++) {
    const binding = bindings[i];
    if (binding.source_row !== i || binding.source_sha256 !== sha || binding.source_dataset !== source.source_dataset
      || binding.geometry_fingerprint !== await sha256AreaInput(canonical(data.features[i].geometry))) throw new Error(`Geometry/source identity mismatch at row ${i}`);
    if (!validateClassification(binding.classification).valid || Object.entries(binding.classification).some(([dimension, value]) => binding.dimensions[dimension]?.value !== value)) throw new Error('Invalid reconciled dimensions');
  }
  const input = { floor, data, bindings: structuredClone(bindings), source: structuredClone(source),
    reconciliation_input_version: ledger.input_version,
    stage1_issues: structuredClone(ledger.issues.filter(issue => issue.floor === floor)) };
  // Prevent mutation between validated ingestion and calculation.
  function freeze(value) { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); } return value; }
  freeze(input);
  boundInputs.add(input);
  return input;
}

export function analyzeAreaFloor(input, options = {}) {
  const { result, events } = withOverlayAudit(() => analyzeBoundFloor(input, options));
  return { ...result, operation_audit: events };
}

function analyzeBoundFloor(input, options) {
  if (!boundInputs.has(input)) throw new Error('Use bindAreaSource to verify source bytes before area analysis');
  const { floor, source, bindings, data } = input;
  const provenance = { source_dataset: source.source_dataset, source_sha256: source.source_sha256,
    register_path: source.register_path, register_sha256: source.register_sha256,
    owner_expected_source_sha256: source.expected_source_sha256, owner_source_status: source.source_version_status,
    reconciliation_input_version: input.reconciliation_input_version, engine_version: AREA_ENGINE_VERSION,
    method_version: AREA_METHOD.version, calculation_version: options.calculationVersion || AREA_ENGINE_VERSION };
  const metric = (metricId, value, status, reasons = [], extra = {}) => ({ metric_id: metricId, floor, value,
    units: 'm2', status, calculation_status: value === null ? status : 'VERIFIED',
    owner_authoritative: false, verification_state: value === null ? 'not_established' : 'computational_only',
    reasons, warnings: [AREA_METHOD.warning], source_version: source.source_sha256,
    methodology: AREA_METHOD.version, reproducible_version: provenance.calculation_version, ...extra });
  const coordinateValidation = validateSourceCoordinates(data);
  const requestedCandidates = options.footprintCandidateIds || bindings.filter(b => b.classification.area_role === 'complete_footprint').map(b => b.feature_id);
  const features = [], rows = [], invalidIds = [];
  for (const [index, binding] of bindings.entries()) {
    const feature = data.features[index];
    const geometry = coordinateValidation.status === 'INVALID' ? { status: 'INVALID', area_m2: null, reasons: coordinateValidation.reasons, warnings: [] } : prepareAreaGeometry(feature.geometry);
    const elevation = { base_height: feature.properties?.base_height ?? feature.properties?.base_heigh ?? null, height: feature.properties?.height ?? null };
    const row = { id: binding.feature_id, binding, ...geometry, elevation,
      owner_source_verified: source.expected_source_sha256 === source.source_sha256,
      footprint_candidate: requestedCandidates.includes(binding.feature_id) };
    if (geometry.status === 'VERIFIED') { row.bounds = metricBounds(geometry.coordinates); rows.push(row); }
    else invalidIds.push(row.id);
    features.push({ feature_id: row.id, catalog_key: binding.catalog_key, source_row: index,
      geometry_fingerprint: binding.geometry_fingerprint, source_sha256: source.source_sha256,
      original_name: binding.original_name, identifiers: binding.identifiers, elevation,
      geometry_type: feature.geometry?.type ?? null, polygon_count: geometry.polygon_count ?? null,
      hole_count: geometry.hole_count ?? null, source_dimensions: geometry.source_dimensions ?? null,
      geometry_status: geometry.status, validation_reasons: geometry.reasons, validation_warnings: geometry.warnings,
      measurement: metric('feature_horizontal_area', geometry.area_m2, geometry.status, geometry.reasons),
      classification: binding.classification, dimensions: binding.dimensions,
      historical_evidence: options.historicalMeanings?.[binding.feature_id] || null });
  }
  const metrics = {}, errors = [];
  let coverage = null;
  try {
    if (!rows.length) throw new Error('No valid measurable source features');
    coverage = overlay('union', ...rows.map(row => row.coordinates));
    metrics.B = metric('B_mapped_polygon_coverage', planarArea(coverage), invalidIds.length ? 'PROVISIONAL' : 'VERIFIED', invalidIds.length ? ['Coverage excludes invalid features; incomplete floor source'] : [],
      { feature_ids: rows.map(row => row.id), excluded_feature_ids: invalidIds, definition: 'Union of all valid mapped polygons, including footprint candidates; not gross floor area' });
    metrics.raw_sum = metric('diagnostic_raw_polygon_sum', rows.reduce((sum, row) => sum + row.area_m2, 0), invalidIds.length ? 'PROVISIONAL' : 'VERIFIED', [],
      { warnings: ['Diagnostic sum double-counts overlaps, nested features and candidate footprints; never a floor-area metric.'], feature_ids: rows.map(row => row.id) });
    metrics.overlap_excess = metric('diagnostic_sum_minus_union', metrics.raw_sum.value - metrics.B.value, metrics.B.status, [], { definition: 'Multiplicity excess, not the union area of all overlapping regions' });
  } catch (error) {
    errors.push({ scope: 'coverage', reason: error.message });
    for (const id of ['B', 'raw_sum', 'overlap_excess']) metrics[id] = metric(id, null, 'INVALID', [error.message]);
  }
  let footprint;
  try { footprint = validateFootprint(rows, requestedCandidates, options.footprintEvidence, source.source_sha256, invalidIds); }
  catch (error) {
    errors.push({ scope: 'footprint', reason: error.message });
    footprint = { status: 'INVALID', geometry: null, reasons: [error.message], candidate_area_m2: null, outside_features: [] };
  }
  metrics.A = footprint.status === 'VERIFIED' ? metric('A_gross_floor_area', footprint.candidate_area_m2, 'VERIFIED', [],
    { owner_authoritative: options.footprintEvidence?.owner_authoritative === true && source.expected_source_sha256 === source.source_sha256,
      evidence: options.footprintEvidence, feature_ids: requestedCandidates })
    : metric('A_gross_floor_area', null, footprint.status === 'INVALID' ? 'INVALID' : 'UNAVAILABLE', footprint.reasons, { display_label: 'Not yet verified' });
  metrics.footprint_candidate = metric('diagnostic_footprint_candidate_union', footprint.candidate_area_m2 ?? null,
    footprint.candidate_area_m2 == null ? footprint.status : 'PROVISIONAL', footprint.reasons,
    { feature_ids: requestedCandidates, definition: 'Candidate boundary geometry only; not reported as gross area' });
  const semanticRows = rows.filter(row => !row.footprint_candidate);
  for (const [id, dimension] of [['C', 'functional'], ['D', 'access']]) {
    try {
      if (!semanticRows.length) throw new Error('No eligible non-footprint geometry');
      const allocation = allocateCategories(semanticRows, dimension);
      metrics[id] = { metric_id: `${id}_${dimension}_category_areas`, floor, status: 'PROVISIONAL', value: null, units: 'm2',
        calculation_status: 'VERIFIED', owner_authoritative: false, verification_state: 'see_category_records', source_version: source.source_sha256,
        methodology: AREA_METHOD.version, reproducible_version: provenance.calculation_version,
        reasons: ['Category collection has no additive scalar total; inspect category and exclusive-allocation records'],
        warnings: invalidIds.length ? ['Invalid source features excluded'] : [],
        ...allocation, categories: allocation.categories.map(category => ({ ...metric(`${id}:${category.category}`, category.area_m2, category.status, [], {
          owner_authoritative: category.owner_authoritative, verification_state: category.owner_authoritative ? 'owner_confirmed_current_source' : 'provisional_or_unknown_classification' }), ...category })),
        excluded_footprint_ids: requestedCandidates, excluded_invalid_ids: invalidIds };
    } catch (error) { metrics[id] = metric(`${id}_${dimension}`, null, 'INVALID', [error.message]); errors.push({ scope: dimension, reason: error.message }); }
  }
  // No current source has a complete, independently supported obstruction inventory.
  const supportedObstacles = semanticRows.filter(row => row.binding.dimensions.physical.value === 'obstruction' && isAuthoritative(row, 'physical'));
  const obstructionRefs = options.physicalInventoryEvidence;
  if (supportedObstacles.length) {
    try { metrics.E = metric('E_supported_obstruction_coverage', planarArea(overlay('union', ...supportedObstacles.map(row => row.coordinates))), 'VERIFIED', [],
      { owner_authoritative: true, verification_state: 'owner_confirmed_current_source', scope: 'supported_subset_only',
        feature_ids: supportedObstacles.map(row => row.id), warnings: ['This supported subset is not a complete floor obstruction total.'] }); }
    catch (error) { metrics.E = metric('E_supported_obstruction_coverage', null, 'INVALID', [error.message]); errors.push({ scope: 'obstruction', reason: error.message }); }
  } else metrics.E = metric('E_supported_obstruction_coverage', null, 'UNAVAILABLE', ['No independently supported, source-verified physical obstruction polygons; restricted access does not imply obstruction']);
  try {
    const net = netAreaFromEvidence({ footprint, rows: semanticRows, sourceSha256: source.source_sha256, evidence: obstructionRefs });
    metrics.F = metric('F_net_usable_area', net.value, net.status, net.reasons, { warnings: net.warnings || [], display_label: net.value === null ? 'Insufficient geometry' : 'Geometric net area' });
  } catch (error) { metrics.F = metric('F_net_usable_area', null, 'INVALID', [error.message]); errors.push({ scope: 'net', reason: error.message }); }
  if (floor === 0) {
    try {
      const model = conditionalModelUncovered({ footprint, rows, sourceSha256: source.source_sha256, rule: options.modelRule });
      metrics.F0_model = metric('F0_P01_conditional_model_uncovered', model.value, model.status, model.reasons, { warnings: model.warnings || ['Historical 2389.946 m2 is not a current result; rule/source applicability remains unresolved.'] });
    } catch (error) { metrics.F0_model = metric('F0_P01_conditional_model_uncovered', null, 'INVALID', [error.message]); errors.push({ scope: 'F0_model', reason: error.message }); }
  }
  const relationships = measureRelationships(rows);
  const quality = { source_feature_count: bindings.length, geometry_valid_count: rows.length, geometry_invalid_count: invalidIds.length,
    holes: features.reduce((n, f) => n + (f.hole_count || 0), 0), multipolygons: features.filter(f => f.geometry_type === 'MultiPolygon').length,
    verified_classification_features: rows.filter(row => ['functional', 'access', 'physical', 'area_role'].every(d => isAuthoritative(row, d))).length,
    verified_by_dimension: Object.fromEntries(['functional', 'access', 'physical', 'area_role'].map(d => [d, rows.filter(row => isAuthoritative(row, d)).length])),
    unknown_by_dimension: Object.fromEntries(['functional', 'access', 'physical', 'area_role'].map(d => [d, bindings.filter(b => b.dimensions[d].value === 'unknown').length])),
    historical_owner_meaning_matches: features.filter(f => f.historical_evidence?.reconciliation_status === 'owner_verified_matched').length,
    unresolved_stage1_records: input.stage1_issues.length, footprint_status: footprint.status,
    positive_overlap_pairs: relationships.relationships.length, overlap_review_pairs: relationships.relationships.filter(r => r.review_required).length,
    operation_errors: errors.length + relationships.errors.length };
  const { geometry: _footprintGeometry, ...footprintReport } = footprint;
  return { schema_version: 'morris-floor-area-results/v1', stage: 2, production_activation: false, floor,
    provenance, method: AREA_METHOD, status_definitions: RESULT_STATUSES, coordinate_validation: coordinateValidation,
    metrics, quality, features, footprint_validation: footprintReport, relationships,
    issues: [...input.stage1_issues, ...errors, ...relationships.errors],
    limitations: ['2D horizontal grid area only; no inferred 3D surface area or volume.',
      'All source features and elevation distinctions retained, even when horizontal footprints dissolve together.',
      'No inferred wheelchair accessibility, route connectivity, physical obstruction percentage or owner approval.'] };
}
