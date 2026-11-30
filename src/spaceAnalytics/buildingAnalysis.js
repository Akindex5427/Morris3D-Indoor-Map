import { canonicalGeometry } from './dashboardData';

export const BUILDING_ANALYSIS_VERSION = 'morris-building-analysis/v1';
export const BUILDING_FLOORS = Object.freeze([0, 1, 2, 3, 4, 5, 6, 7]);
export const METRIC_NAMES = Object.freeze({ A: 'Gross floor area', B: 'Mapped horizontal floor-level coverage',
  C: 'Functional classification area', D: 'Access classification area', E: 'Physical obstruction area',
  F: 'Net usable / walkable area', F0_model: 'F0 mapped-model uncovered area' });
export const QUALITY_FIELDS = Object.freeze({ source_feature_count: 'Source features', geometry_valid_count: 'Valid geometries',
  geometry_invalid_count: 'Invalid geometries', verified_classification_features: 'Fully owner-verified features',
  unresolved_stage1_records: 'Unresolved records', unknown_functional: 'Unknown functional classifications', unknown_access: 'Unknown access classifications' });
const unique = values => [...new Set(values.filter(Boolean))];
const finite = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const equal = (a, b) => canonicalGeometry(a) === canonicalGeometry(b);
const tolerance = value => Math.max(1e-6, Math.abs(value) * 1e-9);
const sum = values => {
  let total = 0, correction = 0;
  for (const value of values) { const y = value - correction, next = total + y; correction = (next - total) - y; total = next; }
  return total;
};
const LIMITS = ['Horizontal projected grid area; not actual 3D surface or survey ground area.',
  'Technical verification does not establish owner authority or complete building footprints.',
  'Public/restricted access does not establish physical accessibility, obstruction or walkability.',
  'Historical F0 uncovered area is not a current verified measurement.'];
const RESTRICTED = { A: 'Validated complete floor footprints are unavailable.',
  E: 'Independently supported obstruction geometry is unavailable.', F: 'Complete footprints and physical inventories are unavailable.',
  F0_model: 'Current-source F0 rule adoption and a complete verified footprint are unavailable.' };

function floorErrors(result, source, check, manifest) {
  if (!result) return ['Floor analytical result is missing.'];
  if (!source) return ['Floor identity is missing or duplicated in the manifest.'];
  const errors = [];
  if (check?.state !== 'ready' || check.geometryVerified !== true) errors.push(check?.message || 'Current source verification is incomplete.');
  if (check?.sourceSha256 !== source.source_sha256 || check?.sourceDataset !== source.source_dataset
    || result.provenance?.source_sha256 !== source.source_sha256 || result.provenance?.source_dataset !== source.source_dataset) errors.push('Source dataset/version checksum mismatch.');
  if (result.provenance?.calculation_version !== manifest.calculation_version
    || check?.calculationVersion !== manifest.calculation_version) errors.push('Calculation version mismatch.');
  if (manifest.methodology?.units !== 'm2' || result.method?.units !== 'm2') errors.push('Incompatible measurement units.');
  if (!equal(result.method, manifest.methodology) || result.provenance?.method_version !== manifest.methodology?.version
    || manifest.methodology?.quantity !== '2D horizontal projected grid area') errors.push('Incompatible measurement methodology.');
  const ids = result.features?.map(row => row.feature_id) || [];
  if (!result.features || new Set(ids).size !== ids.length) errors.push('Duplicate or missing source feature identity.');
  return errors;
}

function metricErrors(metric, result, key, manifest) {
  if (!metric) return ['Metric is missing.'];
  const errors = [];
  if (metric.floor !== result.floor) errors.push('Metric floor identity mismatch.');
  if (metric.units !== 'm2') errors.push('Incompatible metric units.');
  if (metric.methodology !== manifest.methodology.version) errors.push('Incompatible metric methodology.');
  if (metric.source_version !== result.provenance.source_sha256) errors.push('Metric source checksum mismatch.');
  if (metric.reproducible_version !== manifest.calculation_version) errors.push('Metric calculation version mismatch.');
  if (metric.calculation_status !== 'VERIFIED' || !['VERIFIED', 'PROVISIONAL'].includes(metric.status)) errors.push(...(metric.reasons?.length ? metric.reasons : ['Metric calculation is not verified.']));
  const known = new Set(result.features.map(row => row.feature_id));
  if (key === 'B') {
    if (!finite(metric.value)) errors.push('Mapped coverage has no valid numeric value.');
    if (!Array.isArray(metric.feature_ids) || new Set(metric.feature_ids).size !== metric.feature_ids.length
      || metric.feature_ids.some(id => !known.has(id))) errors.push('Duplicate or unknown mapped coverage membership.');
    if (metric.excluded_feature_ids?.length || metric.feature_ids?.length !== known.size) errors.push('Mapped coverage has excluded or missing source features.');
  }
  if (['C', 'D'].includes(key)) {
    const categories = metric.categories || [];
    const ids = categories.flatMap(row => row.feature_ids || []);
    const excluded = [...(metric.excluded_footprint_ids || []), ...(metric.excluded_invalid_ids || [])];
    if (!Array.isArray(metric.categories) || metric.non_additive !== true
      || new Set(categories.map(row => row.category)).size !== categories.length) errors.push('Missing or duplicated category allocation.');
    if (new Set([...ids, ...excluded]).size !== ids.length + excluded.length
      || ids.length + excluded.length !== known.size || [...ids, ...excluded].some(id => !known.has(id))) errors.push('Category source membership does not account for each feature exactly once.');
    if (metric.excluded_invalid_ids?.length) errors.push('Classification allocation excludes invalid source features.');
    for (const category of categories) {
      errors.push(...metricErrors(category, result, 'category', manifest));
      if (!finite(category.value) || category.area_m2 !== category.value || !finite(category.exclusive_area_m2)
        || category.exclusive_area_m2 > category.value + tolerance(category.value)) errors.push('Invalid category union or exclusive measurement.');
    }
    const shared = metric.exclusive_allocation?.ambiguous_shared_area_m2;
    const total = sum(categories.map(row => row.exclusive_area_m2));
    if (!finite(metric.union_area_m2) || !finite(shared) || !Number.isFinite(total)
      || Math.abs(total + shared - metric.union_area_m2) > tolerance(metric.union_area_m2)
      || !finite(metric.exclusive_allocation?.allocated_total_m2)
      || Math.abs(metric.exclusive_allocation.allocated_total_m2 - metric.union_area_m2) > tolerance(metric.union_area_m2)) errors.push('Exclusive/shared allocation fails conservation.');
    if (metric.exclusive_allocation?.precedence_applied !== false) errors.push('Unapproved category precedence.');
  }
  return unique(errors);
}

// Caller must authenticate the artifact and current source bytes before supplying checks.
// The adapter validates contracts and sums existing measurements; it performs no geometry operations.
export function aggregateBuildingAnalysis({ floorResults, manifest, checks, artifactSha256, requiredFloors = BUILDING_FLOORS }) {
  if (!Array.isArray(requiredFloors) || !requiredFloors.length || new Set(requiredFloors).size !== requiredFloors.length
    || requiredFloors.some(floor => !BUILDING_FLOORS.includes(floor))) throw new Error('Required floors must be unique F0–F7 identities.');
  const required = [...requiredFloors].sort((a, b) => a - b);
  const matching = (items, floor) => items.filter(row => row.floor === floor);
  const contexts = required.map(floor => {
    const results = matching(floorResults, floor), sources = matching(manifest.sources, floor), proof = matching(checks, floor);
    const result = results.length === 1 ? results[0] : null, source = sources.length === 1 ? sources[0] : null;
    const errors = floorErrors(result, source, proof.length === 1 ? proof[0] : null, manifest);
    if (results.length > 1 || proof.length > 1) errors.push('Duplicate floor result or source verification; floor excluded to prevent double counting.');
    return { floor, result, source, errors, metricErrors: Object.fromEntries(['B', 'C', 'D'].map(key => [key,
      errors.length ? errors : metricErrors(result?.metrics?.[key], result, key, manifest)])) };
  });
  const descriptors = ['A', 'B', 'E', 'F', 'F0_model'].map(key => ({ key, component: 'scalar', category: null, name: METRIC_NAMES[key], units: 'm2' }));
  for (const key of ['C', 'D']) {
    descriptors.push({ key, component: 'collection', category: null, name: METRIC_NAMES[key], units: 'm2' });
    descriptors.push({ key, component: 'semantic_union', category: null, name: `${METRIC_NAMES[key]} · semantic union`, units: 'm2' });
    descriptors.push({ key, component: 'shared', category: '@shared', name: `${METRIC_NAMES[key]} · shared / ambiguous`, units: 'm2' });
    const categories = unique(floorResults.flatMap(f => (f.metrics?.[key]?.categories || []).map(c => c.category))).sort();
    for (const category of categories) for (const component of ['category_union', 'exclusive']) {
      descriptors.push({ key, component, category, name: `${METRIC_NAMES[key]} · ${category} · ${component === 'exclusive' ? 'exclusive' : 'non-additive category union'}`, units: 'm2' });
    }
  }
  for (const [category, name] of Object.entries(QUALITY_FIELDS)) descriptors.push({ key: 'G', component: 'quality_count', category, name, units: 'count' });
  const records = [];
  const base = (descriptor, floor) => ({ scope: floor === null ? 'building' : 'floor', floor,
    metric_id: descriptor.key, metric_name: descriptor.name, component: descriptor.component, category: descriptor.category,
    value: null, units: descriptor.units, calculation_status: 'UNAVAILABLE', verification_status: 'UNAVAILABLE', owner_authoritative: false,
    completeness: 'UNAVAILABLE', required_floors: floor === null ? required : [floor], included_floors: [], excluded_floors: [],
    additive_across_floors: !['collection'].includes(descriptor.component) && !RESTRICTED[descriptor.key],
    additive_across_categories: ['exclusive', 'shared'].includes(descriptor.component),
    methodology: { ...manifest.methodology, aggregation: 'Sum saved comparable values across distinct floor identities; no cross-floor XY dissolve.',
      accounting: descriptor.component === 'category_union' ? 'Dissolved within each category on each floor; overlaps with other categories. Do not sum categories.'
        : ['exclusive','shared','semantic_union'].includes(descriptor.component) ? 'Stage 2 conservative exclusive/shared allocation; no inferred precedence.' : 'Stage 2 metric contract.' },
    calculation_version: manifest.calculation_version, artifact_schema_version: 'morris-area-analysis/v1', artifact_sha256: artifactSha256,
    aggregation_version: BUILDING_ANALYSIS_VERSION, sources: [], contributions: [], provenance_references: [], warnings: [], data_quality_limitations: [...LIMITS] });
  for (const descriptor of descriptors) {
    const { key, component, category } = descriptor;
    const floorRecords = contexts.map(context => {
      const { floor, result, source } = context, metric = result?.metrics?.[key];
      const record = base(descriptor, floor);
      const reasons = [...(context.metricErrors[key] || context.errors)];
      if (source) record.sources = [{ floor, ...source }];
      record.provenance_references = result ? [`data/space-analytics/phase1/area-analysis.json#/floors/${floor}/${key === 'G' ? 'quality' : `metrics/${key}`}`] : [];
      record.warnings = unique([...(metric?.warnings || []), ...(metric?.reasons || [])]);
      record.data_quality_limitations = unique([...LIMITS, ...(result?.limitations || [])]);
      let value = null;
      if (RESTRICTED[key]) reasons.push(RESTRICTED[key], ...(metric?.reasons || []));
      else if (component === 'collection') reasons.push('Non-additive category collection: no scalar total. Use category unions or the conserved exclusive/shared partition.');
      else if (!reasons.length) {
        if (key === 'B') value = metric.value;
        else if (key === 'G') {
          value = category.startsWith('unknown_') ? result.quality?.unknown_by_dimension?.[category.slice(8)] : result.quality?.[category];
          if (!Number.isInteger(value) || value < 0) reasons.push('Data-quality count is missing or invalid.');
        } else if (component === 'semantic_union') value = metric.union_area_m2;
        else if (component === 'shared') value = metric.exclusive_allocation.ambiguous_shared_area_m2;
        else {
          const member = metric.categories.find(row => row.category === category);
          value = member ? member[component === 'exclusive' ? 'exclusive_area_m2' : 'value'] : 0;
          if (!member) record.warnings.push('Proven zero: category has no source features in this validated, fully accounted allocation.');
          else {
            record.warnings.push(...(member.warnings || []));
            record.provenance_references.push(...(member.assertion_ids || []).map(id => `owner-assertion:${id}`));
          }
        }
      }
      if (reasons.length || !finite(value)) {
        record.excluded_floors = [{ floor, reasons: unique(reasons.length ? reasons : ['Measurement unavailable.']) }];
        record.warnings = unique([...record.warnings, ...record.excluded_floors[0].reasons]);
        if (component === 'collection' && !context.metricErrors[key]?.length) record.verification_status = 'PROVISIONAL';
      } else {
        record.value = value; record.included_floors = [floor]; record.completeness = 'COMPLETE'; record.calculation_status = 'VERIFIED';
        record.verification_status = ['C','D'].includes(key) || key === 'G' && !['source_feature_count','geometry_valid_count','geometry_invalid_count'].includes(category) ? 'PROVISIONAL' : 'VERIFIED';
        record.contributions = [{ floor, value, metric_id: key, component, category, source_dataset: source.source_dataset,
          source_sha256: source.source_sha256, calculation_version: manifest.calculation_version, verification_status: record.verification_status,
          provenance_references: record.provenance_references }];
      }
      record.warnings = unique(record.warnings);
      return record;
    });
    const aggregate = base(descriptor, null), contributors = floorRecords.filter(row => finite(row.value));
    aggregate.included_floors = contributors.map(row => row.floor);
    aggregate.excluded_floors = floorRecords.flatMap(row => row.excluded_floors);
    aggregate.sources = floorRecords.flatMap(row => row.sources);
    aggregate.contributions = contributors.flatMap(row => row.contributions);
    aggregate.provenance_references = unique(floorRecords.flatMap(row => row.provenance_references));
    aggregate.warnings = unique(floorRecords.flatMap(row => row.warnings));
    aggregate.data_quality_limitations = unique(floorRecords.flatMap(row => row.data_quality_limitations));
    if (contributors.length) {
      aggregate.value = sum(contributors.map(row => row.value));
      aggregate.calculation_status = 'VERIFIED';
      aggregate.verification_status = contributors.some(row => row.verification_status === 'PROVISIONAL') ? 'PROVISIONAL' : 'VERIFIED';
      aggregate.completeness = contributors.length === required.length ? 'COMPLETE' : 'PARTIAL';
      if (aggregate.completeness === 'PARTIAL') aggregate.warnings.push('Partial result: excluded floors are not zero and are not included in the value.');
    } else if (component === 'collection') aggregate.verification_status = 'PROVISIONAL';
    records.push(...floorRecords, aggregate);
  }
  return { schema_version: BUILDING_ANALYSIS_VERSION, required_floors: required,
    artifact_sha256: artifactSha256, calculation_version: manifest.calculation_version, production_activation: false, records };
}

export function buildingRecord(report, key, component = 'scalar', category = null) {
  return report?.records.find(row => row.scope === 'building' && row.metric_id === key && row.component === component && row.category === category);
}
