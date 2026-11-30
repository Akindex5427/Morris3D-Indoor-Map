import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { bindAreaSource, analyzeAreaFloor, sha256AreaInput } from './areaEngine';
import { allocateCategories, allocateByPrecedence, validateFootprint, netAreaFromEvidence, conditionalModelUncovered } from './areaAllocation';
import { inverseAreaPoint, planarArea } from './areaGeometry';
import { unknownClassification } from './classificationSchema';

const box = (x, y, w, h) => [[[[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]]];
const canonical = value => JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item)
  ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
const sourceHash = 'a'.repeat(64);
function row(id, coordinates, classification = {}, authoritative = false) {
  const values = { ...unknownClassification(), ...classification };
  return { id, coordinates, area_m2: planarArea(coordinates), owner_source_verified: authoritative,
    binding: { source_sha256: sourceHash, dimensions: Object.fromEntries(Object.entries(values).map(([key, value]) => [key, {
      value, verification_status: value === 'unknown' ? 'unresolved' : authoritative ? 'owner_confirmed' : 'provisional', assertion_ids: [`assertion:${id}:${key}`] }])) } };
}
async function fixture({ floor = 1, authoritative = false, shapes = [box(0, 0, 10, 10)], classifications = [{}] } = {}) {
  const data = { type: 'FeatureCollection', features: shapes.map((coordinates, index) => ({ type: 'Feature', properties: { name: `Room ${index}` },
    geometry: { type: 'MultiPolygon', coordinates: coordinates.map(p => p.map(r => r.map(inverseAreaPoint))) } })) };
  const bytes = new TextEncoder().encode(JSON.stringify(data)), sha = await sha256AreaInput(bytes);
  const bindings = await Promise.all(data.features.map(async (feature, index) => {
    const classification = { ...unknownClassification(), ...classifications[index] };
    return { feature_id: `F${floor}:${index}@${sha}`, catalog_key: `F${floor}:${index}`, floor, source_row: index, source_sha256: sha,
      source_dataset: '/fixture.geojson', geometry_fingerprint: await sha256AreaInput(canonical(feature.geometry)),
      classification, dimensions: row(index, shapes[index], classification, authoritative).binding.dimensions, identifiers: [], original_name: feature.properties.name };
  }));
  const ledger = { sources: [{ floor, source_dataset: '/fixture.geojson', source_sha256: sha, expected_source_sha256: authoritative ? sha : null,
    register_sha256: 'b'.repeat(64), register_path: 'synthetic-register', source_version_status: authoritative ? 'verified' : 'unverified' }], features: bindings, issues: [], input_version: 'synthetic' };
  return { bytes, ledger, floor, input: await bindAreaSource({ bytes, ledger, floor }) };
}

describe('Stage 2 category allocation and evidence gates', () => {
  it('dissolves within categories and retains ambiguous cross-category allocation', () => {
    const rows = [row('a', box(0, 0, 10, 10), { functional: 'study' }), row('b', box(5, 0, 10, 10), { functional: 'office' }), row('duplicate', box(0, 0, 10, 10), { functional: 'study' })];
    const result = allocateCategories(rows, 'functional');
    expect(result.union_area_m2).toBe(150);
    expect(result.categories.map(c => c.area_m2)).toEqual([100, 100]);
    expect(result.categories.map(c => c.exclusive_area_m2)).toEqual([50, 50]);
    expect(result.exclusive_allocation.ambiguous_shared_area_m2).toBe(50);
    expect(result.exclusive_allocation.conservation_error_m2).toBe(0);
    expect(result.categories.every(c => c.status === 'PROVISIONAL')).toBe(true);
  });
  it('retains unknown/mixed access and never converts restriction to an obstruction', () => {
    const rows = [row('a', box(0, 0, 10, 10), { access: 'staff_restricted' }), row('b', box(10, 0, 5, 10)), row('c', box(15, 0, 5, 10), { access: 'mixed' })];
    expect(allocateCategories(rows, 'access').categories.map(c => c.category)).toEqual(['mixed', 'staff_restricted', 'unknown']);
    expect(rows[0].binding.dimensions.physical.value).toBe('unknown');
  });
  it('accounts for triple-category overlap exactly once in the shared bucket', () => {
    const rows = [row('a', box(0, 0, 10, 10), { functional: 'study' }), row('b', box(5, 0, 10, 10), { functional: 'office' }), row('c', box(7, 0, 5, 10))];
    const result = allocateCategories(rows, 'functional');
    expect(result.exclusive_allocation.ambiguous_shared_area_m2).toBe(70);
    expect(result.exclusive_allocation.allocated_total_m2).toBe(150);
    expect(result.categories.find(c => c.category === 'unknown').exclusive_area_m2).toBe(0);
  });
  it('rejects precedence on provisional features and incomplete/duplicated rules', () => {
    const rows = [row('a', box(0, 0, 10, 10), { functional: 'study' })];
    const rule = { rule_id: 'test', source_sha256: sourceHash, evidence_refs: ['review'], ordered_categories: ['study'] };
    expect(() => allocateByPrecedence(rows, 'functional', rule)).toThrow(/verified/);
    const verified = [row('a', box(0, 0, 10, 10), { functional: 'study' }, true)];
    expect(() => allocateByPrecedence(verified, 'functional', { ...rule, ordered_categories: ['study', 'study'] })).toThrow(/exactly/);
  });
  it('applies explicitly verified precedence with area conservation', () => {
    const rows = [row('a', box(0, 0, 10, 10), { functional: 'study' }, true), row('b', box(5, 0, 10, 10), { functional: 'office' }, true)];
    const result = allocateByPrecedence(rows, 'functional', { rule_id: 'reviewed', source_sha256: sourceHash, evidence_refs: ['review'], ordered_categories: ['study', 'office'] });
    expect(result.categories.map(c => c.area_m2)).toEqual([100, 50]); expect(result.conservation_error_m2).toBe(0);
  });
  it('requires complete source-bound footprint evidence and flags outside geometry', () => {
    const rows = [row('floor', box(0, 0, 10, 10)), row('room', box(1, 1, 2, 2))];
    const evidence = { source_sha256: sourceHash, complete_boundary_verified: true, evidence_refs: ['owner-review'], feature_ids: ['floor'] };
    expect(validateFootprint(rows, ['floor'], null, sourceHash).status).toBe('PROVISIONAL');
    expect(validateFootprint(rows, ['floor'], evidence, sourceHash).status).toBe('VERIFIED');
    const outside = validateFootprint([...rows, row('outside', box(9, 0, 2, 2))], ['floor'], evidence, sourceHash);
    expect(outside.status).toBe('PROVISIONAL'); expect(outside.outside_union_area_m2).toBe(2);
    expect(validateFootprint(rows, ['missing'], evidence, sourceHash).status).toBe('INVALID');
  });
  it('returns unavailable net area for mixed shelves and a measured net only for complete physical evidence', () => {
    const footprint = { status: 'VERIFIED', geometry: box(0, 0, 10, 10), feature_ids: ['floor'] };
    const evidence = { source_sha256: sourceHash, complete_physical_inventory: true, evidence_refs: ['review'], feature_ids: ['shelf', 'aisle'] };
    const rows = [row('shelf', box(0, 0, 2, 10), { physical: 'obstruction' }, true), row('aisle', box(2, 0, 8, 10), { physical: 'walkable' }, true)];
    expect(netAreaFromEvidence({ footprint, rows, sourceSha256: sourceHash, evidence }).value).toBe(80);
    const mixed = [row('collections', box(0, 0, 10, 10), { physical: 'mixed_walkable_obstruction' }, true)];
    expect(netAreaFromEvidence({ footprint, rows: mixed, sourceSha256: sourceHash, evidence }).value).toBeNull();
  });
  it('withholds net area for ambiguous components, provisional walkability and unbound inventories', () => {
    const footprint = { status: 'VERIFIED', geometry: box(0, 0, 10, 10), feature_ids: ['floor'] };
    const evidence = { source_sha256: sourceHash, complete_physical_inventory: true, evidence_refs: ['review'], feature_ids: ['part'] };
    for (const physical of ['structural_component', 'staircase_component', 'elevator_component', 'unknown', 'mixed_walkable_obstruction']) {
      const rows = [row('part', box(0, 0, 10, 10), { physical }, true)];
      expect(netAreaFromEvidence({ footprint, rows, sourceSha256: sourceHash, evidence }).status).toBe('UNAVAILABLE');
    }
    const rows = [row('part', box(0, 0, 10, 10), { physical: 'walkable' })];
    expect(netAreaFromEvidence({ footprint, rows, sourceSha256: sourceHash, evidence }).value).toBeNull();
    rows[0] = row('part', box(0, 0, 10, 10), { physical: 'walkable' }, true);
    expect(netAreaFromEvidence({ footprint, rows, sourceSha256: sourceHash, evidence: { ...evidence, feature_ids: [] } }).value).toBeNull();
    expect(netAreaFromEvidence({ footprint, rows, sourceSha256: 'wrong-source', evidence }).value).toBeNull();
  });
  it('keeps F0-P01 conditional, source-bound and separate from physical walkability', () => {
    const footprint = { status: 'VERIFIED', geometry: box(0, 0, 10, 10), feature_ids: ['floor'] };
    const rows = [row('floor', footprint.geometry), row('room', box(0, 0, 4, 10))];
    expect(conditionalModelUncovered({ footprint, rows, sourceSha256: sourceHash }).value).toBeNull();
    const result = conditionalModelUncovered({ footprint, rows, sourceSha256: sourceHash,
      rule: { rule_id: 'F0-P01', source_sha256: sourceHash, current_source_adopted: true, evidence_refs: ['review'] } });
    expect(result.value).toBe(60); expect(result.status).toBe('PROVISIONAL'); expect(result.warnings[0]).toMatch(/not physical/);
  });
});

describe('Stage 2 provenance and integrated metrics', () => {
  it('rejects changed source bytes before matching IDs or names', async () => {
    const f = await fixture();
    const changed = new TextEncoder().encode(new TextDecoder().decode(f.bytes).replace('Room 0', 'Room X'));
    await expect(bindAreaSource({ ...f, bytes: changed })).rejects.toThrow(/checksum/);
    expect(() => analyzeAreaFloor({ ...f.input })).toThrow(/bindAreaSource/);
  });
  it('rejects a geometry-fingerprint mismatch even when IDs are unchanged', async () => {
    const f = await fixture(); f.ledger.features[0].geometry_fingerprint = '0'.repeat(64);
    await expect(bindAreaSource(f)).rejects.toThrow(/identity mismatch/);
  });
  it('measures valid geometry without promoting provisional owner categories', async () => {
    const f = await fixture({ classifications: [{ functional: 'office', access: 'staff_restricted' }] });
    const result = analyzeAreaFloor(f.input);
    expect(result.metrics.B.status).toBe('VERIFIED'); expect(result.metrics.B.owner_authoritative).toBe(false);
    expect(result.metrics.B.value).toBeCloseTo(100, 3);
    expect(result.metrics.C.categories[0].status).toBe('PROVISIONAL');
    expect(result.metrics.A.value).toBeNull(); expect(result.metrics.E.value).toBeNull(); expect(result.metrics.F.value).toBeNull();
    expect(Object.isFrozen(f.input.data.features[0].geometry)).toBe(true);
  });
  it('keeps candidate footprint out of category totals and makes gross unavailable without evidence', async () => {
    const f = await fixture({ shapes: [box(0, 0, 10, 10), box(1, 1, 2, 2)], classifications: [{ area_role: 'complete_footprint' }, { functional: 'study' }] });
    const result = analyzeAreaFloor(f.input);
    expect(result.metrics.B.value).toBeCloseTo(100, 3); expect(result.metrics.raw_sum.value).toBeCloseTo(104, 3);
    expect(result.metrics.C.union_area_m2).toBeCloseTo(4, 3); expect(result.metrics.A.status).toBe('UNAVAILABLE');
    expect(result.metrics.footprint_candidate.status).toBe('PROVISIONAL');
  });
  it('supports a verified complete footprint when independently bound evidence is supplied', async () => {
    const f = await fixture({ authoritative: true, shapes: [box(0, 0, 10, 10), box(1, 1, 2, 2)], classifications: [{ area_role: 'complete_footprint' }, { functional: 'study' }] });
    const result = analyzeAreaFloor(f.input, { footprintEvidence: { source_sha256: f.input.source.source_sha256,
      feature_ids: [f.input.bindings[0].feature_id], complete_boundary_verified: true, owner_authoritative: true, evidence_refs: ['independent-boundary-review'] } });
    expect(result.metrics.A.status).toBe('VERIFIED'); expect(result.metrics.A.owner_authoritative).toBe(true);
  });
  it('retains F0 checksum conflict and returns no historical area as a current metric', async () => {
    const f = await fixture({ floor: 0 }); f.ledger.sources[0].expected_source_sha256 = 'e'.repeat(64);
    const input = await bindAreaSource(f), result = analyzeAreaFloor(input);
    expect(result.metrics.F0_model.value).toBeNull(); expect(result.quality.verified_classification_features).toBe(0);
  });
  it('excludes invalid features explicitly and reports partial coverage without repairing them', async () => {
    const crossing = [[[[0, 0], [2, 2], [2, 0], [0, 2], [0, 0]]]];
    const f = await fixture({ shapes: [box(0, 0, 10, 10), crossing], classifications: [{}, {}] });
    const result = analyzeAreaFloor(f.input);
    expect(result.metrics.B).toMatchObject({ status: 'PROVISIONAL', calculation_status: 'VERIFIED' });
    expect(result.metrics.B.value).toBeCloseTo(100, 3);
    expect(result.metrics.B.excluded_feature_ids).toEqual([f.input.bindings[1].feature_id]);
    expect(result.features[1].measurement).toMatchObject({ status: 'INVALID', value: null });
    expect(result.quality.geometry_invalid_count).toBe(1);
    const allInvalid = await fixture({ shapes: [crossing] });
    expect(analyzeAreaFloor(allInvalid.input).metrics.B).toMatchObject({ status: 'INVALID', value: null });
  });
  it('binds all real F0-F7 sources and refuses stale source substitution', async () => {
    const ledger = JSON.parse(fs.readFileSync('data/space-analytics/phase1/owner-reconciliation.json', 'utf8'));
    for (const source of ledger.sources) {
      const input = await bindAreaSource({ bytes: fs.readFileSync(`public${source.source_dataset}`), ledger, floor: source.floor });
      expect(input.bindings.length).toBe(source.source_feature_count);
      expect(input.source.expected_source_sha256).not.toBe(input.source.source_sha256);
    }
  }, 15000);
});
