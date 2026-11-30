import fs from 'node:fs';
import { expect, it } from 'vitest';
import { aggregateBuildingAnalysis, buildingRecord } from './buildingAnalysis';
import { verifyBuildingSource } from './buildingSource';
import { buildingFixture } from './__fixtures__/buildingAnalysisFixture';
const build = input => aggregateBuildingAnalysis(input || buildingFixture());
const b = report => buildingRecord(report,'B');

it('sums independent 10 and 20 m² footprints on separate levels even with overlapping XY',()=>{
  const report=build(); expect(b(report).value).toBe(30); expect(b(report).included_floors).toEqual([0,1]);
  expect(b(report).completeness).toBe('COMPLETE'); expect(b(report).verification_status).toBe('VERIFIED');
  expect(b(report).contributions.map(row=>[row.floor,row.value])).toEqual([[0,10],[1,20]]);
  expect(b(report).owner_authoritative).toBe(false);
});
it('returns a disclosed partial result when a required floor is missing',()=>{
  const fixture=buildingFixture(); fixture.floorResults.pop(); const result=b(build(fixture));
  expect(result.value).toBe(10); expect(result.completeness).toBe('PARTIAL'); expect(result.included_floors).toEqual([0]);
  expect(result.excluded_floors).toEqual([{floor:1,reasons:['Floor analytical result is missing.']}]);
});
it('keeps every value null when all source checks fail, instead of summing to zero',()=>{
  const fixture=buildingFixture(); fixture.checks=[]; const report=build(fixture);
  expect(report.records.every(row=>row.value===null)).toBe(true); expect(b(report).completeness).toBe('UNAVAILABLE');
});
it('excludes duplicate floor results without choosing an arbitrary copy or double counting',()=>{
  const fixture=buildingFixture(); fixture.floorResults.push(structuredClone(fixture.floorResults[0]));
  expect(b(build(fixture)).value).toBe(20); expect(b(build(fixture)).excluded_floors[0].reasons.join(' ')).toMatch(/Duplicate floor/);
});
it('rejects duplicated required floor identities',()=>{
  expect(()=>build({...buildingFixture(),requiredFloors:[0,0,1]})).toThrow('unique');
});
it('excludes a duplicated proof or source manifest identity',()=>{
  for(const key of ['checks','sources']) { const fixture=buildingFixture(); const rows=key==='sources'?fixture.manifest.sources:fixture.checks;
    rows.push({...rows[0]}); expect(b(build(fixture)).value).toBe(20); }
});
it('rejects incompatible units on either the result or its metric',()=>{
  for(const field of ['method','metric']) {const fixture=buildingFixture();
    (field==='method'?fixture.floorResults[0].method:fixture.floorResults[0].metrics.B).units='ft2';
    const result=b(build(fixture)); expect(result.value).toBe(20); expect(result.excluded_floors[0].reasons.join(' ')).toMatch(/units/); }
});
it('rejects incompatible methods instead of aggregating unlike areas',()=>{
  for(const field of ['method','metric']) {const fixture=buildingFixture();
    if(field==='method')fixture.floorResults[0].method.measurement_crs='geodesic'; else fixture.floorResults[0].metrics.B.methodology='different/v1';
    expect(b(build(fixture)).value).toBe(20); }
});
it('excludes a checksum, dataset or calculation-version mismatch at each provenance boundary',()=>{
  const mutations=[f=>f.checks[0].sourceSha256='stale', f=>f.checks[0].sourceDataset='/wrong.geojson',
    f=>f.floorResults[0].provenance.calculation_version='stale', f=>f.floorResults[0].metrics.B.source_version='stale',
    f=>f.floorResults[0].metrics.B.reproducible_version='stale', f=>f.floorResults[0].metrics.B.floor=1,
    f=>f.checks[0].geometryVerified=false];
  for(const mutate of mutations){const fixture=buildingFixture();mutate(fixture);expect(b(build(fixture)).value).toBe(20);}
});
it('rejects duplicate or unknown source memberships rather than inflating coverage',()=>{
  for(const id of ['0:study','missing']) {const fixture=buildingFixture();fixture.floorResults[0].metrics.B.feature_ids.push(id);
    expect(b(build(fixture)).value).toBe(20);}
});
it('withholds null, NaN, negative and unavailable coverage measurements',()=>{
  for(const value of [null,NaN,-1,Infinity]){const fixture=buildingFixture();fixture.floorResults[0].metrics.B.value=value;expect(b(build(fixture)).value).toBe(20);}
  const fixture=buildingFixture(); fixture.floorResults[0].metrics.B.calculation_status='INVALID'; expect(b(build(fixture)).value).toBe(20);
});
it('keeps gross, obstruction, net usable and F0 uncovered unavailable even if supplied numeric values',()=>{
  const fixture=buildingFixture();for(const floor of fixture.floorResults)for(const key of ['A','E','F','F0_model'])floor.metrics[key].value=2389.946;
  const report=build(fixture); for(const key of ['A','E','F','F0_model']){expect(buildingRecord(report,key).value).toBeNull();expect(buildingRecord(report,key).verification_status).toBe('UNAVAILABLE');}
});
it('preserves non-additive category unions and independently established exclusive/shared arithmetic',()=>{
  const report=build(); for(const [key,category] of [['C','study'],['D','public']]) {
    expect(buildingRecord(report,key,'collection').value).toBeNull();
    expect(buildingRecord(report,key,'category_union',category).value).toBe(9);
    expect(buildingRecord(report,key,'category_union',category).additive_across_categories).toBe(false);
    expect(buildingRecord(report,key,'exclusive',category).value).toBe(7);
    expect(buildingRecord(report,key,'shared','@shared').value).toBe(2);
    expect(buildingRecord(report,key,'semantic_union').value).toBe(14);
    expect(buildingRecord(report,key,'semantic_union').verification_status).toBe('PROVISIONAL');
  }
});
it('keeps unknown and mixed distinct, and uses zero only for a proven absent category',()=>{
  const report=build(); expect(buildingRecord(report,'C','category_union','unknown').value).toBe(3);
  expect(buildingRecord(report,'C','category_union','mixed').value).toBe(4);
  const absence=report.records.find(r=>r.floor===1&&r.metric_id==='C'&&r.category==='unknown'&&r.component==='category_union');
  expect(absence.value).toBe(0);expect(absence.warnings.join(' ')).toContain('Proven zero');
  expect(buildingRecord(report,'C','category_union','unknown').completeness).toBe('COMPLETE');
});
it('rejects non-conserved shared allocations and unapproved category precedence',()=>{
  for(const mutation of [m=>m.exclusive_allocation.ambiguous_shared_area_m2=2,m=>m.exclusive_allocation.precedence_applied=true,
    m=>m.categories[0].exclusive_area_m2=99,m=>m.categories[0].source_version='stale']){
    const fixture=buildingFixture();mutation(fixture.floorResults[0].metrics.C);
    expect(buildingRecord(build(fixture),'C','semantic_union').value).toBe(8);
  }
});
it('rejects duplicate category membership and incomplete allocation membership',()=>{
  for(const mutation of [m=>m.categories[1].feature_ids=['0:study'],m=>m.categories.pop()]){
    const fixture=buildingFixture();mutation(fixture.floorResults[0].metrics.C);
    expect(buildingRecord(build(fixture),'C','semantic_union').value).toBe(8);
  }
});
it('never promotes functional or access classifications to owner authority',()=>{
  const fixture=buildingFixture();for(const floor of fixture.floorResults)for(const key of ['C','D']){
    floor.metrics[key].status='VERIFIED';for(const row of floor.metrics[key].categories){row.status='VERIFIED';row.owner_authoritative=true;}}
  expect(build(fixture).records.filter(r=>['C','D'].includes(r.metric_id)).every(r=>r.verification_status==='PROVISIONAL'&&!r.owner_authoritative)).toBe(true);
});
it('propagates quality counts, provenance, limitations and exclusion reasons',()=>{
  const fixture=buildingFixture();fixture.checks[0]={floor:0,state:'error',message:'Source network unavailable'};
  const result=b(build(fixture));expect(result.sources).toHaveLength(2);expect(result.contributions[0].source_sha256).toBe('2'.repeat(64));
  expect(result.warnings.join(' ')).toContain('Source network unavailable');expect(result.data_quality_limitations.join(' ')).toContain('Historical F0');
  expect(buildingRecord(build(),'G','quality_count','geometry_valid_count').value).toBe(6);
});
it('does not mutate per-floor metrics, manifest or source checks',()=>{
  const fixture=buildingFixture(),before=structuredClone(fixture);build(fixture);expect(fixture).toEqual(before);
});

const artifact=JSON.parse(fs.readFileSync('data/space-analytics/phase1/area-analysis.json','utf8'));
it('authenticates all actual F0–F7 sources and yields the saved coverage sum and conserved category partitions',async()=>{
  const checks=await Promise.all(artifact.floors.map(result=>verifyBuildingSource(result,fs.readFileSync('public'+result.provenance.source_dataset))));
  const report=build({floorResults:artifact.floors,manifest:artifact.manifest,checks,artifactSha256:'accepted-artifact'});
  expect(b(report).included_floors).toEqual([0,1,2,3,4,5,6,7]);expect(b(report).value).toBeCloseTo(35106.92,1);
  for(const key of ['C','D']){
    const parts=report.records.filter(r=>r.scope==='building'&&r.metric_id===key&&['exclusive','shared'].includes(r.component));
    expect(parts.reduce((n,r)=>n+r.value,0)).toBeCloseTo(buildingRecord(report,key,'semantic_union').value,6);
    expect(parts.every(row=>row.verification_status==='PROVISIONAL')).toBe(true);
  }
});
it('rejects changed source bytes and geometry fingerprints before comparing floors',async()=>{
  const floor=artifact.floors[0],bytes=fs.readFileSync('public'+floor.provenance.source_dataset);
  await expect(verifyBuildingSource(floor,Buffer.concat([bytes,Buffer.from(' ')]))).rejects.toThrow('checksum');
  const changed=structuredClone(floor);changed.features[0].geometry_fingerprint='stale';
  await expect(verifyBuildingSource(changed,bytes)).rejects.toThrow('fingerprint');
});
