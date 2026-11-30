// Offline, deterministic importer. The browser consumes reviewed artifacts later;
// this module neither changes GeoJSON nor imports the production metadata pointer.
import { createHash } from 'node:crypto';
import { buildFloorCatalog, roomIdentifiers } from '../utils/roomCatalog.js';
import { CLASSIFICATION_SCHEMA_VERSION, CLASSIFICATION_DIMENSIONS, classifyVerification, validateClassification } from './classificationSchema.js';
import { translateOwnerClassification, EXPLICIT_REVISIONS } from './ownerClassificationRules.js';

export const IMPORTER_VERSION = 'owner-reconciliation/v1';
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
export const canonicalJson = value => JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0;
const scalarId = value => (Number.isInteger(value) && value >= 0) || (text(value) && /^\d+$/.test(value));
const normalizedName = value => typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').toLowerCase() : '';
const parse = bytes => JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, ''));
const histogram = values => Object.fromEntries([...new Set(values)].sort().map(value => [value, values.filter(item => item === value).length]));
const idsOf = statement => statement.source_fids?.length ? statement.source_fids : statement.objectids || [];

export function validateOwnerRegister(register, floor) {
  const errors = [];
  const fail = (path, message) => errors.push({ path, message });
  if (!record(register)) return { valid: false, errors: [{ path: '/', message: 'Register object required' }] };
  if (register.floor !== `F${floor}`) fail('/floor', 'Register floor must match its source');
  if (!text(register.source)) fail('/source', 'Source dataset description required');
  if (register.source_geojson_sha256 !== undefined && !/^[a-f0-9]{64}$/.test(register.source_geojson_sha256)) fail('/source_geojson_sha256', 'SHA-256 required');
  if (register.source_feature_count !== undefined && (!Number.isInteger(register.source_feature_count) || register.source_feature_count < 0)) fail('/source_feature_count', 'Nonnegative feature count required');
  if (!Array.isArray(register.decisions)) fail('/decisions', 'Decision array required');
  const seen = new Set();
  const validateStatement = (item, path, top = true) => {
    if (!record(item)) { fail(path, 'Decision/part must be an object'); return; }
    if (item.status !== undefined && !text(item.status)) fail(`${path}/status`, 'Status must be a nonempty string');
    if (top) {
      if (!text(item.verification_id) || !item.verification_id.startsWith(`F${floor}-`)) fail(`${path}/verification_id`, 'Floor-scoped decision ID required');
      if (seen.has(item.verification_id)) fail(`${path}/verification_id`, 'Duplicate decision ID');
      seen.add(item.verification_id);
      if (!text(item.status)) fail(`${path}/status`, 'Original status required');
    }
    for (const field of ['objectids', 'source_fids']) if (item[field] !== undefined) {
      if (!Array.isArray(item[field]) || item[field].some(id => !scalarId(id)) || new Set(item[field].map(String)).size !== item[field].length) fail(`${path}/${field}`, 'Unique nonnegative source IDs required');
    }
    if (item.objectids?.length && item.source_fids?.length) fail(path, 'Two identifier namespaces need explicit reconciliation');
    if (item.source_name !== undefined && item.source_name !== null && typeof item.source_name !== 'string') fail(`${path}/source_name`, 'Name must be string or null');
    if (item.source_names !== undefined && (!Array.isArray(item.source_names) || item.source_names.some(name => name !== null && typeof name !== 'string'))) fail(`${path}/source_names`, 'Names must be strings or null');
    if (item.feature_count !== undefined && (!Number.isInteger(item.feature_count) || item.feature_count < 1)) fail(`${path}/feature_count`, 'Positive group count required');
    if (item.parts !== undefined) {
      if (!Array.isArray(item.parts) || !item.parts.length) fail(`${path}/parts`, 'Nonempty parts required');
      else item.parts.forEach((part, i) => validateStatement(part, `${path}/parts/${i}`, false));
    } else {
      const classification = item.classifications ?? item.classification;
      if (!text(classification) && !record(classification)) fail(`${path}/classification`, 'Classification string or per-ID mapping required');
      if (record(classification)) {
        const ids = idsOf(item).map(String);
        if (!ids.length || Object.keys(classification).some(id => !ids.includes(id)) || ids.some(id => !text(classification[id]))) fail(`${path}/classification`, 'Per-ID classifications must exactly cover the declared IDs');
      }
    }
    if (item.geometry_fingerprints !== undefined && (!record(item.geometry_fingerprints) || Object.values(item.geometry_fingerprints).some(hash => !/^[a-f0-9]{64}$/.test(hash)))) fail(`${path}/geometry_fingerprints`, 'Per-ID SHA-256 geometry fingerprints required');
  };
  register.decisions?.forEach?.((item, i) => validateStatement(item, `/decisions/${i}`));
  if (register.model_rules !== undefined) {
    if (!Array.isArray(register.model_rules)) fail('/model_rules', 'Rule array required');
    else register.model_rules.forEach((rule, i) => {
      if (!record(rule) || !text(rule.rule_id) || !text(rule.status) || !text(rule.interpretation) || seen.has(rule.rule_id)) fail(`/model_rules/${i}`, 'Unique rule ID, status and interpretation required');
      seen.add(rule?.rule_id);
    });
  }
  return { valid: errors.length === 0, errors };
}

function normalizeStatements(decision, path) {
  const parts = decision.parts || [decision];
  return parts.flatMap((part, index) => {
    const pointer = decision.parts ? `${path}/parts/${index}` : path;
    const merged = { ...decision, ...part };
    delete merged.parts;
    const mapping = part.classifications ?? part.classification;
    if (record(mapping)) return idsOf(part).map((id, i) => ({ ...merged, objectids: [id], source_names: part.source_names?.length === idsOf(part).length ? [part.source_names[i]] : part.source_names, classification: mapping[String(id)], pointer: `${pointer}/${part.classifications ? 'classifications' : 'classification'}/${id}` }));
    // F6 explicitly assigns different operations to these two named exits in prose.
    // The adaptation requires this exact classification and identifier list.
    if (decision.verification_id === 'F6-006' && mapping === 'mixed_emergency_only_and_routine_public_emergency_exit' && canonicalJson(part.objectids) === '[143,144]') {
      return part.objectids.map((id, i) => ({ ...merged, objectids: [id], source_names: [part.source_names[i]], classification: i === 0 ? 'emergency_only_exit' : 'routine_public_and_emergency_exit', pointer, adaptation: 'F6-006 part 2 explicitly assigns 143 emergency-only and 144 routine/public plus emergency.' }));
    }
    return [{ ...merged, pointer }];
  });
}

function expectedNames(statement, id) {
  const ids = idsOf(statement);
  if (Array.isArray(statement.source_names)) {
    return statement.source_names.length === ids.length ? [statement.source_names[ids.map(String).indexOf(String(id))]] : statement.source_names;
  }
  if (typeof statement.source_name !== 'string') return [];
  // Explicit grouped labels, including F4's "Staff (15,20,...); Office (16)".
  return statement.source_name.split(';').flatMap(name => {
    const match = name.trim().match(/^(.*?) \((\d+(?:,\s*\d+)*)\)$/);
    if (statement.source_name.includes(';') && match) return match[2].split(/,\s*/).includes(String(id)) ? [match[1]] : [];
    return [name.trim()];
  });
}

function matchStatement(statement, features, sourceState, sourceNameValid) {
  const matches = [];
  const ids = idsOf(statement);
  const field = statement.source_fids?.length ? 'FID' : 'OBJECTID';
  const translated = translateOwnerClassification(statement.classification);
  if (translated.scope === 'policy') return { scope: 'policy', links: [], status: 'policy_only' };
  if (ids.length) {
    for (const id of ids) {
      const candidates = features.filter(feature => feature.identifiers.some(item => item.field === field && item.value === String(id)));
      const names = expectedNames(statement, id).map(normalizedName).filter(Boolean);
      const candidate = candidates.length === 1 ? candidates[0] : null;
      const nameMatch = candidate && names.includes(normalizedName(candidate.original_name));
      const expectedHash = statement.geometry_fingerprints?.[String(id)];
      const hashMatch = candidate && expectedHash === candidate.geometry_fingerprint;
      let status = !candidates.length ? 'unmatched' : candidates.length > 1 ? 'ambiguous' : !sourceNameValid ? 'source_dataset_mismatch'
        : sourceState === 'mismatch' ? 'source_version_mismatch'
          : expectedHash && !hashMatch ? 'geometry_mismatch'
            : !nameMatch && !hashMatch ? (names.length ? 'name_mismatch' : 'identifier_only')
              : sourceState === 'verified' || hashMatch ? 'matched' : 'matched_unpinned';
      matches.push({ identifier: { field, value: String(id) }, status, candidate_feature_ids: candidates.map(row => row.feature_id), matched_feature_id: status.startsWith('matched') ? candidate.feature_id : null,
        expected_names: expectedNames(statement, id), name_corroborated: Boolean(nameMatch), expected_geometry_fingerprint: expectedHash || null,
        geometry_comparison: expectedHash ? (hashMatch ? 'equal' : candidate ? 'different' : 'unavailable') : 'not_comparable_no_reference_fingerprint' });
    }
  } else {
    const names = (statement.source_names || [statement.source_name]).map(normalizedName).filter(Boolean);
    const candidates = features.filter(feature => names.includes(normalizedName(feature.original_name)));
    // Name-only groups remain candidates. Even a matching count cannot prove the
    // identity of members in an unversioned archive or replace an ID crosswalk.
    matches.push({ identifier: null, status: candidates.length ? 'name_group_pending' : 'unmatched', candidate_feature_ids: candidates.map(row => row.feature_id), matched_feature_id: null,
      expected_count: statement.feature_count ?? null, actual_count: candidates.length, expected_names: names, geometry_comparison: 'not_comparable_no_reference_fingerprint' });
  }
  return { scope: translated.scope, links: matches, status: matches.every(match => match.status === 'matched') ? 'matched'
    : matches.every(match => ['matched', 'matched_unpinned'].includes(match.status)) ? 'matched_unpinned' : 'unresolved' };
}

function resolveFeature(feature, assertions, issues) {
  const linked = assertions.filter(assertion => assertion.match.links.some(link => link.matched_feature_id === feature.feature_id));
  const eligible = linked.filter(assertion => assertion.scope === 'feature' && assertion.verification_status === 'owner_confirmed');
  const dimensions = {};
  for (const dimension of Object.keys(CLASSIFICATION_DIMENSIONS)) {
    const candidates = eligible.filter(assertion => assertion.classification[dimension] !== 'unknown');
    const superseded = candidates.filter(assertion => EXPLICIT_REVISIONS.some(revision => revision.dimension === dimension && revision.prior === assertion.decision_id && candidates.some(other => other.decision_id === revision.replacement)));
    const active = candidates.filter(assertion => !superseded.includes(assertion));
    const values = [...new Set(active.map(assertion => assertion.classification[dimension]))];
    const conflict = values.length > 1;
    const value = values.length === 1 ? values[0] : 'unknown';
    dimensions[dimension] = { value, verification_status: conflict ? 'conflicting' : !active.length ? 'unresolved'
      : active.every(assertion => assertion.match.links.filter(link => link.matched_feature_id === feature.feature_id).every(link => link.status === 'matched')) ? 'owner_confirmed' : 'provisional',
      assertion_ids: active.map(assertion => assertion.assertion_id), superseded_assertion_ids: superseded.map(assertion => assertion.assertion_id) };
    if (conflict) issues.push({ floor: feature.floor, code: 'conflicting_classification', feature_id: feature.feature_id, dimension, values, assertion_ids: active.map(assertion => assertion.assertion_id), message: 'Conflicting claims retained; effective value withheld.' });
  }
  const classification = Object.fromEntries(Object.entries(dimensions).map(([key, value]) => [key, value.value]));
  if (!validateClassification(classification).valid) throw new Error('Importer produced an invalid classification');
  return { ...feature, classification, dimensions, linked_assertion_ids: linked.map(assertion => assertion.assertion_id),
    verification_status: Object.values(dimensions).some(value => value.verification_status === 'conflicting') ? 'conflicting'
      : Object.values(dimensions).some(value => value.verification_status === 'provisional') ? 'provisional'
        : Object.values(dimensions).some(value => value.verification_status === 'owner_confirmed') ? 'owner_confirmed' : 'unresolved',
    classification_complete: Object.values(classification).every(value => value !== 'unknown'),
    geometry_validation_status: 'not_performed_stage_1', gross_area_verified: false };
}

export function reconcileOwnerData(inputs) {
  const issues = [], floors = [], sources = [], decisions = [], assertions = [], allFeatures = [];
  for (const input of [...inputs].sort((a, b) => a.floor - b.floor)) {
    const { floor, source_dataset, register_path } = input;
    let geojson, register;
    try { geojson = parse(input.source_bytes); if (geojson.type !== 'FeatureCollection' || !Array.isArray(geojson.features)) throw new Error('FeatureCollection required'); }
    catch (error) { issues.push({ floor, code: 'invalid_source', message: error.message }); floors.push({ floor, import_status: 'invalid_source' }); continue; }
    const source_sha256 = sha256(input.source_bytes);
    const catalog = buildFloorCatalog(geojson, floor, source_dataset);
    const features = geojson.features.map((feature, index) => {
      const geometry_fingerprint = sha256(canonicalJson(feature.geometry ?? null));
      const catalog_key = catalog.data.features[index].properties.__roomSearchKey;
      return { feature_id: `${catalog_key}@${source_sha256}:${geometry_fingerprint}`, catalog_key, source_row: index, floor, source_dataset, source_sha256, geometry_fingerprint,
        geometry_type: feature.geometry?.type ?? null, identifiers: roomIdentifiers(feature), original_name: feature.properties?.name ?? feature.properties?.roomname ?? null,
        source_label: { value: feature.properties?.name ?? feature.properties?.roomname ?? null, evidence_kind: 'source_label', verification_status: 'source_derived' } };
    });
    const source = { floor, source_dataset, source_sha256, source_feature_count: features.length, declared_crs: geojson.crs ?? null,
      register_path, register_sha256: input.register_bytes ? sha256(input.register_bytes) : null };
    sources.push(source);
    if (!geojson.crs) issues.push({ floor, code: 'source_crs_not_declared', message: 'No source CRS member. Geographic coordinates are not independent CRS verification; validate before area calculations.' });
    const identifiers = new Map();
    for (const feature of features) for (const id of feature.identifiers) {
      const key = `${id.field}:${id.value}`;
      if (!identifiers.has(key)) identifiers.set(key, []);
      identifiers.get(key).push(feature.feature_id);
    }
    for (const [identifier, feature_ids] of identifiers) if (feature_ids.length > 1) issues.push({ floor, code: 'duplicate_source_identifier', identifier, feature_ids, message: 'Duplicate identifier within a floor/source; never select the first row.' });
    try { register = parse(input.register_bytes); }
    catch (error) { issues.push({ floor, code: 'invalid_register_json', message: input.register_error || error.message }); }
    const validation = validateOwnerRegister(register, floor);
    source.register_validation = validation;
    if (!validation.valid) {
      issues.push({ floor, code: 'invalid_register_schema', errors: validation.errors, message: 'Register quarantined; no classifications imported.' });
      allFeatures.push(...features.map(feature => resolveFeature(feature, [], issues)));
      floors.push({ floor, import_status: 'invalid_register', source_features: features.length, owner_decisions: Array.isArray(register?.decisions) ? register.decisions.length : null });
      continue;
    }
    const metadata = { ...register }; delete metadata.decisions;
    source.register_metadata = metadata;
    source.owner_source_dataset = register.source;
    source.expected_source_sha256 = register.source_geojson_sha256 ?? null;
    source.source_version_status = register.source_geojson_sha256 ? (register.source_geojson_sha256 === source_sha256 ? 'verified' : 'mismatch') : 'unverified';
    const basename = source_dataset.split('/').at(-1);
    const sourceNameValid = register.source.trim().split('/').at(-1).trim() === basename;
    if (!sourceNameValid) issues.push({ floor, code: 'source_dataset_mismatch', message: 'Register source basename differs from selected authoritative source.' });
    if (source.source_version_status !== 'verified') issues.push({ floor, code: source.source_version_status === 'mismatch' ? 'source_version_mismatch' : 'source_version_unpinned', expected: source.expected_source_sha256, actual: source_sha256, message: source.source_version_status === 'mismatch' ? 'Register archive checksum differs from current file; historical bindings withheld.' : 'Register supplies no archive checksum. ID plus name matches are provisional current-source bindings, not verified geometry continuity.' });
    if (register.source_feature_count !== undefined && register.source_feature_count !== features.length) issues.push({ floor, code: 'source_feature_count_mismatch', expected: register.source_feature_count, actual: features.length, message: 'Register feature count differs from current source.' });
    const floorDecisions = [], floorAssertions = [];
    register.decisions.forEach((decision, index) => {
      const path = `/decisions/${index}`;
      const normalized = { decision_id: decision.verification_id, floor, original_status: decision.status, ...classifyVerification(decision.status), provenance: { register_path, register_sha256: source.register_sha256, json_pointer: path, owner_source_dataset: register.source }, raw: decision };
      floorDecisions.push(normalized);
      for (const statement of normalizeStatements(decision, path)) {
        const translation = translateOwnerClassification(statement.classification);
        const match = matchStatement(statement, features, source.source_version_status, sourceNameValid);
        const assertion = { assertion_id: `${decision.verification_id}:${statement.pointer}`, decision_id: decision.verification_id, floor, original_status: statement.status,
          ...classifyVerification(statement.status), raw_classification: statement.classification, classification: translation.classification, scope: translation.scope,
          provenance: { ...normalized.provenance, json_pointer: statement.pointer }, adaptation: statement.adaptation ?? null, match };
        floorAssertions.push(assertion);
        if (!translation.mapped) issues.push({ floor, code: 'unmapped_classification', decision_id: decision.verification_id, classification: statement.classification, message: 'Owner vocabulary preserved without inferred dimensional translation.' });
        if (translation.scope === 'undigitized_subarea') issues.push({ floor, code: 'undigitized_subarea', decision_id: decision.verification_id, message: 'Claim concerns a subarea; parent IDs do not identify its geometry. No whole-feature classification applied.' });
        if (assertion.verification_status !== 'owner_confirmed') issues.push({ floor, code: 'nonconfirmed_decision', decision_id: decision.verification_id, original_status: statement.status, message: 'Historical, partial, unresolved or invalid evidence retained separately from confirmed classifications.' });
        for (const link of match.links) if (!['matched', 'matched_unpinned'].includes(link.status)) issues.push({ floor, code: link.status, decision_id: decision.verification_id, ...link, message: 'No verified binding applied; candidate identities retained for review.' });
      }
    });
    for (const rule of register.model_rules || []) {
      issues.push({ floor, code: 'conditional_model_rule', rule_id: rule.rule_id, ...classifyVerification(rule.status), message: rule.applicability || rule.limitation || rule.interpretation });
    }
    for (const unresolved of register.unresolved || []) issues.push({ floor, code: 'owner_unresolved', ...unresolved, message: unresolved.issue });
    if (register.next_pending) issues.push({ floor, code: 'owner_next_pending', message: register.next_pending });
    const resolved = features.map(feature => resolveFeature(feature, floorAssertions, issues));
    const confirmedAssertions = floorAssertions.filter(assertion => assertion.verification_status === 'owner_confirmed' && assertion.scope === 'feature');
    const coverage = new Set(confirmedAssertions.flatMap(assertion => assertion.match.links.map(link => link.matched_feature_id).filter(Boolean)));
    const pinnedCoverage = new Set(confirmedAssertions.flatMap(assertion => assertion.match.links.filter(link => link.status === 'matched').map(link => link.matched_feature_id)));
    const decisionHas = predicate => floorDecisions.filter(decision => floorAssertions.filter(assertion => assertion.decision_id === decision.decision_id).some(predicate)).length;
    const floorIssues = issues.filter(issue => issue.floor === floor);
    floors.push({ floor, import_status: 'reconciled_with_review_items', source_features: features.length, owner_decisions: floorDecisions.length, model_rules: (register.model_rules || []).length,
      owner_status_inventory: histogram(floorDecisions.map(decision => decision.original_status)), normalized_status_inventory: histogram(floorDecisions.map(decision => decision.verification_status)),
      features_covered_by_confirmed_decisions: coverage.size, features_with_version_verified_confirmed_binding: pinnedCoverage.size,
      unmatched_decisions: decisionHas(assertion => assertion.match.links.some(link => link.status === 'unmatched')),
      ambiguous_decisions: decisionHas(assertion => assertion.match.links.some(link => link.status === 'ambiguous')),
      pending_identity_decisions: decisionHas(assertion => assertion.match.status === 'unresolved'),
      policy_only_decisions: decisionHas(assertion => assertion.match.status === 'policy_only'),
      unresolved_classifications: resolved.filter(feature => !feature.classification_complete).length,
      features_without_confirmed_decision_binding: features.length - coverage.size,
      unresolved_by_dimension: Object.fromEntries(Object.keys(CLASSIFICATION_DIMENSIONS).map(dimension => [dimension, resolved.filter(feature => feature.classification[dimension] === 'unknown').length])),
      source_version_mismatches: source.source_version_status === 'mismatch' ? 1 : 0,
      geometry_mismatches: floorAssertions.reduce((count, assertion) => count + assertion.match.links.filter(link => link.status === 'geometry_mismatch').length, 0),
      geometry_reference_status: floorAssertions.some(assertion => assertion.match.links.some(link => link.expected_geometry_fingerprint)) ? 'see_assertion_links' : 'not_comparable_no_reference_fingerprints',
      duplicate_source_identifiers: floorIssues.filter(issue => issue.code === 'duplicate_source_identifier').length,
      conflicting_dimensions: floorIssues.filter(issue => issue.code === 'conflicting_classification').length });
    decisions.push(...floorDecisions); assertions.push(...floorAssertions); allFeatures.push(...resolved);
  }
  for (let floor = 0; floor <= 7; floor++) if (!inputs.some(input => input.floor === floor)) issues.push({ floor, code: 'missing_floor_input', message: 'Required floor source/register pair missing.' });
  const input_version = `sha256:${sha256(canonicalJson(sources.map(({ floor, source_sha256, register_sha256 }) => ({ floor, source_sha256, register_sha256 }))))}`;
  return { schema_version: CLASSIFICATION_SCHEMA_VERSION, importer_version: IMPORTER_VERSION, input_version, production_activation: false, stage: 1,
    methodology: { identity: 'Floor + authoritative dataset + ID + exact normalized name (or supplied geometry fingerprint); source checksums gate verified binding. Names normalize case and whitespace only. No fuzzy or OBJECTID-only approvals.',
      fingerprint: 'SHA-256 of key-sorted JSON geometry, including type, holes, coordinates, order and Z; exact representation fingerprint, not geometric equivalence.',
      coverage: 'Distinct features linked to owner-confirmed whole-feature assertions; includes explicitly provisional ID-plus-name matches. Version-verified coverage is reported separately.',
      unresolved: 'Feature has at least one unknown independent dimension. This is not an unknown-use count or an area.',
      geometry: 'Stage 1 records fingerprints only. Topology, CRS, area and footprint validation are deferred; zero mismatches with absent references does not establish geometry equality.' },
    explicit_revisions: EXPLICIT_REVISIONS, sources, floors, decisions, assertions, features: allFeatures,
    issues: issues.map((issue, index) => ({ issue_id: `RECON-${String(index + 1).padStart(5, '0')}`, ...issue })) };
}
