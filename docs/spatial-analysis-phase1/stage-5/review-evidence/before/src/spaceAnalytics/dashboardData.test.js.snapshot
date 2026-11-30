import fs from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { buildFloorCatalog } from '../utils/roomCatalog';
import { DASHBOARD_CONTRACT, validateDashboardArtifact, bindDashboardFloor, resolveDashboardFeature, selectionFeatureIds, categoryPartition, formatArea, digestBytes } from './dashboardData';

const bytes = fs.readFileSync('data/space-analytics/phase1/area-analysis.json');
let analysis;
beforeAll(async () => { analysis = await validateDashboardArtifact(bytes); });
async function boundFloor(floor) {
  const source = analysis.floors[floor].provenance.source_dataset;
  const sourceBytes = fs.readFileSync(`public${source}`), data = JSON.parse(sourceBytes.toString());
  const catalog = buildFloorCatalog(data, floor, source).data;
  return { sourceBytes, data, catalog, bound: await bindDashboardFloor(analysis, floor, sourceBytes, catalog) };
}
describe('Stage 3 reviewed artifact and map identity boundary', () => {
  it('rejects corrupt bytes and a changed calculation version even when its new hash is supplied', async () => {
    await expect(validateDashboardArtifact(new TextEncoder().encode('{}'))).rejects.toThrow(/checksum/);
    const changed = structuredClone(analysis); changed.floors[0].provenance.calculation_version = 'stale';
    const changedBytes = new TextEncoder().encode(JSON.stringify(changed));
    await expect(validateDashboardArtifact(changedBytes, { ...DASHBOARD_CONTRACT, artifactSha256: await digestBytes(changedBytes) })).rejects.toThrow(/version/);
  });
  it.each([0, 1, 2, 3, 4, 5, 6, 7])('binds F%i current geometry and preserves every Stage 2 metric', async floor => {
    const { bound } = await boundFloor(floor);
    expect(bound.result).toBe(analysis.floors[floor]);
    expect(bound.byId.size).toBe(bound.result.quality.source_feature_count);
    expect(selectionFeatureIds(bound, { kind: 'coverage' })).toEqual(bound.result.metrics.B.feature_ids);
    expect(bound.result.metrics.A.value).toBeNull(); expect(bound.result.metrics.F.value).toBeNull();
    for (const metric of [bound.result.metrics.C, bound.result.metrics.D]) {
      expect(categoryPartition(metric).reduce((sum, part) => sum + part.area, 0)).toBeCloseTo(metric.union_area_m2, 6);
      expect(metric.owner_authoritative).toBe(false);
    }
  });
  it('rejects stale source bytes, changed map geometry and changed catalog membership', async () => {
    const { sourceBytes, catalog } = await boundFloor(1);
    await expect(bindDashboardFloor(analysis, 1, new Uint8Array([...sourceBytes, 32]), catalog)).rejects.toThrow(/checksum/);
    const changed = structuredClone(catalog); changed.features[0].geometry.coordinates[0][0][0] += 0.00001;
    await expect(bindDashboardFloor(analysis, 1, sourceBytes, changed)).rejects.toThrow(/identity/);
    await expect(bindDashboardFloor(analysis, 1, sourceBytes, { ...catalog, features: [] })).rejects.toThrow(/membership/);
  });
  it('resolves a rendered Z-adjusted feature by verified catalog key and exact XY, never by historical FID alone', async () => {
    const { bound } = await boundFloor(0);
    const entry = [...bound.byId.values()].find(({ row }) => row.historical_evidence.current_fid === 96);
    const rendered = structuredClone(entry.feature);
    const lift = points => typeof points[0] === 'number' ? [points[0], points[1], 88] : points.map(lift);
    rendered.geometry.coordinates = lift(rendered.geometry.coordinates);
    expect(resolveDashboardFeature(bound, rendered)).toBe(entry.row.feature_id);
    rendered.geometry.coordinates[0][0][0] += .01;
    expect(resolveDashboardFeature(bound, rendered)).toBeNull();
    expect(resolveDashboardFeature(bound, { properties: { FID: 96 } })).toBeNull();
    expect(entry.row.historical_evidence.predecessor_fid).toBe(97);
  });
  it('returns exact artifact category membership and only verified-floor feature IDs', async () => {
    const { bound } = await boundFloor(1), category = bound.result.metrics.C.categories[0];
    expect(selectionFeatureIds(bound, { kind: 'category', dimension: 'functional', category: category.category })).toEqual(category.feature_ids);
    expect(selectionFeatureIds(bound, { kind: 'feature', id: 'old-FID-96' })).toEqual([]);
    expect(selectionFeatureIds(bound, { kind: 'shared', dimension: 'functional' }).every(id => bound.byId.has(id))).toBe(true);
  });
  it('rejects identical footprints on another floor and ambiguous unkeyed display objects', async () => {
    const { bound } = await boundFloor(1), entry = [...bound.byId.values()][0];
    const display = structuredClone(entry.feature);
    display.properties.floor = 2;
    expect(resolveDashboardFeature(bound, display)).toBeNull();
    display.properties = { floor: 1 };
    expect(resolveDashboardFeature(bound, display)).toBe(entry.row.feature_id);
    const duplicate = { ...bound, byId: new Map([...bound.byId, ['duplicate', entry]]) };
    expect(resolveDashboardFeature(duplicate, display)).toBeNull();
  });
  it('withholds zero/invalid partitions and formats unavailable versus small positive areas distinctly', () => {
    expect(categoryPartition({ union_area_m2: 0, categories: [] })).toEqual([]);
    expect(categoryPartition({ union_area_m2: 10, categories: [{ category: 'unknown', exclusive_area_m2: 3 }] })).toEqual([]);
    expect(categoryPartition({ union_area_m2: Infinity, categories: [] })).toEqual([]);
    expect(categoryPartition({ status: 'INVALID', union_area_m2: 10, categories: [{ category: 'unknown', exclusive_area_m2: 10 }] })).toEqual([]);
    expect(formatArea(null)).toBe('Unavailable'); expect(formatArea(0)).toBe('0.00'); expect(formatArea(.0001)).toBe('<0.01');
  });
});
