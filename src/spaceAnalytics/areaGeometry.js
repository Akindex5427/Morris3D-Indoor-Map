import proj4 from 'proj4';
import { union, intersection, difference } from 'polyclip-ts';
import GeoJSONReader from 'jsts/org/locationtech/jts/io/GeoJSONReader';
import IsValidOp from 'jsts/org/locationtech/jts/operation/valid/IsValidOp';
import OverlayOp from 'jsts/org/locationtech/jts/operation/overlay/OverlayOp';
import GeoJSONWriter from 'jsts/org/locationtech/jts/io/GeoJSONWriter';

export const AREA_METHOD = Object.freeze({
  version: 'morris-horizontal-utm16/v1', source_crs: 'OGC:CRS84', measurement_crs: 'EPSG:32616',
  definition: '+proj=utm +zone=16 +datum=WGS84 +units=m +no_defs',
  units: 'm2', quantity: '2D horizontal projected grid area',
  precision: 'IEEE-754 binary64; unrounded calculations; suggested display 0.01 m2',
  absolute_tolerance_m2: 1e-6, relative_tolerance: 1e-9,
  max_source_edge_step_degrees: 0.00002,
  overlay_policy: 'polyclip-ts with strict output validation; audited JSTS floating overlay retry on failure, without snapping or source repair',
  z_policy: 'Preserve source Z and elevation metadata; exclude Z from horizontal area, never merge source identities.',
  warning: 'Grid area is not ground/surface area, survey certification, or owner approval. No Shape_Area values are used.',
});
export const SITE_BOUNDS = Object.freeze([-89.23, 37.70, -89.21, 37.73]);
const transform = proj4('EPSG:4326', AREA_METHOD.definition);
// Translation only, to keep clipping and shoelace arithmetic near zero.
const origin = transform.forward([-89.2205, 37.7153]);
export const projectAreaPoint = point => {
  const p = transform.forward(point.slice(0, 2));
  return [p[0] - origin[0], p[1] - origin[1]];
};
export const inverseAreaPoint = point => transform.inverse([point[0] + origin[0], point[1] + origin[1]]);
export const projectUTM16 = point => transform.forward(point.slice(0, 2));
export const areaTolerance = area => Math.max(AREA_METHOD.absolute_tolerance_m2, Math.abs(area) * AREA_METHOD.relative_tolerance);
const reader = new GeoJSONReader();
const writer = new GeoJSONWriter();
// A synchronous, reentrant diagnostic scope. No library precision/global
// geometry settings are changed; every scope is restored even after an error.
let auditScope = null;
export function withOverlayAudit(action) {
  const previous = auditScope, events = [];
  auditScope = events;
  try { return { result: action(), events }; } finally { auditScope = previous; }
}
export const polygonParts = geometry => geometry?.type === 'Polygon' ? [geometry.coordinates]
  : geometry?.type === 'MultiPolygon' ? geometry.coordinates : null;
const samePosition = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

// Translated shoelace with compensated summation, independent of ring winding.
export function signedRingArea(ring) {
  const [x, y] = ring[0];
  let sum = 0, compensation = 0;
  for (let i = 1; i < ring.length; i++) {
    const term = (ring[i - 1][0] - x) * (ring[i][1] - y) - (ring[i][0] - x) * (ring[i - 1][1] - y);
    const corrected = term - compensation, next = sum + corrected;
    compensation = (next - sum) - corrected;
    sum = next;
  }
  return sum / 2;
}

export function planarArea(coordinates) {
  const value = coordinates.reduce((total, polygon) => total + Math.abs(signedRingArea(polygon[0]))
    - polygon.slice(1).reduce((holes, ring) => holes + Math.abs(signedRingArea(ring)), 0), 0);
  if (!Number.isFinite(value) || value < 0) throw new Error('Invalid planar area');
  return value;
}

function checkRings(parts, geographic) {
  if (!Array.isArray(parts) || !parts.length) throw new Error('Empty or unsupported polygon geometry');
  const warnings = [], dimensions = new Set();
  for (const [p, polygon] of parts.entries()) {
    if (!Array.isArray(polygon) || !polygon.length) throw new Error(`Empty polygon ${p}`);
    for (const [r, ring] of polygon.entries()) {
      if (!Array.isArray(ring) || ring.length < 4) throw new Error(`Ring ${p}/${r} needs at least four positions`);
      for (const point of ring) {
        if (!Array.isArray(point) || ![2, 3].includes(point.length) || !point.every(Number.isFinite)) throw new Error(`Invalid/non-finite position in ring ${p}/${r}`);
        dimensions.add(point.length);
        if (geographic && (Math.abs(point[0]) > 180 || Math.abs(point[1]) > 90)) throw new Error('Coordinates outside longitude/latitude range');
      }
      if (!samePosition(ring[0], ring.at(-1))) throw new Error(`Unclosed ring ${p}/${r}`);
      if (new Set(ring.map(point => JSON.stringify(point.slice(0, 2)))).size < 3) throw new Error(`Degenerate ring ${p}/${r}`);
      if (ring.slice(1).some((point, i) => samePosition(point, ring[i]))) warnings.push(`repeated_consecutive_position:${p}/${r}`);
      if ((signedRingArea(ring) > 0) !== (r === 0)) warnings.push(`non_RFC_winding:${p}/${r}`);
    }
  }
  if (dimensions.size !== 1) throw new Error('Inconsistent coordinate dimensions');
  return warnings;
}

function checkTopology(coordinates) {
  if (!coordinates.length) return;
  const validity = new IsValidOp(reader.read({ type: 'MultiPolygon', coordinates }));
  if (!validity.isValid()) throw new Error(validity.getValidationError()?.getMessage() || 'Invalid polygon topology');
}

export function validateMetricGeometry(geometry) {
  try {
    const parts = polygonParts(geometry), warnings = checkRings(parts, false);
    checkTopology(parts);
    const area = planarArea(parts);
    if (area <= AREA_METHOD.absolute_tolerance_m2) throw new Error('Zero or numerically negligible area');
    return { status: 'VERIFIED', coordinates: parts, area_m2: area, warnings, reasons: [] };
  } catch (error) { return { status: 'INVALID', coordinates: null, area_m2: null, warnings: [], reasons: [error.message] }; }
}

function projectRing(ring, step) {
  const projected = [];
  for (let i = 1; i < ring.length; i++) {
    const a = ring[i - 1], b = ring[i];
    // GeoJSON segments are straight in longitude/latitude, not geodesic arcs.
    const count = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / step));
    if (count > 10000) throw new Error('Edge exceeds local projection scope');
    for (let k = 0; k < count; k++) projected.push(projectAreaPoint([a[0] + (b[0] - a[0]) * k / count, a[1] + (b[1] - a[1]) * k / count]));
  }
  projected.push([...projected[0]]);
  return projected;
}

export function prepareAreaGeometry(geometry, { edgeStep = AREA_METHOD.max_source_edge_step_degrees } = {}) {
  try {
    if (!(edgeStep > 0) || edgeStep > AREA_METHOD.max_source_edge_step_degrees) throw new Error('Invalid projection edge step');
    const parts = polygonParts(geometry), warnings = checkRings(parts, true);
    for (const point of parts.flat(2)) {
      if (point[0] < SITE_BOUNDS[0] || point[0] > SITE_BOUNDS[2] || point[1] < SITE_BOUNDS[1] || point[1] > SITE_BOUNDS[3]) throw new Error('Coordinates outside the validated Morris site extent; check axis order/CRS');
    }
    checkTopology(parts); // Do not let clipping reinterpret invalid source rings.
    const coordinates = parts.map(polygon => polygon.map(ring => projectRing(ring, edgeStep)));
    const measured = validateMetricGeometry({ type: 'MultiPolygon', coordinates });
    return { ...measured, warnings: [...warnings, ...measured.warnings],
      polygon_count: parts.length, hole_count: parts.reduce((n, p) => n + p.length - 1, 0),
      source_dimensions: parts[0][0][0].length };
  } catch (error) { return { status: 'INVALID', coordinates: null, area_m2: null, warnings: [], reasons: [error.message] }; }
}

export function validateSourceCoordinates(data) {
  const reasons = [], bounds = [Infinity, Infinity, -Infinity, -Infinity];
  let positions = 0;
  const declared = data?.crs?.properties?.name ?? null;
  const accepted = ['EPSG:4326', 'urn:ogc:def:crs:EPSG::4326', 'urn:ogc:def:crs:OGC:1.3:CRS84', 'OGC:CRS84', 'CRS84'];
  if (data?.crs && !accepted.includes(declared)) reasons.push('Unsupported declared CRS; no implicit datum transformation');
  if (data?.type !== 'FeatureCollection' || !Array.isArray(data.features) || !data.features.length) reasons.push('Nonempty FeatureCollection required');
  function visit(value) {
    if (!Array.isArray(value) || !value.length) return;
    if (!Array.isArray(value[0])) {
      positions++;
      if (value.length < 2 || !value.every(Number.isFinite)) { reasons.push('Non-finite or malformed source position'); return; }
      bounds[0] = Math.min(bounds[0], value[0]); bounds[1] = Math.min(bounds[1], value[1]);
      bounds[2] = Math.max(bounds[2], value[0]); bounds[3] = Math.max(bounds[3], value[1]);
    } else value.forEach(visit);
  }
  data?.features?.forEach?.(feature => visit(feature.geometry?.coordinates));
  if (!positions) reasons.push('No coordinates');
  if (bounds[0] < SITE_BOUNDS[0] || bounds[2] > SITE_BOUNDS[2] || bounds[1] < SITE_BOUNDS[1] || bounds[3] > SITE_BOUNDS[3]) reasons.push('Extent does not match Morris Library longitude/latitude order');
  return { status: reasons.length ? 'INVALID' : 'VERIFIED', declared_crs: declared,
    interpretation: 'WGS84 longitude,latitude in decimal degrees; GeoJSON convention and local-extent checks',
    bounds: Number.isFinite(bounds[0]) ? bounds : null, positions,
    evidence: ['RFC7946 section 4', 'WGS source filenames', 'Morris site extent'],
    source_datum_accuracy: 'Not independently surveyed; CRS interpretation does not certify source accuracy',
    reasons: [...new Set(reasons)], warnings: declared ? [] : ['No crs member: RFC7946 convention applied, not an invalidity'] };
}

// All boolean inputs must already be validated metric MultiPolygon coordinates.
// Empty output is a proven empty set, not a replacement for unavailable input.
export function overlay(operation, ...inputs) {
  if (!['union', 'intersection', 'difference'].includes(operation)) throw new Error('Unknown overlay operation');
  if (inputs.some(input => !Array.isArray(input))) throw new Error('Unavailable overlay input');
  // Invalid geometry must not be hidden by an empty intersecting/subtracted set.
  inputs.forEach(input => { if (input.length) { checkRings(input, false); checkTopology(input); } });
  const nonempty = inputs.filter(input => input.length);
  if (!inputs.length || !nonempty.length || (operation === 'intersection' && nonempty.length !== inputs.length) || (operation === 'difference' && !inputs[0].length)) return [];
  let result, primaryArea = null;
  try {
    result = ({ union, intersection, difference })[operation](...nonempty);
    primaryArea = planarArea(result);
    checkTopology(result);
  } catch (primaryError) {
    const polygonsOnly = geometry => geometry.type === 'Polygon' ? (geometry.coordinates.length ? [geometry.coordinates] : [])
      : geometry.type === 'MultiPolygon' ? geometry.coordinates
        : geometry.type === 'GeometryCollection' ? geometry.geometries.flatMap(polygonsOnly) : [];
    const opCode = { union: OverlayOp.UNION, intersection: OverlayOp.INTERSECTION, difference: OverlayOp.DIFFERENCE }[operation];
    let current = nonempty[0];
    try {
      for (const next of nonempty.slice(1)) {
        // Call overlayOp directly: convenience methods may invoke implicit snapping.
        const output = OverlayOp.overlayOp(reader.read({ type: 'MultiPolygon', coordinates: current }), reader.read({ type: 'MultiPolygon', coordinates: next }), opCode);
        current = polygonsOnly(writer.write(output));
      }
      checkTopology(current);
      const fallbackArea = planarArea(current);
      if (primaryArea !== null && Math.abs(fallbackArea - primaryArea) > areaTolerance(fallbackArea)) throw new Error('Independent overlay areas disagree beyond numerical tolerance');
      result = current;
      auditScope?.push({ operation, primary_failure: primaryError.message, fallback: 'JSTS OverlayOp floating precision, no snapping',
        primary_area_m2: primaryArea, result_area_m2: fallbackArea, area_delta_m2: primaryArea === null ? null : fallbackArea - primaryArea,
        source_geometry_modified: false });
    } catch (fallbackError) {
      auditScope?.push({ operation, primary_failure: primaryError.message, fallback_failure: fallbackError.message, result: 'INVALID' });
      throw new Error(`Overlay failed: ${primaryError.message}; independent retry: ${fallbackError.message}`);
    }
  }
  const area = planarArea(result), sizes = nonempty.map(planarArea);
  const upper = operation === 'union' ? sizes.reduce((a, b) => a + b, 0) : operation === 'intersection' ? Math.min(...sizes) : sizes[0];
  if (area > upper + areaTolerance(upper) || (operation === 'union' && area < Math.max(...sizes) - areaTolerance(upper))) throw new Error('Overlay area conservation failed');
  return result;
}

export const metricBounds = coordinates => coordinates.flat(2).reduce((b, p) => [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])], [Infinity, Infinity, -Infinity, -Infinity]);
export const boundsIntersect = (a, b) => a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3];

export function measureRelationships(rows) {
  const relationships = [], errors = [];
  const ordered = [...rows].sort((a, b) => a.bounds[0] - b.bounds[0]);
  for (let i = 0; i < ordered.length; i++) {
    const a = ordered[i];
    for (let j = i + 1; j < ordered.length && ordered[j].bounds[0] <= a.bounds[2]; j++) {
      const b = ordered[j];
      if (!boundsIntersect(a.bounds, b.bounds)) continue;
      try {
        const area = planarArea(overlay('intersection', a.coordinates, b.coordinates));
        if (!area) continue; // boundary contact has zero horizontal overlap
        const tolerance = areaTolerance(Math.min(a.area_m2, b.area_m2));
        const aCovered = a.area_m2 - area <= tolerance, bCovered = b.area_m2 - area <= tolerance;
        relationships.push({ feature_ids: [a.id, b.id], intersection_area_m2: area,
          relation: aCovered && bCovered ? 'coincident_2d' : aCovered ? 'a_within_b' : bCovered ? 'b_within_a' : 'partial_overlap',
          numerical_dust: area <= tolerance,
          elevation_metadata_differ: JSON.stringify(a.elevation) !== JSON.stringify(b.elevation),
          interpretation: '2D geometric relationship only; retained features may describe different heights or concepts',
          review_required: !a.footprint_candidate && !b.footprint_candidate });
      } catch (error) { errors.push({ feature_ids: [a.id, b.id], reason: error.message }); }
    }
  }
  return { relationships, errors };
}
