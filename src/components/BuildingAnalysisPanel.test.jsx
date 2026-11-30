import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import BuildingAnalysisPanel, { comparisonSelection } from './BuildingAnalysisPanel';
import { aggregateBuildingAnalysis, buildingRecord } from '../spaceAnalytics/buildingAnalysis';
import { buildingFixture } from '../spaceAnalytics/__fixtures__/buildingAnalysisFixture';

it('renders the same aggregate and per-floor numeric records that exports consume',()=>{
  const report=aggregateBuildingAnalysis(buildingFixture());
  const html=renderToStaticMarkup(<BuildingAnalysisPanel analysis={{building:report,comparison:[]}} floor={0}/>);
  expect(html).toContain('30.00 m²');expect(html).toContain('data-floor="0" data-value="10"');expect(html).toContain('data-floor="1" data-value="20"');
  expect(html).toContain('COMPLETE');expect(html).toContain('Download CSV');expect(html).toContain('Download JSON');
  expect(html).toContain('Not gross building area');expect(html).toContain('sa-building-metric');
});
it('displays partial totals with excluded floors and reasons',()=>{
  const f=buildingFixture();f.floorResults.pop();const building=aggregateBuildingAnalysis(f);
  const html=renderToStaticMarkup(<BuildingAnalysisPanel analysis={{building,comparison:[]}} floor={0}/>);
  expect(html).toContain('partial result');expect(html).toContain('10.00 m²');expect(html).toContain('Floor analytical result is missing');expect(html).toContain('1/2 floors');
});
it('maps comparison records to existing coverage, category and shared selection contracts',()=>{
  const r=aggregateBuildingAnalysis(buildingFixture());
  expect(comparisonSelection(buildingRecord(r,'B'))).toEqual({kind:'coverage'});
  expect(comparisonSelection(buildingRecord(r,'C','exclusive','study'))).toEqual({kind:'category',dimension:'functional',category:'study'});
  expect(comparisonSelection(buildingRecord(r,'D','category_union','public'))).toEqual({kind:'category',dimension:'access',category:'public'});
  expect(comparisonSelection(buildingRecord(r,'D','shared','@shared'))).toEqual({kind:'shared',dimension:'access'});
  expect(comparisonSelection(buildingRecord(r,'E'))).toBeNull();
});
it('keeps loading and corrupt-artifact states explicit without invented values',()=>{
  const loading=renderToStaticMarkup(<BuildingAnalysisPanel analysis={{comparison:[{state:'loading'}]}}/>);
  expect(loading).toContain('Verifying');expect(loading).not.toContain('data-value');
  const error=renderToStaticMarkup(<BuildingAnalysisPanel analysis={{comparison:[{state:'error'}]}}/>);
  expect(error).toContain('unavailable until artifact verification succeeds');expect(error).not.toContain('Download CSV');
});
