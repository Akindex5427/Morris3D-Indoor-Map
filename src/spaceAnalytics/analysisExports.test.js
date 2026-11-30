import { expect, it } from 'vitest';
import { aggregateBuildingAnalysis } from './buildingAnalysis';
import { EXPORT_FIELDS, serializeAnalysisCSV, serializeAnalysisJSON } from './analysisExports';
import { buildingFixture } from './__fixtures__/buildingAnalysisFixture';

// Independent CSV reader for cross-format assertions, including embedded quotes/newlines.
function readCSV(text) {
  const rows=[];let row=[],cell='',quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}
    else if(c===','&&!quoted){row.push(cell);cell='';}
    else if(c==='\r'&&!quoted&&text[i+1]==='\n'){row.push(cell);rows.push(row);row=[];cell='';i++;}
    else cell+=c;
  }
  return rows;
}
const report = () => aggregateBuildingAnalysis(buildingFixture());
it('serializes deterministically without timestamps or precision loss',()=>{
  const r=report();const json=serializeAnalysisJSON(r);expect(json).toBe(serializeAnalysisJSON(r));
  const rows=JSON.parse(json).records;expect(rows.find(r=>r.scope==='building'&&r.metric_id==='B').value).toBe(30);
  r.records.find(r=>r.scope==='building'&&r.metric_id==='B').value=1.2345678901234567;
  expect(JSON.parse(serializeAnalysisJSON(r)).records.find(r=>r.scope==='building'&&r.metric_id==='B').value).toBe(1.2345678901234567);
});
it('CSV and JSON agree for every numeric value, null, status and provenance field',()=>{
  const r=report(), json=JSON.parse(serializeAnalysisJSON(r)), [headers,...rows]=readCSV(serializeAnalysisCSV(r));
  expect(headers).toEqual(EXPORT_FIELDS);expect(rows).toHaveLength(json.records.length);
  for(const [i,row] of rows.entries())for(const [j,key] of headers.entries()){
    const value=json.records[i][key];
    if(key==='category'&&value==='@shared') expect(row[j]).toBe("'@shared");
    else expect(row[j]).toBe(value===null?'null':typeof value==='object'?JSON.stringify(value):String(value));
  }
});
it('preserves unavailable nulls, explanations, provisional categories and non-additivity',()=>{
  const rows=JSON.parse(serializeAnalysisJSON(report())).records;
  for(const row of rows.filter(r=>['A','E','F','F0_model'].includes(r.metric_id))){expect(row.value).toBeNull();expect(row.excluded_floors[0].reasons.length).toBeGreaterThan(0);}
  for(const row of rows.filter(r=>['C','D'].includes(r.metric_id)))expect(row.verification_status).toBe('PROVISIONAL');
  expect(rows.filter(r=>r.component==='category_union').every(r=>!r.additive_across_categories)).toBe(true);
});
it('exports included/excluded floors and per-contributor source versions for partial results',()=>{
  const f=buildingFixture();f.checks[1]={floor:1,state:'error',message:'Current source missing'};
  const row=JSON.parse(serializeAnalysisJSON(aggregateBuildingAnalysis(f))).records.find(r=>r.scope==='building'&&r.metric_id==='B');
  expect(row.value).toBe(10);expect(row.completeness).toBe('PARTIAL');expect(row.included_floors).toEqual([0]);
  expect(row.excluded_floors[0].floor).toBe(1);expect(row.contributions[0].source_sha256).toBe('1'.repeat(64));
  expect(row.provenance_references.length).toBeGreaterThan(0);expect(row.artifact_sha256).toBe('a'.repeat(64));
});
it('round-trips CSV commas, quotes and embedded newlines and protects spreadsheet formula text',()=>{
  const r=report();r.records[0].metric_name='A, "quoted"\nmeasurement';
  const [headers,...rows]=readCSV(serializeAnalysisCSV(r));expect(rows[0][headers.indexOf('metric_name')]).toBe(r.records[0].metric_name);
  r.records[0].metric_name='=1+1';expect(readCSV(serializeAnalysisCSV(r))[1][headers.indexOf('metric_name')]).toBe("'=1+1");
  expect(JSON.parse(serializeAnalysisJSON(r)).records[0].metric_name).toBe('=1+1');
});
it('rejects malformed numeric values and classification promotion at the export boundary',()=>{
  for(const mutate of [r=>r.records[0].value=Infinity,r=>r.records[0].value=5,
    r=>r.records.find(x=>x.metric_id==='C').verification_status='VERIFIED',r=>delete r.records[0].artifact_sha256]){
    const r=report();mutate(r);expect(()=>serializeAnalysisJSON(r)).toThrow();expect(()=>serializeAnalysisCSV(r)).toThrow();
  }
});
