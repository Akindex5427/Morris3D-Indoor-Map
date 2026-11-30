import { overlay, planarArea, areaTolerance } from './areaGeometry';

const effectiveValue = (row, dimension) => {
  const claim = row.binding.dimensions[dimension];
  return ['owner_confirmed', 'provisional'].includes(claim.verification_status) ? claim.value : 'unknown';
};
export const isAuthoritative = (row, dimension) => row.owner_source_verified === true
  && row.binding.dimensions[dimension]?.verification_status === 'owner_confirmed'
  && row.binding.dimensions[dimension]?.value !== 'unknown';

// Each category is dissolved internally. Cross-category overlaps are not assigned
// by row order, polygon size, access restrictions or assumed parentage.
export function allocateCategories(rows, dimension) {
  const groups = new Map();
  for (const row of rows) {
    const value = effectiveValue(row, dimension);
    if (!groups.has(value)) groups.set(value, []);
    groups.get(value).push(row);
  }
  const categories = [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([category, members]) => {
    const geometry = overlay('union', ...members.map(row => row.coordinates));
    const ownerAuthoritative = members.every(row => isAuthoritative(row, dimension));
    return { category, feature_ids: members.map(row => row.id), assertion_ids: [...new Set(members.flatMap(row => row.binding.dimensions[dimension].assertion_ids))].sort(),
      status: ownerAuthoritative ? 'VERIFIED' : 'PROVISIONAL', owner_authoritative: ownerAuthoritative,
      area_m2: planarArea(geometry), raw_sum_m2: members.reduce((sum, row) => sum + row.area_m2, 0), geometry };
  });
  const intersections = [], categoryIntersections = categories.map(() => []);
  for (let i = 0; i < categories.length; i++) for (let j = i + 1; j < categories.length; j++) {
    const intersection = overlay('intersection', categories[i].geometry, categories[j].geometry);
    intersections.push(intersection);
    categoryIntersections[i].push(intersection); categoryIntersections[j].push(intersection);
  }
  const shared = overlay('union', ...intersections);
  const sharedArea = planarArea(shared), total = planarArea(overlay('union', ...categories.map(c => c.geometry)));
  const result = categories.map(({ geometry: _geometry, ...category }, index) => {
    // These intersections are already subsets of this category. Subtract their
    // dissolved area, avoiding a second overlay of nearly coincident generated
    // edges. The same set difference is measured without inventing boundaries.
    const overlapArea = planarArea(overlay('union', ...categoryIntersections[index]));
    const exclusive = category.area_m2 - overlapArea;
    if (exclusive < -areaTolerance(category.area_m2)) throw new Error('Category intersection exceeds category area');
    return { ...category, exclusive_area_m2: Math.max(0, exclusive),
      shared_with_other_categories_m2: overlapArea, numerical_clamp_m2: Math.max(0, -exclusive),
      warnings: ['Category coverage is non-additive across categories; exclusive areas omit ambiguous shared space.'] };
  });
  const allocated = result.reduce((sum, c) => sum + c.exclusive_area_m2, 0) + sharedArea;
  if (Math.abs(allocated - total) > areaTolerance(total)) throw new Error('Classification partition failed conservation');
  return { dimension, categories: result, non_additive: true, union_area_m2: total,
    exclusive_allocation: { method: 'category union area minus its dissolved cross-category intersection area; no inferred precedence',
      ambiguous_shared_area_m2: sharedArea, allocated_total_m2: allocated, conservation_error_m2: allocated - total,
      unknown_policy: 'Unknown is retained as a category, not distributed among known uses.',
      precedence_applied: false } };
}

// Optional future reviewed precedence. Actual F0-F7 data do not have such an
// authorization. A caller cannot use provisional claims to establish precedence.
export function allocateByPrecedence(rows, dimension, rule) {
  if (!rule?.rule_id || !rule.evidence_refs?.length || !rule.source_sha256
    || rows.some(row => row.binding.source_sha256 !== rule.source_sha256 || !isAuthoritative(row, dimension))) {
    throw new Error('Precedence requires source-bound evidence and verified whole-feature classifications');
  }
  const values = new Set(rows.map(row => effectiveValue(row, dimension)));
  if (!Array.isArray(rule.ordered_categories) || new Set(rule.ordered_categories).size !== rule.ordered_categories.length
    || rule.ordered_categories.length !== values.size || rule.ordered_categories.some(value => !values.has(value))) throw new Error('Precedence must cover each category exactly once');
  let allocated = [];
  const categories = rule.ordered_categories.map(category => {
    const members = rows.filter(row => effectiveValue(row, dimension) === category);
    const geometry = overlay('union', ...members.map(row => row.coordinates));
    const exclusive = overlay('difference', geometry, allocated);
    allocated = overlay('union', allocated, geometry);
    return { category, area_m2: planarArea(exclusive), feature_ids: members.map(row => row.id) };
  });
  const total = planarArea(allocated), sum = categories.reduce((n, c) => n + c.area_m2, 0);
  if (Math.abs(total - sum) > areaTolerance(total)) throw new Error('Precedence allocation failed conservation');
  return { categories, union_area_m2: total, non_additive: false, rule, conservation_error_m2: sum - total };
}

export function validateFootprint(rows, candidateIds, evidence, sourceSha256, invalidIds = []) {
  if (!candidateIds.length) return { status: 'UNAVAILABLE', geometry: null, candidate_area_m2: null, reasons: ['No independently established complete footprint candidate'], outside_features: [] };
  const candidates = rows.filter(row => candidateIds.includes(row.id));
  if (candidates.length !== candidateIds.length || candidateIds.some(id => invalidIds.includes(id))) return {
    status: 'INVALID', geometry: null, candidate_area_m2: null, reasons: ['Missing or invalid footprint candidate geometry'], outside_features: [] };
  const geometry = overlay('union', ...candidates.map(row => row.coordinates));
  const outside = rows.filter(row => !candidateIds.includes(row.id)).map(row => ({ feature_id: row.id,
    outside_area_m2: planarArea(overlay('difference', row.coordinates, geometry)) })).filter(row => row.outside_area_m2 > areaTolerance(1));
  const sourceBound = evidence?.source_sha256 === sourceSha256 && evidence?.complete_boundary_verified === true
    && evidence?.evidence_refs?.length > 0 && JSON.stringify([...candidateIds].sort()) === JSON.stringify([...(evidence.feature_ids || [])].sort());
  const reasons = [];
  if (!sourceBound) reasons.push('Complete boundary evidence is not independently adopted for this exact current source and candidate set');
  if (outside.length) reasons.push('Mapped features extend outside the candidate footprint; resolve boundary/scope before gross-area reporting');
  if (invalidIds.length) reasons.push('Invalid feature geometries prevent complete containment validation');
  return { status: reasons.length ? 'PROVISIONAL' : 'VERIFIED', geometry, candidate_area_m2: planarArea(geometry),
    raw_candidate_sum_m2: candidates.reduce((sum, row) => sum + row.area_m2, 0), feature_ids: candidateIds,
    outside_features: outside, outside_union_area_m2: planarArea(overlay('difference', overlay('union', ...rows.map(row => row.coordinates)), geometry)),
    reasons, evidence: evidence || null };
}

export function netAreaFromEvidence({ footprint, rows, sourceSha256, evidence }) {
  if (footprint.status !== 'VERIFIED' || !footprint.geometry) return { status: 'UNAVAILABLE', value: null, reasons: ['Verified complete footprint required'] };
  const reasons = [];
  if (evidence?.source_sha256 !== sourceSha256 || evidence?.complete_physical_inventory !== true || !evidence?.evidence_refs?.length) reasons.push('Insufficient geometry: complete source-bound physical inventory is not established');
  const inventoryIds = evidence?.feature_ids;
  if (!Array.isArray(inventoryIds) || new Set(inventoryIds).size !== inventoryIds.length
    || JSON.stringify([...inventoryIds].sort()) !== JSON.stringify(rows.map(row => row.id).sort())
    || rows.some(row => row.binding.source_sha256 !== sourceSha256)) reasons.push('Physical inventory must identify the exact current-source feature membership');
  const obstacles = rows.filter(row => row.binding.dimensions.physical.value === 'obstruction');
  if (rows.some(row => !isAuthoritative(row, 'physical'))) reasons.push('Physical interpretation is provisional or unresolved');
  // Structure, stair and elevator components do not establish occupied versus
  // usable horizontal space. Never silently count their full area as usable.
  if (rows.some(row => !['walkable', 'obstruction'].includes(row.binding.dimensions.physical.value))) reasons.push('Insufficient geometry: unresolved interior, shelving/aisle or component physical interpretation');
  if (reasons.length) return { status: 'UNAVAILABLE', value: null, reasons };
  const obstruction = overlay('union', ...obstacles.map(row => row.coordinates));
  return { status: 'VERIFIED', value: planarArea(overlay('difference', footprint.geometry, obstruction)), reasons: [],
    method: 'verified footprint minus verified physical obstruction union',
    warnings: ['Geometric net area does not establish connectivity, clearance or wheelchair accessibility.'] };
}

export function conditionalModelUncovered({ footprint, rows, sourceSha256, rule }) {
  if (footprint.status !== 'VERIFIED' || !footprint.geometry || rule?.source_sha256 !== sourceSha256
    || rule?.rule_id !== 'F0-P01' || rule?.current_source_adopted !== true || !rule?.evidence_refs?.length) {
    return { status: 'UNAVAILABLE', value: null, reasons: ['F0-P01 requires a validated complete footprint and explicit adoption for the current source'] };
  }
  const occupied = overlay('union', ...rows.filter(row => !footprint.feature_ids.includes(row.id)).map(row => row.coordinates));
  return { status: 'PROVISIONAL', value: planarArea(overlay('difference', footprint.geometry, occupied)), reasons: [],
    warnings: ['Conditional mapped-model uncovered area only; not physical or wheelchair-accessible walkability.'], rule };
}
