import { GeoJsonLayer } from '@deck.gl/layers';
import { buildFilteredIndoorFeatureCollection, computeElevation } from '../components/IndoorBuilding';
import { categoryRgba } from '../spaceAnalytics/analyticalStyles';

export function spatialAnalysisOverlayData(selected, sourceFeatures, floors, spacing, exaggeration = 1) {
  if (!selected?.length || !floors?.length) return [];
  const transformed = buildFilteredIndoorFeatureCollection({ type: 'FeatureCollection', features: sourceFeatures }, floors, spacing);
  const byKey = new Map(transformed.features.map(feature => [feature.properties.__roomSearchKey, feature]));
  return selected.filter(feature => byKey.has(feature.properties.__roomSearchKey)).map(selectedFeature => {
    const feature = byKey.get(selectedFeature.properties.__roomSearchKey);
    const ring = feature.geometry.type === 'Polygon' ? feature.geometry.coordinates[0] : feature.geometry.coordinates[0][0];
    const roof = (ring[0][2] || 0) + computeElevation(feature, spacing, exaggeration, floors.length > 1) + 0.015;
    const lift = coordinates => typeof coordinates[0] === 'number' ? [coordinates[0], coordinates[1], roof] : coordinates.map(lift);
    return { ...feature, properties: { ...feature.properties, __saCategory: selectedFeature.properties.__saCategory, __saLayer: selectedFeature.properties.__saLayer },
      geometry: { ...feature.geometry, coordinates: lift(feature.geometry.coordinates) } };
  });
}

export function createSpatialAnalysisLayers(features) {
  if (!features.length) return [];
  return ['theme', 'selection'].flatMap(kind => {
    const members = features.filter(feature => (feature.properties.__saLayer || 'selection') === kind);
    if (!members.length) return [];
    return [new GeoJsonLayer({ id: `spatial-analysis-${kind}`, data: { type: 'FeatureCollection', features: members },
    pickable: false, stroked: true, filled: true, extruded: false, material: false,
    getFillColor: feature => categoryRgba(feature.properties.__saCategory || '@coverage', kind === 'theme' ? 140 : 185),
    getLineColor: feature => categoryRgba(feature.properties.__saCategory || '@coverage'), getLineWidth: kind === 'theme' ? 1 : 3, lineWidthUnits: 'pixels',
    parameters: { depthTest: false, depthMask: false, blend: true, blendFunc: [770, 771, 1, 771] },
    })];
  });
}
