import { DAY_ENVIRONMENT, NIGHT_ENVIRONMENT } from "../utils/environment";
import { useMapEnvironment } from "../hooks/useMapEnvironment";
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import DeckGL from "@deck.gl/react";
import Map from "react-map-gl";
import {
  PathLayer,
  TextLayer,
  IconLayer,
  ScatterplotLayer,
} from "@deck.gl/layers";
import { FlyToInterpolator, WebMercatorViewport } from "@deck.gl/core";
import { RouteLabelCollisionExtension, RouteAnnotationPixelsExtension } from "../layers/routeLabelCollisionExtension";
import { EnvironmentDepthEffect } from "../layers/environmentDepthEffect";
import { useIndoorBuilding, buildFilteredIndoorFeatureCollection, computeElevation } from "./IndoorBuilding";
import MapCameraControls from "./MapCameraControls";
import RoomColorLegend from "./RoomColorLegend";
import { createCorrespondenceLayers, correspondenceOverlayData } from "../layers/roomCorrespondenceLayers";
import { spatialAnalysisOverlayData, createSpatialAnalysisLayers } from "../layers/spatialAnalysisLayers";
import { useMapCameraNavigation } from "../hooks/useMapCameraNavigation";
import { DEFAULT_BUILDING_ORIENTATION, MIN_MAP_ZOOM, MAX_MAP_ZOOM, fitBuildingCamera, getBuildingFitPoints, getWallFitPoints } from "../utils/buildingCamera";
import { useBuildingWallLayers } from "../layers/buildingWallLayer";
import { usePerimeterWallLayer } from "../layers/perimeterWallLayer";
import { useStackedWallLayer } from "../layers/stackedWallLayer";
import { useInteriorLighting } from "../hooks/useInteriorLighting";
import { useInteriorLightActivation } from "../hooks/useInteriorLightActivation";
import { createInteriorLightLayers } from "../layers/interiorLightLayer";
import { getLightFloorPlacement, nightEnvelopeLayers } from "../utils/interiorLighting";
import { NIGHT_LIGHTING_DEFAULTS } from "../utils/nightLightingConfig";
import { routeFeatureKey } from "../utils/routeLabelIdentity";
import { getRoomLabelAnchor as getLabelPosition } from "../utils/roomLabelAnchor";
import { useRouteLabelLayout } from "../hooks/useRouteLabelLayout";
import "mapbox-gl/dist/mapbox-gl.css";

// Mapbox API token - Get yours free at https://account.mapbox.com/access-tokens/
const MAPBOX_ACCESS_TOKEN =
  import.meta.env.VITE_MAPBOX_TOKEN || "YOUR_MAPBOX_TOKEN_HERE";

// Available basemap styles
export const BASEMAP_STYLES = {
  streets: {
    url: "mapbox://styles/mapbox/streets-v12",
    name: "Street map",
    description: "OpenStreetMap-style streets",
  },
  topographic: {
    url: "mapbox://styles/mapbox/outdoors-v12",
    name: "Topographic",
    description: "Topographic map with terrain",
  },
};

const BUILDING_FLOOR_SPACING = 4.5;
const INITIAL_REVEAL_DURATION_MS = 2400;
const ROUTE_MARKER_PULSE_DURATION_MS = 16000;
const ROUTE_CAMERA_PADDING_PX = 96;
const ROUTE_CAMERA_TRANSITION_MS = 1200;
const ROUTE_CAMERA_MIN_ZOOM = 16.5;
const ROUTE_CAMERA_MAX_ZOOM = 20.5;
const EMPTY_FEATURES = Object.freeze([]);
// Minimum real-world distance (meters) the "next point" must be from the
// route start before its direction is trusted for the initial bearing —
// closer points are noisy due to door/snap jitter.
const ROUTE_INITIAL_BEARING_MIN_METERS = 3;
const routeLabelCollisionExtension = new RouteLabelCollisionExtension();
const routeAnnotationPixelsExtension = new RouteAnnotationPixelsExtension();

const clamp01 = (value) => Math.max(0, Math.min(1, value));

const haversineDistanceMeters = ([lng1, lat1], [lng2, lat2]) => {
  const R = 6_371_000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// Compass bearing (0-360, clockwise from north) from point A to point B.
const computeBearingDegrees = ([lng1, lat1], [lng2, lat2]) => {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δλ = toRad(lng2 - lng1);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  const θ = Math.atan2(y, x);
  return ((θ * 180) / Math.PI + 360) % 360;
};

// Finds the first point in an ordered route at least `minMeters` from the
// start, then returns the compass bearing start -> that point. Falls back to
// the route's last point if every point is within the noise threshold.
const computeInitialRouteBearing = (orderedPoints, minMeters) => {
  if (!Array.isArray(orderedPoints) || orderedPoints.length < 2) return null;

  const start = orderedPoints[0];
  for (let i = 1; i < orderedPoints.length; i++) {
    if (haversineDistanceMeters(start, orderedPoints[i]) >= minMeters) {
      return computeBearingDegrees(start, orderedPoints[i]);
    }
  }

  const last = orderedPoints[orderedPoints.length - 1];
  return haversineDistanceMeters(start, last) > 0
    ? computeBearingDegrees(start, last)
    : null;
};

const easeOutCubic = (value) => 1 - Math.pow(1 - clamp01(value), 3);

const getRoomFeatureId = routeFeatureKey;

const getRoomFeatureName = (featureOrRoom, fallback = "Room") => {
  const props = featureOrRoom?.properties || featureOrRoom || {};
  return props.name || props.id || props.room_id || fallback;
};

const normalizeRouteKey = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, " ");

const getConnectorFeatureType = (featureOrRoom) => {
  const props = featureOrRoom?.properties || featureOrRoom || {};
  const searchableText = [
    props.name,
    props.type,
    props.id,
    props.room_id,
    props.roomname,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (/\belevators?\b|\blifts?\b/.test(searchableText)) return "elevator";
  if (/\b(?:accessible\s*)?ramps?\b/.test(searchableText)) return "ramp";
  if (/\bstairs?\b|\bstair\s*case\b|\bstaircase\b/.test(searchableText)) {
    return "stairs";
  }
  return null;
};

const getConnectorFallbackName = (connectorType) => {
  if (connectorType === "elevator") return "Elevator";
  if (connectorType === "ramp") return "Ramp";
  return "Stairs";
};

const distanceLngLatMeters = (a, b) => {
  if (!isValidLngLat(a) || !isValidLngLat(b)) return Infinity;
  const lat = ((a[1] + b[1]) / 2) * (Math.PI / 180);
  const metersPerDegreeLat = 111_320;
  const metersPerDegreeLng = Math.cos(lat) * metersPerDegreeLat;
  const dx = (a[0] - b[0]) * metersPerDegreeLng;
  const dy = (a[1] - b[1]) * metersPerDegreeLat;
  return Math.hypot(dx, dy);
};

const getRoomFeatureFloor = (featureOrRoom) => {
  const props = featureOrRoom?.properties || featureOrRoom || {};
  return props.level ?? props.floor ?? props.nivel ?? 0;
};

const getGeometryCoordinates = (geometry) => {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return geometry.coordinates.flat();
  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates.flatMap((polygon) => polygon.flat());
  }
  if (geometry.type === "LineString") return geometry.coordinates;
  if (geometry.type === "MultiLineString") return geometry.coordinates.flat();
  return [];
};

const isValidLngLat = (coords) =>
  Array.isArray(coords) &&
  Number.isFinite(coords[0]) &&
  Number.isFinite(coords[1]);

const getLngLatBounds = (points) => {
  const validPoints = (points || []).filter(isValidLngLat);
  if (validPoints.length === 0) return null;

  const lngs = validPoints.map((point) => point[0]);
  const lats = validPoints.map((point) => point[1]);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);

  return {
    minLng,
    maxLng,
    minLat,
    maxLat,
    center: [(minLng + maxLng) / 2, (minLat + maxLat) / 2],
    pointCount: validPoints.length,
  };
};

const getBoundsSizeMeters = (bounds) => {
  if (!bounds) return { widthMeters: 0, heightMeters: 0, diagonalMeters: 0 };
  const southWest = [bounds.minLng, bounds.minLat];
  const southEast = [bounds.maxLng, bounds.minLat];
  const northWest = [bounds.minLng, bounds.maxLat];
  const widthMeters = haversineDistanceMeters(southWest, southEast);
  const heightMeters = haversineDistanceMeters(southWest, northWest);
  return {
    widthMeters,
    heightMeters,
    diagonalMeters: Math.hypot(widthMeters, heightMeters),
  };
};

// ── Label geometry helpers ────────────────────────────────────────────────────

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Marker elevation offset (in meters) - to ensure markers appear above floor surface
const MARKER_ELEVATION_OFFSET = 2.0; // Raise markers 2m above floor

const Map3D = ({
  selectedFloor,
  selectedFloors,
  lightingEnabled = true,
  nightMode = false,
  environment = nightMode ? NIGHT_ENVIRONMENT : DAY_ENVIRONMENT,
  interiorLightActivation = null,
  nightTuning = NIGHT_LIGHTING_DEFAULTS,
  translucency = 60,
  roomWallOpacity = 95,
  roomWallThicknessMeters = 0.12,
  heightExaggeration = 1,
  onRoomSelect,
  filteredRooms,
  highlightedRoomId,
  hoveredRoomId,
  onRoomHover,
  roomColorMode = "original",
  correspondenceFeatures,
  spatialAnalysisFeatures = EMPTY_FEATURES,
  correspondenceMatch = null, overlapFocusRequest = null,
  authoritativeFeatures = EMPTY_FEATURES,
  viewState: externalViewState,
  onViewStateChange,
  onUserCameraInteraction,
  buildingFitRequest = null,
  onBuildingFitComplete,
  buildingFitOrientation = DEFAULT_BUILDING_ORIENTATION,
  routePath = null,
  routeRenderPath = null,
  routeSegments = null,
  routeTransitionMarkers = null,
  routeFocus = null,
  routeFloorId = null,
  routeCameraKey = 0,
  searchFocusRequest = null,
  roomsData = [],
  centerlinesData = {},
  activeFloor = "all",
  basemapStyle = "streets",
  showPerimeterWall = true,
  perimeterWallUrl = "/wall.geojson",
  cinematicAnimationsEnabled = true,
  initialRevealReplayKey = 0,
  routePreview = null,
  highlightedStep = null,
  layoutSignal = 0,
  layoutDiagnostics = null,
}) => {
  const [geojsonData, setGeojsonData] = useState(null);
  const [initialViewState, setInitialViewState] = useState({
    longitude: 0,
    latitude: 0,
    zoom: 17,
    pitch: 45,
    bearing: 0,
  });
  const [internalViewState, setInternalViewState] = useState(initialViewState);
  const [isMounted, setIsMounted] = useState(false);
  const [isDeckReady, setIsDeckReady] = useState(false);
  const [webglError, setWebglError] = useState(null);
  const [revealProgress, setRevealProgress] = useState(
    cinematicAnimationsEnabled ? 0 : 1,
  );
  const [routeAnimationPhase, setRouteAnimationPhase] = useState(0);
  const deckRef = useRef(null);
  const environmentDepthEffect = useMemo(() => new EnvironmentDepthEffect(), []);
  environmentDepthEffect.setProps({surfaceNight:environment.surfaceNight});
  const mapRef = useRef(null);
  const onEnvironmentMapLoad = useMapEnvironment(mapRef, environment);
  const containerRef = useRef(null);
  const lastRouteCameraKeyRef = useRef(0);
  const lastSearchFocusKeyRef = useRef(0);
  const roomSelectRef = useRef(onRoomSelect);
  roomSelectRef.current = onRoomSelect;
  const onRoomClick = useCallback((feature) => {
    const props = feature.properties;
    const roomId = props?.__roomSearchKey || props?.__displayFeatureKey || props?.id || props?.name || "";
    roomSelectRef.current?.(feature, roomId);
  }, []);
  const isAllFloorsSelected =
    selectedFloor === "all" || selectedFloor === "F-ALL";

  // Wait for component to mount before initializing DeckGL
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!cinematicAnimationsEnabled) {
      setRevealProgress(1);
      return undefined;
    }

    let frameId;
    const start = performance.now();
    const animate = (now) => {
      const progress = (now - start) / INITIAL_REVEAL_DURATION_MS;
      setRevealProgress(easeOutCubic(progress));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setRevealProgress(1);
      }
    };

    setRevealProgress(0);
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [cinematicAnimationsEnabled, initialRevealReplayKey]);

  useEffect(() => {
    if (!cinematicAnimationsEnabled || !routePath?.length) {
      setRouteAnimationPhase(0);
      return undefined;
    }

    let frameId;
    const start = performance.now();
    const animate = (now) => {
      setRouteAnimationPhase(
        ((now - start) / ROUTE_MARKER_PULSE_DURATION_MS) % 1,
      );
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [cinematicAnimationsEnabled, routePath]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      return undefined;
    }

    let frameId = null;
    const resizeObserver = new ResizeObserver(() => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }

      frameId = requestAnimationFrame(() => {
        const map = mapRef.current?.getMap?.() ?? mapRef.current;
        map?.resize?.();
        deckRef.current?.deck?.redraw(true);
      });
    });

    resizeObserver.observe(container);
    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const timers = [0, 120, 320].map((delay) =>
      window.setTimeout(() => {
        const map = mapRef.current?.getMap?.() ?? mapRef.current;
        map?.resize?.();
        deckRef.current?.deck?.redraw(true);
      }, delay),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [layoutSignal]);

  // Convert roomsData to GeoJSON format and update geojsonData
  useEffect(() => {
    if (roomsData && roomsData.length > 0) {
      const data = {
        type: "FeatureCollection",
        features: roomsData,
      };
      setGeojsonData(data);

      // Calculate initial view based on data bounds (only on first load with 0,0)
      if (initialViewState.longitude === 0 && initialViewState.latitude === 0) {
        const coords = roomsData.flatMap((f) => {
          if (f.geometry && f.geometry.type === "LineString") {
            return f.geometry.coordinates || [];
          } else if (f.geometry && f.geometry.type === "Polygon") {
            return f.geometry.coordinates[0] || [];
          } else if (f.geometry && f.geometry.type === "MultiPolygon") {
            return f.geometry.coordinates.flatMap((p) => p[0] || []);
          }
          return [];
        });

        if (coords.length > 0) {
          const lngs = coords.map((c) => c[0]);
          const lats = coords.map((c) => c[1]);
          const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
          const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;

          const newViewState = {
            longitude: centerLng,
            latitude: centerLat,
            zoom: 17,
            pitch: 45,
            bearing: 0,
          };
          setInitialViewState(newViewState);
          setInternalViewState(newViewState);
        }
      }
    }
  }, [roomsData, initialViewState.longitude, initialViewState.latitude]);

  // Build the feature collection to display based on selection/filter state
  const getDisplayData = () => {
    if (!geojsonData || !geojsonData.features) {
      return { type: "FeatureCollection", features: [] };
    }

    let features = geojsonData.features;

    // Multi-floor selection: show selected floors and one floor above/below for context
    if (selectedFloors && selectedFloors.length > 0) {
      const maxFloor = Math.max(...selectedFloors);
      const minFloor = Math.min(...selectedFloors);
      features = features.filter((feature) => {
        const floor =
          feature.properties?.floor ||
          feature.properties?.nivel ||
          feature.properties?.level ||
          0;
        return floor >= minFloor - 1 && floor <= maxFloor + 1;
      });
    }
    // Single floor selection: show selected floor and minimal context
    else if (
      selectedFloor !== undefined &&
      selectedFloor !== null &&
      !isAllFloorsSelected
    ) {
      features = features.filter((feature) => {
        const floor =
          feature.properties?.floor ||
          feature.properties?.nivel ||
          feature.properties?.level ||
          0;
        return floor === selectedFloor;
      });
    }
    // 'all' selection leaves features intact (shows everything)

    // Apply room filtering if active
    if (filteredRooms && filteredRooms.length > 0) {
      features = features.filter((feature) => {
        const roomId = feature.properties?.id || feature.properties?.name || "";
        return filteredRooms.includes(roomId);
      });
    }

    return {
      type: "FeatureCollection",
      features: features,
    };
  };

  // Extract all unique floors from roomsData for F-ALL mode
  const allAvailableFloors = useMemo(() => {
    if (!geojsonData || !geojsonData.features) return [];
    const floors = [
      ...new Set(
        geojsonData.features.map(
          (f) =>
            f.properties?.floor ||
            f.properties?.nivel ||
            f.properties?.level ||
            0,
        ),
      ),
    ].sort((a, b) => a - b);
    return floors;
  }, [geojsonData]);

  // Determine which floors to pass to the IndoorBuilding hook
  const floorsToDisplay = useMemo(() => {
    // If specific floors are selected via FilterPanel
    if (selectedFloors && selectedFloors.length > 0) {
      return selectedFloors;
    }
    // If F-ALL is selected, pass all available floors to enable dollhouse mode
    if (isAllFloorsSelected) {
      return allAvailableFloors;
    }
    // If a single floor is selected
    if (selectedFloor !== undefined && selectedFloor !== null) {
      return [selectedFloor];
    }
    // Default: empty array
    return [];
  }, [selectedFloors, selectedFloor, isAllFloorsSelected, allAvailableFloors]);

  const indoorPresentation = useMemo(
    () => ({
      initialRevealActive: cinematicAnimationsEnabled && revealProgress < 1,
      revealProgress,
      routeFocus: routeFocus
        ? {
            ...routeFocus,
            active: true,
          }
        : null,
    }),
    [cinematicAnimationsEnabled, revealProgress, routeFocus],
  );

  // Use the new IndoorBuilding hook for ArcGIS Indoors-style visualization
  const displayData = useMemo(getDisplayData,
    [geojsonData, selectedFloor, selectedFloors, filteredRooms, isAllFloorsSelected]);
  const localLightActivation = useInteriorLightActivation(nightMode, environment.fullNight, !interiorLightActivation);
  const fixtureController = interiorLightActivation || localLightActivation;
  const { sampler: lightSampler, visibleLights, status: lightStatus, error: lightError, retry: retryLights } = useInteriorLighting(nightMode, floorsToDisplay);
  const lightingResource = useMemo(() => ({ ready: lightStatus === 'ready' && visibleLights.length === 0 }),
    [lightSampler, lightStatus, visibleLights, displayData]);
  useEffect(() => fixtureController.register(lightingResource), [fixtureController, lightingResource]);
  useEffect(() => fixtureController.subscribe(() => deckRef.current?.deck?.redraw(true)), [fixtureController]);
  const onLightResourcesReady = useCallback(() => {
    if (lightStatus === 'ready' && indoorPresentation.revealProgress >= 1 && !lightingResource.ready) {
      lightingResource.ready = true;
      // Readiness is observed after Deck finishes this draw, not re-entrantly.
      queueMicrotask(() => fixtureController.resourceChanged());
    }
  }, [lightStatus, indoorPresentation.revealProgress, lightingResource, fixtureController]);
  const lightPlacement = useMemo(() => getLightFloorPlacement(displayData, floorsToDisplay),
    [displayData, floorsToDisplay]);
  const interiorLightLayers = useMemo(() => createInteriorLightLayers({
    lights: visibleLights, floors: floorsToDisplay, floorSpacing: BUILDING_FLOOR_SPACING,
    ...lightPlacement, heightExaggeration, reveal: indoorPresentation.revealProgress, tuning: nightTuning,
    getFixtureGain: fixtureController.getGain,
  }), [visibleLights, floorsToDisplay, lightPlacement, heightExaggeration, indoorPresentation.revealProgress, nightTuning, fixtureController]);

  const indoorBuildingResult = useIndoorBuilding({
    data: displayData,
    roomColorMode,
    nightMode,
    environment,
    nightTuning,
    lightSampler,
    getFixtureGain: fixtureController.getGain,
    onLightResourcesReady,
    selectedFloors: floorsToDisplay,
    translucency: translucency / 100, // Convert from 0-100 to 0-1
    wallOpacity: roomWallOpacity / 100,
    wallThicknessMeters: roomWallThicknessMeters,
    heightExaggeration,
    floorSpacing: BUILDING_FLOOR_SPACING, // 4.5m vertical spacing between floors (matches provided stack)
    highlightedRoomId,
    presentation: indoorPresentation,
    onRoomClick,
  });

  const { layers: indoorLayers, lightingEffect } = indoorBuildingResult || {
    layers: [],
    lightingEffect: null,
  };

  const singleFloorWallIds = useMemo(() => {
    if ((selectedFloors?.length ?? 0) > 0) {
      return selectedFloors;
    }

    if (isAllFloorsSelected) {
      return [];
    }

    return selectedFloor !== undefined && selectedFloor !== null
      ? [selectedFloor]
      : [];
  }, [selectedFloor, selectedFloors, isAllFloorsSelected]);

  const singleFloorWallLayers = useBuildingWallLayers({
    visibleFloorIds: singleFloorWallIds,
  });

  const hasFloorSpecificWalls = singleFloorWallIds.length > 0;
  const perimeterWallLayers = usePerimeterWallLayer({
    url: perimeterWallUrl,
    enabled: showPerimeterWall && isAllFloorsSelected && !hasFloorSpecificWalls,
    presentation: indoorPresentation,
  });

  const stackedWallLayers = useStackedWallLayer({
    activeFloor: selectedFloor,
    selectedFloor,
    selectedFloors,
    presentation: indoorPresentation,
  });

  // Fit the entire selected floor, even when search hides other rooms. Reuse
  // the renderer's exact elevation transform at its final reveal state.
  const buildingFitPoints = useMemo(() => {
    const fullData = buildFilteredIndoorFeatureCollection(
      { type: "FeatureCollection", features: roomsData }, floorsToDisplay, BUILDING_FLOOR_SPACING,
    );
    return getBuildingFitPoints(fullData.features,
      feature => computeElevation(feature, BUILDING_FLOOR_SPACING, heightExaggeration));
  }, [roomsData, floorsToDisplay, heightExaggeration]);

  const cameraNavigation = useMapCameraNavigation({
    containerRef,
    viewState: externalViewState || internalViewState,
    onViewStateChange: next => {
      setInternalViewState(next);
      onViewStateChange?.(next);
    },
    onUserCameraInteraction,
    fitRequest: buildingFitRequest,
    onFitComplete: onBuildingFitComplete,
    points: buildingFitPoints,
    getWallPoints: () => getWallFitPoints([...singleFloorWallLayers, ...perimeterWallLayers, ...stackedWallLayers]),
    ready: isDeckReady && geojsonData?.features === roomsData,
    competingFocus: Boolean(routeCameraKey || searchFocusRequest?.key),
    orientation: buildingFitOrientation,
  });


  const correspondenceData = useMemo(() => correspondenceOverlayData(correspondenceFeatures,
    authoritativeFeatures, floorsToDisplay, BUILDING_FLOOR_SPACING, heightExaggeration, correspondenceMatch),
    [correspondenceFeatures, authoritativeFeatures, floorsToDisplay, heightExaggeration, correspondenceMatch]);
  const correspondenceLayers = useMemo(() => createCorrespondenceLayers({ data: correspondenceData }), [correspondenceData]);
  const spatialAnalysisLayers = useMemo(() => createSpatialAnalysisLayers(spatialAnalysisOverlayData(
    spatialAnalysisFeatures, authoritativeFeatures, floorsToDisplay, BUILDING_FLOOR_SPACING, heightExaggeration)),
    [spatialAnalysisFeatures, authoritativeFeatures, floorsToDisplay, heightExaggeration]);
  const lastOverlapFocusKey = useRef(null);
  useEffect(() => {
    if (!overlapFocusRequest || lastOverlapFocusKey.current === overlapFocusRequest.key || !isDeckReady ||
        overlapFocusRequest.candidateKey !== correspondenceMatch?.key || overlapFocusRequest.referenceKey !== correspondenceMatch?.referenceKey ||
        !correspondenceData.intersections.length || !correspondenceData.focusPoints.length) return;
    const timer = setTimeout(() => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width < 100 || rect.height < 100) return;
      const base = externalViewState || internalViewState;
      const rail = containerRef.current.querySelector(".map-camera-controls")?.getBoundingClientRect();
      const fitted = fitBuildingCamera({ points: correspondenceData.focusPoints, width:rect.width, height:rect.height,
        insets:{left:24,right:rail ? rect.right-rail.left+16 : 24,top:72,bottom:36},
        orientation:{pitch:base.pitch,bearing:base.bearing},maxZoom:21 });
      if (!fitted) return;
      lastOverlapFocusKey.current = overlapFocusRequest.key;
      const next = {...base,...fitted, transitionDuration:window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? 0 : ROUTE_CAMERA_TRANSITION_MS,
        transitionInterpolator:new FlyToInterpolator()};
      setInternalViewState(next); onViewStateChange?.(next);
    },250);
    return () => clearTimeout(timer);
  }, [overlapFocusRequest,correspondenceMatch,correspondenceData,isDeckReady,externalViewState,internalViewState,onViewStateChange,layoutSignal]);

  const layers = [
    ...indoorLayers,
    ...nightEnvelopeLayers(singleFloorWallLayers, environment.surfaceNight, nightTuning, floorsToDisplay.length),
    ...nightEnvelopeLayers(perimeterWallLayers, environment.surfaceNight, nightTuning, floorsToDisplay.length),
    ...nightEnvelopeLayers(stackedWallLayers, environment.surfaceNight, nightTuning, floorsToDisplay.length),
    // Low-opacity fixture halos accompany the illuminated room surfaces.
    ...interiorLightLayers,
    ...spatialAnalysisLayers,
    ...correspondenceLayers,
  ];
  const activeRenderPath =
    routeRenderPath && routeRenderPath.length > 1 ? routeRenderPath : routePath;
  const shouldRenderRoute =
    activeRenderPath &&
    activeRenderPath.length > 1 &&
    routeFloorId !== null &&
    (selectedFloors?.length ?? 0) === 0 &&
    activeFloor !== "all" &&
    Number(activeFloor) === routeFloorId;
  const isRouteDollhouse =
    selectedFloor === "all" || (selectedFloors && selectedFloors.length > 1);
  const routeElevation = (floorNum, offset = 0.05) => {
    const n = typeof floorNum === "number" ? floorNum : Number(floorNum) || 0;
    return isRouteDollhouse ? n * BUILDING_FLOOR_SPACING + offset : offset;
  };
  const shouldShowRouteFloor = (floor) =>
    activeFloor === "all" || Number(activeFloor) === Number(floor);

  // Labels use authoritative provenance even where the older combined export
  // has a different footprint. Never attach such a label to a namesake polygon.
  const routeLabelFeatures = useMemo(() => {
    const features = new globalThis.Map();
    for (const feature of [...authoritativeFeatures, ...roomsData]) {
      const key = getRoomFeatureId(feature);
      if (key && !features.has(key)) features.set(key, feature);
    }
    return [...features.values()];
  }, [authoritativeFeatures, roomsData]);

  // Convert preview path points to 3-D deck.gl coordinates
  const previewLayerData = useMemo(() => {
    if (!routePreview?.cursorPosition) return null;

    const isDH =
      selectedFloor === "all" || (selectedFloors && selectedFloors.length > 1);
    const elev = (floor, offset = 0.08) => {
      const n = typeof floor === "number" ? floor : Number(floor) || 0;
      return isDH ? n * BUILDING_FLOOR_SPACING + offset : offset;
    };

    const toCoords3D = (path) =>
      (path || []).map((pt) => [pt.coords[0], pt.coords[1], elev(pt.floor)]);

    return {
      traveled: toCoords3D(routePreview.traveledPath),
      remaining: toCoords3D(routePreview.remainingPath),
      cursor: [
        routePreview.cursorPosition.coords[0],
        routePreview.cursorPosition.coords[1],
        elev(routePreview.cursorPosition.floor, 0.4),
      ],
    };
  }, [routePreview, selectedFloor, selectedFloors]);
  const visibleRouteSegments = useMemo(() => Array.isArray(routeSegments)
    ? routeSegments.filter(
        (segment) =>
          segment?.type === "horizontal" &&
          segment.path?.length > 1 &&
          shouldShowRouteFloor(segment.floorId),
      )
    : [], [routeSegments, activeFloor]);
  const visibleTransitionMarkers = useMemo(() => Array.isArray(routeTransitionMarkers)
    ? routeTransitionMarkers.filter((marker) => shouldShowRouteFloor(marker.floor))
    : [], [routeTransitionMarkers, activeFloor]);
  const routePinIcons = useMemo(() => {
    const createPinSVG = (color) => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 48 48">
        <defs>
          <filter id="shadow">
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.35"/>
          </filter>
        </defs>
        <path d="M24 2C15.2 2 8 9.2 8 18c0 10.5 14 26 16 28 2-2 16-17.5 16-28 0-8.8-7.2-16-16-16zm0 22c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"
          fill="${color}" filter="url(#shadow)"/>
        <circle cx="24" cy="18" r="5" fill="white" opacity="0.92"/>
      </svg>`;
      return `data:image/svg+xml;base64,${btoa(svg)}`;
    };
    return {
      start: { url: createPinSVG("#16a34a"), width: 34, height: 34, anchorY: 34 },
      end: { url: createPinSVG("#dc2626"), width: 34, height: 34, anchorY: 34 },
    };
  }, []);
  const routeFocusMarkers = useMemo(() => {
    if (!routeFocus) return [];

    const markers = [
      { id: routeFocus.startRoomId, type: "start", label: "Start" },
      { id: routeFocus.endRoomId, type: "end", label: "Destination" },
    ];

    const focusMarkers = markers
      .filter(marker => marker.id != null)
      .map((marker) => {
        const feature = routeLabelFeatures.find(
          (room) => getRoomFeatureId(room) === marker.id,
        );
        const coords = getLabelPosition(feature);
        if (!feature || !coords) return null;
        const floor = getRoomFeatureFloor(feature);
        if (!shouldShowRouteFloor(floor)) return null;
        return {
          ...marker,
          roomName: getRoomFeatureName(feature, marker.label),
          floor,
          position: [coords[0], coords[1], routeElevation(floor, 1.1)],
          glowPosition: [coords[0], coords[1], routeElevation(floor, 0.18)],
        };
      })
      .filter(Boolean);

    if (import.meta.env?.DEV !== false && focusMarkers.length > 0) {
      console.group(`[RouteLabels] Focus markers — ${focusMarkers.length}`);
      console.table(
        focusMarkers.map((m) => ({
          type: m.type,
          roomName: m.roomName,
          lng: m.position[0].toFixed(6),
          lat: m.position[1].toFixed(6),
          elev: m.position[2].toFixed(2),
        })),
      );
      console.groupEnd();
    }

    return focusMarkers;
  }, [routeLabelFeatures, routeFocus, selectedFloor, selectedFloors, activeFloor]);
  const routeLandmarkMarkers = useMemo(() => {
    const landmarkItems = Array.isArray(routeFocus?.landmarks)
      ? routeFocus.landmarks
      : (routeFocus?.landmarkRoomIds || []).map((id) => ({ roomId: id }));
    if (!landmarkItems.length) return [];

    const seen = new Set();
    const markers = [];
    for (const landmark of landmarkItems) {
      const id = landmark.roomId || landmark.id;
      if (!id || seen.has(id)) continue;
      seen.add(id);

      const feature = routeLabelFeatures.find((room) => getRoomFeatureId(room) === id);
      // Route-closest point: glow dot sits on the route line to connect the label
      // visually to the path.
      const routeCoords = Array.isArray(landmark.coords) ? landmark.coords : null;
      const labelCoords = getLabelPosition(feature);
      if (!feature || !labelCoords) continue;

      const floor = getRoomFeatureFloor(feature);
      if (!shouldShowRouteFloor(floor)) continue;

      markers.push({
        id,
        type: "landmark",
        roomName: getRoomFeatureName(feature, "Landmark"),
        floor,
        side: landmark.side ?? null,
        position: [labelCoords[0], labelCoords[1], routeElevation(floor, 0.86)],
        routePosition: routeCoords,
        glowPosition: [labelCoords[0], labelCoords[1], routeElevation(floor, 0.14)],
        pixelOffset: [0, 0],
        collisionPriority: 40 - markers.length,
      });

    }

    if (import.meta.env?.DEV !== false && markers.length > 0) {
      console.group(`[RouteLabels] Landmark markers — ${markers.length}`);
      console.table(
        markers.map((m) => ({
          name: m.roomName,
          side: m.side ?? "—",
          labelLng: m.position[0].toFixed(6),
          labelLat: m.position[1].toFixed(6),
          glowLng: m.glowPosition[0].toFixed(6),
          glowLat: m.glowPosition[1].toFixed(6),
          pixelOffset: m.pixelOffset.join(", "),
        })),
      );
      console.groupEnd();
    }

    return markers;
  }, [routeLabelFeatures, routeFocus, selectedFloor, selectedFloors, activeFloor]);

  const usedConnectorRoomMarkers = useMemo(() => {
    const connectorKeysForFloor = (floor) => {
      const floorKeys =
        routeFocus?.connectorFeatureKeysByFloor?.[String(floor)] ??
        routeFocus?.connectorRoomIds ??
        [];
      return new Set(floorKeys.map(normalizeRouteKey).filter(Boolean));
    };
    const connectorKeys = new Set(
      Object.values(routeFocus?.connectorFeatureKeysByFloor ?? {})
        .flat()
        .concat(routeFocus?.connectorRoomIds ?? [])
        .map(normalizeRouteKey)
        .filter(Boolean),
    );
    const connectorFloors = new Set(
      visibleTransitionMarkers.map((marker) => Number(marker.floor)),
    );
    if (connectorKeys.size === 0 && visibleTransitionMarkers.length === 0) {
      return [];
    }

    const markers = [];
    const seen = new Set();
    const addConnectorFeature = (feature, connectorType, source) => {
      if (!feature) return false;
      const floor = getRoomFeatureFloor(feature);
      if (!shouldShowRouteFloor(floor)) return false;
      if (connectorFloors.size > 0 && !connectorFloors.has(Number(floor))) {
        return false;
      }
      const featureType = connectorType ?? getConnectorFeatureType(feature);
      if (!featureType) return false;

      const id = getRoomFeatureId(feature);
      if (!id) return false;
      const markerKey = `${id}-${floor}`;
      if (seen.has(markerKey)) return false;

      const coords = getLabelPosition(feature);
      if (!coords) return false;

      seen.add(markerKey);
      markers.push({
        id,
        type: "connector",
        connectorType: featureType,
        connectorId: null,
        source,
        roomName: getRoomFeatureName(feature, getConnectorFallbackName(featureType)),
        floor,
        position: [coords[0], coords[1], routeElevation(floor, 0.98)],
        glowPosition: [coords[0], coords[1], routeElevation(floor, 0.16)],
        collisionPriority: 80 - markers.length,
      });
      return true;
    };

    for (const feature of routeLabelFeatures) {
      const connectorType = getConnectorFeatureType(feature);
      if (!connectorType) continue;
      const floorConnectorKeys = connectorKeysForFloor(getRoomFeatureFloor(feature));
      // A graph name is a compatibility hint, never a unique room identity.
      // Legacy graph identifiers are resolved spatially at each transition below.
      if (floorConnectorKeys.has(normalizeRouteKey(getRoomFeatureId(feature)))) {
        addConnectorFeature(feature, connectorType, "feature");
      }
    }

    for (const transition of visibleTransitionMarkers) {
      const transitionCoords = transition.coords;
      const transitionType = transition.connectorType;
      const matchingFeature = routeLabelFeatures
        .filter((feature) => {
          if (Number(getRoomFeatureFloor(feature)) !== Number(transition.floor)) {
            return false;
          }
          const featureType = getConnectorFeatureType(feature);
          if (!featureType || (transitionType && featureType !== transitionType)) {
            return false;
          }

          if (connectorKeys.size === 0) {
            return true;
          }

          const props = feature.properties || {};
          const floorConnectorKeys = connectorKeysForFloor(transition.floor);
          const featureKeys = [
            getRoomFeatureId(feature),
            props.name,
            props.id,
            props.room_id,
            props.roomname,
            props.FID,
            props.OBJECTID,
          ]
            .map(normalizeRouteKey)
            .filter(Boolean);
          return featureKeys.some((key) => floorConnectorKeys.has(key));
        })
        .map((feature) => {
          const coords = getLabelPosition(feature);
          return {
            feature,
            coords,
            distanceMeters: distanceLngLatMeters(coords, transitionCoords),
          };
        })
        .filter((candidate) => candidate.coords && candidate.distanceMeters <= 12)
        .sort((left, right) => left.distanceMeters - right.distanceMeters)[0]
        ?.feature;

      if (matchingFeature) {
        addConnectorFeature(matchingFeature, transitionType, "feature");
        continue; // This transition already has an authoritative connector label.
      }

      if (!isValidLngLat(transitionCoords)) continue;
      const fallbackKey = `transition:${transition.floor}:${transition.connectorId ?? `${transitionType}:${transitionCoords.join(",")}`}`;
      if (seen.has(fallbackKey)) continue;
      seen.add(fallbackKey);
      markers.push({
        id: fallbackKey,
        type: "connector",
        connectorType: transitionType,
        connectorId: transition.connectorId ?? null,
        source: "transition",
        roomName: transition.connectorName || getConnectorFallbackName(transitionType),
        floor: transition.floor,
        position: [
          transitionCoords[0],
          transitionCoords[1],
          routeElevation(transition.floor, 0.98),
        ],
        glowPosition: [
          transitionCoords[0],
          transitionCoords[1],
          routeElevation(transition.floor, 0.16),
        ],
        collisionPriority: 70 - markers.length,
      });
    }

    if (import.meta.env?.DEV !== false) {
      console.group(
        `[RouteLabels] Used connector markers — ${markers.length}`,
      );
      if (markers.length > 0) {
        console.table(
          markers.map((marker) => ({
            name: marker.roomName,
            type: marker.connectorType,
            connectorId: marker.connectorId,
            source: marker.source,
            floor: marker.floor,
            labelLng: marker.position[0].toFixed(6),
            labelLat: marker.position[1].toFixed(6),
          })),
        );
        console.log(
          "highlighted elevator ID",
          markers.find((marker) => marker.connectorType === "elevator")?.connectorId ??
            null,
        );
      } else {
        console.log("none");
      }
      console.groupEnd();
    }

    return markers;
  }, [
    routeLabelFeatures,
    routeFocus,
    selectedFloor,
    selectedFloors,
    activeFloor,
    visibleTransitionMarkers,
  ]);

  const transitionMarkerData = useMemo(() => visibleTransitionMarkers.map(marker => ({
    ...marker, position: [marker.coords[0], marker.coords[1], routeElevation(marker.floor, 0.35)],
  })), [visibleTransitionMarkers, isRouteDollhouse]);
  const labelCandidates = useMemo(() => {
    const focus = routeFocusMarkers.map(d => ({...d, key:`focus:${d.type}:${d.id}`, group:'focus',
      fontSize:12, priority:d.type==='end'?110:100, textPosition:[d.position[0],d.position[1],d.position[2]+0.55]}));
    const connectors = usedConnectorRoomMarkers.filter(d => !focus.some(f => f.id === d.id)).map(d => ({...d,key:`connector:${d.id}`, fontSize:d.source==='transition'?10:10.5,
      group:d.source==='transition'?'transitions':'connectors',priority:d.collisionPriority}));
    const reserved = new Set([...focus,...connectors].map(d=>d.id));
    return [...focus,...connectors,...routeLandmarkMarkers.filter(d=>!reserved.has(d.id)).map(d=>({...d,
      key:`landmark:${d.id}`,group:'landmarks',fontSize:10.5,priority:d.collisionPriority}))];
  }, [routeFocusMarkers, usedConnectorRoomMarkers, routeLandmarkMarkers]);
  const labelMarkerExclusions = useMemo(() => [
    ...routeFocusMarkers.map(d=>({position:d.position,radius:20,offsetY:-14})),
    ...transitionMarkerData.map(d=>({position:d.position,radius:19})),
  ], [routeFocusMarkers, transitionMarkerData]);
  const routeLabels = useRouteLabelLayout({containerRef,deckRef,viewState:externalViewState || internalViewState,
    candidates:labelCandidates,path:activeRenderPath,buildingPoints:buildingFitPoints,markers:labelMarkerExclusions,
    preview:routePreview ? {...routePreview,position:previewLayerData?.cursor,floor:routePreview.cursorPosition?.floor}:null,
    layoutSignal});

  useEffect(() => {
    if (!searchFocusRequest?.key || searchFocusRequest.key === lastSearchFocusKeyRef.current ||
        !isDeckReady || !onViewStateChange || geojsonData?.features !== roomsData ||
        Number(selectedFloor) !== Number(searchFocusRequest.floorId)) return;
    const rendered = buildFilteredIndoorFeatureCollection(geojsonData, [Number(selectedFloor)], BUILDING_FLOOR_SPACING);
    const feature = rendered.features.find(feature =>
      feature.properties?.__roomSearchKey === searchFocusRequest.roomId ||
      (!feature.properties?.__roomSearchKey &&
       (feature.properties?.id || feature.properties?.name) === searchFocusRequest.roomId));
    if (!feature) return; // The requested source polygon must actually be loaded.
    const timer = window.setTimeout(() => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width < 100 || rect.height < 100) return;
      const base = externalViewState || internalViewState;
      const orientation = { pitch: 0, bearing: 0 };
      const insets = { left: 32, right: 90, top: 32, bottom: 32 };
      const options = { width: rect.width, height: rect.height, insets, orientation };
      const points = getBuildingFitPoints([feature], item => computeElevation(item, BUILDING_FLOOR_SPACING, heightExaggeration));
      // Focus on the selected polygon itself, like the route camera. Keep a
      // zoom ceiling for tiny structural features and padding for the controls.
      const fitted = fitBuildingCamera({ ...options, points, maxZoom: 21 });
      if (!fitted) return;
      lastSearchFocusKeyRef.current = searchFocusRequest.key;
      onViewStateChange({ ...base, ...fitted,
        transitionDuration: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? 0 : ROUTE_CAMERA_TRANSITION_MS,
        transitionInterpolator: new FlyToInterpolator() });
    }, 180); // Allow a mobile drawer/layout transition to settle before measuring.
    return () => window.clearTimeout(timer);
  }, [searchFocusRequest, selectedFloor, isDeckReady, geojsonData, roomsData,
    externalViewState, internalViewState, onViewStateChange, buildingFitPoints, heightExaggeration, layoutSignal]);

  useEffect(() => {
    if (!routeCameraKey) {
      return;
    }

    if (searchFocusRequest?.key) {
      // A mounted route view must not override an explicit room inspection.
      lastRouteCameraKeyRef.current = routeCameraKey;
      return;
    }

    if (routeCameraKey === lastRouteCameraKeyRef.current) {
      if (import.meta.env?.DEV !== false) {
        console.log("[RouteCamera] auto-fit skipped", {
          reason: "route already fitted",
          routeCameraKey,
        });
      }
      return;
    }

    if (!onViewStateChange) {
      if (import.meta.env?.DEV !== false) {
        console.log("[RouteCamera] auto-fit skipped", {
          reason: "missing view-state handler",
          routeCameraKey,
        });
      }
      return;
    }

    let mapResizeCalled = false;
    const resizeMapForCameraFit = () => {
      const map = mapRef.current?.getMap?.() ?? mapRef.current;
      map?.resize?.();
      deckRef.current?.deck?.redraw(true);
      mapResizeCalled = true;
    };

    resizeMapForCameraFit();

    const routePoints = [];
    const addPoint = (coords) => {
      if (isValidLngLat(coords)) {
        routePoints.push([coords[0], coords[1]]);
      }
    };

    if (visibleRouteSegments.length > 0) {
      visibleRouteSegments.forEach((segment) => {
        segment.path?.forEach((point) => addPoint(point.coords));
      });
    } else if (shouldRenderRoute && activeRenderPath?.length > 0) {
      activeRenderPath.forEach((point) => addPoint(point.coords));
    }

    // Snapshot horizontal route geometry only. Marker, label, and vertical
    // transition positions are intentionally excluded from camera bounds.
    const orderedRoutePathPoints = [...routePoints];

    if (routePoints.length === 0) {
      if (import.meta.env?.DEV !== false) {
        console.log("[RouteCamera] auto-fit skipped — no route points collected");
      }
      return;
    }

    const routeBounds = getLngLatBounds(routePoints);
    const buildingBounds = getLngLatBounds(
      (roomsData || []).flatMap((feature) =>
        getGeometryCoordinates(feature?.geometry)
          .filter(isValidLngLat)
          .map((coord) => [coord[0], coord[1]]),
      ),
    );
    const containerBounds = containerRef.current?.getBoundingClientRect();
    const width = Math.max(320, containerBounds?.width || window.innerWidth);
    const height = Math.max(320, containerBounds?.height || window.innerHeight);
    const padding = Math.min(
      ROUTE_CAMERA_PADDING_PX,
      Math.floor(Math.min(width, height) * 0.22),
    );
    const isMultiFloorRoute =
      routeFloorId === null &&
      (visibleRouteSegments.length > 0 ||
        (routeFocus?.involvedFloors?.length ?? 0) > 1 ||
        selectedFloor === "all");
    const routeSize = getBoundsSizeMeters(routeBounds);
    const routeBoundsAreStable =
      routeBounds &&
      routeSize.diagonalMeters >= 2 &&
      routeSize.diagonalMeters <= 500;
    const boundsForFit =
      isMultiFloorRoute && buildingBounds
        ? buildingBounds
        : routeBoundsAreStable
          ? routeBounds
          : buildingBounds ?? routeBounds;
    const fitSource =
      boundsForFit === buildingBounds
        ? routeBoundsAreStable && isMultiFloorRoute
          ? "building-bounds-for-multi-floor-stability"
          : "building-bounds-fallback"
        : "route-bounds";

    if (!boundsForFit) {
      if (import.meta.env?.DEV !== false) {
        console.log("[RouteCamera] auto-fit skipped", {
          reason: "no usable route or building bounds",
          routeCameraKey,
        });
      }
      return;
    }

    const { minLng, maxLng, minLat, maxLat, center } = boundsForFit;
    const samePoint = minLng === maxLng && minLat === maxLat;

    // Route-aligned bearing: rotate the map so the first real movement away
    // from the start room points toward the top of the screen, like a
    // turn-by-turn nav view, instead of staying fixed north-up.
    const routeAlignedBearing = computeInitialRouteBearing(
      orderedRoutePathPoints,
      ROUTE_INITIAL_BEARING_MIN_METERS,
    );
    const baseViewState = externalViewState || internalViewState;
    const nextBearing =
      routeAlignedBearing !== null ? routeAlignedBearing : baseViewState.bearing;

    let fittedViewState = {
      longitude: center[0],
      latitude: center[1],
      zoom: ROUTE_CAMERA_MAX_ZOOM,
    };

    if (!samePoint) {
      try {
        fittedViewState = new WebMercatorViewport({ width, height }).fitBounds(
          [
            [minLng, minLat],
            [maxLng, maxLat],
          ],
          { padding },
        );
      } catch (error) {
        console.warn("[RouteCamera] Unable to fit route bounds.", error);
      }
    }

    const finalViewState = {
      ...baseViewState,
      longitude: fittedViewState.longitude,
      latitude: fittedViewState.latitude,
      zoom: clamp(
        fittedViewState.zoom,
        ROUTE_CAMERA_MIN_ZOOM,
        ROUTE_CAMERA_MAX_ZOOM,
      ),
      pitch: 0,
      bearing: nextBearing,
      transitionDuration: ROUTE_CAMERA_TRANSITION_MS,
      transitionInterpolator: new FlyToInterpolator(),
    };

    if (import.meta.env?.DEV !== false) {
      console.log("[RouteCamera] auto-fit triggered", {
        routeType: isMultiFloorRoute ? "multi-floor" : "same-floor",
        activeFloor: selectedFloor,
        segmentFloors: visibleRouteSegments.map((segment) => segment.floorId),
        cameraBoundsCoordinates: routePoints,
        computedRouteBounds: routeBounds,
        computedRouteBoundsSizeMeters: routeSize,
        buildingBounds,
        fitSource,
        finalCameraCenter: [finalViewState.longitude, finalViewState.latitude],
        finalZoom: finalViewState.zoom,
        finalBearing: finalViewState.bearing,
        finalPitch: finalViewState.pitch,
        appliedPadding: padding,
        layout: layoutDiagnostics,
        mapResizeCalled,
      });
    }

    lastRouteCameraKeyRef.current = routeCameraKey;
    onViewStateChange(finalViewState);
  }, [
    activeRenderPath,
    externalViewState,
    internalViewState,
    layoutDiagnostics,
    onViewStateChange,
    routeCameraKey,
    searchFocusRequest,
    routeFloorId,
    routeFocus,
    routeFocusMarkers,
    routeLandmarkMarkers,
    roomsData,
    selectedFloor,
    shouldRenderRoute,
    usedConnectorRoomMarkers,
    visibleRouteSegments,
    visibleTransitionMarkers,
  ]);

  // Add centerline graph overlay as blue lines
  const centerlinePaths = useMemo(() => {
    // Determine which floors' centerlines to show
    const floorsToShow =
      activeFloor === "all"
        ? Object.keys(centerlinesData).map(Number)
        : [
            typeof activeFloor === "number"
              ? activeFloor
              : parseInt(activeFloor, 10),
          ].filter(Number.isFinite);

    const paths = [];
    for (const floor of floorsToShow) {
      const geojson = centerlinesData[floor];
      if (!geojson) continue;

      const features = geojson.features || [];
      for (const feature of features) {
        if (!feature.geometry) continue;
        const geomType = feature.geometry.type;
        const coordSets =
          geomType === "LineString"
            ? [feature.geometry.coordinates]
            : geomType === "MultiLineString"
              ? feature.geometry.coordinates
              : [];

        for (const coords of coordSets) {
          if (coords.length < 2) continue;
          paths.push({
            path: coords.map((c) => [c[0], c[1]]),
            floor,
          });
        }
      }
    }
    return paths;
  }, [centerlinesData, activeFloor]);

  // REFACTOR: Centerline network is now hidden by default
  // The centerline data remains loaded in memory for graph-based routing,
  // but is NOT rendered as visible layers on the map.
  // Only computed routes are shown to users (see route rendering below).
  // This provides a clean map interface - users only see their requested route,
  // not the entire digitized centerline network.
  /*
  if (centerlinePaths.length > 0) {
    const isDollhouse =
      selectedFloor === "all" || (selectedFloors && selectedFloors.length > 1);
    const centerlineElev = (floorNum) =>
      isDollhouse ? floorNum * BUILDING_FLOOR_SPACING + 0.02 : 0.02;

    const pathsWithElev = centerlinePaths.map((d) => ({
      path: d.path.map((c) => [c[0], c[1], centerlineElev(d.floor)]),
    }));

    layers.push(
      new PathLayer({
        id: "centerline-graph-lines",
        data: pathsWithElev,
        getPath: (d) => d.path,
        getColor: [40, 120, 255, 180], // blue with slight transparency
        getWidth: 1.5,
        widthMinPixels: 1,
        widthMaxPixels: 4,
        widthScale: 1,
        rounded: true,
        billboard: false,
        pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
  }
  */

  if (visibleRouteSegments.length > 0) {
    if (previewLayerData) {
      // ── Preview mode: split path + cursor ────────────────────────────────
      if (previewLayerData.remaining.length > 1) {
        layers.push(
          new PathLayer({
            id: "multi-floor-preview-remaining-border",
            data: [{ path: previewLayerData.remaining }],
            getPath: (d) => d.path,
            getColor: [10, 60, 160, 45],
            getWidth: 5, widthMinPixels: 3, widthMaxPixels: 8,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
        layers.push(
          new PathLayer({
            id: "multi-floor-preview-remaining-main",
            data: [{ path: previewLayerData.remaining }],
            getPath: (d) => d.path,
            getColor: [26, 115, 232, 55],
            getWidth: 3, widthMinPixels: 2, widthMaxPixels: 5,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
      }
      if (previewLayerData.traveled.length > 1) {
        layers.push(
          new PathLayer({
            id: "multi-floor-preview-traveled-border",
            data: [{ path: previewLayerData.traveled }],
            getPath: (d) => d.path,
            getColor: [10, 60, 160, 220],
            getWidth: 5, widthMinPixels: 3, widthMaxPixels: 8,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
        layers.push(
          new PathLayer({
            id: "multi-floor-preview-traveled-main",
            data: [{ path: previewLayerData.traveled }],
            getPath: (d) => d.path,
            getColor: [26, 115, 232, 255],
            getWidth: 3, widthMinPixels: 2, widthMaxPixels: 5,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
      }
    } else {
      // ── Normal mode ────────────────────────────────────────────────────────
      const pathLayerData = visibleRouteSegments.map((segment) => ({
        path: segment.path.map((point) => [
          point.coords[0],
          point.coords[1],
          routeElevation(point.floor, 0.08),
        ]),
        floor: segment.floorId,
      }));

      layers.push(
        new PathLayer({
          id: "multi-floor-route-path-border",
          data: pathLayerData,
          getPath: (d) => d.path,
          getColor: [10, 60, 160, 220],
          getWidth: 5, widthMinPixels: 3, widthMaxPixels: 8, widthScale: 1,
          rounded: true, billboard: false, pickable: false,
          parameters: { depthTest: false, depthMask: false },
        }),
      );
      layers.push(
        new PathLayer({
          id: "multi-floor-route-path-main",
          data: pathLayerData,
          getPath: (d) => d.path,
          getColor: [26, 115, 232, 255],
          getWidth: 3, widthMinPixels: 2, widthMaxPixels: 5, widthScale: 1,
          rounded: true, billboard: false, pickable: true,
          parameters: { depthTest: false, depthMask: false },
        }),
      );
    }
  }

  if (visibleTransitionMarkers.length > 0) {
    const createStairSVG = () => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="18" fill="#fbbc04" stroke="#8a5f00" stroke-width="3"/>
        <path d="M14 31h6v-5h6v-5h8" fill="none" stroke="#202124" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
      return `data:image/svg+xml;base64,${btoa(svg)}`;
    };
    const createElevatorSVG = () => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
        <rect x="15" y="13" width="18" height="22" rx="2" fill="none" stroke="#1e3a8a" stroke-width="3"/>
        <path d="M24 16v16M19 21l-3-3-3 3M29 27l3 3 3-3" fill="none" stroke="#1e3a8a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
      return `data:image/svg+xml;base64,${btoa(svg)}`;
    };
    const createRampSVG = () => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="18" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>
        <path d="M13 31h7l11-13h4" fill="none" stroke="#14532d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
      return `data:image/svg+xml;base64,${btoa(svg)}`;
    };
    const stairIcon = {
      url: createStairSVG(),
      width: 36,
      height: 36,
      anchorY: 18,
    };
    const elevatorIcon = {
      url: createElevatorSVG(),
      width: 36,
      height: 36,
      anchorY: 18,
    };
    const rampIcon = {
      url: createRampSVG(),
      width: 36,
      height: 36,
      anchorY: 18,
    };
    const markerData = transitionMarkerData;

    layers.push(
      new IconLayer({
        id: "route-transition-markers",
        extensions: [routeAnnotationPixelsExtension],
        data: markerData,
        getPosition: (d) => d.position,
        getIcon: (d) =>
          d.connectorType === "elevator"
            ? elevatorIcon
            : d.connectorType === "ramp"
              ? rampIcon
              : stairIcon,
        getSize: 30,
        sizeUnits: "pixels",
        sizeScale: 1,
        pickable: true,
        billboard: true,
        opacity: 1,
      }),
    );

    layers.push(
      new TextLayer({
        id: "route-transition-labels",
        data: routeLabels.transitions,
        getPosition: d => d.position,
        getText: d => d.labelText,
        getPixelOffset: d => d.pixelOffset,
        extensions: [routeLabelCollisionExtension],
        collisionEnabled: true,
        collisionGroup: "route-room-labels",
        getCollisionPriority: d => d.priority,
        background: true,
        getBackgroundColor: [255, 248, 220, 232],
        backgroundPadding: [4, 3],
        parameters: { depthTest: false, depthMask: false },
        getSize: 10,
        maxWidth: 18, wordBreak: "break-word",
        getColor: [32, 33, 36, 255],
        getTextAnchor: "middle",
        getAlignmentBaseline: "center",
        sizeUnits: "pixels",
        pickable: false,
        billboard: true,
      }),
    );
  }

  if (usedConnectorRoomMarkers.length > 0) {
    layers.push(
      new ScatterplotLayer({
        id: "route-used-connector-room-glow",
        extensions: [routeAnnotationPixelsExtension],
        data: usedConnectorRoomMarkers,
        getPosition: (d) => d.glowPosition,
        getRadius: 9,
        radiusUnits: "pixels",
        billboard: true,
        getFillColor: [251, 188, 4, 78],
        getLineColor: [138, 95, 0, 190],
        lineWidthUnits: "pixels",
        getLineWidth: 1,
        lineWidthMinPixels: 1,
        stroked: true,
        filled: true,
        pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );

    layers.push(
      new TextLayer({
        id: "route-used-connector-room-labels",
        data: routeLabels.connectors,
        getPosition: (d) => d.position,
        getText: (d) => d.labelText,
        getPixelOffset: d => d.pixelOffset,
        getSize: 10.5,
        maxWidth: 18, wordBreak: "break-word",
        getColor: [73, 48, 0, 245],
        getBackgroundColor: [255, 248, 220, 232],
        background: true,
        backgroundPadding: [4, 3],
        getTextAnchor: "middle",
        getAlignmentBaseline: "center",
        sizeUnits: "pixels",
        billboard: true,
        extensions: [routeLabelCollisionExtension],
        collisionEnabled: true,
        collisionGroup: "route-room-labels",
        getCollisionPriority: (d) => d.collisionPriority,
        pickable: true,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
  }

  if (routeFocusMarkers.length > 0) {
    const pulse = cinematicAnimationsEnabled
      ? 1 + Math.sin(routeAnimationPhase * Math.PI * 2) * 0.12
      : 1;

    layers.push(
      new ScatterplotLayer({
        id: "route-focus-room-glow",
        extensions: [routeAnnotationPixelsExtension],
        data: routeFocusMarkers,
        getPosition: (d) => d.glowPosition,
        getRadius: (d) => (d.type === "start" ? 14 : 16) * pulse,
        radiusUnits: "pixels",
        billboard: true,
        getFillColor: (d) =>
          d.type === "start" ? [22, 163, 74, 95] : [220, 38, 38, 95],
        getLineColor: (d) =>
          d.type === "start" ? [20, 83, 45, 210] : [127, 29, 29, 210],
        lineWidthUnits: "pixels",
        getLineWidth: 2,
        lineWidthMinPixels: 2,
        stroked: true,
        filled: true,
        pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );

    layers.push(
      new IconLayer({
        id: "route-focus-start-end-markers",
        extensions: [routeAnnotationPixelsExtension],
        data: routeFocusMarkers,
        getPosition: (d) => d.position,
        getIcon: (d) => routePinIcons[d.type],
        getSize: () => 30 * pulse,
        sizeUnits: "pixels",
        pickable: true,
        billboard: true,
        opacity: cinematicAnimationsEnabled
          ? Math.min(1, 0.55 + routeAnimationPhase * 1.8)
          : 1,
        parameters: { depthTest: false, depthMask: false },
      }),
    );

    layers.push(
      new TextLayer({
        id: "route-focus-room-labels",
        data: routeLabels.focus,
        getPosition: (d) => [
          d.position[0],
          d.position[1],
          d.position[2] + 0.55,
        ],
        getText: (d) => d.labelText,
        getPixelOffset: d => d.pixelOffset,
        getSize: 12,
        maxWidth: 18, wordBreak: "break-word",
        getColor: [8, 37, 82, 255],
        getBackgroundColor: [255, 255, 255, 230],
        background: true,
        backgroundPadding: [4, 3],
        getTextAnchor: "middle",
        getAlignmentBaseline: "center",
        sizeUnits: "pixels",
        billboard: true,
        extensions: [routeLabelCollisionExtension],
        collisionEnabled: true,
        collisionGroup: "route-room-labels",
        getCollisionPriority: (d) => (d.type === "end" ? 110 : 100),
        pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
  }

  if (routeLandmarkMarkers.length > 0) {
    layers.push(
      new ScatterplotLayer({
        id: "route-landmark-room-glow",
        extensions: [routeAnnotationPixelsExtension],
        data: routeLabels.landmarks,
        getPosition: (d) => d.glowPosition,
        getRadius: 6,
        radiusUnits: "pixels",
        billboard: true,
        getFillColor: [26, 115, 232, 62],
        getLineColor: [26, 115, 232, 170],
        lineWidthUnits: "pixels",
        getLineWidth: 1,
        lineWidthMinPixels: 1,
        stroked: true,
        filled: true,
        pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );

    layers.push(
      new TextLayer({
        id: "route-landmark-room-labels",
        data: routeLabels.landmarks,
        getPosition: (d) => d.position,
        getText: (d) => d.labelText,
        getSize: 10.5,
        maxWidth: 18, wordBreak: "break-word",
        getColor: [8, 37, 82, 235],
        getBackgroundColor: [239, 246, 255, 220],
        background: true,
        backgroundPadding: [4, 3],
        getPixelOffset: (d) => d.pixelOffset,
        getTextAnchor: "middle",
        getAlignmentBaseline: "center",
        sizeUnits: "pixels",
        billboard: true,
        extensions: [routeLabelCollisionExtension],
        collisionEnabled: true,
        collisionGroup: "route-room-labels",
        getCollisionPriority: (d) => d.collisionPriority,
        pickable: true,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
  }

  if (shouldRenderRoute) {
    const isDollhouse =
      selectedFloor === "all" || (selectedFloors && selectedFloors.length > 1);
    const pathElevation = (floorNum) =>
      isDollhouse ? floorNum * BUILDING_FLOOR_SPACING + 0.05 : 0.05;

    if (previewLayerData) {
      // ── Preview mode: dim remaining path + bright traveled + cursor ────────
      if (previewLayerData.remaining.length > 1) {
        layers.push(
          new PathLayer({
            id: "route-preview-remaining-border",
            data: [{ path: previewLayerData.remaining }],
            getPath: (d) => d.path,
            getColor: [10, 60, 160, 45],
            getWidth: 5, widthMinPixels: 3, widthMaxPixels: 8,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
        layers.push(
          new PathLayer({
            id: "route-preview-remaining-main",
            data: [{ path: previewLayerData.remaining }],
            getPath: (d) => d.path,
            getColor: [26, 115, 232, 55],
            getWidth: 3, widthMinPixels: 2, widthMaxPixels: 5,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
      }
      if (previewLayerData.traveled.length > 1) {
        layers.push(
          new PathLayer({
            id: "route-preview-traveled-border",
            data: [{ path: previewLayerData.traveled }],
            getPath: (d) => d.path,
            getColor: [10, 60, 160, 220],
            getWidth: 5, widthMinPixels: 3, widthMaxPixels: 8,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
        layers.push(
          new PathLayer({
            id: "route-preview-traveled-main",
            data: [{ path: previewLayerData.traveled }],
            getPath: (d) => d.path,
            getColor: [26, 115, 232, 255],
            getWidth: 3, widthMinPixels: 2, widthMaxPixels: 5,
            rounded: true, billboard: false, pickable: false,
            parameters: { depthTest: false, depthMask: false },
          }),
        );
      }
    } else {
      // ── Normal mode ────────────────────────────────────────────────────────
      const pathCoords = activeRenderPath.map((point) => {
        const floorNum = typeof point.floor === "number" ? point.floor : 0;
        return [...point.coords, pathElevation(floorNum)];
      });

      layers.push(
        new PathLayer({
          id: "route-path-border",
          data: [{ path: pathCoords }],
          getPath: (d) => d.path,
          getColor: [10, 60, 160, 220],
          getWidth: 5, widthMinPixels: 3, widthMaxPixels: 8, widthScale: 1,
          rounded: true, billboard: false, pickable: false,
          parameters: { depthTest: false, depthMask: false },
        }),
      );
      layers.push(
        new PathLayer({
          id: "route-path-main",
          data: [{ path: pathCoords }],
          getPath: (d) => d.path,
          getColor: [26, 115, 232, 255],
          getWidth: 3, widthMinPixels: 2, widthMaxPixels: 5, widthScale: 1,
          rounded: true, billboard: false, pickable: true,
          parameters: { depthTest: false, depthMask: false },
        }),
      );
    }
  }

  // ── Active connector highlight (vertical step is current) ─────────────────
  // Renders a pulsing amber ring at the stair/elevator access point when the
  // user has navigated to a floor-transition step.
  if (
    highlightedStep?.type === "vertical" &&
    isValidLngLat(highlightedStep.coords)
  ) {
    const connFloor =
      typeof highlightedStep.floor === "number" ? highlightedStep.floor : 0;
    const connPos = [
      highlightedStep.coords[0],
      highlightedStep.coords[1],
      routeElevation(connFloor, 0.6),
    ];
    const pulse = 1 + Math.sin(routeAnimationPhase * Math.PI * 2) * 0.22;

    layers.push(
      new ScatterplotLayer({
        id: "active-connector-highlight-outer",
        data: [{ position: connPos }],
        getPosition: (d) => d.position,
        getRadius: 5.5 * pulse,
        radiusUnits: "meters",
        getFillColor: [249, 168, 37, Math.round(38 * pulse)],
        stroked: false,
        filled: true,
        pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
    layers.push(
      new ScatterplotLayer({
        id: "active-connector-highlight-ring",
        data: [{ position: connPos }],
        getPosition: (d) => d.position,
        getRadius: 3.5 * pulse,
        radiusUnits: "meters",
        getFillColor: [249, 168, 37, Math.round(65 * pulse)],
        getLineColor: [138, 95, 0, 230],
        lineWidthMinPixels: 2,
        stroked: true,
        filled: true,
        pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
  }

  // ── Shared preview cursor (rendered for both single and multi-floor) ────────
  if (previewLayerData?.cursor) {
    layers.push(
      new ScatterplotLayer({
        id: "route-preview-cursor-halo",
        extensions: [routeAnnotationPixelsExtension],
        data: [{ position: previewLayerData.cursor }],
        getPosition: (d) => d.position,
        getRadius: 18,
        radiusUnits: "pixels",
        billboard: true,
        getFillColor: [255, 255, 255, 60],
        stroked: false, filled: true, pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
    layers.push(
      new ScatterplotLayer({
        id: "route-preview-cursor-dot",
        extensions: [routeAnnotationPixelsExtension],
        data: [{ position: previewLayerData.cursor }],
        getPosition: (d) => d.position,
        getRadius: 10,
        radiusUnits: "pixels",
        billboard: true,
        getFillColor: [255, 255, 255, 255],
        getLineColor: [26, 115, 232, 255],
        lineWidthUnits: "pixels",
        getLineWidth: 2.5,
        lineWidthMinPixels: 2.5,
        stroked: true, filled: true, pickable: false,
        parameters: { depthTest: false, depthMask: false },
      }),
    );
  }

  // Show WebGL error if detected
  if (webglError) {
    return (
      <div
        ref={containerRef}
        className="map-3d-container map-error-state"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1a1a1a",
          color: "#ffffff",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#ff6b6b", marginBottom: "20px" }}>
          ⚠️ WebGL Not Available
        </h2>
        <p style={{ marginBottom: "10px", maxWidth: "600px" }}>
          WebGL is disabled or not supported in your browser. This application
          requires WebGL for 3D rendering.
        </p>
        <div
          style={{
            marginTop: "20px",
            textAlign: "left",
            maxWidth: "600px",
            fontSize: "14px",
          }}
        >
          <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
            To enable WebGL:
          </p>
          <ol style={{ paddingLeft: "20px" }}>
            <li>
              Open browser settings (chrome://settings/system or
              edge://settings/system)
            </li>
            <li>Enable "Use hardware acceleration when available"</li>
            <li>Restart your browser</li>
          </ol>
          <p style={{ marginTop: "15px" }}>
            Test WebGL:{" "}
            <a
              href="https://get.webgl.org/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#4dabf7" }}
            >
              https://get.webgl.org/
            </a>
          </p>
        </div>
      </div>
    );
  }

  // Don't render until we have data and component is mounted
  if (
    !isMounted ||
    !geojsonData ||
    !geojsonData.features ||
    geojsonData.features.length === 0
  ) {
    return (
      <div ref={containerRef} className="map-3d-container map-loading-state">
        Loading map data...
      </div>
    );
  }

  return (
    <div ref={containerRef} className="map-3d-container" data-route-label-budget={routeLabels.budget} data-route-label-count={routeLabels.items.length} tabIndex={0} role="region"
      aria-label={`Interactive map, ${isAllFloorsSelected ? "all floors" : `floor ${selectedFloor}`}`}
      onPointerDown={event => {
        if (!event.target.closest(".map-camera-controls, .room-color-legend")) event.currentTarget.focus({ preventScroll: true });
      }}
      onKeyDown={event => {
        if (event.target.closest(".room-color-legend")) return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const key = event.key.toLowerCase();
        const view = externalViewState || internalViewState;
        if (!["+", "=", "-", "_", "r", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) return;
        event.preventDefault();
        event.stopPropagation();
        if (key === "r") cameraNavigation.fit();
        else if (key === "+" || key === "=") cameraNavigation.zoomTo(view.zoom + 0.5);
        else if (key === "-" || key === "_") cameraNavigation.zoomTo(view.zoom - 0.5);
        else {
          cameraNavigation.manualInteraction();
          const next = { ...view, transitionDuration: 0,
            pitch: clamp(view.pitch + (key === "arrowup" ? 5 : key === "arrowdown" ? -5 : 0), 0, 85),
            bearing: view.bearing + (key === "arrowleft" ? -15 : key === "arrowright" ? 15 : 0) };
          setInternalViewState(next);
          onViewStateChange?.(next);
        }
      }} style={{ background: `rgb(${environment.sky.join(",")})` }}>
      <MapCameraControls zoom={(externalViewState || internalViewState).zoom}
        onZoom={cameraNavigation.zoomTo} onFit={cameraNavigation.fit} />
      {nightMode && (lightStatus === 'loading' || lightError) && <div className="interior-light-status" role="status">
        {lightError ? <>{lightError} Ambient night lighting remains available. <button type="button" onClick={retryLights}>Retry interior lights</button></>
          : 'Preparing interior lights… You can continue using the map.'}
      </div>}
      {correspondenceMatch && correspondenceData.intersections.length > 0 && <div className="overlap-map-note" role="status">
        <strong>Analytical footprint overlay</strong>
        <span>{correspondenceData.projection
          ? `F${correspondenceData.projection.sourceFloor} footprint projected onto F${correspondenceData.projection.displayFloor}; not a room on this floor.`
          : `Shared footprint at ${correspondenceData.intersections.map(feature => `F${feature.properties.floor}`).join(" and ")} elevations; not a physical connection.`}</span>
      </div>}
      <RoomColorLegend mode={roomColorMode} summary={indoorBuildingResult?.colorSummary} />
      <DeckGL
        ref={deckRef}
        onLoad={() => setIsDeckReady(true)}
        onAfterRender={routeLabels.onAfterRender}
        width="100%"
        height="100%"
        viewState={externalViewState || internalViewState}
        onViewStateChange={({ viewState: newViewState, interactionState }) => {
          setInternalViewState(newViewState);
          if (onViewStateChange) {
            onViewStateChange(newViewState);
          }
          if (
            interactionState &&
            (interactionState.isDragging ||
              interactionState.isPanning ||
              interactionState.isRotating ||
              interactionState.isZooming)
          ) {
            cameraNavigation.manualInteraction();
          }
        }}
        controller={{
          dragPan: true,
          dragRotate: true,
          scrollZoom: true,
          touchZoom: true,
          touchRotate: true,
          doubleClickZoom: true,
          keyboard: false, // App owns camera shortcuts; avoid applying a key twice.
          inertia: true,
          minZoom: MIN_MAP_ZOOM,
          maxZoom: MAX_MAP_ZOOM,
          minPitch: 0,
          maxPitch: 85,
        }}
        layers={layers}
        effects={[...(lightingEnabled && lightingEffect ? [lightingEffect] : []), environmentDepthEffect]}
        parameters={{
          depthTest: true,
          blend: true,
          blendFunc: [770, 771], // GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA
          depthFunc: 515, // GL_LEQUAL
        }}
        getCursor={() => "grab"}
        getTooltip={null}
        style={{ width: "100%", height: "100%" }}
        onWebGLInitialized={(gl) => {
          if (gl) {
            console.log("WebGL initialized successfully", gl);
            setWebglError(null);
          } else {
            console.error("WebGL initialization failed");
            setWebglError("WebGL context could not be created");
          }
        }}
        onError={(error) => {
          console.error("DeckGL error:", error);
          if (error.message && error.message.includes("WebGL")) {
            setWebglError(error.message);
          }
        }}
      >
        {MAPBOX_ACCESS_TOKEN &&
          MAPBOX_ACCESS_TOKEN !== "YOUR_MAPBOX_TOKEN_HERE" && (
            <Map
              ref={mapRef}
              onLoad={onEnvironmentMapLoad}
              mapboxAccessToken={MAPBOX_ACCESS_TOKEN}
              mapStyle={
                BASEMAP_STYLES[basemapStyle]?.url || BASEMAP_STYLES.streets.url
              }
              dragPan={false}
              dragRotate={false}
              scrollZoom={false}
              doubleClickZoom={false}
              touchZoom={false}
              touchRotate={false}
              keyboard={false}
            />
          )}
      </DeckGL>
    </div>
  );
};

export default Map3D;
