import React, { useState, useEffect, useMemo, useRef } from "react";
import { FlyToInterpolator } from "@deck.gl/core";
import "./App.css";
import Map3D from "./components/Map3D";
import { clampMapZoom } from "./utils/buildingCamera";
import FloorSwitcher from "./components/FloorSwitcher";
import SearchBar from "./components/SearchBar";
import RoomInfoPopup from "./components/RoomInfoPopup";
import RoomCorrespondencePanel from "./components/RoomCorrespondencePanel";
import SpatialAnalysisDashboard from "./components/SpatialAnalysisDashboard";
import { useSpatialAnalysis } from "./hooks/useSpatialAnalysis";
import { useRoomCorrespondence } from "./hooks/useRoomCorrespondence";
import { exactAuthoritativeMatches } from "./utils/roomCorrespondenceIdentity";
import { routeFeatureKey, linkRouteFeatureIdentities } from "./utils/routeLabelIdentity";
import { useRoomCatalog } from "./hooks/useRoomCatalog";
import { FLOOR_POLYGON_MAP, roomCatalogStore, isHighlightedRoom } from "./utils/roomCatalog";
import { runtimeAssetUrl } from "./utils/runtimeAssetUrl";
import FilterPanel from "./components/FilterPanel";
import VisualControls from "./components/VisualControls";
import { summarizeRoomFunctions } from "./utils/roomColors";
import RoutePlanner from "./components/RoutePlanner";
import LoadingSpinner from "./components/LoadingSpinner";
import HelpOverlay from "./components/HelpOverlay";
import DirectionsPanel from "./components/DirectionsPanel";
import MultiFloorRouteTimeline from "./components/MultiFloorRouteTimeline";
import { useRoutePreview } from "./hooks/useRoutePreview";
import { useInteriorLightActivation } from "./hooks/useInteriorLightActivation";
import { useEnvironmentController } from "./hooks/useEnvironmentController";
import { useNightPreset } from "./hooks/useNightPreset";
import { computeMultiFloorRoute, IndoorRouter } from "../routing";
import {
  buildRoomAnchorIndex,
  getRoomCentroid,
  getRoomFloor,
  getRoomName,
  resolveRoomRoutingTarget,
} from "./utils/routeAnchors";
import {
  countFeaturesMissingBaseHeight,
  countFeaturesMissingColor,
  enrichMissingFeatureDisplayProperties,
} from "./utils/featureColors";
import {
  generateMultiFloorRouteInstructions,
  generateRouteInstructions,
} from "./utils/routeInstructions";
import {
  findRouteLandmarks,
  groupLandmarksByFloor,
} from "./utils/routeLandmarks";

// Fixed floor list — always display all building floors in the floor switcher,
// regardless of which individual floor GeoJSON is currently loaded.
const ALL_BUILDING_FLOORS = [0, 1, 2, 3, 4, 5, 6, 7];

const centerlinesHaveRoomAnchors = (centerlinesGeoJson) =>
  Array.isArray(centerlinesGeoJson?.features) &&
  centerlinesGeoJson.features.some((feature) => {
    const properties = feature?.properties || {};
    return Boolean(properties.startroom || properties.endroom);
  });

const DEFAULT_SIDEBAR_WIDTH = 360;
const MIN_SIDEBAR_WIDTH = 280;
const MAX_SIDEBAR_WIDTH = 520;
const SIDEBAR_COLLAPSE_THRESHOLD = 180;
const routeLandmarkLabelDistanceMeters = 4.5;
const ROUTE_DEBUG_ENABLED = import.meta.env?.DEV !== false;
// Delay before the moving route-preview indicator starts animating, so the
// preview doesn't begin the instant the route appears (the app has no real
// user-movement tracking yet to justify an immediate start).
const ROUTE_PREVIEW_START_DELAY_MS = 3000;

const getRoomDisplayId = routeFeatureKey;

const isLngLatCoordinate = (coord) =>
  Array.isArray(coord) &&
  Number.isFinite(coord[0]) &&
  Number.isFinite(coord[1]);

const getFeatureGeometryCoordinates = (geometry) => {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return geometry.coordinates.flat();
  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates.flatMap((polygon) => polygon.flat());
  }
  if (geometry.type === "LineString") return geometry.coordinates;
  if (geometry.type === "MultiLineString") return geometry.coordinates.flat();
  return [];
};

const getFeatureGeometryBounds = (feature) => {
  const coords = getFeatureGeometryCoordinates(feature?.geometry).filter(
    isLngLatCoordinate,
  );
  if (coords.length === 0) return null;

  const lngs = coords.map((coord) => coord[0]);
  const lats = coords.map((coord) => coord[1]);
  return {
    minLng: Math.min(...lngs),
    maxLng: Math.max(...lngs),
    minLat: Math.min(...lats),
    maxLat: Math.max(...lats),
    center: [
      (Math.min(...lngs) + Math.max(...lngs)) / 2,
      (Math.min(...lats) + Math.max(...lats)) / 2,
    ],
    coordinateCount: coords.length,
  };
};

const ROUTER_CONFIG = [
  {
    floor: 0,
    centerline: "/basemment_centerlines.geojson",
    walkable: "/room_basement_walkable.geojson",
    obstacle: "/room_basement_obstacle_buffered.geojson",
    label: "Basement",
    simplifyCollinearPoints: false,
  },
  {
    floor: 1,
    centerline: "/room_level_1_centerlines.geojson",
    walkable: "/room_level_1_walkable.geojson",
    obstacle: "/room_level_1_obstacle_buffered.geojson",
    label: "Level 1",
  },
  {
    floor: 2,
    centerline: "/room_level_2_centerlines.geojson",
    walkable: "/room_level_2_walkable.geojson",
    obstacle: "/room_level_2_obstacle_buffered.geojson",
    label: "Level 2",
  },
  {
    floor: 3,
    centerline: "/room_level_3_centerlines.geojson",
    walkable: "/room_level_3_walkable.geojson",
    obstacle: "/room_level_3_obstacle_buffered.geojson",
    label: "Level 3",
  },
  {
    floor: 4,
    centerline: "/room_level_4_centerlines.geojson",
    walkable: "/room_level_4_walkable.geojson",
    obstacle: "/room_level_4_obstacle_buffered.geojson",
    label: "Level 4",
    useCenterlineOnlyRouting: true,
    nodeToleranceMeters: 0.5,
    simplifyCollinearPoints: false,
  },
  {
    floor: 5,
    centerline: "/room_level_5_centerlines.geojson",
    walkable: "/room_level_5_walkable.geojson",
    obstacle: "/room_level_5_obstacle_buffered.geojson",
    label: "Level 5",
  },
  {
    floor: 6,
    centerline: "/room_level_6_centerlines.geojson",
    label: "Level 6",
    useCenterlineOnlyRouting: true,
    simplifyCollinearPoints: false,
  },
  {
    floor: 7,
    centerline: "/room_level_7_centerlines.geojson",
    walkable: "/room_level_7_walkable.geojson",
    obstacle: "/room_level_7_obstacle_buffered.geojson",
    label: "Level 7",
    useCenterlineOnlyRouting: true,
    simplifyCollinearPoints: false,
  },
];

function App() {
  const roomCatalog = useRoomCatalog();
  const correspondence = useRoomCorrespondence(roomCatalog);
  const [overlapFocusRequest, setOverlapFocusRequest] = useState(null);
  const overlapFocusSequence = useRef(0);
  const correspondenceMatch = useMemo(() => {
    if (correspondence.result?.status !== "ready") return null;
    for (const group of correspondence.result.groups) {
      const match = group.matches.find(item => item.key === correspondence.candidateKey);
      if (match) return { ...match, direction: group.direction };
    }
    return null;
  }, [correspondence.result, correspondence.candidateKey]);
  const [selectedFeatureDetails, setSelectedFeatureDetails] = useState(null);
  const authoritativeFeatures = useMemo(() => Object.values(roomCatalog.datasets).flatMap(data => data.features), [roomCatalog.datasets]);
  const correspondenceFeatures = useMemo(() => {
    if (correspondence.result?.status !== "ready") return [];
    const referenceKey = correspondence.result.reference.key;
    return authoritativeFeatures.filter(feature => [referenceKey, correspondence.candidateKey].includes(feature.properties.__roomSearchKey))
      .map(feature => ({ ...feature, properties: { ...feature.properties, __correspondenceRole: feature.properties.__roomSearchKey === referenceKey ? "reference" : "candidate" } }));
  }, [authoritativeFeatures, correspondence.result, correspondence.candidateKey]);
  const [displayLoadError, setDisplayLoadError] = useState(null);
  const [displayRetry, setDisplayRetry] = useState(0);
  const [selectedFloor, setSelectedFloor] = useState(1);
  const [allRooms, setAllRooms] = useState([]);
  const routeDisplayRooms = useMemo(() => linkRouteFeatureIdentities(allRooms, authoritativeFeatures),
    [allRooms, authoritativeFeatures]);
  const [roomColorMode, setRoomColorMode] = useState("original");
  const roomFunctionAvailable = useMemo(() => summarizeRoomFunctions([
    ...roomCatalog.entries.map(entry => entry.feature), ...allRooms,
  ]).classified > 0, [roomCatalog.entries, allRooms]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [selectedFloors, setSelectedFloors] = useState([]);
  // Stage 3 authorizes local dashboard use only; the production pointer stays false.
  const [spatialOpen, setSpatialOpen] = useState(false);
  const spatialFloor = selectedFloors.length > 1 ? null : selectedFloors.length === 1 ? Number(selectedFloors[0])
    : selectedFloor === "all" ? null : Number(selectedFloor) === -1 ? 0 : Number(selectedFloor);
  const spatialAnalysis = useSpatialAnalysis({ enabled: import.meta.env.DEV && spatialOpen,
    floor: spatialFloor, catalogData: roomCatalog.datasets[spatialFloor], selectedFeature: selectedFeatureDetails,
    catalogError: roomCatalog.errors.find(error => error.floor === spatialFloor)?.message,
    retryCatalog: () => { roomCatalogStore.loadFloor(spatialFloor).catch(() => {}); } });
  const [highlightedRoomId, setHighlightedRoomId] = useState(null);
  const selectedRoom = useMemo(() => (
    selectedFeatureDetails || roomCatalog.entries.find(entry => entry.key === highlightedRoomId)?.feature ||
    allRooms.find(feature => isHighlightedRoom(feature.properties || {}, highlightedRoomId))
  )?.properties ?? null, [selectedFeatureDetails, highlightedRoomId, roomCatalog.entries, allRooms]);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [availableFloors, setAvailableFloors] = useState([]);
  const [viewState, setViewState] = useState({
    longitude: 0,
    latitude: 0,
    zoom: 17,
    pitch: 45,
    bearing: 0,
  });
  const [buildingFitRequest, setBuildingFitRequest] = useState({ kind: "initial" });
  const [lightingEnabled, setLightingEnabled] = useState(true);
  const [translucency, setTranslucency] = useState(60); // global room body opacity percentage
  const [roomWallOpacity, setRoomWallOpacity] = useState(95);
  const [roomWallThicknessMeters, setRoomWallThicknessMeters] = useState(0.05);
  const [basemapStyle, setBasemapStyle] = useState("streets"); // streets or topographic
  const [showRoutePlanner, setShowRoutePlanner] = useState(false);
  const [routeContext, setRouteContext] = useState(null);
  const [routeCameraKey, setRouteCameraKey] = useState(0);
  const [searchFocusRequest, setSearchFocusRequest] = useState(null);
  const searchFocusSequence = useRef(0);
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const { preset: nightPreset, selectPreset: setNightPreset, nightTuning,
    targetTuning: nightTuningTarget, setTargetTuning: setNightTuning } = useNightPreset(darkMode);
  const environment = useEnvironmentController(darkMode);
  const interiorLightActivation = useInteriorLightActivation(darkMode, environment.fullNight);
  const [hoveredRoomId, setHoveredRoomId] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [showDirections, setShowDirections] = useState(true);
  const [highlightedStep, setHighlightedStep] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [cameraMode, setCameraMode] = useState("overview");
  const [routeVisualizationMode, setRouteVisualizationMode] = useState("timeline");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(DEFAULT_SIDEBAR_WIDTH);
  const [layoutMode, setLayoutMode] = useState("desktop");
  const [layoutSignal, setLayoutSignal] = useState(0);
  const [routers, setRouters] = useState({});
  const [routerError, setRouterError] = useState(null);
  const [centerlinesData, setCenterlinesData] = useState({});
  const [roomAnchorIndexes, setRoomAnchorIndexes] = useState({});
  const [allFloorRouteRooms, setAllFloorRouteRooms] = useState([]);
  const [cinematicAnimationsEnabled, setCinematicAnimationsEnabled] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
  );
  const [initialRevealReplayKey, setInitialRevealReplayKey] = useState(0);
  const allFloorsColorReferenceRef = useRef(null);
  const sidebarDragRef = useRef(null);
  const suppressSidebarClickRef = useRef(false);
  const previousLayoutModeRef = useRef("desktop");

  // Initialize IndoorRouter with graph-based routing for all floors
  useEffect(() => {
    const initializeRouters = async () => {
      try {
        const loadGeoJson = async (path, { required = false } = {}) => {
          if (!path) {
            return null;
          }

          const response = await fetch(runtimeAssetUrl(path));
          if (!response.ok) {
            if (required) {
              throw new Error(`Unable to load required routing data from ${path}.`);
            }
            return null;
          }

          return response.json();
        };

        const newRouters = {};
        const newCenterlines = {};
        const newRoomAnchorIndexes = {};

        for (const config of ROUTER_CONFIG) {
          try {
            const [centerlines, walkable, obstacles] = await Promise.all([
              loadGeoJson(config.centerline, { required: true }),
              loadGeoJson(config.walkable),
              loadGeoJson(config.obstacle),
            ]);

            if (
              !config.useCenterlineOnlyRouting &&
              (!walkable || !obstacles)
            ) {
              console.warn(
                `⚠ Routing data missing for ${config.label} (floor ${config.floor}). Skipping...`,
              );
            }

            const router = new IndoorRouter(
              centerlines,
              config.useCenterlineOnlyRouting ? null : walkable,
              config.useCenterlineOnlyRouting ? null : obstacles,
              {
                maxSnapDistanceMeters: 50,
                nodeToleranceMeters: config.nodeToleranceMeters ?? 0.05,
                validationSampleStepMeters: 0.5,
                simplifyCollinearPoints:
                  config.simplifyCollinearPoints ??
                  (config.floor !== 1 &&
                    config.floor !== 3 &&
                    config.floor !== 5),
              },
            );
            newRouters[config.floor] = router;

            if (router.getGraph().validationFallbackUsed) {
              console.warn(
                `[Routing] Validation data rejected the graph for ${config.label} (floor ${config.floor}). Using centerline-only routing.`,
              );
            }

            if (ROUTE_DEBUG_ENABLED) {
              const diagnostics = router.getGraph().diagnostics;
              console.log(`[CenterlineDiagnostics] ${config.label}`, {
                floor: config.floor,
                nodeToleranceMeters: router.getGraph().nodeToleranceMeters,
                featureCount: diagnostics.featureCount,
                geometryTypes: diagnostics.geometryTypes,
                totalSegments: diagnostics.totalSegments,
                nodeCount: diagnostics.nodeCount,
                edgeCount: diagnostics.edgeCount,
                componentCount: diagnostics.componentCount,
                componentSizes: diagnostics.componentSizes,
                danglingEndpointCount: diagnostics.danglingEndpoints.length,
                nearMissEndpoints: diagnostics.nearMissEndpoints.slice(0, 12),
                zeroLengthSegments: diagnostics.zeroLengthSegments,
                duplicateEdges: diagnostics.duplicateEdges,
              });

              if (diagnostics.componentCount > 1) {
                console.warn(`[CenterlineDiagnostics] ${config.label} has disconnected centerline components.`, {
                  floor: config.floor,
                  componentSizes: diagnostics.componentSizes,
                  nearestPossibleBridgeEndpoints:
                    diagnostics.nearMissEndpoints.slice(0, 12),
                });
              }
            }

            // Store raw centerlines GeoJSON for blue-line overlay
            newCenterlines[config.floor] = centerlines;

            if (centerlinesHaveRoomAnchors(centerlines)) {
              newRoomAnchorIndexes[config.floor] =
                buildRoomAnchorIndex(centerlines);
            }

            console.log(
              `✓ Router initialized for ${config.label} (floor ${config.floor})`,
            );
          } catch (floorError) {
            console.error(
              `Error initializing router for floor ${config.floor}:`,
              floorError,
            );
          }
        }

        setRouters(newRouters);
        setCenterlinesData(newCenterlines);
        setRoomAnchorIndexes(newRoomAnchorIndexes);
        console.log(
          `✓ Graph-based routers initialized for ${Object.keys(newRouters).length} floors`,
        );
      } catch (error) {
        console.error("Router initialization failed:", error);
        setRouterError(error.message);
      }
    };

    initializeRouters();
  }, []);

  // Apply dark mode to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Don't trigger shortcuts when typing in inputs
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey ||
        e.target.closest?.("input, textarea, select, button, [contenteditable='true'], [role='dialog']"))
        return;

      if (["r", "+", "=", "-", "_", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(e.key.toLowerCase())) {
        e.preventDefault();
        setBuildingFitRequest(null);
        setCameraMode("manual");
      }

      switch (e.key.toLowerCase()) {
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
          handleFloorChange(parseInt(e.key));
          break;
        case "a":
          handleFloorChange("all");
          break;
        case "r":
          handleViewReset();
          break;
        case "l":
          setLightingEnabled((prev) => !prev);
          break;
        case "d":
          setDarkMode((prev) => !prev);
          break;
        case "f":
          setShowFilterPanel((prev) => !prev);
          break;
        case "p":
          setSidebarCollapsed(false);
          setShowRoutePlanner((prev) => !prev);
          break;
        case "?":
          setShowHelp((prev) => !prev);
          break;
        case "escape":
          setShowHelp(false);
          setShowFilterPanel(false);
          setShowRoutePlanner(false);
          setShowDirections(false);
          break;
        case "arrowup":
          setViewState((prev) => ({
            ...prev,
            pitch: Math.min(85, prev.pitch + 5),
          }));
          break;
        case "arrowdown":
          setViewState((prev) => ({
            ...prev,
            pitch: Math.max(0, prev.pitch - 5),
          }));
          break;
        case "arrowleft":
          setViewState((prev) => ({ ...prev, bearing: prev.bearing - 15 }));
          break;
        case "arrowright":
          setViewState((prev) => ({ ...prev, bearing: prev.bearing + 15 }));
          break;
        case "+":
        case "=":
          setViewState((prev) => ({
            ...prev,
            zoom: clampMapZoom(prev.zoom + 0.5),
            transitionDuration: 0,
          }));
          break;
        case "-":
        case "_":
          setViewState((prev) => ({
            ...prev,
            zoom: clampMapZoom(prev.zoom - 0.5),
            transitionDuration: 0,
          }));
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  // Polygon extrusion sources (primary) and optional line overlays (outlines)
  const ROUTE_ROOM_FLOOR_MAP = {
    0: FLOOR_POLYGON_MAP[0],
    1: FLOOR_POLYGON_MAP[1],
    2: FLOOR_POLYGON_MAP[2],
    3: FLOOR_POLYGON_MAP[3],
    4: FLOOR_POLYGON_MAP[4],
    5: FLOOR_POLYGON_MAP[5],
    6: FLOOR_POLYGON_MAP[6],
    7: FLOOR_POLYGON_MAP[7],
  };

  // Line overlays are optional - removed since we're using polygons now
  const FLOOR_LINE_MAP = {
    "-1": null,
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
    6: null,
    7: null,
    all: null,
  };

  const fetchGeoJson = async (url) => {
    const response = await fetch(runtimeAssetUrl(url));
    if (!response.ok) throw new Error(`Failed to load ${runtimeAssetUrl(url)} (HTTP ${response.status})`);
    return response.json();
  };

  useEffect(() => {
    const loadRouteRoomIndex = async () => {
      const normalizeRouteRoomFeature = (feature, floor) => ({
        ...feature,
        properties: {
          ...feature.properties,
          floor,
          level:
            feature.properties?.level ??
            feature.properties?.floor ??
            feature.properties?.nivel ??
            floor,
        },
      });

      const loadAllFloorFallback = async () => {
        try {
          const data = await fetchGeoJson(FLOOR_POLYGON_MAP.all);
          return data.features || [];
        } catch (error) {
          console.warn(
            "[Routing] Unable to load all-floor room fallback data.",
            error,
          );
          return [];
        }
      };

      try {
        const routeRoomResults = await Promise.all(
          Object.entries(ROUTE_ROOM_FLOOR_MAP).map(
            async ([floorKey, url]) => {
              const floor = Number(floorKey);
              const floorData = await roomCatalogStore.loadFloor(floor);

              return {
                floor,
                source: url,
                features: (floorData.features || []).map((feature) =>
                  normalizeRouteRoomFeature(feature, floor),
                ),
              };
            },
          ),
        );

        const routeRooms = [];

        for (const { features } of routeRoomResults) {
          routeRooms.push(...features);
        }

        setAllFloorRouteRooms(routeRooms);
      } catch (error) {
        console.warn(
          "[Routing] Unable to load one or more individual floor room files. Falling back to all-floor room data where needed.",
          error,
        );

        const allFloorFallbackRooms = await loadAllFloorFallback();
        const routeRooms = [];

        for (const [floorKey, url] of Object.entries(ROUTE_ROOM_FLOOR_MAP)) {
          const floor = Number(floorKey);

          try {
            const floorData = await roomCatalogStore.loadFloor(floor);
            const features = (floorData.features || []).map((feature) =>
              normalizeRouteRoomFeature(feature, floor),
            );
            routeRooms.push(...features);
          } catch (floorError) {
            const fallbackFeatures = allFloorFallbackRooms
              .filter((room) => getRoomFloor(room) === floor)
              .map((feature) => normalizeRouteRoomFeature(feature, floor));

            if (fallbackFeatures.length > 0) {
              routeRooms.push(...fallbackFeatures);
            } else {
              console.warn(
                `[Routing] No route room data available for floor ${floor}.`,
                floorError,
              );
            }
          }
        }

        if (routeRooms.length > 0) {
          setAllFloorRouteRooms(routeRooms);
        } else {
          setAllFloorRouteRooms(
            allFloorFallbackRooms.map((feature) => {
              const floor = getRoomFloor(feature);
              return normalizeRouteRoomFeature(feature, floor ?? 0);
            }),
          );
        }
      }
    };

    loadRouteRoomIndex();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const readLayoutMode = () => {
      const width = window.innerWidth;
      if (width < 768) return "mobile";
      if (width < 1024) return "tablet";
      return "desktop";
    };

    const handleViewportChange = () => {
      const nextMode = readLayoutMode();
      setLayoutMode(nextMode);
      setLayoutSignal((signal) => signal + 1);
    };

    handleViewportChange();
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("orientationchange", handleViewportChange);

    return () => {
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("orientationchange", handleViewportChange);
    };
  }, []);

  useEffect(() => {
    const previousMode = previousLayoutModeRef.current;
    const enteringCompactLayout =
      previousMode === "desktop" && layoutMode !== "desktop";
    const enteringDesktopLayout =
      previousMode !== "desktop" && layoutMode === "desktop";

    if (enteringCompactLayout) {
      setSidebarCollapsed(true);
    } else if (enteringDesktopLayout) {
      setSidebarCollapsed(false);
    }

    previousLayoutModeRef.current = layoutMode;
  }, [layoutMode]);

  useEffect(() => {
    const timers = [40, 180, 360].map((delay) =>
      window.setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
        setLayoutSignal((signal) => signal + 1);
      }, delay),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [sidebarCollapsed, sidebarWidth, layoutMode]);

  const handleSidebarToggleClick = () => {
    if (suppressSidebarClickRef.current) {
      suppressSidebarClickRef.current = false;
      return;
    }

    setSidebarCollapsed((collapsed) => !collapsed);
  };

  const handleRoutePlannerToggle = () => {
    setShowRoutePlanner((isOpen) => {
      const nextOpen = !isOpen;
      if (nextOpen && sidebarCollapsed) {
        setSidebarCollapsed(false);
      }
      return nextOpen;
    });
  };

  const handleSidebarDragStart = (event) => {
    if (layoutMode !== "desktop" || event.button !== 0) {
      return;
    }

    sidebarDragRef.current = {
      startX: event.clientX,
      startWidth: sidebarCollapsed ? 0 : sidebarWidth,
      hasDragged: false,
    };

    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handleSidebarDragMove = (event) => {
    if (layoutMode !== "desktop") {
      return;
    }

    const dragState = sidebarDragRef.current;
    if (!dragState) {
      return;
    }

    const deltaX = event.clientX - dragState.startX;
    const nextWidth = dragState.startWidth + deltaX;

    if (Math.abs(deltaX) > 4) {
      dragState.hasDragged = true;
      suppressSidebarClickRef.current = true;
    }

    if (!dragState.hasDragged) {
      return;
    }

    if (nextWidth < SIDEBAR_COLLAPSE_THRESHOLD) {
      setSidebarCollapsed(true);
      return;
    }

    const clampedWidth = Math.min(
      MAX_SIDEBAR_WIDTH,
      Math.max(MIN_SIDEBAR_WIDTH, nextWidth),
    );

    setSidebarCollapsed(false);
    setSidebarWidth(clampedWidth);
  };

  const handleSidebarDragEnd = (event) => {
    const dragState = sidebarDragRef.current;
    sidebarDragRef.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);

    if (!dragState?.hasDragged) {
      return;
    }

    window.setTimeout(() => {
      suppressSidebarClickRef.current = false;
    }, 0);
  };

  const closeCompactDrawer = () => {
    if (layoutMode !== "desktop") {
      setSidebarCollapsed(true);
    }
  };

  const routeRoomsByFloor = useMemo(() => {
    const grouped = {};
    const sourceRooms = allFloorRouteRooms.length > 0 ? allFloorRouteRooms : allRooms;

    for (const room of sourceRooms) {
      const floor = getRoomFloor(room);
      if (floor === null) {
        continue;
      }

      const floorKey = String(floor);
      grouped[floorKey] = grouped[floorKey] || [];
      grouped[floorKey].push(room);
    }

    return grouped;
  }, [allFloorRouteRooms, allRooms]);

  const loadAllFloorDisplayReference = async () => {
    if (!allFloorsColorReferenceRef.current) {
      allFloorsColorReferenceRef.current = fetchGeoJson(FLOOR_POLYGON_MAP.all)
        .catch((error) => {
          allFloorsColorReferenceRef.current = null;
          throw error;
        });
    }

    return allFloorsColorReferenceRef.current;
  };

  // Load GeoJSON data based on selected floor
  useEffect(() => {
    let cancelled = false;
    const loadGeojson = async () => {
      try {
        const key = selectedFloor.toString();
        const polygonUrl = FLOOR_POLYGON_MAP[key] || FLOOR_POLYGON_MAP.all;

        // Load polygon data only (no line overlays needed with polygon files)
        const data = selectedFloor === "all"
          ? await fetchGeoJson(polygonUrl)
          : await roomCatalogStore.loadFloor(selectedFloor);

        let polygons = data.features || [];

        const needsDisplayMetadataRepair =
          selectedFloor !== "all" &&
          (countFeaturesMissingColor(polygons) > 0 ||
            countFeaturesMissingBaseHeight(polygons) > 0);

        if (needsDisplayMetadataRepair) {
          try {
            const displayReference = await loadAllFloorDisplayReference();
            polygons = enrichMissingFeatureDisplayProperties(
              polygons,
              displayReference.features || [],
              { floor: Number(selectedFloor) },
            );
          } catch (displayMetadataError) {
            console.warn(
              `[Display Metadata] Unable to enrich missing floor metadata for floor ${selectedFloor}.`,
              displayMetadataError,
            );
          }
        }

        // In F-ALL mode, keep level metadata as-is for stacking
        const features =
          selectedFloor === "all"
            ? polygons.map((feature, index) => ({ ...feature, properties: { ...feature.properties, __displayFeatureKey: `combined:${index}` } }))
            : polygons.map((feature) => ({
                ...feature,
                properties: {
                  ...feature.properties,
                  level:
                    feature.properties?.level ??
                    feature.properties?.floor ??
                    feature.properties?.nivel ??
                    selectedFloor,
                },
              }));

        // Use polygons directly (no line overlays)
        const combinedFeatures = features;

        if (cancelled) return;
        setAllRooms(combinedFeatures);
        if (combinedFeatures.length > 0) {

          // Extract unique floors (supporting floor, nivel, and level properties)
          const floors = [
            ...new Set(
              polygons.map(
                (f) =>
                  f.properties?.floor ||
                  f.properties?.nivel ||
                  f.properties?.level ||
                  0,
              ),
            ),
          ].sort((a, b) => a - b);

          // Safety: if the dataset failed to report floors, default to all levels
          const resolvedFloors =
            floors.length > 0 ? floors : [0, 1, 2, 3, 4, 5, 6, 7];

          setAvailableFloors(resolvedFloors);

          // Camera fitting is requested once and measured inside Map3D.
          // Floor changes retain the current camera; Reset fits explicitly.
        }
      } catch (error) {
        if (!cancelled) setDisplayLoadError(error.message);
        console.error("Error loading GeoJSON:", error);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    setIsLoading(true);
    setDisplayLoadError(null);
    loadGeojson();
    return () => { cancelled = true; };
  }, [selectedFloor, displayRetry, roomCatalog.datasets[selectedFloor]]);

  const handleFloorChange = (floor) => {
    setOverlapFocusRequest(null);
    // Only update which floor is displayed — do NOT clear an active route.
    // visibleRouteContext will naturally return null when the new floor is not
    // part of the route, hiding the map overlay while preserving routeContext
    // so the route reappears when the user returns to a route floor.
    setSelectedFloor(floor);
    setSelectedFloors([]);
    setHighlightedRoomId(null);
    setSelectedFeatureDetails(null);
    setSearchFocusRequest(null);
    setFilteredRooms([]);
  };

  const findRoomFeatureById = (roomId) =>
    allRooms.find((room) => {
      const props = room.properties || {};
      return (
        props.__roomSearchKey === roomId ||
        props.id === roomId ||
        props.name === roomId ||
        props.room_id === roomId ||
        props.OBJECTID === roomId
      );
    });

  const handleRoomSelect = (roomOrProperties, roomId, options = {}) => {
    setOverlapFocusRequest(null);
    let selectedFeature =
      roomOrProperties?.type === "Feature" || roomOrProperties?.geometry
        ? roomOrProperties
        : findRoomFeatureById(roomId);
    if (selectedFeature && !selectedFeature.properties?.__roomSearchKey) {
      const exact = exactAuthoritativeMatches(selectedFeature, authoritativeFeatures);
      if (exact.length === 1) selectedFeature = exact[0];
    }
    if (!options.preserveCorrespondence) {
      if (correspondence.request && selectedFeature) correspondence.start(selectedFeature);
      else correspondence.close();
    }
    setSelectedFeatureDetails(selectedFeature || null);
    if (spatialOpen) spatialAnalysis.selectMappedFeature(selectedFeature);
    const roomProperties =
      selectedFeature?.properties || roomOrProperties || {};
    const resolvedRoomId =
      roomProperties.__roomSearchKey ||
      roomProperties.__displayFeatureKey ||
      roomId ||
      roomProperties.id ||
      roomProperties.name ||
      roomProperties.room_id ||
      roomProperties.OBJECTID ||
      null;
    const roomName =
      roomProperties.name ||
      roomProperties.roomname ||
      roomProperties.id ||
      resolvedRoomId ||
      "Unnamed Room";
    const detectedFloor = getRoomFloor(
      selectedFeature || { properties: roomProperties },
    );
    const previousFloor = selectedFloor;
    const bounds = getFeatureGeometryBounds(selectedFeature);
    const centroid = getRoomCentroid(selectedFeature);
    const cameraTarget =
      bounds?.center ||
      (centroid ? [centroid.lng, centroid.lat] : null);

    const unresolvedCombined = selectedFloor === "all" && !roomProperties.__roomSearchKey;
    if (detectedFloor !== null && !unresolvedCombined) {
      // Switch the displayed floor to the room's floor, but preserve any
      // active route — visibleRouteContext handles overlay visibility.
      setSelectedFloor(detectedFloor);
      setSelectedFloors([]);
    }

    setFilteredRooms([]);
    setBuildingFitRequest(null);
    // Inspect the result on one floor even when a multi-floor route timeline is open.
    if (routeContext?.type === "multi-floor") setRouteVisualizationMode("stacked");
    if (layoutMode !== "desktop" && !options.preserveCorrespondence && !correspondence.request) setSidebarCollapsed(true);
    setHighlightedRoomId(resolvedRoomId);
    setCameraMode("overview");

    setSearchFocusRequest(null);
    if (cameraTarget && options.focus !== false && !unresolvedCombined) {
      setSearchFocusRequest({
        key: ++searchFocusSequence.current,
        roomId: resolvedRoomId,
        roomName,
        floorId: detectedFloor,
        previousFloor,
        target: cameraTarget,
        bounds,
      });
    } else if (import.meta.env?.DEV !== false) {
      console.log("[RoomSearch] camera focus skipped", {
        searchedRoomId: resolvedRoomId,
        searchedRoomName: roomName,
        detectedFloorId: detectedFloor,
        reason: "selected room has no usable geometry",
      });
    }

    if (import.meta.env?.DEV !== false) {
      console.log("[RoomSearch] room selected", {
        searchedRoomId: resolvedRoomId,
        searchedRoomName: roomName,
        detectedFloorId: detectedFloor,
        previousActiveFloor: previousFloor,
        newActiveFloor: detectedFloor ?? previousFloor,
        cameraTarget,
        cameraBounds: bounds,
        highlightedRoomId: resolvedRoomId,
      });
    }
  };

  const handleClearSearch = () => {
    correspondence.close();
    if (spatialOpen) spatialAnalysis.select(null);
    setFilteredRooms([]);
    setHighlightedRoomId(null);
    setSelectedFeatureDetails(null);
    setSearchFocusRequest(null);
  };

  const openCorrespondence = (feature = selectedFeatureDetails) => {
    if (!feature) return;
    correspondence.start(feature);
    setSidebarCollapsed(false);
  };
  const selectCorrespondence = (key, isReference = false) => {
    setOverlapFocusRequest(null);
    if (isReference) {
      const feature = authoritativeFeatures.find(f => f.properties.__roomSearchKey === key);
      if (feature) handleRoomSelect(feature, key, { preserveCorrespondence: true, focus: false });
      return;
    }
    // Selecting an analytical match must not change room selection, floor,
    // camera, search focus, or the active route.
    if (correspondence.result?.groups.some(group => group.matches.some(match => match.key === key))) correspondence.setCandidateKey(key);
  };
  const clearOverlapHighlight = () => { correspondence.setCandidateKey(null); setOverlapFocusRequest(null); };
  const closeCorrespondence = () => { correspondence.close(); setOverlapFocusRequest(null); };
  const focusOverlap = () => {
    if (!correspondenceMatch) return;
    setSearchFocusRequest(null); setBuildingFitRequest(null); setCameraMode("manual");
    setOverlapFocusRequest({ key: ++overlapFocusSequence.current, referenceKey: correspondenceMatch.referenceKey, candidateKey: correspondenceMatch.key });
    if (layoutMode !== "desktop") setSidebarCollapsed(true);
  };
  const inspectCorrespondenceAll = () => {
    setOverlapFocusRequest(null);
    setSelectedFloor("all"); setSelectedFloors([]); setFilteredRooms([]);
    setRouteVisualizationMode("stacked"); setSearchFocusRequest(null); setBuildingFitRequest(null);
    // Explicitly retain XY, bearing, pitch, and zoom. Fit Building remains available.
    setCameraMode("manual");
    if (layoutMode !== "desktop") setSidebarCollapsed(true);
  };

  const handleFilter = (roomIds) => {
    // Support both legacy array payload and new object payload from FilterPanel
    if (Array.isArray(roomIds)) {
      setFilteredRooms(roomIds);
      setSelectedFloors([]);
      return;
    }

    const { roomIds: ids = [], selectedFloors: floors = [] } = roomIds || {};
    setFilteredRooms(ids);
    setSelectedFloors(floors);

    if (floors.length > 0) {
      setRouteContext(null);
      setShowDirections(false);
      setHighlightedStep(null);
    }
  };

  const handleViewReset = () => {
    setOverlapFocusRequest(null);
    setSearchFocusRequest(null);
    setCameraMode("manual");
    setBuildingFitRequest({ kind: "reset" });
  };

  const handleRotate = (direction) => {
    const rotateAmount = 30;
    const pitchAmount = 15;

    switch (direction) {
      case "left":
        setViewState((prev) => ({
          ...prev,
          bearing: prev.bearing - rotateAmount,
        }));
        break;
      case "right":
        setViewState((prev) => ({
          ...prev,
          bearing: prev.bearing + rotateAmount,
        }));
        break;
      case "up":
        setViewState((prev) => ({
          ...prev,
          pitch: Math.min(prev.pitch + pitchAmount, 85),
        }));
        break;
      case "down":
        setViewState((prev) => ({
          ...prev,
          pitch: Math.max(prev.pitch - pitchAmount, 0),
        }));
        break;
      default:
        break;
    }
  };

  const clearRouteState = () => {
    setRouteContext(null);
    setShowDirections(false);
    setHighlightedStep(null);
    setShowPreview(false);
    setRouteVisualizationMode("timeline");
  };

  const requestRouteCameraFit = () => {
    setSearchFocusRequest(null);
    window.dispatchEvent(new Event("resize"));
    setRouteCameraKey((key) => key + 1);
  };

  const routeLayoutDiagnostics = useMemo(
    () => ({
      sidebarCollapsed,
      sidebarWidth,
      layoutMode,
      routePlannerOpen: showRoutePlanner,
      directionsOpen: showDirections,
      filterPanelOpen: showFilterPanel,
    }),
    [
      layoutMode,
      showDirections,
      showFilterPanel,
      showRoutePlanner,
      sidebarCollapsed,
      sidebarWidth,
    ],
  );

  const getRouteDiagnosticsLayoutState = () => routeLayoutDiagnostics;

  const logRouteExecutionDiagnostics = ({
    routeType,
    activeFloorBefore,
    activeFloorAfter,
    routeSegments = [],
    routeCoordinates = [],
    buildingBounds = null,
    appliedPadding = null,
  }) => {
    if (import.meta.env?.DEV === false) return;

    const collectGeometryCoordinates = (geometry) => {
      if (!geometry) return [];
      if (geometry.type === "Polygon") return geometry.coordinates.flat();
      if (geometry.type === "MultiPolygon") {
        return geometry.coordinates.flatMap((polygon) => polygon.flat());
      }
      if (geometry.type === "LineString") return geometry.coordinates;
      if (geometry.type === "MultiLineString") return geometry.coordinates.flat();
      return [];
    };
    const validRouteCoordinates = routeCoordinates.filter(
      (coord) =>
        Array.isArray(coord) &&
        Number.isFinite(coord[0]) &&
        Number.isFinite(coord[1]),
    );
    const validBuildingCoordinates = allRooms
      .flatMap((room) => collectGeometryCoordinates(room?.geometry))
      .filter(
        (coord) =>
          Array.isArray(coord) &&
          Number.isFinite(coord[0]) &&
          Number.isFinite(coord[1]),
      );
    const routeLngs = validRouteCoordinates.map((coord) => coord[0]);
    const routeLats = validRouteCoordinates.map((coord) => coord[1]);
    const buildingLngs = validBuildingCoordinates.map((coord) => coord[0]);
    const buildingLats = validBuildingCoordinates.map((coord) => coord[1]);
    const computedRouteBounds =
      validRouteCoordinates.length > 0
        ? {
            minLng: Math.min(...routeLngs),
            maxLng: Math.max(...routeLngs),
            minLat: Math.min(...routeLats),
            maxLat: Math.max(...routeLats),
          }
        : null;
    const computedBuildingBounds =
      buildingBounds ??
      (validBuildingCoordinates.length > 0
        ? {
            minLng: Math.min(...buildingLngs),
            maxLng: Math.max(...buildingLngs),
            minLat: Math.min(...buildingLats),
            maxLat: Math.max(...buildingLats),
          }
        : null);

    console.log("[RouteDiagnostics] Find Route clicked", {
      routeType,
      activeFloorBefore,
      activeFloorAfter,
      routeSegmentFloors: routeSegments.map((segment) => segment.floorId),
      cameraBoundsCoordinates: validRouteCoordinates,
      computedRouteBounds,
      buildingBounds: computedBuildingBounds,
      finalCameraCenter: null,
      finalZoom: null,
      finalBearing: null,
      finalPitch: null,
      appliedPadding,
      layout: getRouteDiagnosticsLayoutState(),
      mapResizeCalled: "pending in Map3D route-camera effect",
    });
  };

  const getRoutePathBounds = (path = []) => {
    const validCoords = path
      .map((point) => point.coords)
      .filter(
        (coord) =>
          Array.isArray(coord) &&
          Number.isFinite(coord[0]) &&
          Number.isFinite(coord[1]),
      );

    if (validCoords.length < 2) {
      return null;
    }

    const lngs = validCoords.map((coord) => coord[0]);
    const lats = validCoords.map((coord) => coord[1]);
    return {
      minLng: Math.min(...lngs),
      maxLng: Math.max(...lngs),
      minLat: Math.min(...lats),
      maxLat: Math.max(...lats),
      coordinateCount: validCoords.length,
    };
  };

  const getRoutePointDistanceMeters = (left, right) => {
    if (!left?.coords || !right?.coords) return 0;
    const [lng1, lat1] = left.coords;
    const [lng2, lat2] = right.coords;
    if (
      !Number.isFinite(lng1) ||
      !Number.isFinite(lat1) ||
      !Number.isFinite(lng2) ||
      !Number.isFinite(lat2)
    ) {
      return 0;
    }

    const radiusMeters = 6_371_000;
    const toRadians = (degrees) => (degrees * Math.PI) / 180;
    const dLat = toRadians(lat2 - lat1);
    const dLng = toRadians(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLng / 2) ** 2;
    return radiusMeters * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };

  const getRoutePathLengthMeters = (path = []) => {
    let total = 0;
    for (let index = 1; index < path.length; index += 1) {
      total += getRoutePointDistanceMeters(path[index - 1], path[index]);
    }
    return total;
  };

  const getNearestRouteProgressMeters = (path = [], coords = null) => {
    if (!Array.isArray(path) || path.length === 0 || !Array.isArray(coords)) {
      return null;
    }

    let best = null;
    let cumulativeMeters = 0;
    for (let index = 0; index < path.length; index += 1) {
      if (index > 0) {
        cumulativeMeters += getRoutePointDistanceMeters(path[index - 1], path[index]);
      }

      const candidateDistance = getRoutePointDistanceMeters(
        { coords },
        path[index],
      );
      if (!best || candidateDistance < best.distanceMeters) {
        best = {
          distanceMeters: candidateDistance,
          progressMeters: cumulativeMeters,
        };
      }
    }

    return best?.progressMeters ?? null;
  };

  const buildMultiFloorVisualizationModel = ({
    segments,
    routeSegments,
    transitionMarkers,
    startFloor,
    endFloor,
  }) => {
    const horizontalSegments = segments.filter(
      (segment) => segment.type === "horizontal",
    );
    const verticalSegments = segments.filter(
      (segment) => segment.type === "vertical-transition",
    );
    const routeSegmentByFloor = new Map(
      routeSegments.map((segment) => [String(segment.floorId), segment]),
    );

    const panels = horizontalSegments.map((segment, index) => {
      const floorId = Number(segment.floorId);
      const routeSegment = routeSegmentByFloor.get(String(floorId));
      const path = routeSegment?.path ?? [];
      const panelTransitionMarkers = transitionMarkers.filter(
        (marker) => Number(marker.floor) === floorId,
      );
      const role =
        floorId === Number(startFloor)
          ? "start"
          : floorId === Number(endFloor)
            ? "destination"
            : "transfer";

      return {
        id: `floor-${segment.floorId}-${index}`,
        type: "floor-segment",
        floorId,
        role,
        title:
          role === "start"
            ? `Start on F${floorId}`
            : role === "destination"
              ? `Continue on F${floorId}`
              : `Transfer on F${floorId}`,
        path,
        distance: segment.distance,
        coordinateCount: path.length,
        transitionMarkers: panelTransitionMarkers,
        cameraBounds: getRoutePathBounds(path),
      };
    });

    const transitions = verticalSegments.map((segment, index) => ({
      id: `transition-${segment.connectorId}-${index}`,
      type: "vertical-transition",
      connectorType: segment.connectorType,
      connectorId: segment.connectorId,
      connectorName: segment.connectorName,
      fromFloor: Number(segment.fromFloor),
      toFloor: Number(segment.toFloor),
      instruction:
        segment.instruction.endsWith(".")
          ? segment.instruction
          : `${segment.instruction}.`,
    }));

    return { panels, transitions };
  };

  const visibleRouteContext =
    routeContext && selectedFloors.length === 0
      ? routeContext.type === "multi-floor"
        ? selectedFloor === "all" ||
          routeContext.route.info.floors.includes(Number(selectedFloor))
          ? routeContext
          : null
        : selectedFloor !== "all" && Number(selectedFloor) === routeContext.floorId
          ? routeContext
          : null
      : null;

  // Route preview animation — always called (hook rules), inactive when no route
  const routePreviewPauseStopsMeters = useMemo(() => {
    const segments = visibleRouteContext?.route?.routeSegments;
    if (visibleRouteContext?.type !== "multi-floor" || !Array.isArray(segments)) {
      return [];
    }

    let cumulativeMeters = 0;
    const stops = [];
    segments.forEach((segment, index) => {
      cumulativeMeters += getRoutePathLengthMeters(segment.path);
      if (index < segments.length - 1 && cumulativeMeters > 0) {
        stops.push(cumulativeMeters);
      }
    });
    return stops;
  }, [visibleRouteContext]);

  const {
    isPlaying: previewIsPlaying,
    progressFraction: previewProgressFraction,
    progressMeters: previewProgressMeters,
    totalMeters: previewTotalMeters,
    traveledPath: previewTraveledPath,
    remainingPath: previewRemainingPath,
    cursorPosition: previewCursorPosition,
    startPreview,
    stopPreview,
    togglePlayPause: togglePreviewPlayPause,
    seekTo: seekPreviewTo,
  } = useRoutePreview({
    renderPath: visibleRouteContext?.route?.renderPath ?? null,
    pauseStopsMeters: routePreviewPauseStopsMeters,
  });

  // Auto-play the route preview a fixed delay after a new route is generated
  // (cancelled/restarted if the route changes or is cleared again before it fires).
  useEffect(() => {
    if (!routeContext) return;

    setShowPreview(true);
    const timerId = setTimeout(startPreview, ROUTE_PREVIEW_START_DELAY_MS);
    return () => clearTimeout(timerId);
  }, [routeContext, startPreview]);

  const activeRoutePreview =
    showPreview && previewCursorPosition
      ? {
          traveledPath: previewTraveledPath,
          remainingPath: previewRemainingPath,
          cursorPosition: previewCursorPosition,
          isPlaying: previewIsPlaying,
          progressMeters: previewProgressMeters,
          totalMeters: previewTotalMeters,
        }
      : null;

  const activePreviewDirectionIndex = useMemo(() => {
    // Use routeContext so the active step indicator persists while the user
    // inspects any floor (including floors not directly on the route).
    const directions = routeContext?.route?.info?.directions;
    const renderPath = routeContext?.route?.renderPath;
    if (
      !showPreview ||
      !Array.isArray(directions) ||
      !Array.isArray(renderPath) ||
      !Number.isFinite(previewProgressMeters)
    ) {
      return null;
    }

    let activeIndex = null;
    directions.forEach((direction, index) => {
      const coords = direction.coords ?? (direction.coordinate
        ? [direction.coordinate.lng, direction.coordinate.lat]
        : null);
      const stepProgress = getNearestRouteProgressMeters(renderPath, coords);
      if (stepProgress !== null && stepProgress <= previewProgressMeters + 1.5) {
        activeIndex = index;
      }
    });

    return activeIndex;
  }, [
    previewProgressMeters,
    showPreview,
    visibleRouteContext,
  ]);

  const handleSameFloorRouteCalculate = (
    startRoom,
    endRoom,
    targetFloor = null,
    routeOptions = {},
  ) => {
    // Guard: if either room is missing, treat as a clear request
    if (!startRoom || !endRoom) {
      clearRouteState();
      return;
    }

    const startFloor = getRoomFloor(startRoom);
    const endFloor = getRoomFloor(endRoom);
    const activeFloor =
      typeof selectedFloor === "number" ? selectedFloor : null;

    // Single-floor routing: prefer the explicit planner floor, otherwise infer
    // the only valid floor from the selected rooms or the currently active floor.
    let floorForRouting = null;

    if (typeof targetFloor === "number") {
      floorForRouting = targetFloor;
    } else if (startFloor !== null && endFloor !== null) {
      if (startFloor !== endFloor) {
        alert(
          "Routing currently supports same-floor routes only. Please choose rooms on the same floor.",
        );
        clearRouteState();
        return;
      }

      floorForRouting = startFloor;
    } else {
      floorForRouting = startFloor ?? endFloor ?? activeFloor;
    }

    if (floorForRouting === null) {
      alert(
        "Unable to determine which floor to route on. Please pick a floor in the planner and try again.",
      );
      clearRouteState();
      return;
    }

    if (
      (startFloor !== null && startFloor !== floorForRouting) ||
      (endFloor !== null && endFloor !== floorForRouting)
    ) {
      alert(
        `Start and end locations must both belong to Floor ${floorForRouting}.`,
      );
      clearRouteState();
      return;
    }

    // Get the appropriate router for the target floor
    const floorRouter = routers[floorForRouting];

    if (!startRoom || !endRoom || !floorRouter) {
      if (!floorRouter) {
        alert(
          `Routing is not available for Floor ${floorForRouting}. Please try another floor.`,
        );
      }
      clearRouteState();
      return;
    }

    try {
      const floorHasRoomAnchors =
        (roomAnchorIndexes[floorForRouting]?.size ?? 0) > 0;
      const startTarget = resolveRoomRoutingTarget({
        room: startRoom,
        floorId: floorForRouting,
        router: floorRouter,
        roomAnchorIndex: roomAnchorIndexes[floorForRouting],
        role: "start",
      });
      const endTarget = resolveRoomRoutingTarget({
        room: endRoom,
        floorId: floorForRouting,
        router: floorRouter,
        roomAnchorIndex: roomAnchorIndexes[floorForRouting],
        role: "destination",
      });
      const startCoords = startTarget?.coordinates;
      const endCoords = endTarget?.coordinates;

      if (!startCoords) {
        throw new Error(
          floorHasRoomAnchors
            ? `Unable to resolve a valid route start anchor for ${getRoomName(startRoom)}.`
            : "Unable to determine room centers for routing.",
        );
      }

      if (!endCoords) {
        throw new Error(
          floorHasRoomAnchors
            ? `Unable to resolve a valid centerline access anchor for ${getRoomName(endRoom)}.`
            : "Unable to determine room centers for routing.",
        );
      }

      // Use graph-based router for the selected floor
      const result = floorRouter.computeRoute(startCoords, endCoords);

      if (result.success) {
        const renderedSegments = result.debug?.renderedSegments ?? [];
        const hasInvalidRenderedSegment = renderedSegments.some(
          (segment) => segment.intersectsObstacle || !segment.valid,
        );

        if (floorHasRoomAnchors && hasInvalidRenderedSegment) {
          console.error("[Route] Rejected invalid rendered route", {
            start: startTarget?.debug,
            destination: endTarget?.debug,
            routerDebug: result.debug,
          });
          throw new Error(
            `Computed route for ${getRoomName(endRoom)} leaves the valid centerline graph on Floor ${floorForRouting}.`,
          );
        }

        console.log("[Route] Computing route for floor", floorForRouting, {
          startCoords,
          endCoords,
          startTarget: startTarget?.debug,
          endTarget: endTarget?.debug,
        });
        console.log("[Route] Router result:", result);

        if (floorForRouting === 1) {
          console.log("[Route][Level1 Debug]", {
            selectedDestinationName: getRoomName(endRoom),
            destinationGeometryType: endTarget?.debug?.geometryType ?? null,
            destinationCentroid:
              endTarget?.debug?.centroid ?? getRoomCentroid(endRoom),
            snappedGraphNodeOrEdge:
              result.debug?.endSnap ?? endTarget?.debug?.snappedTarget ?? null,
            finalGraphEndpoint: result.debug?.finalGraphEnd ?? null,
            postExtensionAdded: false,
            renderedSegmentIntersectsObstacle: renderedSegments.some(
              (segment) => segment.intersectsObstacle,
            ),
            renderedSegments,
          });
        }

        // Convert result to path format for visualization
        const path = result.coordinates.map((coord, idx) => ({
          coords: [coord.lng, coord.lat],
          name:
            idx === 0
                ? getRoomName(startRoom)
                : idx === result.coordinates.length - 1
                  ? getRoomName(endRoom)
                : `Route point ${idx}`,
          floor: floorForRouting,
          features:
            idx === 0
              ? [startRoom]
              : idx === result.coordinates.length - 1
                ? [endRoom]
              : [],
        }));
        const renderPath = (
          result.renderCoordinates?.length
            ? result.renderCoordinates
            : result.debug?.graphCoordinates?.length
              ? result.debug.graphCoordinates
              : result.coordinates
        ).map((coord) => ({
          coords: [coord.lng, coord.lat],
          floor: floorForRouting,
        }));
        const routeLandmarks = findRouteLandmarks({
          routeResult: result,
          rooms: routeRoomsByFloor[String(floorForRouting)] ?? [],
          floorId: floorForRouting,
          startRoom,
          endRoom,
          options: {
            distanceThresholdMeters: routeLandmarkLabelDistanceMeters,
            debug: ROUTE_DEBUG_ENABLED,
          },
        });
        const directions = generateRouteInstructions({
          routeResult: result,
          floorId: floorForRouting,
          graph: floorRouter.getGraph(),
          startName: getRoomName(startRoom),
          destinationName: getRoomName(endRoom),
          options: {
            userPreference:
              routeOptions.accessibility === "wheelchair" ||
              routeOptions.accessibility === "stairs_avoid"
                ? "accessible"
                : routeOptions.preferences,
            landmarks: routeLandmarks,
            debug: ROUTE_DEBUG_ENABLED,
          },
        });

        console.log("[Route] Path array created:", path);

        const info = {
          start: getRoomName(startRoom),
          end: getRoomName(endRoom),
          distance: result.distance.toFixed(1),
          floors: [floorForRouting],
          targetFloor: floorForRouting,
          waypointCount: result.waypointCount,
          directions,
          routeType: "same-floor",
        };

        logRouteExecutionDiagnostics({
          routeType: "same-floor",
          activeFloorBefore: selectedFloor,
          activeFloorAfter: floorForRouting,
          routeSegments: [{ floorId: floorForRouting, type: "horizontal" }],
          routeCoordinates: renderPath.map((point) => point.coords),
        });

        setSelectedFloors([]);
        setSelectedFloor(floorForRouting);
        setRouteContext({
          floorId: floorForRouting,
          graph: floorRouter.getGraph(),
          route: {
            path,
            renderPath,
            info,
            result,
            focus: {
              startRoomId: getRoomDisplayId(startRoom),
              endRoomId: getRoomDisplayId(endRoom),
              landmarkRoomIds: routeLandmarks.map((landmark) => landmark.roomId),
              landmarks: routeLandmarks,
              startFloor,
              endFloor,
              involvedFloors: [floorForRouting],
              connectorRoomIds: [],
            },
          },
        });
        setCameraMode("overview");
        setShowRoutePlanner(false);
        setShowDirections(true);
        requestRouteCameraFit();
        console.log(
          `✓ Route found on Floor ${floorForRouting}: ${result.distance.toFixed(1)}m, ${result.waypointCount} waypoints`,
        );
      } else {
        alert(`No route found: ${result.error}`);
        clearRouteState();
      }
    } catch (error) {
      console.error("Error calculating route:", error);
      alert(`Routing error: ${error.message}`);
      clearRouteState();
    }
  };

  const handleRouteCalculate = (
    startRoom,
    endRoom,
    targetFloor = null,
    routeOptions = {},
  ) => {
    if (!startRoom || !endRoom) {
      clearRouteState();
      return;
    }

    const startFloor = getRoomFloor(startRoom);
    const endFloor = getRoomFloor(endRoom);

    if (startFloor === null || endFloor === null) {
      alert(
        "Unable to determine start or destination floor. Please choose rooms with floor metadata.",
      );
      clearRouteState();
      return;
    }

    if (startFloor === endFloor || typeof targetFloor === "number") {
      handleSameFloorRouteCalculate(startRoom, endRoom, targetFloor, routeOptions);
      return;
    }

    const resolveTarget = (room, floorId, role) => {
      const router = routers[floorId];
      if (!router) {
        throw new Error(
          `Routing is not available for Floor ${floorId}. Please try another floor.`,
        );
      }

      const floorHasRoomAnchors = (roomAnchorIndexes[floorId]?.size ?? 0) > 0;
      const target = resolveRoomRoutingTarget({
        room,
        floorId,
        router,
        roomAnchorIndex: roomAnchorIndexes[floorId],
        role,
      });

      if (!target?.coordinates) {
        throw new Error(
          floorHasRoomAnchors
            ? `Unable to resolve a valid centerline access anchor for ${getRoomName(room)}.`
            : "Unable to determine room centers for routing.",
        );
      }

      return { target, router, floorHasRoomAnchors };
    };

    const toRouteCoordinates = (result) =>
      result.renderCoordinates?.length
        ? result.renderCoordinates
        : result.debug?.graphCoordinates?.length
          ? result.debug.graphCoordinates
          : result.coordinates ?? [];

    const toPath = (result, floorId, startName, endName, startFeature, endFeature) => {
      const coordinates = toRouteCoordinates(result);
      return coordinates.map((coord, idx) => ({
        coords: [coord.lng, coord.lat],
        name:
          idx === 0
            ? startName
            : idx === coordinates.length - 1
              ? endName
              : `Route point ${idx}`,
        floor: floorId,
        features:
          idx === 0 && startFeature
            ? [startFeature]
            : idx === coordinates.length - 1 && endFeature
              ? [endFeature]
              : [],
      }));
    };

    const buildMultiFloorPreviewPath = (segments) => {
      const previewPath = [];

      segments.forEach((segment) => {
        if (segment.type === "horizontal") {
          const floor = Number(segment.floorId);
          toRouteCoordinates(segment.route).forEach((coord) => {
            previewPath.push({
              coords: [coord.lng, coord.lat],
              floor,
              type: "horizontal",
            });
          });
          return;
        }

        if (segment.type === "vertical-transition") {
          previewPath.push({
            coords: [segment.fromAccessPoint.lng, segment.fromAccessPoint.lat],
            floor: Number(segment.fromFloor),
            type: "vertical-transition",
            connectorId: segment.connectorId,
            connectorType: segment.connectorType,
          });
          previewPath.push({
            coords: [segment.toAccessPoint.lng, segment.toAccessPoint.lat],
            floor: Number(segment.toFloor),
            type: "vertical-transition",
            connectorId: segment.connectorId,
            connectorType: segment.connectorType,
          });
        }
      });

      return previewPath;
    };

    try {
      const { target: startTarget } = resolveTarget(startRoom, startFloor, "start");
      const { target: endTarget } = resolveTarget(
        endRoom,
        endFloor,
        "destination",
      );
      const multiFloorResult = computeMultiFloorRoute({
        start: startTarget.coordinates,
        startFloor,
        destination: endTarget.coordinates,
        destinationFloor: endFloor,
        routers,
        roomsByFloor: routeRoomsByFloor,
        roomAnchorIndexesByFloor: roomAnchorIndexes,
        userPreference:
          routeOptions.accessibility === "wheelchair" ||
          routeOptions.accessibility === "stairs_avoid"
            ? "accessible"
            : routeOptions.preferences,
      });

      if (!multiFloorResult.success) {
        alert(`No route found: ${multiFloorResult.error}`);
        clearRouteState();
        return;
      }

      const horizontalSegments = multiFloorResult.segments.filter(
        (segment) => segment.type === "horizontal",
      );
      const transitionSegments = multiFloorResult.segments.filter(
        (segment) => segment.type === "vertical-transition",
      );

      const routeSegments = horizontalSegments.map((segment) => ({
        floorId: Number(segment.floorId),
        type: "horizontal",
        path: segment.renderCoordinates.map((coord) => ({
          coords: [coord.lng, coord.lat],
          floor: Number(segment.floorId),
        })),
      }));
      const transitionMarkers = transitionSegments.flatMap((segment) => [
        {
          floor: Number(segment.fromFloor),
          coords: [segment.fromAccessPoint.lng, segment.fromAccessPoint.lat],
          instruction: segment.instruction,
          connectorType: segment.connectorType,
          connectorId: segment.connectorId,
          connectorName: segment.connectorName,
          role: "from",
        },
        {
          floor: Number(segment.toFloor),
          coords: [segment.toAccessPoint.lng, segment.toAccessPoint.lat],
          instruction: segment.instruction,
          connectorType: segment.connectorType,
          connectorId: segment.connectorId,
          connectorName: segment.connectorName,
          role: "to",
        },
      ]);
      const primaryTransition = transitionSegments[0];
      const selectedConnectorLabel =
        primaryTransition?.connectorType === "elevator"
          ? "Elevator"
          : primaryTransition?.connectorType === "ramp"
            ? "Ramp"
            : "Staircase";
      const startPath = toPath(
        horizontalSegments[0].route,
        startFloor,
        getRoomName(startRoom),
        selectedConnectorLabel,
        startRoom,
        null,
      );
      const destinationPath = toPath(
        horizontalSegments[horizontalSegments.length - 1].route,
        endFloor,
        selectedConnectorLabel,
        getRoomName(endRoom),
        null,
        endRoom,
      );
      const path = [...startPath, ...destinationPath];
      const renderPath = buildMultiFloorPreviewPath(multiFloorResult.segments);
      const routeVisualization = buildMultiFloorVisualizationModel({
        segments: multiFloorResult.segments,
        routeSegments,
        transitionMarkers,
        startFloor,
        endFloor,
      });
      const routeLandmarks = horizontalSegments.flatMap((segment) =>
        findRouteLandmarks({
          routeResult: segment.route,
          rooms: routeRoomsByFloor[String(segment.floorId)] ?? [],
          floorId: Number(segment.floorId),
          startRoom,
          endRoom,
          options: {
            distanceThresholdMeters: routeLandmarkLabelDistanceMeters,
            debug: ROUTE_DEBUG_ENABLED,
          },
        }),
      );
      const landmarksByFloor = groupLandmarksByFloor(routeLandmarks);
      const directionSteps = generateMultiFloorRouteInstructions({
        segments: multiFloorResult.segments,
        graphsByFloor: Object.entries(routers).reduce((graphs, [floor, router]) => {
          graphs[floor] = router.getGraph();
          graphs[String(floor).startsWith("F") ? String(floor) : `F${floor}`] =
            router.getGraph();
          return graphs;
        }, {}),
        startName: getRoomName(startRoom),
        destinationName: getRoomName(endRoom),
        options: {
          userPreference:
            routeOptions.accessibility === "wheelchair" ||
            routeOptions.accessibility === "stairs_avoid"
              ? "accessible"
              : routeOptions.preferences,
          landmarksByFloor,
          debug: ROUTE_DEBUG_ENABLED,
        },
      });
      const floors = routeVisualization.panels.map((panel) => panel.floorId);
      const info = {
        start: getRoomName(startRoom),
        end: getRoomName(endRoom),
        distance: multiFloorResult.totalDistance.toFixed(1),
        totalDistance: multiFloorResult.totalDistance,
        floors,
        targetFloor: endFloor,
        waypointCount: path.length,
        directions: directionSteps,
        routeType: "multi-floor",
      };

      if (ROUTE_DEBUG_ENABLED) {
        const selectedTransition = transitionSegments[0] ?? null;
        const originSegment = horizontalSegments[0] ?? null;
        const destinationSegment =
          horizontalSegments[horizontalSegments.length - 1] ?? null;
        const originRouteEnd =
          originSegment?.renderCoordinates?.at(-1) ??
          originSegment?.coordinates?.at(-1) ??
          null;
        const destinationRouteStart =
          destinationSegment?.renderCoordinates?.[0] ??
          destinationSegment?.coordinates?.[0] ??
          null;
        console.group("[MultiFloorRouteView] generated visualization model");
        console.log(
          "selected connector type",
          selectedTransition?.connectorType ?? null,
        );
        console.log(
          "selected connector ID",
          selectedTransition?.connectorId ?? null,
        );
        console.log("selected start floor", startFloor);
        console.log("selected destination floor", endFloor);
        console.log(
          "origin-floor elevator access coordinate/node",
          selectedTransition
            ? {
                coordinate: selectedTransition.fromAccessPoint,
                nodeId:
                  multiFloorResult.debug?.originFloorElevatorNode ?? null,
              }
            : null,
        );
        console.log(
          "destination-floor elevator access coordinate/node",
          selectedTransition
            ? {
                coordinate: selectedTransition.toAccessPoint,
                nodeId:
                  multiFloorResult.debug?.destinationFloorElevatorNode ?? null,
              }
            : null,
        );
        console.log(
          "selected elevator ID",
          selectedTransition?.connectorType === "elevator"
            ? selectedTransition.connectorId
            : null,
        );
        console.log(
          "origin-floor elevator node",
          multiFloorResult.debug?.originFloorElevatorNode ?? null,
        );
        console.log(
          "destination-floor elevator node",
          multiFloorResult.debug?.destinationFloorElevatorNode ?? null,
        );
        console.log(
          "route node count before elevator",
          multiFloorResult.debug?.routeNodeCountBeforeElevator ?? null,
        );
        console.log(
          "route node count after elevator",
          multiFloorResult.debug?.routeNodeCountAfterElevator ?? null,
        );
        console.log(
          "centerline continuity validation",
          multiFloorResult.debug?.centerlineContinuity ?? null,
        );
        console.log(
          "highlighted elevator ID",
          selectedTransition?.connectorType === "elevator"
            ? selectedTransition.connectorId
            : null,
        );
        console.log("destination-floor route start node", {
          nodeId: multiFloorResult.debug?.destinationFloorRouteStartNode ?? null,
          coords: destinationRouteStart,
        });
        console.log("origin-floor route end node", {
          nodeId: multiFloorResult.debug?.originFloorRouteEndNode ?? null,
          coords: originRouteEnd,
        });
        console.log("origin-floor route first and last coordinate/node", {
          first:
            originSegment?.renderCoordinates?.[0] ??
            originSegment?.coordinates?.[0] ??
            null,
          last: originRouteEnd,
          firstNode: originSegment?.route?.debug?.graphNodeIds?.[0] ?? null,
          lastNode:
            originSegment?.route?.debug?.graphNodeIds?.at(-1) ?? null,
        });
        console.log("destination-floor route first and last coordinate/node", {
          first: destinationRouteStart,
          last:
            destinationSegment?.renderCoordinates?.at(-1) ??
            destinationSegment?.coordinates?.at(-1) ??
            null,
          firstNode:
            destinationSegment?.route?.debug?.graphNodeIds?.[0] ?? null,
          lastNode:
            destinationSegment?.route?.debug?.graphNodeIds?.at(-1) ?? null,
        });
        console.log("floors involved in computed route", floors);
        console.log("route segment count", multiFloorResult.segments.length);
        console.table(
          multiFloorResult.segments.map((segment, index) => ({
            index,
            type: segment.type,
            floor:
              segment.type === "horizontal"
                ? segment.floorId
                : `${segment.fromFloor}->${segment.toFloor}`,
            coordinateCount:
              segment.type === "horizontal"
                ? segment.renderCoordinates?.length ?? segment.coordinates?.length ?? 0
                : null,
            connectorType:
              segment.type === "vertical-transition"
                ? segment.connectorType
                : null,
            connectorId:
              segment.type === "vertical-transition"
                ? segment.connectorId
                : null,
          })),
        );
        console.table(
          routeVisualization.panels.map((panel) => ({
            panelId: panel.id,
            floor: panel.floorId,
            role: panel.role,
            coordinateCount: panel.coordinateCount,
            cameraBounds: panel.cameraBounds
              ? `${panel.cameraBounds.minLng.toFixed(6)},${panel.cameraBounds.minLat.toFixed(6)} -> ${panel.cameraBounds.maxLng.toFixed(6)},${panel.cameraBounds.maxLat.toFixed(6)}`
              : "floor-bounds fallback in panel map",
          })),
        );
        console.groupEnd();
      }

      logRouteExecutionDiagnostics({
        routeType: "multi-floor",
        activeFloorBefore: selectedFloor,
        activeFloorAfter: "all",
        routeSegments,
        routeCoordinates: renderPath.map((point) => point.coords),
      });

      setSelectedFloors([]);
      setSelectedFloor("all");
      setRouteVisualizationMode("timeline");
      setRouteContext({
        type: "multi-floor",
        floorId: null,
        route: {
          path,
          renderPath,
          routeSegments,
          transitionMarkers,
          visualizationPanels: routeVisualization.panels,
          visualizationTransitions: routeVisualization.transitions,
          info,
          result: multiFloorResult,
          focus: {
            startRoomId: getRoomDisplayId(startRoom),
            endRoomId: getRoomDisplayId(endRoom),
            landmarkRoomIds: routeLandmarks.map((landmark) => landmark.roomId),
            landmarks: routeLandmarks,
            startFloor,
            endFloor,
            involvedFloors: Array.from(
              new Set([
                startFloor,
                endFloor,
                ...routeSegments.map((segment) => Number(segment.floorId)),
              ]),
            ).sort((a, b) => a - b),
            connectorFeatureKeysByFloor:
              multiFloorResult.connector?.featureKeysByFloor ?? {},
            connectorRoomIds: transitionSegments
              .flatMap((seg) => {
                const featureKeys = [
                  ...(multiFloorResult.connector?.featureKeysByFloor?.[
                    String(seg.fromFloor)
                  ] ?? []),
                  ...(multiFloorResult.connector?.featureKeysByFloor?.[
                    String(seg.toFloor)
                  ] ?? []),
                ];
                return featureKeys.length > 0
                  ? featureKeys
                  : [seg.connectorName];
              })
              .filter(Boolean),
          },
        },
      });
      if (ROUTE_DEBUG_ENABLED) {
        const activeConnectorKeysByFloor =
          multiFloorResult.connector?.featureKeysByFloor ?? {};
        const activeConnectorFeatureIds = Object.values(
          activeConnectorKeysByFloor,
        ).flat();
        console.log(
          "[MultiFloorRouteView] emphasized active route feature IDs",
          activeConnectorFeatureIds,
        );
        console.log(
          "[MultiFloorRouteView] selected elevator included in active route features",
          primaryTransition?.connectorType !== "elevator" ||
            activeConnectorFeatureIds.length > 0,
        );
      }
      setCameraMode("overview");
      setShowRoutePlanner(false);
      setShowDirections(true);
      requestRouteCameraFit();
      console.log("[Route] Multi-floor route found", multiFloorResult);
    } catch (error) {
      console.error("Error calculating route:", error);
      alert(`Routing error: ${error.message}`);
      clearRouteState();
    }
  };

  const handleStepClick = (step) => {
    setHighlightedStep(step);

    if (step?.coords && cameraMode !== "manual") {
      if (import.meta.env?.DEV !== false) {
        console.log("[RouteCamera] step click -> overhead pan", {
          type: step.type,
          turnDirection: step.turnDirection ?? null,
          outgoingBearing: step.outgoingBearing ?? null,
          cameraMode,
          action: "overhead pan with north-up bearing",
        });
      }
      setCameraMode("overview");
      setViewState((prev) => ({
        ...prev,
        longitude: step.coords[0],
        latitude: step.coords[1],
        zoom: 19.5,
        pitch: 0,
        bearing: 0,
        transitionDuration: 800,
        transitionInterpolator: new FlyToInterpolator(),
      }));
    } else if (import.meta.env?.DEV !== false) {
      console.log("[RouteCamera] step click skipped", {
        type: step?.type ?? null,
        cameraMode,
        reason: cameraMode === "manual" ? "user has manual control" : "no coords on step",
      });
    }
  };
  const handleUserCameraInteraction = () => {
    setOverlapFocusRequest(null);
    setSearchFocusRequest(null);
    setBuildingFitRequest(null);
    setCameraMode("manual");
  };

  const handleRecenterRoute = () => {
    setCameraMode("overview");
    requestRouteCameraFit();
  };

  // Show loading screen while data is loading
  if (isLoading && allRooms.length === 0) {
    return <LoadingSpinner message="Loading 3D building model..." />;
  }

  const currentFloorLabel =
    selectedFloor === "all"
      ? "All Floors"
      : selectedFloor === -1 || selectedFloor === 0
        ? "F0 Basement"
        : `F${selectedFloor}`;
  // Derive from routeContext (not visibleRouteContext) so the sidebar route
  // status and directions panel remain visible when inspecting any floor,
  // even one not covered by the current route.
  const activeRouteInfo = routeContext?.route?.info ?? null;
  const isMultiFloorTimelineActive =
    visibleRouteContext?.type === "multi-floor" &&
    routeVisualizationMode === "timeline";

  return (
    <div className="App">
      {/* Help Overlay */}
      {showHelp && <HelpOverlay onClose={() => setShowHelp(false)} />}

      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="app-header-content">
            <div className="app-header-copy">
              <span className="app-kicker">Indoor navigation workspace</span>
              <h1>3D Indoor Map Viewer</h1>
              <p>Interactive 3D building floor navigation and room explorer</p>
            </div>
            <div className="app-header-meta">
              {import.meta.env.DEV && <button id="spatial-analysis-launch" type="button" className="sa-launch"
                aria-controls={spatialOpen ? 'spatial-analysis-panel' : undefined} aria-expanded={spatialOpen}
                onClick={() => { setSpatialOpen(value => !value); if (spatialOpen) spatialAnalysis.select(null); }}>
                <span className="sa-launch-icon" aria-hidden="true">▥</span>Spatial Analysis
              </button>}
              <div className="header-chip">
                <span className="header-chip-label">Current floor</span>
                <strong>{currentFloorLabel}</strong>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div
          className={`main-content layout-${layoutMode} ${
            sidebarCollapsed ? "sidebar-collapsed" : "sidebar-open"
          }`}
          style={{ "--sidebar-width": `${sidebarWidth}px` }}
        >
          <div
            className="drawer-backdrop"
            aria-hidden="true"
            onClick={closeCompactDrawer}
          />

          {layoutMode !== "desktop" && (
            <div className="mobile-map-toolbar" aria-label="Map controls">
              <button
                type="button"
                className="mobile-drawer-toggle"
                onClick={handleSidebarToggleClick}
                aria-controls="app-sidebar"
                aria-expanded={!sidebarCollapsed}
                aria-label={
                  sidebarCollapsed
                    ? "Open navigation panel"
                    : "Close navigation panel"
                }
              >
                {sidebarCollapsed ? "Menu" : "Close"}
              </button>
              <div className="mobile-toolbar-status" aria-live="polite">
                <span>{currentFloorLabel}</span>
                {activeRouteInfo && <strong>Route active</strong>}
              </div>
            </div>
          )}

          {/* Left Panel */}
          <aside
            id="app-sidebar"
            className="left-panel"
            aria-hidden={sidebarCollapsed}
            inert={sidebarCollapsed ? "" : undefined}
          >
            {layoutMode !== "desktop" && (
              <div className="drawer-header">
                <div>
                  <span className="panel-kicker">Navigation</span>
                  <h2 className="panel-title">Map tools</h2>
                </div>
                <button
                  type="button"
                  className="drawer-close"
                  onClick={closeCompactDrawer}
                  aria-label="Close navigation panel"
                >
                  ×
                </button>
              </div>
            )}

            {layoutMode !== "desktop" && (
              <nav className="drawer-tabs" aria-label="Panel sections">
                <a href="#panel-search">Search</a>
                <a href="#panel-floors">Floors</a>
                <a href="#panel-route">Route</a>
                {activeRouteInfo && <a href="#panel-directions">Directions</a>}
                <a href="#panel-settings">Settings</a>
              </nav>
            )}

            <div className="panel-section panel-card" id="panel-search">
              <div className="panel-heading">
                <span className="panel-kicker">Explore</span>
                <h2 className="panel-title">Search rooms</h2>
                <p className="panel-description">
                  Find rooms on F0–F7 by name or source identifier.
                </p>
              </div>
              <SearchBar
                catalog={roomCatalog}
                onClear={handleClearSearch}
                onRetry={() => roomCatalogStore.loadAll()}
                onRoomSelect={handleRoomSelect}
              />
              {selectedRoom && layoutMode === "desktop" && !sidebarCollapsed && (
                <RoomInfoPopup room={selectedRoom} onClose={handleClearSearch} onCorrespondence={() => openCorrespondence()} inline />
              )}

            </div>

            {correspondence.request && <div className="panel-section panel-card">
              <RoomCorrespondencePanel analysis={correspondence} onClose={closeCorrespondence}
                onClearHighlight={clearOverlapHighlight} onFocusOverlap={focusOverlap}
                visibleFloors={selectedFloors.length ? selectedFloors : selectedFloor === "all" ? null : [Number(selectedFloor)]}
                onRetry={() => openCorrespondence(correspondence.request.feature)}
                onChooseReference={key => openCorrespondence(authoritativeFeatures.find(f => f.properties.__roomSearchKey === key))}
                onSelect={selectCorrespondence}
                onReference={() => selectCorrespondence(correspondence.result.reference.key, true)}
                onInspectAll={inspectCorrespondenceAll} />
            </div>}

            <div className="panel-section panel-card" id="panel-floors">
              <FloorSwitcher
                currentFloor={selectedFloor}
                onFloorChange={handleFloorChange}
                availableFloors={ALL_BUILDING_FLOORS}
              />
            </div>

            <div className="panel-section panel-card" id="panel-route">
              <div className="panel-heading">
                <span className="panel-kicker">Routing</span>
                <h2 className="panel-title">Planner</h2>
                <p className="panel-description">
                  Build floor-aware routes and keep directions visible while you
                  navigate.
                </p>
              </div>
              <button
                className="btn-filter"
                onClick={handleRoutePlannerToggle}
                aria-expanded={showRoutePlanner}
              >
                {showRoutePlanner ? "Close Planner" : "Plan Route"}
              </button>
              {showRoutePlanner && (
                <RoutePlanner
                  rooms={
                    allFloorRouteRooms.length > 0 ? allFloorRouteRooms : allRooms
                  }
                  onRouteCalculate={handleRouteCalculate}
                  onClearRoute={clearRouteState}
                  onClose={() => setShowRoutePlanner(false)}
                  selectedFloors={selectedFloors}
                  activeFloor={selectedFloor}
                />
              )}
              {activeRouteInfo && (
                <div className="route-status">
                  <div className="route-status-header">
                    <strong>Active Route</strong>
                    <span className="route-status-chip">
                      Floor {activeRouteInfo.floors.join(", ")}
                    </span>
                  </div>
                  <div className="route-status-grid">
                    <div className="route-status-item">
                      <span>From</span>
                      <strong>{activeRouteInfo.start}</strong>
                    </div>
                    <div className="route-status-item">
                      <span>To</span>
                      <strong>{activeRouteInfo.end}</strong>
                    </div>
                    <div className="route-status-item">
                      <span>Distance</span>
                      <strong>~{activeRouteInfo.distance}m</strong>
                    </div>
                  </div>
                  <div className="route-status-actions">
                    <button
                      className="btn-secondary route-status-button"
                      onClick={() => setShowDirections(!showDirections)}
                    >
                      {showDirections ? "Hide" : "Show"} Directions
                    </button>
                    <button
                      className="btn-secondary route-status-button"
                      onClick={clearRouteState}
                    >
                      Clear Route
                    </button>
                  </div>
                  {activeRouteInfo.routeType === "multi-floor" && (
                    <div
                      className="route-view-toggle"
                      role="group"
                      aria-label="Multi-floor route view"
                    >
                      <button
                        type="button"
                        className={
                          routeVisualizationMode === "timeline" ? "active" : ""
                        }
                        onClick={() => {
                          handleClearSearch();
                          setSelectedFloor("all");
                          setRouteVisualizationMode("timeline");
                        }}
                      >
                        Timeline view
                      </button>
                      <button
                        type="button"
                        className={
                          routeVisualizationMode === "stacked" ? "active" : ""
                        }
                        onClick={() => {
                          setRouteVisualizationMode("stacked");
                          requestRouteCameraFit();
                        }}
                      >
                        Stacked overview
                      </button>
                    </div>
                  )}

                  {/* Route preview controls */}
                  {!showPreview ? (
                    <button
                      className="btn-secondary route-preview-launch-btn"
                      onClick={() => {
                        setShowPreview(true);
                        startPreview();
                      }}
                    >
                      ▶ Preview Route
                    </button>
                  ) : (
                    <div className="route-preview-controls">
                      <div className="route-preview-buttons">
                        <button
                          className="route-preview-btn"
                          onClick={togglePreviewPlayPause}
                          title={previewIsPlaying ? "Pause preview" : "Resume preview"}
                        >
                          {previewIsPlaying ? "⏸" : "▶"}
                        </button>
                        <button
                          className="route-preview-btn route-preview-restart"
                          onClick={startPreview}
                          title="Restart preview"
                        >
                          ↺
                        </button>
                        <button
                          className="route-preview-btn route-preview-stop"
                          onClick={() => {
                            stopPreview();
                            setShowPreview(false);
                          }}
                          title="Stop preview"
                        >
                          ✕
                        </button>
                      </div>
                      <input
                        className="route-preview-scrubber"
                        type="range"
                        min={0}
                        max={1}
                        step={0.005}
                        value={previewProgressFraction}
                        onChange={(e) => seekPreviewTo(parseFloat(e.target.value))}
                        aria-label="Preview progress"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {showFilterPanel && (
              <FilterPanel
                rooms={allRooms}
                onFilter={handleFilter}
                onClose={() => setShowFilterPanel(false)}
              />
            )}

            {showDirections && routeContext?.route?.path && (
              <div className="panel-section panel-card" id="panel-directions">
                <DirectionsPanel
                  routePath={routeContext.route.path}
                  routeInfo={routeContext.route.info}
                  onClose={clearRouteState}
                  onStepClick={handleStepClick}
                  cameraMode={cameraMode}
                  onRecenterRoute={handleRecenterRoute}
                  activeStepIndex={activePreviewDirectionIndex}
                />
              </div>
            )}

            <div className="panel-section panel-card" id="panel-settings">
              <VisualControls
                roomColorMode={roomColorMode}
                setRoomColorMode={setRoomColorMode}
                roomFunctionAvailable={roomFunctionAvailable}
                lightingEnabled={lightingEnabled}
                nightMode={darkMode}
                setLightingEnabled={setLightingEnabled}
                setNightMode={setDarkMode}
                nightPreset={nightPreset}
                setNightPreset={setNightPreset}
                nightTuning={nightTuningTarget}
                setNightTuning={setNightTuning}
                roomFillOpacity={translucency}
                setRoomFillOpacity={setTranslucency}
                roomWallOpacity={roomWallOpacity}
                setRoomWallOpacity={setRoomWallOpacity}
                roomWallThicknessMeters={roomWallThicknessMeters}
                setRoomWallThicknessMeters={setRoomWallThicknessMeters}
                basemapStyle={basemapStyle}
                setBasemapStyle={setBasemapStyle}
                cinematicAnimationsEnabled={cinematicAnimationsEnabled}
                setCinematicAnimationsEnabled={setCinematicAnimationsEnabled}
                onReplayInitialReveal={() =>
                  setInitialRevealReplayKey((key) => key + 1)
                }
              />
            </div>
          </aside>

          <button
            type="button"
            className="sidebar-toggle"
            onClick={handleSidebarToggleClick}
            onPointerDown={handleSidebarDragStart}
            onPointerMove={handleSidebarDragMove}
            onPointerUp={handleSidebarDragEnd}
            onPointerCancel={handleSidebarDragEnd}
            aria-controls="app-sidebar"
            aria-expanded={!sidebarCollapsed}
            aria-label={
              layoutMode === "desktop"
                ? sidebarCollapsed
                  ? "Expand sidebar"
                  : "Collapse sidebar"
                : sidebarCollapsed
                  ? "Open navigation panel"
                  : "Close navigation panel"
            }
            title={
              sidebarCollapsed
                ? layoutMode === "desktop"
                  ? "Expand sidebar or drag right"
                  : "Open navigation panel"
                : layoutMode === "desktop"
                  ? "Collapse sidebar or drag to resize"
                  : "Close navigation panel"
            }
          >
            <span aria-hidden="true" className="sidebar-toggle-icon">
              {layoutMode === "desktop" ? (sidebarCollapsed ? ">" : "<") : "☰"}
            </span>
          </button>

          {/* Map Container */}
          <div className="map-container">
            <button
              className="help-button"
              onClick={() => setShowHelp(true)}
              title="Keyboard Shortcuts (Press ?)"
              aria-label="Help and keyboard shortcuts"
            >
              ?
            </button>
            {isMultiFloorTimelineActive ? (
              <MultiFloorRouteTimeline
                spatialAnalysisFeatures={spatialAnalysis.features}
                onSpatialFeatureSelect={spatialOpen ? feature => {
                  const floor = getRoomFloor(feature);
                  if (floor !== null) { setSelectedFloor(floor); setSelectedFloors([]); }
                  setSelectedFeatureDetails(feature);
                  spatialAnalysis.selectMappedFeature(feature);
                } : undefined}
                correspondenceFeatures={correspondenceFeatures} correspondenceMatch={correspondenceMatch} overlapFocusRequest={overlapFocusRequest}
                authoritativeFeatures={authoritativeFeatures}
                roomColorMode={roomColorMode}
                route={visibleRouteContext.route}
                roomsData={routeDisplayRooms}
                centerlinesData={centerlinesData}
                lightingEnabled={lightingEnabled}
                nightMode={darkMode}
                environment={environment}
                interiorLightActivation={interiorLightActivation}
                translucency={translucency}
                nightTuning={nightTuning}
                roomWallOpacity={roomWallOpacity}
                roomWallThicknessMeters={roomWallThicknessMeters}
                basemapStyle={basemapStyle}
                cinematicAnimationsEnabled={cinematicAnimationsEnabled}
                layoutSignal={layoutSignal}
                routePreview={activeRoutePreview}
              />
            ) : (
              <Map3D
                spatialAnalysisFeatures={spatialAnalysis.features}
                correspondenceFeatures={correspondenceFeatures}
                correspondenceMatch={correspondenceMatch} overlapFocusRequest={overlapFocusRequest}
                authoritativeFeatures={authoritativeFeatures}
                selectedFloor={selectedFloor}
                selectedFloors={selectedFloors}
                onRoomSelect={handleRoomSelect}
                filteredRooms={filteredRooms}
                highlightedRoomId={highlightedRoomId}
                hoveredRoomId={hoveredRoomId}
                onRoomHover={setHoveredRoomId}
                roomColorMode={roomColorMode}
                viewState={viewState}
                onViewStateChange={setViewState}
                onUserCameraInteraction={handleUserCameraInteraction}
                buildingFitRequest={buildingFitRequest}
                onBuildingFitComplete={(request) => setBuildingFitRequest(current => current === request ? null : current)}
                lightingEnabled={lightingEnabled}
                nightMode={darkMode}
                environment={environment}
                interiorLightActivation={interiorLightActivation}
                translucency={translucency}
                nightTuning={nightTuning}
                roomWallOpacity={roomWallOpacity}
                roomWallThicknessMeters={roomWallThicknessMeters}
                heightExaggeration={1}
                basemapStyle={basemapStyle}
                routePath={visibleRouteContext?.route?.path || null}
                routeRenderPath={visibleRouteContext?.route?.renderPath || null}
                routeSegments={visibleRouteContext?.route?.routeSegments || null}
                routeTransitionMarkers={
                  visibleRouteContext?.route?.transitionMarkers || null
                }
                routeFocus={visibleRouteContext?.route?.focus || null}
                routeFloorId={visibleRouteContext?.floorId ?? null}
                routeCameraKey={routeCameraKey}
                searchFocusRequest={searchFocusRequest}
                roomsData={routeDisplayRooms}
                centerlinesData={centerlinesData}
                activeFloor={selectedFloor}
                cinematicAnimationsEnabled={cinematicAnimationsEnabled}
                initialRevealReplayKey={initialRevealReplayKey}
                routePreview={activeRoutePreview}
                highlightedStep={highlightedStep}
                layoutSignal={layoutSignal}
                layoutDiagnostics={routeLayoutDiagnostics}
              />
            )}

            {import.meta.env.DEV && spatialOpen && <SpatialAnalysisDashboard analysis={spatialAnalysis} floor={spatialFloor}
              compact={layoutMode !== "desktop"} onFloorChange={handleFloorChange}
              onClose={() => { setSpatialOpen(false); spatialAnalysis.select(null); }} />}

            {(isLoading || displayLoadError) && <div className="room-load-status" role="status">
              {displayLoadError ? <>Unable to load this floor. <button onClick={() => setDisplayRetry(value => value + 1)}>Retry</button></>
                : "Loading floor geometry…"}
            </div>}
            {selectedRoom && !spatialOpen && (layoutMode !== "desktop" || sidebarCollapsed) && (
              <RoomInfoPopup room={selectedRoom} onClose={handleClearSearch} onCorrespondence={() => openCorrespondence()} />
            )}
            {/* Directions badge when sidebar is collapsed */}
            {sidebarCollapsed && showDirections && routeContext?.route?.path && (
              <button
                className="directions-sidebar-badge"
                onClick={() => setSidebarCollapsed(false)}
                title="Open sidebar to view directions"
              >
                ↗ Directions
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
