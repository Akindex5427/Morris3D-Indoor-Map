import { expect, it } from 'vitest';
import { spatialAnalysisOverlayData, createSpatialAnalysisLayers } from './spatialAnalysisLayers';
const source = floor => ({ type: 'Feature', properties: { floor, __roomSearchKey: `floor:${floor}`, height: 3, base_height: 0, color: '#123456' },
  geometry: { type: 'Polygon', coordinates: [[[-89.22,37.715],[-89.2199,37.715],[-89.2199,37.7151],[-89.22,37.715]]] } });
it('builds temporary roof highlights on visible floors without changing geometry or colors', () => {
  const sources = [source(0), source(1)], before = JSON.stringify(sources);
  const data = spatialAnalysisOverlayData(sources, sources, [1], 4.5);
  expect(data).toHaveLength(1); expect(data[0].properties.__roomSearchKey).toBe('floor:1');
  expect(data[0].geometry.coordinates[0][0][2]).toBeCloseTo(3.015);
  expect(JSON.stringify(sources)).toBe(before);
  const layer = createSpatialAnalysisLayers(data)[0];
  expect(layer.id).toBe('spatial-analysis-selection'); expect(layer.props.pickable).toBe(false);
});
it('retains elevation differences in stacked views and removes all layers when cleared', () => {
  const sources = [source(0), source(1)];
  const data = spatialAnalysisOverlayData(sources, sources, [0,1], 4.5);
  expect(data[1].geometry.coordinates[0][0][2] - data[0].geometry.coordinates[0][0][2]).toBeCloseTo(4.5);
  expect(spatialAnalysisOverlayData([], sources, [1], 4.5)).toEqual([]); expect(createSpatialAnalysisLayers([])).toEqual([]);
});
