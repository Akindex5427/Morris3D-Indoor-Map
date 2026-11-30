// Test-only support for the owner-authorized Option C source-version contract.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { expect } from "vitest";
import proj4 from "proj4";
import GeoJSONReader from "jsts/org/locationtech/jts/io/GeoJSONReader.js";
import RelateOp from "jsts/org/locationtech/jts/operation/relate/RelateOp.js";
import { normalizeRoomName } from "../routeAnchors";
import contracts from "./f1-routing-contracts.json";

export { contracts };

const canonical = (value) => {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  return `{${Object.keys(value).sort().map((key) =>
    `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
};
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

export const authenticatedF1Room = (repoRoot, rooms, fixture) => {
  for (const [source, expected] of Object.entries(contracts.sourceHashes)) {
    expect(sha256(fs.readFileSync(path.join(repoRoot, source))), source).toBe(expected);
  }
  const matches = rooms.filter((room) =>
    room.properties?.[contracts.idField] === fixture.objectId);
  expect(matches, `F1 individual OBJECTID ${fixture.objectId} must be unique`).toHaveLength(1);
  const room = matches[0];
  expect(room.properties.level).toBe(contracts.floor);
  expect(room.geometry.type).toBe("Polygon");
  expect(sha256(canonical(room.geometry)), `Historical FID ${fixture.historicalFid} footprint`).toBe(fixture.geometrySha256);
  return room;
};

export const expectEncodedF1Target = (target, room, fixture, router, index) => {
  expect(target?.debug?.source).toBe("level1_centerline_anchor");
  expect(target.debug.anchorFeatureId).toBe(fixture.anchorFeatureId);
  expect(target.debug.anchorRole).toBe(fixture.anchorRole);
  const candidates = index.get(normalizeRoomName(room.properties.name)) ?? [];
  const selected = candidates.filter((anchor) =>
    anchor.featureId === fixture.anchorFeatureId && anchor.role === fixture.anchorRole);
  expect(selected).toHaveLength(1);
  expect(selected[0].coordinates).toEqual(fixture.raw);
  // Raw encoded coordinates and graph-resolved points are different contracts.
  const snap = router.snapToGraph(selected[0].coordinates);
  expect(snap?.componentId).toBe(0);
  expect(target.debug.snappedTarget).toEqual(snap);
  expect(target.coordinates).toEqual(snap.point);
  expect(target.coordinates).not.toEqual(fixture.raw);
  expect(target.coordinates.lng).toBeCloseTo(fixture.resolved.lng, 12);
  expect(target.coordinates.lat).toBeCloseTo(fixture.resolved.lat, 12);
};

// Independent JSTS topology over the supplied obstacle geometries. This does
// not trust router diagnostics, which suppress collisions for unsimplified paths.
const project = (coordinates) => typeof coordinates[0] === "number"
  ? proj4("EPSG:4326", "+proj=utm +zone=16 +datum=WGS84 +units=m +no_defs", coordinates.slice(0, 2))
  : coordinates.map(project);

export const expectF1RouteIntegrity = (result, startTarget, endTarget, router, obstacles) => {
  const diagnostics = JSON.stringify({error: result.error, debug: result.debug});
  expect(result.success, diagnostics).toBe(true);
  expect(result.coordinates.length, diagnostics).toBeGreaterThan(1);
  expect(result.renderCoordinates.length, diagnostics).toBeGreaterThan(1);
  const segments = result.debug?.renderedSegments ?? [];
  expect(segments.length, diagnostics).toBeGreaterThan(0);
  expect(segments).toHaveLength(result.coordinates.length - 1);
  expect(segments.filter((segment) => !segment.valid || segment.intersectsObstacle), diagnostics).toEqual([]);
  expect(result.distance).toBeGreaterThan(0);
  expect(result.debug.validationFallbackUsed).toBe(false);
  expect(result.debug.startSnap.componentId).toBe(result.debug.endSnap.componentId);
  expect(result.debug.finalGraphStart).toEqual(startTarget.coordinates);
  expect(result.debug.finalGraphEnd).toEqual(endTarget.coordinates);
  expect(result.debug.finalGraphEnd).toEqual(result.debug.endSnap.point);
  expect(result.renderCoordinates.at(-1)).toEqual(endTarget.coordinates);
  expect(result.coordinates.at(-1)).toEqual(endTarget.coordinates);
  const graph = router.getGraph();
  const nodes = result.debug.graphNodeIds;
  expect(nodes.length).toBeGreaterThan(1);
  expect(nodes).toHaveLength(result.renderCoordinates.length);
  nodes.forEach((id, i) => {
    const node = graph.nodes.get(id);
    expect(node, `Missing graph node ${id}`).toBeDefined();
    expect(result.renderCoordinates[i]).toEqual(graph.projection.unproject(node.point.x, node.point.y));
    if (i) expect((graph.adjacency.get(nodes[i - 1]) ?? []).some((edge) => edge.nodeId === id), `Missing graph edge ${nodes[i - 1]} -> ${id}`).toBe(true);
  });
  const reader = new GeoJSONReader();
  expect(obstacles.features.length).toBeGreaterThan(0);
  const polygons = obstacles.features.map((feature) => reader.read({
    type: feature.geometry.type, coordinates: project(feature.geometry.coordinates),
  }));
  for (const [kind, coordinates] of [["computed", result.coordinates], ["rendered", result.renderCoordinates]]) {
    const line = reader.read({type: "LineString", coordinates: project(coordinates.map(({lng, lat}) => [lng, lat]))});
    expect(line.getLength(), kind).toBeGreaterThan(0);
    const intersections = polygons.flatMap((polygon, i) => {
      const relation = RelateOp.relate(line, polygon);
      return relation.isDisjoint() ? [] : [{obstacle: i, relation: relation.toString()}];
    });
    expect(intersections, `${kind} route intersects supplied obstacles; ${diagnostics}`).toEqual([]);
  }
};
