import fs from 'node:fs';
import { beforeAll, expect, it } from 'vitest';
import { createSourceVerificationState } from './sourceVerificationState';
import { verifyBuildingSource } from './buildingSource';
import { aggregateBuildingAnalysis, buildingRecord } from './buildingAnalysis';
import { serializeAnalysisCSV, serializeAnalysisJSON } from './analysisExports';

const artifact = JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json', 'utf8'));
const floors = artifact.floors.map(row => row.floor);
const bytes = floor => fs.readFileSync('public' + artifact.floors[floor].provenance.source_dataset);
let verified;
beforeAll(async () => { verified = await Promise.all(artifact.floors.map(row => verifyBuildingSource(row, bytes(row.floor)))); });
function setup() {
  let checks = [];
  const store = createSourceVerificationState(next => { checks = next; });
  const initial = store.reset(floors);
  initial.forEach(request => store.settle(request, verified[request.floor]));
  const report = () => aggregateBuildingAnalysis({ floorResults: artifact.floors, manifest: artifact.manifest, checks, artifactSha256: 'authenticated-by-dashboard' });
  return { store, initial, report, coverage: () => buildingRecord(report(), 'B') };
}
function partial(h) {
  const b = h.coverage();
  expect(b.completeness).toBe('PARTIAL');
  expect(b.value).toBeCloseTo(30814.653632913716, 8);
  expect(b.included_floors).toEqual([0,1,2,3,4,5,7]);
  expect(b.excluded_floors.map(row => row.floor)).toEqual([6]);
  expect(h.report().records.filter(row => row.scope === 'floor' && row.metric_id === 'B' && row.floor !== 6).map(row => row.value))
    .toEqual(artifact.floors.filter(row => row.floor !== 6).map(row => row.metrics.B.value));
}
it('initial authenticated F0-F7 proofs yield complete coverage', () => {
  const h = setup(); expect(h.coverage().value).toBeCloseTo(35106.92340311711,8);
  expect(h.coverage().completeness).toBe('COMPLETE'); expect(h.coverage().included_floors).toEqual(floors);
});
it('pending F6 verification immediately excludes its earlier successful contribution', () => {
  const h=setup();h.store.begin(6);partial(h);
  expect(h.coverage().excluded_floors[0].reasons.join(' ')).toContain('pending');
});
it('late actual F6 checksum failure invalidates totals and both serializers', async () => {
  const h=setup(),request=h.store.begin(6);
  const error=await verifyBuildingSource(artifact.floors[6],Buffer.concat([bytes(6),Buffer.from(' ')])).catch(error=>error);
  expect(error.message).toMatch(/checksum mismatch/);
  h.store.settle(request,{state:'error',message:error.message});partial(h);
  const json=JSON.parse(serializeAnalysisJSON(h.report()));
  const b=json.records.find(row=>row.scope==='building'&&row.metric_id==='B');
  expect(b.included_floors).not.toContain(6);expect(b.excluded_floors[0].reasons.join(' ')).toContain(error.message);
  const csv=serializeAnalysisCSV(h.report());
  expect(csv).toContain('"30814.653632913716"');expect(csv).toContain('"PARTIAL"');expect(csv).toContain(error.message);
  expect(json.records.filter(row=>['A','E','F','F0_model'].includes(row.metric_id)).every(row=>row.value===null)).toBe(true);
  expect(json.records.filter(row=>['C','D'].includes(row.metric_id) && row.value!==null).every(row=>row.verification_status==='PROVISIONAL')).toBe(true);
  expect(json.records.filter(row=>row.scope==='floor' && row.floor===6 && ['C','D'].includes(row.metric_id)).every(row=>row.value===null && row.verification_status==='UNAVAILABLE')).toBe(true);
});
it('failed source remains excluded after leaving it and recovers only after a fresh successful proof', async () => {
  const h=setup(),bad=h.store.begin(6);h.store.settle(bad,{state:'error',message:'F6 checksum mismatch'});h.store.cancel(bad);partial(h);
  const other=h.store.begin(7);h.store.settle(other,verified[7]);partial(h);
  const recovery=h.store.begin(6);partial(h);
  h.store.settle(recovery,await verifyBuildingSource(artifact.floors[6],bytes(6)));
  expect(h.coverage().completeness).toBe('COMPLETE');expect(h.coverage().value).toBeCloseTo(35106.92340311711,8);
});
it('all pending or unavailable proofs yield explicit null, never fabricated zero', () => {
  const h=setup(),requests=h.store.reset(floors);
  expect(h.coverage().value).toBeNull();expect(h.coverage().completeness).toBe('UNAVAILABLE');
  requests.forEach(request=>h.store.settle(request,{state:'error',message:'Source unavailable'}));
  expect(h.coverage().value).toBeNull();expect(h.coverage().excluded_floors).toHaveLength(8);
});
it('a delayed initial building verification cannot overwrite a newer selected-floor failure', () => {
  const h=setup(),request=h.store.begin(6);h.store.settle(request,{state:'error',message:'new mismatch'});
  expect(h.store.settle(h.initial[6],verified[6])).toBe(false);partial(h);
});
it('superseded success and failure responses cannot replace a newer proof', () => {
  const h=setup(),old=h.store.begin(6),latest=h.store.begin(6);
  expect(h.store.settle(old,verified[6])).toBe(false);partial(h);
  h.store.settle(latest,verified[6]);
  expect(h.store.settle(old,{state:'error',message:'old failure'})).toBe(false);
  expect(h.coverage().completeness).toBe('COMPLETE');
});
it('rapid floor changes cancel a pending proof without restoring its old success or accepting late completion', async () => {
  const h=setup(),pending=h.store.begin(6);let release;
  const delayed=new Promise(resolve=>{release=resolve;}).then(row=>h.store.settle(pending,row));
  h.store.cancel(pending);const next=h.store.begin(7);h.store.settle(next,verified[7]);
  release(verified[6]);expect(await delayed).toBe(false);partial(h);
  expect(h.coverage().excluded_floors[0].reasons.join(' ')).toContain('interrupted');
});
it('retry invalidates all old request generations; completed unrelated proofs survive ordinary cleanup', () => {
  const h=setup();h.initial.forEach(request=>h.store.cancel(request));expect(h.coverage().completeness).toBe('COMPLETE');
  const old=h.store.begin(6),fresh=h.store.reset(floors);
  expect(h.store.settle(old,verified[6])).toBe(false);expect(h.coverage().value).toBeNull();
  fresh.forEach(request=>h.store.settle(request,verified[request.floor]));expect(h.coverage().completeness).toBe('COMPLETE');
});
