import { BUILDING_ANALYSIS_VERSION } from './buildingAnalysis';

export const EXPORT_FIELDS = Object.freeze(['scope', 'floor', 'metric_id', 'metric_name', 'component', 'category', 'value', 'units',
  'calculation_status', 'verification_status', 'owner_authoritative', 'completeness', 'required_floors', 'included_floors', 'excluded_floors',
  'additive_across_floors', 'additive_across_categories', 'methodology', 'calculation_version', 'artifact_schema_version', 'artifact_sha256',
  'aggregation_version', 'sources', 'contributions', 'provenance_references', 'warnings', 'data_quality_limitations']);

function exportRecords(report) {
  if (report?.schema_version !== BUILDING_ANALYSIS_VERSION || !Array.isArray(report.records)) throw new Error('No validated analytical report to export.');
  return report.records.map(row => {
    if (row.value !== null && (typeof row.value !== 'number' || !Number.isFinite(row.value) || row.value < 0)) throw new Error('Invalid export measurement.');
    if (row.value !== null && row.calculation_status !== 'VERIFIED') throw new Error('Unverified numeric export.');
    if (['C','D'].includes(row.metric_id) && row.verification_status === 'VERIFIED') throw new Error('Classification authority cannot be promoted by an export.');
    return Object.fromEntries(EXPORT_FIELDS.map(field => {
      if (!(field in row)) throw new Error(`Missing export field: ${field}`);
      return [field, row[field]];
    }));
  });
}

export function serializeAnalysisJSON(report) {
  return JSON.stringify({ schema_version: BUILDING_ANALYSIS_VERSION, production_activation: false,
    required_floors: report.required_floors, artifact_sha256: report.artifact_sha256,
    calculation_version: report.calculation_version, records: exportRecords(report) }, null, 2) + '\n';
}

// RFC 4180 quoting. Null is the explicit token "null"; nested values are JSON cells.
// Prefix formula-like text for spreadsheet safety, without changing numeric values.
const csvCell = value => {
  let text = value === null ? 'null' : typeof value === 'object' ? JSON.stringify(value) : String(value);
  if (typeof value === 'string' && /^[=+@\-\t\r]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
};
export function serializeAnalysisCSV(report) {
  return [EXPORT_FIELDS.map(csvCell).join(','), ...exportRecords(report).map(row => EXPORT_FIELDS.map(field => csvCell(row[field])).join(','))].join('\r\n') + '\r\n';
}

export function downloadAnalysis(report, format) {
  if (!['csv', 'json'].includes(format)) throw new Error('Choose CSV or JSON.');
  const body = format === 'json' ? serializeAnalysisJSON(report) : serializeAnalysisCSV(report);
  const url = URL.createObjectURL(new Blob([body], { type: format === 'json' ? 'application/json;charset=utf-8' : 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url; link.download = `morris-building-analysis.${format}`;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
