import React from 'react';
import fs from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import SpatialAnalysisDashboard, { CategoryCharts, FloorComparison } from './SpatialAnalysisDashboard';
import { formatArea } from '../spaceAnalytics/dashboardData';
const analysis = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json', 'utf8'));
const renderState = state => renderToStaticMarkup(<SpatialAnalysisDashboard analysis={{ ...state, select() {}, retry() {} }} floor={1} onFloorChange={() => {}} onClose={() => {}} />);
it('renders explicit loading, version failure and combined-floor states', () => {
  expect(renderState({ status: 'loading' })).toContain('aria-busy="true"');
  expect(renderState({ status: 'loading' })).toContain('Loading analysis data');
  const error = renderState({ status: 'error', errorKind: 'loading', message: 'Unable to load artifact' });
  expect(error).toContain('Analysis data could not be loaded'); expect(error).toContain('role="alert"');
  expect(error).toContain('Retry loading data'); expect(error).not.toContain('Mapped Polygon Coverage');
  expect(renderState({ status: 'choose-floor' })).toContain('Combined-floor totals are not established');
});
it('renders original numerical data and separate technical, provisional and unavailable states', () => {
  const result = analysis.floors[1], bound = { result, byId: new Map() };
  const html = renderState({ status: 'ready', bound });
  expect(html).toContain('Mapped Polygon Coverage'); expect(html).toContain(formatArea(result.metrics.B.value));
  expect(html).toContain('Technically verified');
  expect(html).toContain('PROVISIONAL'); expect(html).toContain('UNAVAILABLE');
  expect(html).toContain('these bars must not be added'); expect(html).toContain('not a percentage of gross floor area');
  expect(html).toContain('role="tablist"'); expect(html).toContain('role="separator"'); expect(html).toContain('aria-valuenow="390"');
  expect(html).toContain('Data loaded; floor analysis calculated.');
});
it('keeps a source-loading error distinct from an unavailable metric', () => {
  const html = renderToStaticMarkup(<FloorComparison rows={[
    { floor: 0, state: 'error', message: 'Unable to load F0 source data' },
    { floor: 1, state: 'ready', value: 123, status: 'VERIFIED' },
    { floor: 2, state: 'unavailable' },
  ]} floor={0} onFloorChange={() => {}} onRetry={() => {}} />);
  expect(html).toContain('Load failed'); expect(html).toContain('sa-badge-error');
  expect(html).toContain('Unavailable'); expect(html).toContain('Retry loading data');
  expect(html).not.toContain('Retry comparison verification');
});
it('keeps the panel surfaces transparent without dimming its contents', () => {
  const css = fs.readFileSync('src/components/SpatialAnalysisDashboard.css', 'utf8');
  expect(css).toMatch(/\.sa-panel\s*\{[^}]*background:transparent/);
  expect(css).toMatch(/\.sa-panel\s*\{[^}]*backdrop-filter:none/);
  expect(css).toContain('.sa-empty, .sa-compact-summary, .sa-feature-list, .sa-building,');
  expect(css).toContain('.sa-building-exports, .sa-building-provenance { background:transparent;');
  expect(css).not.toContain('prefers-reduced-transparency');
  expect(css).not.toMatch(/\.sa-panel\s*\{[^}]*opacity\s*:/);
  expect(fs.readFileSync('src/components/BuildingAnalysisPanel.css', 'utf8')).toMatch(/\.sa-building-total\s*\{[^}]*background:transparent/);
});
it('never draws a chart using an unavailable or zero denominator', () => {
  const html = renderToStaticMarkup(<CategoryCharts metric={{ categories: [{ category: 'unknown', feature_ids: [], area_m2: 0 }], union_area_m2: 0 }} dimension="functional" onSelect={() => {}} />);
  expect(html).not.toMatch(/NaN|Infinity/); expect(html).toContain('No positive, conserved allocation');
  expect(renderToStaticMarkup(<CategoryCharts metric={{ status: 'INVALID', reasons: ['Topology failed'] }} />)).toContain('Topology failed');
  expect(renderToStaticMarkup(<CategoryCharts metric={{ status: 'UNAVAILABLE', reasons: ['Evidence missing'], categories: [{ category: 'unknown', area_m2: 10 }], union_area_m2: 10 }} />)).not.toContain('sa-bar-row');
});
it('exposes feature dimension statuses and scoped source assertion references from the artifact', () => {
  const result = analysis.floors[1], row = result.features[0];
  const html = renderState({ status: 'ready', bound: { result, byId: new Map([[row.feature_id, { row }]]) }, selection: { kind: 'feature', id: row.feature_id } });
  expect(html).toContain(row.geometry_fingerprint);
  expect(html).toContain(row.dimensions.functional.assertion_ids[0]);
  expect(html).toContain('Provisional'); expect(html).toContain('Unresolved');
  expect(html).toContain(formatArea(row.measurement.value));
});
