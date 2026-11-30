import React from 'react';
import fs from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import Dashboard, { CategoryCharts, FloorComparison, CompactSummary, AnalyticalMapModes } from '../components/SpatialAnalysisDashboard';
import { verifiedComparisonRow, categoryPartition } from './dashboardData';
import { analyticalOverlayFeatures, modeLegend, verificationCategory } from './dashboardModes';
import { categoryColor, categoryRgba } from './analyticalStyles';
import { createSpatialAnalysisLayers, spatialAnalysisOverlayData } from '../layers/spatialAnalysisLayers';

const artifact = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json', 'utf8'));
const boundFor = result => {
  const data = JSON.parse(fs.readFileSync(`public${result.provenance.source_dataset}`, 'utf8').replace(/^\uFEFF/, ''));
  return { floor: result.floor, result, byId: new Map(result.features.map(row => [row.feature_id, { row,
    feature: { ...data.features[row.source_row], properties: { ...data.features[row.source_row].properties, __roomSearchKey: row.catalog_key } } }])) };
};
const bound = boundFor(artifact.floors[1]);

it('compares all eight actual B values with VERIFIED status and source hashes', async () => {
  const rows = await Promise.all(artifact.floors.map(result => verifiedComparisonRow(result, fs.readFileSync(`public${result.provenance.source_dataset}`))));
  expect(rows.map(row => row.floor)).toEqual([0,1,2,3,4,5,6,7]);
  expect(rows.map(row => row.value)).toEqual(artifact.floors.map(floor => floor.metrics.B.value));
  expect(rows.every(row => row.status === 'VERIFIED')).toBe(true);
  const html = renderToStaticMarkup(<FloorComparison rows={rows} floor={1} />);
  expect((html.match(/class="sa-comparison-row"/g) || []).length).toBe(8);
  expect(html).toContain('Mapped Polygon Coverage (m²)');
  expect(html).toContain('not gross floor area');
});

it('withholds comparison measurements for changed sources, invalid status or null values', async () => {
  const result = artifact.floors[2], bytes = fs.readFileSync(`public${result.provenance.source_dataset}`);
  await expect(verifiedComparisonRow(result, Buffer.concat([bytes, Buffer.from(' ')]))).rejects.toThrow('checksum mismatch');
  for (const metric of [{ status: 'UNAVAILABLE', value: null }, { status: 'VERIFIED', value: null }, { status: 'INVALID', value: 12 }]) {
    await expect(verifiedComparisonRow({ ...result, metrics: { B: metric } }, bytes)).rejects.toThrow('unavailable');
  }
  const html = renderToStaticMarkup(<FloorComparison rows={[{ floor: 2, state: 'error', message: 'Mismatch' }]} />);
  expect(html).toContain('Unavailable'); expect(html).not.toContain('data-value=');
});

it('uses category identities for bars, donuts, map fills, outlines and legends on every floor', () => {
  for (const result of artifact.floors) for (const mode of ['functional', 'access']) {
    const local = boundFor(result), metric = result.metrics[mode === 'access' ? 'D' : 'C'];
    const html = renderToStaticMarkup(<CategoryCharts metric={metric} dimension={mode} />);
    for (const part of categoryPartition(metric)) expect(html).toContain(`stroke="${categoryColor(part.key)}"`);
    const features = analyticalOverlayFeatures(local, mode, null);
    expect(features).toHaveLength(metric.categories.reduce((sum, category) => sum + category.feature_ids.length, 0));
    const layer = createSpatialAnalysisLayers(features)[0];
    for (const feature of features) {
      const key = feature.properties.__saCategory;
      expect(layer.props.getFillColor(feature)).toEqual(categoryRgba(key, 140));
      expect(layer.props.getLineColor(feature)).toEqual(categoryRgba(key));
      expect(modeLegend(local, mode).some(group => group.key === key && group.feature_ids.some(id => local.byId.get(id).row.catalog_key === feature.properties.__roomSearchKey))).toBe(true);
    }
  }
});

it('keeps unknown, mixed and shared explicit without substituting shared contributor footprints for exclusive regions', () => {
  expect(modeLegend(bound, 'access').map(group => group.key)).toEqual(expect.arrayContaining(['unknown', 'mixed', '@shared']));
  const selected = analyticalOverlayFeatures(bound, 'access', { kind: 'shared', dimension: 'access' }).filter(feature => feature.properties.__saLayer === 'selection');
  expect(selected.length).toBeGreaterThan(0);
  expect(selected.every(feature => feature.properties.__saCategory === '@shared')).toBe(true);
  expect(renderToStaticMarkup(<AnalyticalMapModes bound={bound} analysis={{ mode:'access' }} />)).toContain('not a clipped shared boundary');
});

it('physical obstruction creates no analytical geometry even with a previous coverage selection', () => {
  for (const result of artifact.floors) {
    const local = boundFor(result);
    expect(result.metrics.E.status).toBe('UNAVAILABLE'); expect(result.metrics.E.value).toBeNull();
    expect(analyticalOverlayFeatures(local, 'physical', { kind:'coverage' })).toEqual([]);
    expect(modeLegend(local, 'physical')).toEqual([]);
    const html = renderToStaticMarkup(<AnalyticalMapModes bound={local} analysis={{ mode:'physical' }} />);
    expect(html).toContain('UNAVAILABLE'); expect(html).toContain('No obstruction polygons are displayed');
  }
});

it('does not promote any current feature from technical geometry verification to owner confirmation', () => {
  for (const result of artifact.floors) for (const row of result.features) {
    const key = verificationCategory(row, result.provenance);
    expect(['@confirmed', '@partial']).not.toContain(key);
    if (key === '@provisional') expect(Object.values(row.dimensions).some(claim => claim.verification_status === 'provisional' && claim.assertion_ids.length)).toBe(true);
    if (key === '@historical') expect(row.historical_evidence.geometry_fingerprint).toBe(row.geometry_fingerprint);
  }
  expect(modeLegend(boundFor(artifact.floors[0]), 'verification').find(group => group.key === '@historical').feature_ids).toHaveLength(42);
});

it('requires assertion references, pinned current source and every dimension before full owner confirmation', () => {
  const row = structuredClone(artifact.floors[1].features[0]), provenance = artifact.floors[1].provenance;
  Object.values(row.dimensions).forEach(claim => { claim.value = 'test'; claim.verification_status = 'owner_confirmed'; claim.assertion_ids = ['explicit:/decision/1']; });
  expect(verificationCategory(row, provenance)).toBe('@provisional');
  const pinned = { ...provenance, owner_expected_source_sha256: provenance.source_sha256 };
  expect(verificationCategory(row, pinned)).toBe('@confirmed');
  row.dimensions.functional.assertion_ids = [];
  expect(verificationCategory(row, pinned)).toBe('@partial');
  Object.values(row.dimensions).forEach(claim => { claim.assertion_ids = []; });
  expect(verificationCategory(row, pinned)).toBe('@unresolved');
});

it('does not accept historical evidence with a different geometry or missing source evidence', () => {
  const result = artifact.floors[0], row = structuredClone(result.features.find(row => row.historical_evidence?.reconciliation_status === 'owner_verified_matched'));
  row.historical_evidence.geometry_fingerprint = 'old';
  expect(verificationCategory(row, result.provenance)).toBe('@unresolved');
  row.historical_evidence.geometry_fingerprint = row.geometry_fingerprint;
  row.historical_evidence.evidence_sha256 = '';
  expect(verificationCategory(row, result.provenance)).toBe('@unresolved');
});

it('copies temporary thematic geometry, preserves picking and separates selected features', () => {
  const before = JSON.stringify([...bound.byId.values()]);
  const features = analyticalOverlayFeatures(bound, 'functional', { kind:'category', dimension:'functional', category:'auditorium' });
  const sources = [...bound.byId.values()].map(entry => entry.feature);
  const transformed = spatialAnalysisOverlayData(features, sources, [1], 4.5);
  const layers = createSpatialAnalysisLayers(transformed);
  expect(layers.map(layer => layer.id)).toEqual(['spatial-analysis-theme','spatial-analysis-selection']);
  expect(layers.every(layer => layer.props.pickable === false)).toBe(true);
  expect(layers[1].props.data.features).toHaveLength(4);
  expect(JSON.stringify([...bound.byId.values()])).toBe(before);
  expect(analyticalOverlayFeatures(bound, 'standard', null)).toEqual([]);
});

it('gives every chart tab a persistent labeled panel and only one active panel', () => {
  const html = renderToStaticMarkup(<Dashboard analysis={{ status:'ready', bound }} floor={1} />);
  const targets = [...html.matchAll(/aria-controls="([^"]+)"/g)].map(match => match[1]);
  expect(targets).toHaveLength(4);
  for (const id of targets) expect(html).toContain(`role="tabpanel" id="${id}"`);
  expect((html.match(/hidden=""/g) || [])).toHaveLength(3);
});

it('retains floor, actual coverage, mode, evidence and warnings in the compact summary', () => {
  const html = renderToStaticMarkup(<CompactSummary floor={1} analysis={{ status:'ready', bound, mode:'verification' }} />);
  for (const text of ['F1', 'Verification', '5,569.21', 'Technically verified', 'PROVISIONAL', 'UNAVAILABLE', 'unverified', 'unresolved records']) expect(html).toContain(text);
  const error = renderToStaticMarkup(<CompactSummary floor={1} analysis={{ status:'error', message:'Source mismatch' }} />);
  expect(error).toContain('Source mismatch'); expect(error).not.toContain('5,569.21');
});
