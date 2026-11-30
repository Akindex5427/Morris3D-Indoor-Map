import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FLOOR_POLYGON_MAP, ROOM_FLOORS } from '../utils/roomCatalog.js';
import { canonicalJson, reconcileOwnerData, sha256, validateOwnerRegister } from './ownerReconciliation.js';

const feature = (id = 1, name = 'Study', offset = 0, field = 'OBJECTID') => ({ type: 'Feature', id, properties: { [field]: id, name }, geometry: { type: 'Polygon', coordinates: [[[-89 + offset, 37], [-88.999 + offset, 37], [-88.999 + offset, 37.001], [-89 + offset, 37]]] } });
const decision = (overrides = {}) => ({ verification_id: 'F1-001', objectids: [1], source_name: 'Study', classification: 'public_group_study_rooms', status: 'owner_confirmed', ...overrides });
function input({ floor = 1, features = [feature()], decisions = [decision()], pinned = true, register = {} } = {}) {
  const source_dataset = `/floor-${floor}.geojson`;
  const source_bytes = Buffer.from(JSON.stringify({ type: 'FeatureCollection', features }));
  const data = { floor: `F${floor}`, source: `archive.zip / floor-${floor}.geojson`, decisions, ...(pinned ? { source_geojson_sha256: sha256(source_bytes) } : {}), ...register };
  return { floor, source_dataset, source_bytes, register_path: `F${floor}.json`, register_bytes: Buffer.from(JSON.stringify(data)) };
}
const reconcile = options => reconcileOwnerData([input(options)]);

describe('owner-register reconciliation', () => {
  it('binds a unique floor/source/ID/name and pinned version with auditable provenance', () => {
    const data = reconcile();
    expect(data.features[0]).toMatchObject({ classification: { functional: 'study', access: 'public', physical: 'unknown' }, verification_status: 'owner_confirmed', gross_area_verified: false });
    expect(data.assertions[0].match.links[0].status).toBe('matched');
    expect(data.decisions[0].provenance.json_pointer).toBe('/decisions/0');
    expect(data.floors[0].features_with_version_verified_confirmed_binding).toBe(1);
  });
  it('marks unpinned ID-plus-name bindings provisional and never counts them as version-verified', () => {
    const data = reconcile({ pinned: false });
    expect(data.features[0].verification_status).toBe('provisional');
    expect(data.floors[0]).toMatchObject({ features_covered_by_confirmed_decisions: 1, features_with_version_verified_confirmed_binding: 0 });
  });
  it('rejects reused IDs with a different name and retains candidate identity', () => {
    const data = reconcile({ features: [feature(1, 'Mechanical')] });
    expect(data.assertions[0].match.links[0].status).toBe('name_mismatch');
    expect(data.assertions[0].match.links[0].candidate_feature_ids).toHaveLength(1);
    expect(data.features[0].classification.access).toBe('unknown');
  });
  it('withholds a stale source even when the same ID and name survive', () => {
    const data = reconcile({ register: { source_geojson_sha256: 'a'.repeat(64) } });
    expect(data.assertions[0].match.links[0].status).toBe('source_version_mismatch');
    expect(data.features[0].classification.access).toBe('unknown');
  });
  it('detects a supplied geometry mismatch and accepts a corroborating fingerprint for an unnamed feature', () => {
    const anonymous = feature(1, null);
    const good = decision({ source_name: null, geometry_fingerprints: { 1: sha256(canonicalJson(anonymous.geometry)) } });
    expect(reconcile({ features: [anonymous], decisions: [good] }).assertions[0].match.links[0].status).toBe('matched');
    const bad = { ...good, geometry_fingerprints: { 1: '0'.repeat(64) } };
    expect(reconcile({ features: [anonymous], decisions: [bad] }).assertions[0].match.links[0].status).toBe('geometry_mismatch');
  });
  it('never treats an unnamed same-number ID as sufficient corroboration', () => {
    const data = reconcile({ features: [feature(1, null)], decisions: [decision({ source_name: null })] });
    expect(data.assertions[0].match.links[0].status).toBe('identifier_only');
    expect(data.features[0].verification_status).toBe('unresolved');
  });
  it('reports duplicate IDs as ambiguous rather than choosing the first feature', () => {
    const data = reconcile({ features: [feature(), feature(1, 'Study', 0.001)] });
    expect(data.floors[0].ambiguous_decisions).toBe(1);
    expect(new Set(data.features.map(row => row.feature_id)).size).toBe(2);
    expect(data.features.every(row => row.classification.access === 'unknown')).toBe(true);
  });
  it('keeps identical OBJECTIDs on different floors separate', () => {
    const data = reconcileOwnerData([input(), input({ floor: 2, decisions: [decision({ verification_id: 'F2-001', classification: 'restricted_staff_workspace' })] })]);
    expect(data.features.map(row => row.classification.access)).toEqual(['public', 'staff_restricted']);
    expect(data.features[0].feature_id).not.toBe(data.features[1].feature_id);
  });
  it('preserves FID zero and does not substitute OBJECTID for FID', () => {
    const data = reconcile({ floor: 0, features: [feature(0, 'Study', 0, 'FID')], decisions: [decision({ verification_id: 'F0-001', objectids: [], source_fids: [0] })] });
    expect(data.assertions[0].match.links[0].status).toBe('matched');
    const wrong = reconcile({ floor: 0, features: [feature(0, 'Study')], decisions: [decision({ verification_id: 'F0-001', objectids: [], source_fids: [0] })] });
    expect(wrong.assertions[0].match.links[0].status).toBe('unmatched');
  });
  it('separates decision counts from group coverage and recognizes qualified group names', () => {
    const data = reconcile({ features: [feature(1, 'Staff'), feature(2, 'Office')], decisions: [decision({ objectids: [1, 2], source_name: 'Staff (1); Office (2)', classification: 'restricted_staff_and_office_workspace' })] });
    expect(data.floors[0]).toMatchObject({ owner_decisions: 1, features_covered_by_confirmed_decisions: 2 });
  });
  it('retains multipart and per-ID classification mappings without flattening their semantics', () => {
    const multi = decision({ parts: [{ objectids: [1], source_names: ['Exit'], classification: 'emergency_only_exit' }, { objectids: [2], source_names: ['Exit'], classification: 'routine_public_and_emergency_exit' }] });
    const data = reconcile({ features: [feature(1, 'Exit'), feature(2, 'Exit')], decisions: [multi] });
    expect(data.floors[0].owner_decisions).toBe(1);
    expect(data.assertions).toHaveLength(2);
    expect(data.features.map(row => row.classification.access)).toEqual(['emergency_only', 'public']);
    const perId = decision({ objectids: [1, 2], source_names: ['Exit', 'Exit'], classification: { 1: 'emergency_only_exit', 2: 'routine_public_and_emergency_exit' } });
    expect(reconcile({ features: [feature(1, 'Exit'), feature(2, 'Exit')], decisions: [perId] }).features.map(row => row.classification.access)).toEqual(['emergency_only', 'public']);
  });
  it('retains name-only groups as candidates, including wrong declared group counts', () => {
    const data = reconcile({ decisions: [decision({ objectids: [], source_names: ['Study'], feature_count: 100 })] });
    expect(data.assertions[0].match.links[0]).toMatchObject({ status: 'name_group_pending', expected_count: 100, actual_count: 1 });
    expect(data.floors[0].features_covered_by_confirmed_decisions).toBe(0);
  });
  it('withholds historical, partial and unknown statuses without discarding original evidence', () => {
    for (const status of ['historical_interpretation_documented_not_reconfirmed', 'owner_confirmed_partial', 'future_approval']) {
      const data = reconcile({ decisions: [decision({ status })] });
      expect(data.features[0].classification.access).toBe('unknown');
      expect(data.decisions[0].raw.status).toBe(status);
    }
  });
  it('does not apply an undigitized customer-area accessibility claim to the cafe workspace', () => {
    const data = reconcile({ decisions: [decision({ classification: 'staff_workspace_not_wheelchair_accessible' }), decision({ verification_id: 'F1-002', classification: 'public_customer_service_area_wheelchair_accessible' })] });
    expect(data.features[0].classification.accessibility).toBe('confirmed_not_wheelchair_accessible');
    expect(data.issues.some(issue => issue.code === 'undigitized_subarea')).toBe(true);
  });
  it('reports conflicting assertions without arbitrary last-decision precedence', () => {
    const data = reconcile({ decisions: [decision(), decision({ verification_id: 'F1-002', classification: 'restricted_staff_workspace' })] });
    expect(data.features[0].dimensions.access).toMatchObject({ value: 'unknown', verification_status: 'conflicting' });
    expect(data.issues.some(issue => issue.code === 'conflicting_classification')).toBe(true);
  });
  it('applies only documented dimension-specific revisions and retains superseded evidence', () => {
    const data = reconcile({ decisions: [decision({ verification_id: 'F1-011', classification: 'emergency_only_circulation' }), decision({ verification_id: 'F1-058', classification: 'public_routine_bidirectional_entry_exit' })] });
    expect(data.features[0].classification.access).toBe('public');
    expect(data.features[0].dimensions.access.superseded_assertion_ids).toHaveLength(1);
    expect(data.decisions).toHaveLength(2);
  });
  it('quarantines malformed schemas, duplicated decisions, wrong floors and incomplete per-ID mappings', () => {
    const base = JSON.parse(input().register_bytes);
    for (const register of [null, { ...base, floor: 'F7' }, { ...base, decisions: {} }, { ...base, decisions: [decision(), decision()] }, { ...base, decisions: [decision({ objectids: [1, 2], classification: { 1: 'emergency_only_exit' } })] }]) {
      expect(validateOwnerRegister(register, 1).valid).toBe(false);
    }
    const data = reconcile({ decisions: [decision(), decision()] });
    expect(data.assertions).toHaveLength(0);
    expect(data.floors[0].import_status).toBe('invalid_register');
  });
  it('reports missing files and malformed JSON instead of manufacturing zero decisions', () => {
    const missing = input(); delete missing.register_bytes;
    const invalid = { ...input(), register_bytes: Buffer.from('{') };
    for (const item of [missing, invalid]) {
      const data = reconcileOwnerData([item]);
      expect(data.floors[0].owner_decisions).toBeNull();
      expect(data.issues.some(issue => issue.code === 'invalid_register_json')).toBe(true);
    }
  });
  it('is deterministic, does not mutate inputs and changes identities when source geometry changes', () => {
    const source = input(); const before = source.source_bytes.toString();
    expect(reconcileOwnerData([source])).toEqual(reconcileOwnerData([source]));
    expect(source.source_bytes.toString()).toBe(before);
    expect(reconcile({ features: [feature(1, 'Study', 0.001)] }).features[0].feature_id).not.toBe(reconcile().features[0].feature_id);
  });
});

describe('actual F0–F7 register contracts', () => {
  const inputs = ROOM_FLOORS.map(floor => ({ floor, source_dataset: FLOOR_POLYGON_MAP[floor], source_bytes: fs.readFileSync(`public${FLOOR_POLYGON_MAP[floor]}`), register_path: `data/owner-verification/F${floor}_owner_verification_register.json`, register_bytes: fs.readFileSync(`data/owner-verification/F${floor}_owner_verification_register.json`) }));
  const data = reconcileOwnerData(inputs);
  const assertion = (id, term) => data.assertions.find(row => row.decision_id === id && (!term || row.raw_classification === term));
  it('parses all eight distinct schemas and preserves every raw owner decision', () => {
    expect(data.floors.map(floor => floor.owner_decisions)).toEqual([12, 88, 9, 13, 10, 8, 7, 5]);
    expect(data.floors.map(floor => floor.source_features)).toEqual([148, 355, 243, 288, 199, 149, 138, 90]);
    for (const item of inputs) expect(data.decisions.filter(row => row.floor === item.floor).map(row => row.raw)).toEqual(JSON.parse(item.register_bytes).decisions);
    expect(data.sources.every(source => source.register_validation.valid)).toBe(true);
  });
  it('keeps the F0 rule owner-reconfirmed but conditional and historical rows unapproved', () => {
    expect(data.sources[0].source_version_status).toBe('mismatch');
    expect(data.decisions.filter(row => row.floor === 0).every(row => row.verification_status === 'historical_interpretation')).toBe(true);
    expect(data.sources[0].register_metadata.model_rules[0].status).toBe('owner_reconfirmed_2026-11-06');
    expect(data.features.filter(row => row.floor === 0).every(row => row.classification.access === 'unknown')).toBe(true);
    expect(data).not.toHaveProperty('metrics');
  });
  it('splits F6 multipart decisions and F7 per-ID values into separately traceable assertions', () => {
    expect(data.assertions.filter(row => row.decision_id === 'F6-003')).toHaveLength(2);
    expect(assertion('F6-006', 'emergency_only_exit').match.links[0].identifier.value).toBe('143');
    expect(assertion('F6-006', 'routine_public_and_emergency_exit').match.links[0].identifier.value).toBe('144');
    expect(assertion('F7-004', 'public_wheelchair_accessible_elevator_F0_F7').match.links[0].identifier.value).toBe('94');
    expect(data.assertions.filter(row => row.decision_id === 'F7-004' && row.classification.access === 'public')).toHaveLength(3);
  });
  it('never transfers F1 cafe customer accessibility to the staff workspace', () => {
    const cafe = data.features.filter(row => row.floor === 1 && row.original_name === 'Delytes Cafe');
    expect(cafe).toHaveLength(16);
    expect(cafe.every(row => row.classification.access === 'staff_restricted' && row.classification.accessibility === 'confirmed_not_wheelchair_accessible')).toBe(true);
    expect(assertion('F1-078').scope).toBe('undigitized_subarea');
  });
  it('preserves production deactivation and all current geometry-verification limitations', () => {
    expect(JSON.parse(fs.readFileSync('data/space-analytics/current.json', 'utf8')).production_activation).toBe(false);
    expect(data.production_activation).toBe(false);
    expect(data.features.every(row => row.gross_area_verified === false)).toBe(true);
    expect(data.floors.every(floor => floor.features_with_version_verified_confirmed_binding === 0)).toBe(true);
    expect(data.issues.filter(issue => issue.code === 'source_crs_not_declared')).toHaveLength(8);
  });
});
