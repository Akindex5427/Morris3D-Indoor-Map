import { describe, expect, it } from 'vitest';
import { runtimeAssetUrl } from './runtimeAssetUrl';

describe('runtime asset paths', () => {
  it('keeps canonical root deployments working', () => {
    expect(runtimeAssetUrl('/rooms-basement-WGS.geojson', '/')).toBe('/rooms-basement-WGS.geojson');
  });

  it('resolves data and floor sources beneath a relative preview/build base', () => {
    expect(runtimeAssetUrl('/data/space-analytics/phase1/area-analysis.json', './'))
      .toBe('./data/space-analytics/phase1/area-analysis.json');
    expect(runtimeAssetUrl('/rooms-level-01-WGS.geojson', './'))
      .toBe('./rooms-level-01-WGS.geojson');
  });

  it('respects an explicit mounted application base without changing provenance paths', () => {
    expect(runtimeAssetUrl('/rooms-level-01-WGS.geojson', '/morris/'))
      .toBe('/morris/rooms-level-01-WGS.geojson');
    expect(runtimeAssetUrl('https://data.example/source.geojson', '/morris/'))
      .toBe('https://data.example/source.geojson');
  });

  it('keeps runtime requests inside a mounted preview when Vite reports the root base', () => {
    expect(runtimeAssetUrl('/data/space-analytics/phase1/area-analysis.json', '/', 'https://preview.example/morris/'))
      .toBe('https://preview.example/morris/data/space-analytics/phase1/area-analysis.json');
  });
});
