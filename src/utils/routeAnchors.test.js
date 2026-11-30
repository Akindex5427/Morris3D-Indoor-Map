import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { computeMultiFloorRoute, IndoorRouter } from "../../routing";
import {
  authenticatedF1Room,
  contracts,
  expectEncodedF1Target,
  expectF1RouteIntegrity,
} from "./__fixtures__/f1RoutingAssertions";
import {
  buildRoomAnchorIndex,
  getRoomCentroid,
  resolveRoomRoutingTarget,
} from "./routeAnchors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "../..");

const readGeoJson = (relativePath) =>
  JSON.parse(fs.readFileSync(path.join(repoRoot, relativePath), "utf8"));

const centerlines = readGeoJson("public/room_level_1_centerlines.geojson");
const walkable = readGeoJson("public/room_level_1_walkable.geojson");
const obstacles = readGeoJson("public/room_level_1_obstacle_buffered.geojson");
const rooms = readGeoJson("public/rooms-level-01-WGS.geojson").features;
const level3Centerlines = readGeoJson("public/room_level_3_centerlines.geojson");
const level3Walkable = readGeoJson("public/room_level_3_walkable.geojson");
const level3Obstacles = readGeoJson(
  "public/room_level_3_obstacle_buffered.geojson",
);
const level3Rooms = readGeoJson("public/rooms-level-03-WGS.geojson").features;
const level4Centerlines = readGeoJson("public/room_level_4_centerlines.geojson");
const level4Rooms = readGeoJson("public/rooms-level-04-WGS.geojson").features;
const level5Centerlines = readGeoJson("public/room_level_5_centerlines.geojson");
const level5Walkable = readGeoJson("public/room_level_5_walkable.geojson");
const level5Obstacles = readGeoJson(
  "public/room_level_5_obstacle_buffered.geojson",
);
const level5Rooms = readGeoJson("public/rooms-level-5-WGS.geojson").features;
const level6Centerlines = readGeoJson("public/room_level_6_centerlines.geojson");
const level6Rooms = readGeoJson("public/rooms-level-6-WGS.geojson").features;
const level7Centerlines = readGeoJson("public/room_level_7_centerlines.geojson");
const level7Walkable = readGeoJson("public/room_level_7_walkable.geojson");
const level7Obstacles = readGeoJson(
  "public/room_level_7_obstacle_buffered.geojson",
);
const level7Rooms = readGeoJson("public/rooms-level-7-WGS.geojson").features;
const basementCenterlines = readGeoJson("public/basement_centerlines.geojson");
const basementWalkable = readGeoJson("public/room_basement_walkable.geojson");
const basementObstacles = readGeoJson(
  "public/room_basement_obstacle_buffered.geojson",
);
const basementRooms = readGeoJson("public/rooms-basement-WGS.geojson").features;

const router = new IndoorRouter(centerlines, walkable, obstacles, {
  maxSnapDistanceMeters: 50,
  nodeToleranceMeters: 0.05,
  validationSampleStepMeters: 0.5,
  simplifyCollinearPoints: false,
});
const roomAnchorIndex = buildRoomAnchorIndex(centerlines);
const level3Router = new IndoorRouter(
  level3Centerlines,
  level3Walkable,
  level3Obstacles,
  {
    maxSnapDistanceMeters: 50,
    nodeToleranceMeters: 0.05,
    validationSampleStepMeters: 0.5,
    simplifyCollinearPoints: false,
  },
);
const level3RoomAnchorIndex = buildRoomAnchorIndex(level3Centerlines);
const level4CenterlineOnlyRouter = new IndoorRouter(
  level4Centerlines,
  null,
  null,
  {
    maxSnapDistanceMeters: 50,
    nodeToleranceMeters: 0.5,
    validationSampleStepMeters: 0.5,
    simplifyCollinearPoints: false,
  },
);
const level4RoomAnchorIndex = buildRoomAnchorIndex(level4Centerlines);
const level5Router = new IndoorRouter(
  level5Centerlines,
  level5Walkable,
  level5Obstacles,
  {
    maxSnapDistanceMeters: 50,
    nodeToleranceMeters: 0.05,
    validationSampleStepMeters: 0.5,
    simplifyCollinearPoints: false,
  },
);
const level5RoomAnchorIndex = buildRoomAnchorIndex(level5Centerlines);
const level6Router = new IndoorRouter(
  level6Centerlines,
  null,
  null,
  {
    maxSnapDistanceMeters: 50,
    nodeToleranceMeters: 0.05,
    validationSampleStepMeters: 0.5,
    simplifyCollinearPoints: false,
  },
);
const level6RoomAnchorIndex = buildRoomAnchorIndex(level6Centerlines);
const level7Router = new IndoorRouter(
  level7Centerlines,
  level7Walkable,
  level7Obstacles,
  {
    maxSnapDistanceMeters: 50,
    nodeToleranceMeters: 0.05,
    validationSampleStepMeters: 0.5,
    simplifyCollinearPoints: false,
  },
);
const level7CenterlineOnlyRouter = new IndoorRouter(
  level7Centerlines,
  null,
  null,
  {
    maxSnapDistanceMeters: 50,
    nodeToleranceMeters: 0.05,
    validationSampleStepMeters: 0.5,
    simplifyCollinearPoints: false,
  },
);
const level7RoomAnchorIndex = buildRoomAnchorIndex(level7Centerlines);
const basementRouter = new IndoorRouter(
  basementCenterlines,
  basementWalkable,
  basementObstacles,
  {
    maxSnapDistanceMeters: 50,
    nodeToleranceMeters: 0.05,
    validationSampleStepMeters: 0.5,
    simplifyCollinearPoints: false,
  },
);
const basementRoomAnchorIndex = buildRoomAnchorIndex(basementCenterlines);

const getRoom = (roomFeatures, name) => {
  const room = roomFeatures.find(
    (feature) =>
      String(feature.properties?.name ?? "").toLowerCase() ===
      name.toLowerCase(),
  );

  if (!room) {
    throw new Error(`Unable to find room "${name}" in the requested dataset.`);
  }

  return room;
};

const expectCoordinateClose = (
  actual,
  expected,
  epsilon = 0.00005,
) => {
  expect(actual).toBeTruthy();
  expect(Math.abs(actual.lng - expected.lng)).toBeLessThanOrEqual(epsilon);
  expect(Math.abs(actual.lat - expected.lat)).toBeLessThanOrEqual(epsilon);
};

describe("room_level_1 routing anchors", () => {
  // These historical physical contracts do not certify current occupancy,
  // public desk access, surveyed entrances, or wheelchair accessibility.
  it("S5-H10 uses the encoded anchor for the western historical Honors footprint (F1 OBJECTID 164)", () => {
    const room = authenticatedF1Room(repoRoot, rooms, contracts.physical.west);
    const target = resolveRoomRoutingTarget({
      room,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "destination",
    });
    const centroid = getRoomCentroid(room);

    expect(target?.debug?.source).toBe("level1_centerline_anchor");
    expectCoordinateClose(target?.coordinates, {
      lng: -89.22052834598013,
      lat: 37.71504417328312,
    });
    expect(target?.coordinates?.lng).not.toBe(centroid?.lng);
    expect(target?.coordinates?.lat).not.toBe(centroid?.lat);
    expectEncodedF1Target(target, room, contracts.physical.west, router, roomAnchorIndex);
  });

  it("S5-H11 routes the first historical desk component to the western historical Honors footprint (17 to 164) without crossing obstacles", () => {
    const startRoom = authenticatedF1Room(repoRoot, rooms, contracts.physical.deskFirst);
    const endRoom = authenticatedF1Room(repoRoot, rooms, contracts.physical.west);
    const startTarget = resolveRoomRoutingTarget({
      room: startRoom,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: endRoom,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "destination",
    });

    const result = router.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expect(
      (result.debug?.renderedSegments ?? []).every(
        (segment) => segment.valid && !segment.intersectsObstacle,
      ),
    ).toBe(true);
    expectCoordinateClose(result.debug?.finalGraphEnd, endTarget.coordinates);
    expectEncodedF1Target(startTarget, startRoom, contracts.physical.deskFirst, router, roomAnchorIndex);
    expectEncodedF1Target(endTarget, endRoom, contracts.physical.west, router, roomAnchorIndex);
    expectF1RouteIntegrity(result, startTarget, endTarget, router, obstacles);
  });

  it("S5-H12 keeps the first-desk route to the eastern historical CTE footprint (17 to 98) on the graph and stops at its anchor", () => {
    const startRoom = authenticatedF1Room(repoRoot, rooms, contracts.physical.deskFirst);
    const endRoom = authenticatedF1Room(repoRoot, rooms, contracts.physical.east);
    const startTarget = resolveRoomRoutingTarget({
      room: startRoom,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: endRoom,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "destination",
    });

    expect(startTarget?.coordinates).toBeTruthy();
    expect(endTarget?.debug?.source).toBe("level1_centerline_anchor");

    const result = router.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expect(
      (result.debug?.renderedSegments ?? []).every(
        (segment) => segment.valid && !segment.intersectsObstacle,
      ),
    ).toBe(true);
    expectCoordinateClose(result.debug?.finalGraphEnd, endTarget.coordinates);
    expectEncodedF1Target(startTarget, startRoom, contracts.physical.deskFirst, router, roomAnchorIndex);
    expectEncodedF1Target(endTarget, endRoom, contracts.physical.east, router, roomAnchorIndex);
    expectF1RouteIntegrity(result, startTarget, endTarget, router, obstacles);
  });
});

describe("room_level_1 current source names (version-specific, not occupancy certification)", () => {
  it.each(contracts.currentNames)("selects and routes to OBJECTID $objectId: $name", ({objectId, name, physicalKey}) => {
    const fixture = contracts.physical[physicalKey];
    expect(fixture.objectId).toBe(objectId);
    const room = authenticatedF1Room(repoRoot, rooms, fixture);
    expect(room.properties.name).toBe(name);
    const startRoom = authenticatedF1Room(repoRoot, rooms, contracts.physical.deskFirst);
    const startTarget = resolveRoomRoutingTarget({room: startRoom, floorId: 1, router, roomAnchorIndex, role: "start"});
    const endTarget = resolveRoomRoutingTarget({room, floorId: 1, router, roomAnchorIndex, role: "destination"});
    expectEncodedF1Target(startTarget, startRoom, contracts.physical.deskFirst, router, roomAnchorIndex);
    expectEncodedF1Target(endTarget, room, fixture, router, roomAnchorIndex);
    const result = router.computeRoute(startTarget.coordinates, endTarget.coordinates);
    expectF1RouteIntegrity(result, startTarget, endTarget, router, obstacles);
  });

  it("keeps current Honors98 and CTE164 identities, geometries and selected graph approaches distinct", () => {
    const selected = contracts.currentNames.map(({name, physicalKey}) => {
      const fixture = contracts.physical[physicalKey];
      const room = authenticatedF1Room(repoRoot, rooms, fixture);
      expect(room.properties.name).toBe(name);
      const target = resolveRoomRoutingTarget({room, floorId: 1, router, roomAnchorIndex, role: "destination"});
      expectEncodedF1Target(target, room, fixture, router, roomAnchorIndex);
      return {room, target};
    });
    expect(selected[0].room.properties.OBJECTID).not.toBe(selected[1].room.properties.OBJECTID);
    expect(selected[0].room.geometry).not.toEqual(selected[1].room.geometry);
    expect(selected[0].target.coordinates).not.toEqual(selected[1].target.coordinates);
    expect(selected[0].target.debug.anchorFeatureId).not.toBe(selected[1].target.debug.anchorFeatureId);
    expect(selected[0].target.debug.snappedTarget.nodeId).not.toBe(selected[1].target.debug.snappedTarget.nodeId);
  });
});

describe("room_basement routing anchors", () => {
  it("routes national union catalog from the connected basement centerline component", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(basementRooms, "national union catalog"),
      floorId: 0,
      router: basementRouter,
      roomAnchorIndex: basementRoomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(basementRooms, "dewey books 001 to 330"),
      floorId: 0,
      router: basementRouter,
      roomAnchorIndex: basementRoomAnchorIndex,
      role: "destination",
    });

    expect(startTarget?.debug?.source).toBe("level0_centerline_anchor");
    expect(endTarget?.debug?.source).toBe("level0_centerline_anchor");

    const result = basementRouter.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expect(result.renderCoordinates.length).toBeGreaterThan(1);
    expect(result.debug?.startSnap?.componentId).toBe(
      result.debug?.endSnap?.componentId,
    );
  });
});

describe("room_level_3 routing anchors", () => {
  it("uses the encoded centerline anchor for Lerner music studio", () => {
    const room = getRoom(level3Rooms, "lerner music studio");
    const target = resolveRoomRoutingTarget({
      room,
      floorId: 3,
      router: level3Router,
      roomAnchorIndex: level3RoomAnchorIndex,
      role: "destination",
    });
    const centroid = getRoomCentroid(room);

    expect(target?.debug?.source).toBe("level3_centerline_anchor");
    expectCoordinateClose(target?.coordinates, {
      lng: -89.22041143693973,
      lat: 37.71527946778371,
    }, 0.0001);
    expect(target?.coordinates?.lng).not.toBe(centroid?.lng);
    expect(target?.coordinates?.lat).not.toBe(centroid?.lat);
  });

  it("routes SIU Press to Lerner music studio on the level-3 centerline graph", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(level3Rooms, "siu press"),
      floorId: 3,
      router: level3Router,
      roomAnchorIndex: level3RoomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(level3Rooms, "lerner music studio"),
      floorId: 3,
      router: level3Router,
      roomAnchorIndex: level3RoomAnchorIndex,
      role: "destination",
    });

    const result = level3Router.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expect(
      (result.debug?.renderedSegments ?? []).every(
        (segment) => segment.valid && !segment.intersectsObstacle,
      ),
    ).toBe(true);
    expectCoordinateClose(result.debug?.finalGraphEnd, endTarget.coordinates);
  });
});

describe("room_level_4 centerline routing", () => {
  it("uses encoded centerline anchors for level-4 group study compartments", () => {
    const target = resolveRoomRoutingTarget({
      room: getRoom(level4Rooms, "group study 0420d"),
      floorId: 4,
      router: level4CenterlineOnlyRouter,
      roomAnchorIndex: level4RoomAnchorIndex,
      role: "destination",
    });

    expect(target?.debug?.source).toBe("level4_centerline_anchor");
    expect(target?.debug?.snappedTarget).toBeTruthy();
  });

  it("keeps level-4 routes on the dedicated centerline graph", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(level4Rooms, "library conference 0480a"),
      floorId: 4,
      router: level4CenterlineOnlyRouter,
      roomAnchorIndex: level4RoomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(level4Rooms, "group study 0420d"),
      floorId: 4,
      router: level4CenterlineOnlyRouter,
      roomAnchorIndex: level4RoomAnchorIndex,
      role: "destination",
    });

    const result = level4CenterlineOnlyRouter.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expect(result.renderCoordinates.length).toBeGreaterThan(1);
    expect((result.debug?.graphNodeIds ?? []).length).toBeGreaterThan(1);
    expect(
      (result.debug?.renderedSegments ?? []).every(
        (segment) => segment.valid && !segment.intersectsObstacle,
      ),
    ).toBe(true);
    expectCoordinateClose(
      result.renderCoordinates[0],
      startTarget.coordinates,
      0.0001,
    );
    expectCoordinateClose(
      result.renderCoordinates[result.renderCoordinates.length - 1],
      endTarget.coordinates,
      0.0001,
    );
  });

  it("routes from level 1 to F4 geospatial resources through the matching elevator component", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(rooms, "circulation desk"),
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(level4Rooms, "geospatial resources"),
      floorId: 4,
      router: level4CenterlineOnlyRouter,
      roomAnchorIndex: level4RoomAnchorIndex,
      role: "destination",
    });

    const result = computeMultiFloorRoute({
      start: startTarget.coordinates,
      startFloor: 1,
      destination: endTarget.coordinates,
      destinationFloor: 4,
      routers: {
        1: router,
        4: level4CenterlineOnlyRouter,
      },
      roomsByFloor: {
        1: rooms,
        4: level4Rooms,
      },
      roomAnchorIndexesByFloor: {
        1: roomAnchorIndex,
        4: level4RoomAnchorIndex,
      },
    });

    expect(result.success).toBe(true);
    expect(result.connector?.type).toBe("elevator");
    expect(result.debug?.connectorAccessOptionCounts).toMatchObject({
      "4": 2,
    });
    expect(result.debug?.centerlineContinuity).toMatchObject({
      destinationRouteStartsAtConnector: true,
    });
  });
});

describe("room_level_5 centerline routing", () => {
  it("normalizes level-5 room name variants to explicit centerline anchors", () => {
    const target = resolveRoomRoutingTarget({
      room: getRoom(level5Rooms, "study group 0580b"),
      floorId: 5,
      router: level5Router,
      roomAnchorIndex: level5RoomAnchorIndex,
      role: "destination",
    });

    expect(target?.debug?.source).toBe("level5_centerline_anchor");
    expect(target?.debug?.snappedTarget).toBeTruthy();
  });

  it("falls back to the level-5 centerline graph when walkable validation rejects the floor", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(level5Rooms, "group study 0510a"),
      floorId: 5,
      router: level5Router,
      roomAnchorIndex: level5RoomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(level5Rooms, "group  study 0550a"),
      floorId: 5,
      router: level5Router,
      roomAnchorIndex: level5RoomAnchorIndex,
      role: "destination",
    });

    const result = level5Router.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );
    const invalidSegments = (result.debug?.renderedSegments ?? []).filter(
      (segment) => !segment.valid || segment.intersectsObstacle,
    );

    expect(result.success).toBe(true);
    expect(result.coordinates.length).toBeGreaterThan(2);
    expect((result.debug?.graphNodeIds ?? []).length).toBeGreaterThan(1);
    expect(result.debug?.validationFallbackUsed).toBe(true);
    expect(invalidSegments).toEqual([]);
    expectCoordinateClose(result.debug?.finalGraphStart, startTarget.coordinates);
    expectCoordinateClose(result.debug?.finalGraphEnd, endTarget.coordinates);
  });
});

describe("room_level_6 centerline routing", () => {
  it("uses encoded centerline anchors for level-6 rooms", () => {
    const target = resolveRoomRoutingTarget({
      room: getRoom(level6Rooms, "math lab 0677"),
      floorId: 6,
      router: level6Router,
      roomAnchorIndex: level6RoomAnchorIndex,
      role: "destination",
    });

    expect(target?.debug?.source).toBe("level6_centerline_anchor");
    expect(target?.debug?.snappedTarget).toBeTruthy();
  });

  it("returns a graph polyline for level-6 routes that stays on the centerline network", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(level6Rooms, "elevator"),
      floorId: 6,
      router: level6Router,
      roomAnchorIndex: level6RoomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(level6Rooms, "southern illinois african american heritage center 0640a"),
      floorId: 6,
      router: level6Router,
      roomAnchorIndex: level6RoomAnchorIndex,
      role: "destination",
    });

    const result = level6Router.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expect(result.renderCoordinates.length).toBeGreaterThan(1);
    expect((result.debug?.graphNodeIds ?? []).length).toBeGreaterThan(1);
    expect(
      (result.debug?.renderedSegments ?? []).every(
        (segment) => segment.valid && !segment.intersectsObstacle,
      ),
    ).toBe(true);
    expectCoordinateClose(
      result.renderCoordinates[0],
      startTarget.coordinates,
      0.0001,
    );
    expectCoordinateClose(
      result.renderCoordinates[result.renderCoordinates.length - 1],
      endTarget.coordinates,
      0.0001,
    );
  });
});

describe("room_level_7 centerline routing", () => {
  it("uses the classroom 0752-side anchor when classroom 0752 is selected", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(level7Rooms, "classroom 0752"),
      floorId: 7,
      router: level7CenterlineOnlyRouter,
      roomAnchorIndex: level7RoomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(level7Rooms, "center for learning support services"),
      floorId: 7,
      router: level7CenterlineOnlyRouter,
      roomAnchorIndex: level7RoomAnchorIndex,
      role: "destination",
    });

    expect(startTarget?.debug?.source).toBe("level7_centerline_anchor");
    expect(startTarget?.debug?.snappedTarget).toBeTruthy();

    const result = level7CenterlineOnlyRouter.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expectCoordinateClose(
      result.renderCoordinates[0],
      startTarget.coordinates,
      0.0001,
    );
  });

  it("keeps Center for Learning Support Services routes attached to the full centerline", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(level7Rooms, "center for learning support services"),
      floorId: 7,
      router: level7CenterlineOnlyRouter,
      roomAnchorIndex: level7RoomAnchorIndex,
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(level7Rooms, "classroom 0754"),
      floorId: 7,
      router: level7CenterlineOnlyRouter,
      roomAnchorIndex: level7RoomAnchorIndex,
      role: "destination",
    });

    expect(startTarget?.debug?.source).toBe("level7_centerline_anchor");
    expect(endTarget?.debug?.source).toBe("level7_centerline_anchor");
    expectCoordinateClose(startTarget?.coordinates, {
      lng: -89.22073495235739,
      lat: 37.71506942198426,
    });

    const prunedRoute = level7Router.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );
    const centerlineRoute = level7CenterlineOnlyRouter.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(prunedRoute.success).toBe(true);
    expect(centerlineRoute.success).toBe(true);
    expect(centerlineRoute.renderCoordinates.length).toBeGreaterThan(
      prunedRoute.renderCoordinates.length,
    );
    expectCoordinateClose(
      centerlineRoute.renderCoordinates[0],
      startTarget.coordinates,
      0.0001,
    );
    expectCoordinateClose(
      centerlineRoute.renderCoordinates[centerlineRoute.renderCoordinates.length - 1],
      endTarget.coordinates,
      0.0001,
    );
  });
});

// ─── Inline door / access-point anchor ───────────────────────────────────────

describe("inline door anchor on room polygon properties", () => {
  // Build a synthetic room feature centred near a known Level-1 anchor point so
  // the injected door_anchor coordinate is close enough to snap to the graph.
  const knownAnchor = { lng: -89.22052834598013, lat: 37.71504417328312 };
  const delta = 0.0002;

  const makeSyntheticRoom = (props) => ({
    type: "Feature",
    geometry: {
      type: "Polygon",
      coordinates: [[
        [knownAnchor.lng - delta, knownAnchor.lat - delta],
        [knownAnchor.lng + delta, knownAnchor.lat - delta],
        [knownAnchor.lng + delta, knownAnchor.lat + delta],
        [knownAnchor.lng - delta, knownAnchor.lat + delta],
        [knownAnchor.lng - delta, knownAnchor.lat - delta],
      ]],
    },
    properties: { name: "synthetic test room", level: 1, ...props },
  });

  it("uses door_anchor array property and snaps it to the graph", () => {
    const room = makeSyntheticRoom({
      door_anchor: [knownAnchor.lng, knownAnchor.lat],
    });

    const target = resolveRoomRoutingTarget({
      room,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "destination",
    });

    expect(target?.debug?.source).toBe("level1_inline_door_anchor");
    expect(target?.debug?.sourceProp).toBe("door_anchor");
    expect(target?.coordinates).toBeTruthy();
    expect(target?.debug?.snappedTarget).toBeTruthy();
  });

  it("uses access_point object property { lng, lat }", () => {
    const room = makeSyntheticRoom({
      access_point: { lng: knownAnchor.lng, lat: knownAnchor.lat },
    });

    const target = resolveRoomRoutingTarget({
      room,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "destination",
    });

    expect(target?.debug?.source).toBe("level1_inline_door_anchor");
    expect(target?.debug?.sourceProp).toBe("access_point");
    expect(target?.coordinates).toBeTruthy();
  });

  it("inline anchor takes precedence over an explicit centerline anchor", () => {
    // University honors has an explicit centerline anchor; the inline property
    // should override it.
    const base = getRoom(rooms, "University honors");
    const roomWithInline = {
      ...base,
      properties: {
        ...base.properties,
        door_anchor: [knownAnchor.lng, knownAnchor.lat],
      },
    };

    const target = resolveRoomRoutingTarget({
      room: roomWithInline,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "destination",
    });

    expect(target?.debug?.source).toBe("level1_inline_door_anchor");
  });

  it("falls through to the next tier when inline anchor coordinate is invalid", () => {
    const room = makeSyntheticRoom({ door_anchor: [null, "bad"] });

    const target = resolveRoomRoutingTarget({
      room,
      floorId: 1,
      router,
      roomAnchorIndex,
      role: "destination",
    });

    // Should not use inline anchor; source will be one of the lower tiers.
    expect(target?.debug?.source).not.toContain("inline_door_anchor");
  });
});

// ─── Geometry-derived anchor without an explicit anchor index ─────────────────

describe("geometry-derived anchor as universal fallback", () => {
  it("never returns the old room_centroid source when no anchor index is provided", () => {
    // The old code path short-circuited to "room_centroid" without ever
    // attempting the geometry anchor.  With the new priority chain, the geometry
    // anchor is always attempted first.  The source will be one of:
    //   - geometry_anchor   → geometry snap succeeded
    //   - centroid_fallback → geometry snap found no clear sight-line to the graph
    //                         (room surrounded by obstacles), but we still TRIED
    // Either is acceptable.  The old "room_centroid" label must never appear.
    const room = getRoom(rooms, "information desk");

    const target = resolveRoomRoutingTarget({
      room,
      floorId: 1,
      router,
      roomAnchorIndex: new Map(),
      role: "destination",
    });

    expect(target?.coordinates).toBeTruthy();
    expect(target?.debug?.source).not.toContain("room_centroid");
  });

  it("returns geometry_anchor for a centerline-only floor with no obstacle data", () => {
    // Level-4 uses a centerline-only router (no obstacle polygons), so the
    // obstacle-intersection check is skipped and findGeometryDerivedAnchor will
    // always find the closest boundary point to the graph.
    const room = getRoom(level4Rooms, "help desk");

    const target = resolveRoomRoutingTarget({
      room,
      floorId: 4,
      router: level4CenterlineOnlyRouter,
      roomAnchorIndex: new Map(), // no explicit anchor index
      role: "destination",
    });

    expect(target?.coordinates).toBeTruthy();
    expect(target?.debug?.source).toContain("geometry_anchor");
    expect(target?.debug?.snappedTarget).toBeTruthy();
    expect(target?.debug?.snappedTarget?.distanceMeters).toBeLessThanOrEqual(25);
  });

  it("geometry-derived anchor routes without crossing obstacles", () => {
    const startTarget = resolveRoomRoutingTarget({
      room: getRoom(rooms, "information desk"),
      floorId: 1,
      router,
      roomAnchorIndex: new Map(),
      role: "start",
    });
    const endTarget = resolveRoomRoutingTarget({
      room: getRoom(rooms, "University honors"),
      floorId: 1,
      router,
      roomAnchorIndex: new Map(),
      role: "destination",
    });

    expect(startTarget?.coordinates).toBeTruthy();
    expect(endTarget?.coordinates).toBeTruthy();

    const result = router.computeRoute(
      startTarget.coordinates,
      endTarget.coordinates,
    );

    expect(result.success).toBe(true);
    expect(
      (result.debug?.renderedSegments ?? []).every(
        (segment) => segment.valid && !segment.intersectsObstacle,
      ),
    ).toBe(true);
  });

  it("returns centroid fallback for start role when geometry snap finds nothing", () => {
    // A room whose polygon is entirely outside the graph snap radius will fail
    // geometry snap.  Construct one by offsetting far from the building.
    const farRoom = {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[
          [-88.0, 37.0], [-87.9, 37.0], [-87.9, 37.1],
          [-88.0, 37.1], [-88.0, 37.0],
        ]],
      },
      properties: { name: "far away room", level: 1 },
    };

    const target = resolveRoomRoutingTarget({
      room: farRoom,
      floorId: 1,
      router,
      roomAnchorIndex: new Map(),
      role: "start",
    });

    expect(target?.debug?.source).toContain("centroid_fallback");
  });
});
