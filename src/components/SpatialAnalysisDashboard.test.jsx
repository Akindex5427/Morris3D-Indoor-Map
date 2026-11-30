import React from 'react';
import fs from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import SpatialAnalysisDashboard, { CategoryCharts } from './SpatialAnalysisDashboard';
import { formatArea } from '../spaceAnalytics/dashboardData';
const analysis = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json', 'utf8'));
const renderState = state => renderToStaticMarkup(<SpatialAnalysisDashboard analysis={{ ...state, select() {}, retry() {} }} floor={1} onFloorChange={() => {}} onClose={() => {}} />);
it('renders explicit loading, version failure and combined-floor states', () => {
  expect(renderState({ status: 'loading' })).toContain('aria-busy="true"');
  const error = renderState({ status: 'error', message: 'Source checksum mismatch' });
  expect(error).toContain('role="alert"'); expect(error).toContain('Retry verification'); expect(error).not.toContain('Mapped Polygon Coverage');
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
