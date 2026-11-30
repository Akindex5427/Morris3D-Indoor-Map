import React, { useState } from 'react';
import { buildingRecord, METRIC_NAMES, QUALITY_FIELDS } from '../spaceAnalytics/buildingAnalysis';
import { categoryLabel, formatArea } from '../spaceAnalytics/dashboardData';
import { categoryColor } from '../spaceAnalytics/analyticalStyles';
import { downloadAnalysis } from '../spaceAnalytics/analysisExports';
import './BuildingAnalysisPanel.css';

export function comparisonSelection(record) {
  if (!record || record.value === null) return null;
  if (record.metric_id === 'B') return { kind: 'coverage' };
  const dimension = record.metric_id === 'C' ? 'functional' : record.metric_id === 'D' ? 'access' : null;
  if (!dimension) return null;
  if (record.component === 'shared') return { kind: 'shared', dimension };
  if (['exclusive','category_union'].includes(record.component)) return { kind: 'category', dimension, category: record.category };
  return null;
}
const Badge = ({ record }) => <span className={`sa-badge sa-badge-${record.verification_status.toLowerCase()}`}>{record.verification_status}</span>;
const valueText = record => record.value === null ? 'Unavailable' : record.units === 'count' ? String(record.value) : `${formatArea(record.value)} m²`;

export default function BuildingAnalysisPanel({ analysis, floor, onFloorChange }) {
  const [metric, setMetric] = useState('B'), [category, setCategory] = useState('@semantic'), [accounting, setAccounting] = useState('category_union');
  const [exportStatus, setExportStatus] = useState('');
  const report = analysis.building;
  const categories = report ? [...new Set(report.records.filter(row => row.scope === 'building' && row.metric_id === metric && row.component === 'category_union').map(row => row.category))] : [];
  const selectedCategory = ['C','D'].includes(metric) ? category === '@shared' ? '@shared' : categories.includes(category) ? category : null
    : metric === 'G' ? Object.hasOwn(QUALITY_FIELDS, category) ? category : 'geometry_valid_count' : null;
  const component = ['C','D'].includes(metric) ? selectedCategory === '@shared' ? 'shared' : selectedCategory ? accounting : 'semantic_union'
    : metric === 'G' ? 'quality_count' : 'scalar';
  const aggregate = buildingRecord(report, metric, component, selectedCategory);
  const rows = report?.records.filter(row => row.scope === 'floor' && row.metric_id === metric && row.component === component && row.category === selectedCategory) || [];
  const coverage = buildingRecord(report, 'B');
  const max = Math.max(0, ...rows.map(row => row.value || 0));
  const busy = analysis.comparison?.some(row => row.state === 'loading');
  const choose = record => {
    if (record.floor !== floor) onFloorChange(record.floor);
    analysis.selectComparison(record.floor, comparisonSelection(record), record.metric_id === 'C' ? 'functional' : record.metric_id === 'D' ? 'access' : 'standard');
  };
  const chooseCategory = (value, nextAccounting = accounting) => {
    setCategory(value); setAccounting(nextAccounting);
    const record = report.records.find(row => row.floor === floor && row.scope === 'floor' && row.metric_id === metric
      && row.component === (value === '@shared' ? 'shared' : value === '@semantic' ? 'semantic_union' : metric === 'G' ? 'quality_count' : nextAccounting)
      && row.category === (value === '@semantic' ? null : value));
    if (record) choose(record);
  };
  const exportFile = format => {
    try { downloadAnalysis(report, format); setExportStatus(`${format.toUpperCase()} export prepared: building and F0–F7 records, including nulls and provenance.`); }
    catch (error) { setExportStatus(`Export unavailable: ${error.message}`); }
  };
  return <details className="sa-building"><summary>Building-wide analysis & exports</summary>
    {!report ? <p role="status">{analysis.comparison?.some(row => row.state === 'error') ? 'Building analysis unavailable until artifact verification succeeds.' : 'Verifying the building analysis and eight floor sources…'}</p> : <>
      <section className="sa-building-total" aria-label="Building mapped coverage aggregate" data-value={coverage.value ?? undefined}>
        <span className="sa-eyebrow">F0–F7 · {coverage.completeness.toLowerCase()} result</span>
        <h3>Aggregate mapped horizontal floor-level coverage</h3><strong>{valueText(coverage)}</strong><Badge record={coverage} />
        <p>Sum of dissolved mapped coverage on the included floors. Not gross building area, net usable area, walkable area or 3D surface area.</p>
        <p>Included: {coverage.included_floors.map(f => `F${f}`).join(', ') || 'None'} · {coverage.included_floors.length}/{report.required_floors.length} floors.</p>
        {coverage.excluded_floors.length > 0 && <ul aria-label="Excluded coverage floors">{coverage.excluded_floors.map(row => <li key={row.floor}>F{row.floor}: {row.reasons.join(' ')}</li>)}</ul>}
      </section>
      <div className="sa-building-controls"><label htmlFor="sa-building-metric">Compare across floors</label>
        <select id="sa-building-metric" value={metric} onChange={event => { setMetric(event.target.value); setCategory('@semantic'); setExportStatus(''); }}>
          {['B','C','D','G','A','E','F','F0_model'].map(key => <option key={key} value={key}>{key === 'G' ? 'Data completeness / quality' : METRIC_NAMES[key]}</option>)}
        </select>
        {['C','D','G'].includes(metric) && <><label htmlFor="sa-building-category">{metric === 'G' ? 'Quality indicator' : 'Category or allocation'}</label>
          <select id="sa-building-category" value={selectedCategory || '@semantic'} onChange={event => chooseCategory(event.target.value)}>
            {metric === 'G' ? Object.entries(QUALITY_FIELDS).map(([key,label]) => <option key={key} value={key}>{label}</option>) : <>
              <option value="@semantic">Semantic union · exclusive + shared</option><option value="@shared">Shared / ambiguous allocation</option>
              {categories.map(key => <option key={key} value={key}>{categoryLabel(key)}</option>)}
            </>}
          </select></>}
        {['C','D'].includes(metric) && selectedCategory && selectedCategory !== '@shared' && <>
          <label htmlFor="sa-building-accounting">Area accounting</label><select id="sa-building-accounting" value={accounting} onChange={event => chooseCategory(selectedCategory, event.target.value)}>
            <option value="category_union">Category union · non-additive across categories</option><option value="exclusive">Exclusive allocation · excludes shared space</option>
          </select>
        </>}
      </div>
      {aggregate && <section className="sa-building-comparison" aria-label="Building-wide metric comparison" data-metric={metric} data-component={component} data-category={selectedCategory || ''}>
        <h3>{aggregate.metric_name}</h3><p className="sa-building-result" data-value={aggregate.value ?? undefined}>
          <strong>{valueText(aggregate)}</strong><Badge record={aggregate} /><span>{aggregate.completeness} · {aggregate.included_floors.length}/{report.required_floors.length} floors</span>
        </p>
        {['C','D'].includes(metric) && <p className="sa-explanation">Classifications remain PROVISIONAL. Category unions overlap and must not be added together. Exclusive allocations and the shared / ambiguous bucket form a separate conserved partition. Unknown and mixed remain explicit. Highlighting shows source polygons, not clipped exclusive/shared boundaries. Access does not imply accessibility or walkability.</p>}
        {metric === 'G' && <p className="sa-explanation">Counts describe the mapped source and its evidence, not the completeness of a building footprint. Owner-source association remains unresolved.</p>}
        {rows.map(row => <div className="sa-building-row" key={row.floor} data-floor={row.floor} data-value={row.value ?? undefined}>
          <button type="button" aria-label={`Compare F${row.floor}: ${row.metric_name}`} aria-pressed={floor === row.floor} onClick={() => choose(row)}>
            <strong>F{row.floor}</strong><span>{valueText(row)}</span><Badge record={row} />
            <span className="sa-bar-track" aria-hidden="true"><span style={{ width: `${max && row.value !== null ? row.value / max * 100 : 0}%`, background: categoryColor(selectedCategory || '@coverage') }} /></span>
          </button>
          {row.excluded_floors.length > 0 && <p className="sa-explanation">{row.excluded_floors[0].reasons.join(' ')}</p>}
        </div>)}
        <details className="sa-building-provenance"><summary>Included floors, exclusions & provenance</summary>
          <p>Included: {aggregate.included_floors.map(f => `F${f}`).join(', ') || 'None'}.</p>
          {aggregate.excluded_floors.map(row => <p key={row.floor}>Excluded F{row.floor}: {row.reasons.join(' ')}</p>)}
          <p>{aggregate.methodology.quantity} · {aggregate.methodology.measurement_crs} · {aggregate.methodology.aggregation}</p>
          <p>{aggregate.methodology.accounting}</p><code className="sa-code">{aggregate.calculation_version}</code>
          <p>Calculation artifact SHA-256</p><code className="sa-code">{aggregate.artifact_sha256}</code>
          {aggregate.sources.map(source => <div key={source.floor}><p>F{source.floor} · {source.source_dataset} · Owner source: {source.owner_source_status}</p><code className="sa-code">{source.source_sha256}</code></div>)}
          <ul>{[...new Set([...aggregate.warnings, ...aggregate.data_quality_limitations])].map(text => <li key={text}>{text}</li>)}</ul>
        </details>
      </section>}
      <section className="sa-building-exports" aria-label="Analytical exports"><h3>Export analytical results</h3>
        <p className="sa-explanation">Export all building and F0–F7 records behind these views, including partial results, explicit nulls, provisional status, allocations and provenance. Values retain calculation precision; the display uses two decimals.</p>
        <div><button type="button" className="sa-action" disabled={busy} onClick={() => exportFile('csv')}>Download CSV</button><button type="button" className="sa-action" disabled={busy} onClick={() => exportFile('json')}>Download JSON</button></div>
        {busy && <p role="status">Finishing source verification before export…</p>}
        <p role="status" aria-live="polite">{exportStatus}</p>
      </section>
    </>}
  </details>;
}
