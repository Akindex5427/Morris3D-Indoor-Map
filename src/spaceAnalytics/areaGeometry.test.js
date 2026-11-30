import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { projectUTM16, projectAreaPoint, inverseAreaPoint, prepareAreaGeometry, validateMetricGeometry,
  validateSourceCoordinates, planarArea, overlay, measureRelationships, metricBounds } from './areaGeometry';

const ring = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
const box = (x, y, w, h) => [[ring(x, y, w, h)]];
const geometry = coordinates => ({ type: 'MultiPolygon', coordinates });
const geographic = coordinates => geometry(coordinates.map(p => p.map(r => r.map(inverseAreaPoint))));

describe('Stage 2 projection and numerical references', () => {
  it('matches the independent PROJ UTM example after shifting central meridian to zone 16', () => {
    // PROJ documentation: lon12,lat56 in zone32 => 687071.44,6210141.33.
    // Zone16 has central meridian -87 instead of 9: equivalent longitude -84.
    const [e, n] = projectUTM16([-84, 56]);
    expect(Math.abs(e - 687071.44)).toBeLessThan(0.01);
    expect(Math.abs(n - 6210141.33)).toBeLessThan(0.01);
  });
  it('has exact central-meridian false easting and equatorial northing', () => {
    const [e, n] = projectUTM16([-87, 0]);
    expect(e).toBeCloseTo(500000, 7); expect(n).toBeCloseTo(0, 7);
  });
  it('matches independent numerical integration of WGS84 meridian distance', () => {
    // Simpson integration of the ellipsoidal meridional radius, independent of
    // the transverse-Mercator implementation used by proj4.
    const latitude = 37.7153 * Math.PI / 180, a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f);
    const count = 2000, h = latitude / count;
    const radius = phi => a * (1 - e2) / (1 - e2 * Math.sin(phi) ** 2) ** 1.5;
    let sum = radius(0) + radius(latitude);
    for (let i = 1; i < count; i++) sum += (i % 2 ? 4 : 2) * radius(i * h);
    const expected = 0.9996 * sum * h / 3;
    expect(Math.abs(projectUTM16([-87, 37.7153])[1] - expected)).toBeLessThan(1e-6);
  });
  it.each([[-89.2211, 37.7149], [-89.2205, 37.7153], [-89.2198, 37.7157]])('round-trips local source point %j', (lon, lat) => {
    const result = inverseAreaPoint(projectAreaPoint([lon, lat]));
    expect(result[0]).toBeCloseTo(lon, 11); expect(result[1]).toBeCloseTo(lat, 11);
  });
  it('measures a known 100 by 60 metre rectangle after geographic conversion', () => {
    const result = prepareAreaGeometry(geographic(box(-50, -30, 100, 60)));
    expect(result.status).toBe('VERIFIED'); expect(Math.abs(result.area_m2 - 6000)).toBeLessThan(0.001);
  });
  it('converges when edge sampling is doubled and preserves the original geometry', () => {
    const input = geographic(box(-50, -30, 100, 60)), original = JSON.stringify(input);
    const coarse = prepareAreaGeometry(input), fine = prepareAreaGeometry(input, { edgeStep: 0.00001 });
    expect(Math.abs(coarse.area_m2 - fine.area_m2)).toBeLessThan(0.00001);
    expect(JSON.stringify(input)).toBe(original);
  });
  it('accepts absent CRS only with valid local lon/lat coordinates', () => {
    const data = { type: 'FeatureCollection', features: [{ geometry: geographic(box(0, 0, 10, 10)) }] };
    expect(validateSourceCoordinates(data).status).toBe('VERIFIED');
    expect(validateSourceCoordinates({ ...data, crs: { properties: { name: 'EPSG:3857' } } }).status).toBe('INVALID');
    expect(validateSourceCoordinates({ ...data, crs: { properties: { name: 'EPSG:4326' } } }).status).toBe('VERIFIED');
  });
  it('rejects swapped axes, distant coordinates and non-finite positions', () => {
    for (const coordinates of [[[[[37.715, -89.22], [37.716, -89.22], [37.716, -89.21], [37.715, -89.22]]]], box(1, 1, 1, 1), [[[[NaN, 1], [1, 2], [3, 4], [NaN, 1]]]]]) {
      expect(prepareAreaGeometry(geometry(coordinates)).status).toBe('INVALID');
    }
  });
});

describe('Stage 2 topology and boolean operations', () => {
  it.each([
    ['unclosed', [[[[0, 0], [2, 0], [2, 2], [0, 2]]]]],
    ['self crossing', [[[[0, 0], [2, 2], [2, 0], [0, 2], [0, 0]]]]],
    ['degenerate', [[[[0, 0], [1, 0], [2, 0], [0, 0]]]]],
    ['hole outside shell', [[ring(0, 0, 2, 2), ring(5, 5, 1, 1)]]],
    ['overlapping holes', [[ring(0, 0, 10, 10), ring(1, 1, 4, 4), ring(2, 2, 4, 4)]]],
    ['overlapping MultiPolygon parts', [...box(0, 0, 5, 5), ...box(1, 1, 5, 5)]],
    ['empty polygon', [[]]], ['empty MultiPolygon', []],
    ['non-finite', [[[[0, 0], [Infinity, 0], [2, 2], [0, 0]]]]],
  ])('rejects %s without repairing coordinates', (_name, coordinates) => {
    expect(validateMetricGeometry(geometry(coordinates)).status).toBe('INVALID');
  });
  it('accepts reversed winding with a warning, and measures a hole analytically', () => {
    const result = validateMetricGeometry(geometry([[ring(0, 0, 10, 10).reverse(), ring(2, 2, 4, 4)]]));
    expect(result.status).toBe('VERIFIED'); expect(result.area_m2).toBe(84); expect(result.warnings.length).toBeGreaterThan(0);
  });
  it('retains tiny valid holes and disjoint multipolygon parts', () => {
    const result = validateMetricGeometry(geometry([[ring(0, 0, 10, 10), ring(1, 1, 0.01, 0.01)], ...box(20, 0, 2, 3)]));
    expect(result.status).toBe('VERIFIED'); expect(result.area_m2).toBeCloseTo(105.9999, 8);
  });
  it('distinguishes raw sum, union, intersection and difference', () => {
    const a = box(0, 0, 10, 10), b = box(5, 0, 10, 10);
    expect(planarArea(a) + planarArea(b)).toBe(200);
    expect(planarArea(overlay('union', a, b))).toBe(150);
    expect(planarArea(overlay('intersection', a, b))).toBe(50);
    expect(planarArea(overlay('difference', a, b))).toBe(50);
    expect(planarArea(overlay('union', b, a))).toBe(150);
  });
  it('does not double-count nested, duplicate or boundary-touching polygons', () => {
    const a = box(0, 0, 10, 10), child = box(2, 2, 2, 2), touching = box(10, 0, 10, 10);
    expect(planarArea(overlay('union', a, a, child))).toBe(100);
    expect(planarArea(overlay('intersection', a, touching))).toBe(0);
    expect(planarArea(overlay('union', a, touching))).toBe(200);
    expect(overlay('difference', child, a)).toEqual([]);
  });
  it('subtracts holes and keeps large coordinate arithmetic stable', () => {
    const a = box(500000, 4200000, 10, 10), hole = box(500002, 4200002, 4, 4);
    expect(planarArea(overlay('difference', a, hole))).toBe(84);
  });
  it('refuses invalid clipping inputs instead of using polyclip implicit repair', () => {
    const invalid = [[[[0, 0], [2, 2], [2, 0], [0, 2], [0, 0]]]];
    expect(() => overlay('union', invalid)).toThrow();
    expect(() => overlay('difference', null, box(0, 0, 1, 1))).toThrow();
    expect(() => overlay('intersection', invalid, [])).toThrow();
    expect(() => overlay('difference', [], invalid)).toThrow();
  });
  it('measures a concave L and an island inside a polygon hole without filling the hole', () => {
    const concave = [[[[0, 0], [6, 0], [6, 2], [2, 2], [2, 6], [0, 6], [0, 0]]]];
    const withHole = [[ring(0, 0, 10, 10), ring(2, 2, 6, 6)], ...box(4, 4, 2, 2)];
    expect(validateMetricGeometry(geometry(concave)).area_m2).toBe(20);
    expect(validateMetricGeometry(geometry(withHole)).area_m2).toBe(68);
    expect(planarArea(overlay('intersection', withHole, box(2, 2, 6, 6)))).toBe(4);
    expect(planarArea(overlay('difference', withHole, box(4, 4, 2, 2)))).toBe(64);
  });
  it('preserves elevation-distinct identities while reporting horizontal containment', () => {
    const rows = [box(0, 0, 10, 10), box(2, 2, 2, 2)].map((coordinates, index) => ({ id: `f${index}`, coordinates,
      bounds: metricBounds(coordinates), area_m2: planarArea(coordinates), elevation: { height: index * 3 } }));
    const result = measureRelationships(rows);
    expect(result.relationships[0]).toMatchObject({ relation: 'b_within_a', intersection_area_m2: 4, elevation_metadata_differ: true });
    expect(rows).toHaveLength(2);
  });
});

describe('Stage 2 current-source projection convergence', () => {
  const ledger = JSON.parse(fs.readFileSync('data/space-analytics/phase1/owner-reconciliation.json', 'utf8'));
  it.each(ledger.sources)('validates F$floor and converges with twice as many edge samples', source => {
    const bytes = fs.readFileSync(`public${source.source_dataset}`);
    const data = JSON.parse(bytes.toString('utf8'));
    expect(validateSourceCoordinates(data).status).toBe('VERIFIED');
    let accumulatedDelta = 0;
    for (const feature of data.features) {
      const normal = prepareAreaGeometry(feature.geometry);
      const fine = prepareAreaGeometry(feature.geometry, { edgeStep: 0.00001 });
      expect(normal.status).toBe('VERIFIED'); expect(fine.status).toBe('VERIFIED');
      const delta = Math.abs(normal.area_m2 - fine.area_m2);
      expect(delta).toBeLessThan(0.0001); accumulatedDelta += delta;
    }
    expect(accumulatedDelta).toBeLessThan(0.001);
    expect(fs.readFileSync(`public${source.source_dataset}`).equals(bytes)).toBe(true);
  }, 30000);
});
