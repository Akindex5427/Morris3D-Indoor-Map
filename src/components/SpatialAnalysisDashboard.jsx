import React, { useEffect, useRef, useState } from 'react';
import { categoryLabel, categoryPartition, formatArea, selectionFeatureIds } from '../spaceAnalytics/dashboardData';
import { categoryColor } from '../spaceAnalytics/analyticalStyles';
import { ANALYTICAL_MODES, modeLegend, verificationCategory, VERIFICATION_LABELS } from '../spaceAnalytics/dashboardModes';
import './SpatialAnalysisDashboard.css';
import BuildingAnalysisPanel from './BuildingAnalysisPanel';

const colorFor = categoryColor;
const selectionMatches = (selection, kind, dimension, category) => selection?.kind === kind && selection.dimension === dimension && selection.category === category;
export function StatusBadge({ status, children }) {
  return <span className={`sa-badge sa-badge-${String(status).toLowerCase()}`}>{children || status}</span>;
}

export function CategoryCharts({ metric, dimension, selection, onSelect }) {
  if (!metric?.categories?.length || ['INVALID', 'UNAVAILABLE'].includes(metric.status)) return <div className="sa-empty"><h3>No category breakdown available</h3><p>{metric?.reasons?.join(' ') || 'No classified source geometry is available.'}</p></div>;
  const max = Math.max(0, ...metric.categories.map(row => row.area_m2));
  const partition = categoryPartition(metric);
  let offset = 0;
  return <>
    <div className="sa-section-heading"><h3>Category coverage</h3><StatusBadge status={metric.status} /></div>
    <p className="sa-explanation">Each category is dissolved internally. Categories overlap; these bars must not be added. Unknown and mixed classifications remain separate.</p>
    <div className="sa-bars" aria-label={`${dimension} category coverage`}>
      {metric.categories.map((category, index) => <button type="button" className="sa-bar-row" data-category={category.category} key={category.category}
        aria-pressed={selectionMatches(selection, 'category', dimension, category.category)}
        onClick={() => onSelect({ kind: 'category', dimension, category: category.category })}>
        <span className="sa-bar-label"><span>{categoryLabel(category.category)}</span><strong>{formatArea(category.area_m2)} <small>m²</small></strong></span>
        <span className="sa-bar-track" aria-hidden="true"><span style={{ width: `${max > 0 ? category.area_m2 / max * 100 : 0}%`, background: colorFor(category.category, index) }} /></span>
        <span className="sa-bar-meta">{category.feature_ids.length} source features · {category.owner_authoritative ? 'Owner authoritative' : 'Provisional classification'}</span>
      </button>)}
    </div>
    <p className="sa-caption">Bar scale: relative to the largest category, not a percentage of gross floor area.</p>
    <div className="sa-section-heading"><h3>Exclusive + shared allocation</h3></div>
    <p className="sa-explanation">This partition counts each part of mapped semantic coverage once. Candidate floor footprints are excluded. Shared space is held in an ambiguous bucket.</p>
    {partition.length ? <>
      <div className="sa-donut-wrap">
        <svg viewBox="0 0 160 160" className="sa-donut" role="img" aria-label="Exclusive category and shared coverage. Select the labeled buttons below to highlight source polygons.">
          <title>Exclusive and shared areas in square metres</title>
          <circle cx="80" cy="80" r="62" fill="none" stroke="var(--border-subtle)" strokeWidth="18" />
          {partition.map((part, index) => {
            const fraction = part.area / metric.union_area_m2, start = offset;
            offset += fraction;
            return <circle key={part.key} data-category={part.key} cx="80" cy="80" r="62" fill="none" stroke={colorFor(part.key, index)} strokeWidth="18" pathLength="100"
              onClick={() => onSelect(part.key === '@shared' ? { kind: 'shared', dimension } : { kind: 'category', dimension, category: part.key })}
              style={{ cursor: 'pointer' }} strokeDasharray={`${fraction * 100} ${100 - fraction * 100}`} strokeDashoffset={-start * 100} transform="rotate(-90 80 80)">
              <title>{`${part.label}: ${formatArea(part.area)} m². Highlight contributing source polygons.`}</title>
            </circle>;
          })}
        </svg>
        <div className="sa-donut-center"><strong>{formatArea(metric.union_area_m2)}</strong><span>m² semantic coverage</span></div>
      </div>
      <div className="sa-partition-legend" aria-label="Select an allocation segment">
        {partition.map((part, index) => <button type="button" key={part.key} data-category={part.key}
          aria-pressed={part.key === '@shared' ? selection?.kind === 'shared' && selection.dimension === dimension : selectionMatches(selection, 'category', dimension, part.key)}
          onClick={() => onSelect(part.key === '@shared' ? { kind: 'shared', dimension } : { kind: 'category', dimension, category: part.key })}>
          <i aria-hidden="true" style={{ background: colorFor(part.key, index) }} /><span>{part.label}</span><strong>{formatArea(part.area)} m²</strong>
        </button>)}
      </div>
    </> : <p className="sa-empty">No positive, conserved allocation is available for a donut chart.</p>}
  </>;
}

export function FloorComparison({ rows, floor, onFloorChange, onRetry }) {
  const max = Math.max(0, ...rows.filter(row => row.state === 'ready').map(row => row.value));
  return <section className="sa-comparison" aria-label="Mapped Polygon Coverage (m²) by floor">
    <h3>Mapped Polygon Coverage (m²)</h3>
    <p className="sa-explanation">Stage 2 metric B · technically VERIFIED. Compare dissolved mapped polygons, not gross floor area. Bar lengths share one scale; no combined total or percentage is implied.</p>
    {rows.map(row => <div key={row.floor} className="sa-comparison-row" data-floor={row.floor} data-value={row.state === 'ready' ? row.value : undefined}>
      <button type="button" aria-pressed={floor === row.floor} onClick={() => onFloorChange(row.floor)} aria-label={`Analyze F${row.floor}`}>
        <strong>F{row.floor}</strong><span>{row.state === 'ready' ? `${formatArea(row.value)} m²` : row.state === 'loading' ? 'Loading data…' : row.state === 'error' ? 'Load failed' : 'Unavailable'}</span>
        <StatusBadge status={row.state === 'ready' ? row.status : row.state === 'loading' ? 'PENDING' : row.state === 'error' ? 'ERROR' : 'UNAVAILABLE'} />
        <span className="sa-bar-track" aria-hidden="true"><span style={{ width: `${row.state === 'ready' && max > 0 ? row.value / max * 100 : 0}%`, background: colorFor('@coverage') }} /></span>
      </button>
      {row.message && <p className="sa-explanation" role={row.state === 'error' ? 'alert' : 'status'}>{row.message}</p>}
    </div>)}
    {rows.some(row => row.state === 'error') && <button type="button" className="sa-action" onClick={onRetry}>Retry loading data</button>}
    <p className="sa-caption">Source bytes are checked against their current SHA-256 before a value is shown. Function and access classifications remain PROVISIONAL.</p>
  </section>;
}

export function AnalyticalMapModes({ analysis, bound }) {
  const mode = analysis.mode || 'standard';
  const legend = modeLegend(bound, mode);
  return <section className="sa-map-modes">
    <fieldset><legend>Analytical map mode</legend><div className="sa-mode-options">{ANALYTICAL_MODES.map(([key, label]) => <label key={key}>
      <input type="radio" name="sa-map-mode" value={key} checked={mode === key} onChange={() => analysis.setMode(key)} />{label}
    </label>)}</div></fieldset>
    {mode === 'physical' ? <div className="sa-mode-unavailable" role="status"><h3>Physical obstruction <StatusBadge status="UNAVAILABLE" /></h3>
      <p className="sa-explanation">Measurements and classifications are unavailable. No obstruction polygons are displayed. Access restrictions, uncovered areas and unknown classifications cannot establish physical obstructions.</p>
      <p className="sa-explanation">{bound.result.metrics.E.reasons.join(' ')}</p></div>
      : mode !== 'standard' && <div className="sa-map-legend" aria-label={`${ANALYTICAL_MODES.find(([key]) => key === mode)[1]} map legend`}>
        <h3>{mode === 'verification' ? 'Owner-verification evidence' : `${categoryLabel(mode === 'functional' ? 'function' : mode)} classifications`} {mode !== 'verification' && <StatusBadge status="PROVISIONAL" />}</h3>
        <p className="sa-explanation">{mode === 'verification'
          ? 'Explicit assertion references and source binding only. Historical owner meanings remain separate. VERIFIED geometric measurements do not verify classifications. Counts describe evidence across all five classification dimensions.'
          : 'Colors match the charts. Source polygons may overlap; drawing order does not allocate shared space. Unknown and mixed classifications remain explicit. Candidate floor footprints are excluded.'}</p>
        <ul>{legend.map(group => <li key={group.key} data-category={group.key}><i aria-hidden="true" style={{ background: colorFor(group.key) }} /><span>{group.label}</span><strong>{group.feature_ids.length}</strong></li>)}</ul>
        {mode !== 'verification' && <p className="sa-caption">Shared / ambiguous is a separate chart allocation. Selecting it highlights contributing source polygons in amber, not a clipped shared boundary. Counts are not additive.</p>}
      </div>}
  </section>;
}

export function CompactSummary({ analysis, floor }) {
  const result = analysis.status === 'ready' ? analysis.bound.result : null;
  const selection = analysis.selection;
  const selectedLabel = selection?.kind === 'category' ? `${categoryLabel(selection.dimension)} · ${categoryLabel(selection.category)}`
    : selection?.kind === 'shared' ? `${categoryLabel(selection.dimension)} · Shared / ambiguous contributors`
      : selection?.kind === 'feature' ? analysis.bound?.byId.get(selection.id)?.row.original_name || 'Unnamed source feature'
        : selection?.kind === 'coverage' ? 'Mapped coverage' : null;
  return <section className="sa-compact-summary" aria-label="Compact analytical summary" aria-live="polite">
    <strong>{Number.isInteger(floor) ? `F${floor}` : 'Choose a floor'} · {ANALYTICAL_MODES.find(([key]) => key === (analysis.mode || 'standard'))?.[1]}</strong>
    {result ? <><span>Mapped Polygon Coverage</span><strong className="sa-summary-area">{formatArea(result.metrics.B.value)} m²</strong><StatusBadge status={result.metrics.B.status}>Technically {result.metrics.B.status.toLowerCase()}</StatusBadge>
      <p>Function / access: PROVISIONAL · {result.quality.verified_classification_features} fully owner-verified features.</p>
      {selectedLabel && <p className="sa-summary-selection">Selected: {selectedLabel}</p>}
      <p>Gross floor area, physical obstruction and net usable area: UNAVAILABLE.</p>
      <p>Owner source link: {result.provenance.owner_source_status}{result.quality.geometry_invalid_count ? ` · ${result.quality.geometry_invalid_count} invalid geometries` : ''} · {result.quality.unresolved_stage1_records} unresolved records.</p>
      {(analysis.selection || analysis.mode !== 'standard') && <button type="button" className="sa-action" onClick={() => analysis.select(null)}>Clear analytical view</button>}
    </> : <p>{analysis.message || (analysis.status === 'loading' ? 'Loading analysis data…' : 'Select one floor for analysis.')}</p>}
  </section>;
}

function FeatureDetails({ entry, provenance }) {
  if (!entry) return null;
  const row = entry.row;
  return <section className="sa-feature-detail" aria-label="Selected analytical feature" aria-live="polite">
    <span className="sa-eyebrow">Selected source feature</span><h3>{row.original_name || 'Unnamed feature'}</h3>
    <div className="sa-feature-measure"><strong>{formatArea(row.measurement.value)} <small>m²</small></strong><StatusBadge status={row.measurement.status} /></div>
    <dl className="sa-facts">{[['functional', 'Function'], ['access', 'Access']].map(([dimension, label]) => <div key={dimension}><dt>{label}</dt><dd>{categoryLabel(row.classification[dimension])} · {categoryLabel(row.dimensions[dimension].verification_status)}</dd></div>)}</dl>
    <p className="sa-evidence-state">Owner evidence: {VERIFICATION_LABELS[verificationCategory(row, provenance)]}</p>
    <details className="sa-owner-evidence"><summary>Owner evidence by dimension</summary>{Object.entries(row.dimensions).map(([key, claim]) => <p key={key}><strong>{categoryLabel(key)}</strong>: {claim.verification_status}<span className="sa-code">{claim.assertion_ids.join(' · ') || 'No scoped assertion references'}</span></p>)}
      {row.historical_evidence && <p className="sa-code">Historical evidence: {row.historical_evidence.evidence_path} · {row.historical_evidence.evidence_sha256} · {row.historical_evidence.authority}</p>}
    </details>
    {row.historical_evidence?.reconciliation_status === 'owner_verified_matched' && <p className="sa-explanation">Historical owner meaning retained separately; reconstructed decisions are not promoted.</p>}
    <details><summary>Feature identity and evidence</summary><p>{row.identifiers.map(id => `${id.field}: ${id.value}`).join(' · ')}</p><p className="sa-code">{row.catalog_key}</p><p>Geometry SHA-256</p><code className="sa-code">{row.geometry_fingerprint}</code><p>Classification assertion references</p><p className="sa-code">{[...new Set(['functional', 'access'].flatMap(key => row.dimensions[key].assertion_ids))].join(' · ') || 'No scoped assertions for function or access.'}</p><p className="sa-explanation">{row.measurement.reasons.join(' ') || row.measurement.warnings.join(' ')}</p></details>
  </section>;
}

function Provenance({ result }) {
  return <section className="sa-provenance">
    <div className="sa-section-heading"><h3>Source & measurement</h3><StatusBadge status="VERIFIED">Version matched</StatusBadge></div>
    <dl className="sa-facts">
      <div><dt>Source</dt><dd>{result.provenance.source_dataset.slice(1)}</dd></div>
      <div><dt>Quantity</dt><dd>{result.method.quantity}</dd></div>
      <div><dt>Measurement CRS</dt><dd>{result.method.measurement_crs} · WGS84 / UTM 16N</dd></div>
      <div><dt>Units / display</dt><dd>Square metres · two decimals (not survey accuracy)</dd></div>
      <div><dt>Owner source link</dt><dd>{result.provenance.owner_source_status}</dd></div>
    </dl>
    <p className="sa-explanation">{result.method.warning}</p>
    <details><summary>Checksums & calculation version</summary><p>Current source SHA-256</p><code className="sa-code">{result.provenance.source_sha256}</code>
      <p>Calculation version</p><code className="sa-code">{result.provenance.calculation_version}</code>
      <p>Owner register SHA-256</p><code className="sa-code">{result.provenance.register_sha256}</code>
      {result.provenance.owner_expected_source_sha256 && <><p>Owner's expected source SHA-256 (unresolved)</p><code className="sa-code">{result.provenance.owner_expected_source_sha256}</code></>}
    </details>
    <details><summary>Status definitions & limitations</summary><dl className="sa-facts">{Object.entries(result.status_definitions).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>{result.limitations.map(text => <p className="sa-explanation" key={text}>{text}</p>)}</details>
  </section>;
}

export default function SpatialAnalysisDashboard({ analysis, floor, onFloorChange, onClose, compact = false }) {
  const [tab, setTab] = useState('functional');
  const [collapsed, setCollapsed] = useState(false);
  const [width, setWidth] = useState(390);
  const [height, setHeight] = useState(430);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const heading = useRef(null), drag = useRef(null), featureDetails = useRef(null);
  useEffect(() => { heading.current?.focus(); }, []);
  useEffect(() => { setPage(0); setQuery(''); }, [floor]);
  const ready = analysis.status === 'ready', bound = ready ? analysis.bound : null, result = bound?.result;
  const selectedIds = analysis.mode === 'physical' ? [] : selectionFeatureIds(bound, analysis.selection);
  const selectedEntry = analysis.selection?.kind === 'feature' ? bound?.byId.get(analysis.selection.id) : null;
  useEffect(() => { if (selectedEntry && !collapsed) featureDetails.current?.scrollIntoView({ block: 'nearest' }); }, [selectedEntry, collapsed]);
  const matches = bound ? [...bound.byId.values()].filter(({ row }) => `${row.original_name || ''} ${row.identifiers.map(id => id.value).join(' ')}`.toLowerCase().includes(query.toLowerCase())) : [];
  const resize = value => compact ? setHeight(Math.max(240, Math.min(650, value))) : setWidth(Math.max(300, Math.min(560, value)));
  const close = () => { onClose(); requestAnimationFrame(() => document.getElementById('spatial-analysis-launch')?.focus()); };
  return <aside id="spatial-analysis-panel" aria-labelledby="sa-title" className={`sa-panel${compact ? ' sa-compact' : ''}${collapsed ? ' sa-collapsed' : ''}`}
    style={{ '--sa-width': `${width}px`, '--sa-height': `${height}px` }}
    onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); } }}>
    <header className="sa-header"><div><span className="sa-eyebrow">Morris Library · local preview</span><h2 id="sa-title" tabIndex={-1} ref={heading}>Spatial Analysis</h2></div>
      <div className="sa-header-actions"><button type="button" aria-label={collapsed ? 'Expand Spatial Analysis' : 'Collapse Spatial Analysis'} aria-expanded={!collapsed} onClick={() => setCollapsed(value => !value)}>{collapsed ? '+' : '−'}</button><button type="button" aria-label="Close Spatial Analysis" onClick={close}>×</button></div>
    </header>
    {collapsed && <CompactSummary analysis={analysis} floor={floor} />}
    {!collapsed && <>
      <div className="sa-floor-row"><label htmlFor="sa-floor">Analyzing</label><select id="sa-floor" value={Number.isInteger(floor) ? floor : ''} onChange={event => onFloorChange(Number(event.target.value))}>
        <option value="" disabled>Select one floor</option>{Array.from({ length: 8 }, (_, index) => <option key={index} value={index}>F{index}{index === 0 ? ' · Basement' : ''}</option>)}</select><span>Current source</span></div>
      <div className="sa-scroll" aria-busy={analysis.status === 'loading'}>
        {analysis.status === 'loading' && <div className="sa-empty" role="status"><span className="sa-loader" aria-hidden="true" /><h3>Loading analysis data</h3><p>Loading the existing analytical artifact and floor source, then checking source identity and map geometry.</p></div>}
        {analysis.status === 'choose-floor' && <div className="sa-empty"><h3>Choose a floor to analyze</h3><p>Select F0–F7 for floor details and map highlighting.</p><p>{analysis.building ? 'Review verified mapped coverage and provisional classifications in the building-wide comparisons below.' : 'Combined-floor totals are not established until the analytical artifact and floor sources are verified.'}</p></div>}
        {analysis.status === 'error' && <div className="sa-empty" role="alert"><h3>{analysis.errorKind === 'loading' ? 'Analysis data could not be loaded' : 'Source integrity check failed'}</h3><p>{analysis.message}</p><button type="button" className="sa-action" onClick={analysis.retry}>Retry loading data</button></div>}
        {analysis.comparison?.length > 0 && <details className="sa-comparison-details"><summary>Compare F0–F7</summary><FloorComparison rows={analysis.comparison} floor={floor} onFloorChange={onFloorChange} onRetry={analysis.retry} /></details>}
        <BuildingAnalysisPanel analysis={analysis} floor={floor} onFloorChange={onFloorChange} />
        {ready && <>
          <p className="sa-data-state" role="status">Data loaded; floor analysis calculated.</p>
          <button type="button" className="sa-coverage" aria-pressed={analysis.selection?.kind === 'coverage'} onClick={() => analysis.select({ kind: 'coverage' })}>
            <span className="sa-coverage-top"><span>Mapped Polygon Coverage</span><StatusBadge status={result.metrics.B.status}>Technically {result.metrics.B.status.toLowerCase()}</StatusBadge></span>
            <strong>{formatArea(result.metrics.B.value)} <small>m²</small></strong><span className="sa-coverage-note">Dissolved source polygons · select to highlight</span>
          </button>
          <div className="sa-quality-strip"><span><strong>{result.quality.geometry_valid_count}/{result.quality.source_feature_count}</strong> valid geometries</span><span><strong>{result.quality.verified_classification_features}</strong> fully owner-verified features</span></div>
          <details className="sa-unavailable"><summary>Other area metrics · evidence required</summary>
            <div className="sa-metric-grid">{[['A', 'Gross floor area'], ['E', 'Physical obstruction area'], ['F', 'Net usable / walkable area'], ...(floor === 0 ? [['F0_model', 'F0 model-uncovered area']] : [])].map(([key, label]) => <details key={key} className="sa-metric"><summary><span>{label}</span><StatusBadge status={result.metrics[key].status} /></summary><p>{result.metrics[key].reasons.join(' ')}</p>{result.metrics[key].warnings?.map(text => <p key={text}>{text}</p>)}</details>)}</div>
          </details>
          <AnalyticalMapModes analysis={analysis} bound={bound} />
          <div className="sa-tabs" role="tablist" aria-label="Spatial analysis views">{[['functional', 'Function'], ['access', 'Access'], ['quality', 'Quality'], ['source', 'Source']].map(([key, label], index, tabs) => <button key={key} type="button" role="tab" id={`sa-tab-${key}`} aria-selected={tab === key} aria-controls={`sa-content-${key}`} tabIndex={tab === key ? 0 : -1}
            onClick={() => setTab(key)} onKeyDown={event => {
              const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
              if (next !== null) { event.preventDefault(); event.stopPropagation(); setTab(tabs[next][0]); document.getElementById(`sa-tab-${tabs[next][0]}`)?.focus(); }
            }}>{label}</button>)}</div>
          {['functional', 'access', 'quality', 'source'].map(key => <div key={key} role="tabpanel" id={`sa-content-${key}`} aria-labelledby={`sa-tab-${key}`} hidden={tab !== key} tabIndex={0}>
            {tab === key && <>
            {['functional', 'access'].includes(tab) && <CategoryCharts metric={result.metrics[tab === 'access' ? 'D' : 'C']} dimension={tab} selection={analysis.selection} onSelect={analysis.select} />}
            {tab === 'source' && <Provenance result={result} />}
            {tab === 'quality' && <section><h3>Evidence before interpretation</h3><dl className="sa-facts">
              <div><dt>Invalid geometries</dt><dd>{result.quality.geometry_invalid_count}</dd></div><div><dt>Positive overlap pairs</dt><dd>{result.quality.positive_overlap_pairs} · geometric relationships only</dd></div>
              <div><dt>Unresolved inherited issues</dt><dd>{result.quality.unresolved_stage1_records}</dd></div><div><dt>Operation failures</dt><dd>{result.quality.operation_errors}</dd></div>
              <div><dt>Historical F0 owner meanings</dt><dd>{result.quality.historical_owner_meaning_matches} retained separately</dd></div></dl>
              <p className="sa-explanation">Technically verified geometry does not establish owner-authoritative classifications, a complete floor footprint, physical access or wheelchair accessibility.</p>
              <details><summary>Review floor issues</summary><ul className="sa-issues">{result.issues.map((issue, index) => <li key={issue.issue_id || index}>{issue.message || issue.reason}{issue.stage2_review && <small>{issue.stage2_review.disposition}: {issue.stage2_review.reason}</small>}</li>)}</ul></details>
            </section>}
            </>}
          </div>)}
          <div ref={featureDetails}><FeatureDetails entry={selectedEntry} provenance={result.provenance} /></div>
          <details className="sa-feature-list"><summary>Inspect mapped features ({result.features.length})</summary><label htmlFor="sa-feature-search">Find a feature by name or source identifier</label>
            <input id="sa-feature-search" type="search" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} placeholder="Search this floor…" />
            <div className="sa-feature-options">{matches.slice(page * 20, page * 20 + 20).map(({ row }) => <button type="button" key={row.feature_id} aria-pressed={analysis.selection?.id === row.feature_id} onClick={() => analysis.select({ kind: 'feature', id: row.feature_id })}><span>{row.original_name || 'Unnamed feature'}<small>{row.identifiers.map(id => `${id.field} ${id.value}`).join(' · ')}</small></span><strong>{formatArea(row.measurement.value)} m²</strong></button>)}</div>
            {!matches.length && <p role="status">No matching source features.</p>}
            {matches.length > 20 && <div className="sa-pagination"><button type="button" disabled={page === 0} onClick={() => setPage(value => value - 1)}>Previous</button><span>Page {page + 1} of {Math.ceil(matches.length / 20)}</span><button type="button" disabled={(page + 1) * 20 >= matches.length} onClick={() => setPage(value => value + 1)}>Next</button></div>}
          </details>
        </>}
      </div>
      {ready && <footer className="sa-selection-status"><span role="status">{selectedIds.length ? `${selectedIds.length} source polygons highlighted` : 'Select a chart or a map feature to explore'}</span>
        {(selectedIds.length > 0 || (analysis.mode && analysis.mode !== 'standard')) && <button type="button" onClick={() => analysis.select(null)}>Clear highlight</button>}
        {analysis.mode === 'physical' && <small>Physical obstruction is UNAVAILABLE; no analytical polygons are displayed.</small>}
        {analysis.selection?.kind === 'shared' && <small>Highlight shows contributing source polygons, not an exact shared boundary.</small>}
        {analysis.selection?.kind === 'category' && <small>Source category polygons are highlighted; exclusive areas omit shared regions.</small>}
      </footer>}
      <div className="sa-resize" role="separator" tabIndex={0} aria-label="Resize Spatial Analysis" aria-orientation={compact ? 'horizontal' : 'vertical'} aria-valuemin={compact ? 240 : 300} aria-valuemax={compact ? 650 : 560} aria-valuenow={compact ? height : width}
        onPointerDown={event => { if (event.button !== 0) return; event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); drag.current = { x: event.clientX, y: event.clientY, value: compact ? height : width }; }}
        onPointerMove={event => { if (drag.current) resize(drag.current.value + (compact ? drag.current.y - event.clientY : event.clientX - drag.current.x)); }}
        onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
        onKeyDown={event => { const delta = ['ArrowRight', 'ArrowUp'].includes(event.key) ? 20 : ['ArrowLeft', 'ArrowDown'].includes(event.key) ? -20 : 0; if (delta) { event.preventDefault(); event.stopPropagation(); resize((compact ? height : width) + delta); } }}><span aria-hidden="true" /></div>
    </>}
  </aside>;
}
