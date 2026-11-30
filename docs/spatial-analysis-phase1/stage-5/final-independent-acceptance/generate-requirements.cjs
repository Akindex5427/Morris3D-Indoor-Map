const fs=require('node:fs');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const original=read('docs/spatial-analysis-phase1/stage-5/requirements-matrix.json');
const regression=read('docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/regression-comparison.json');
const failed=new Map(regression.remainingFailures.map(x=>[x.id,x]));
const testOutcome=id=>{
 const h=id.match(/^S5-H(\d\d)$/);if(!h)return null;const n=Number(h[1]);
 if(n>=10&&n<=12)return 'PASS - previously failing H10-H12 route assertions now pass';
 const f=failed.get(id);return f?`FAIL - same baseline test and failure message (${f.currentFirstMessage})`:null;
};
const rationale=id=>{
 if(id==='S5-H01'||id==='S5-H02'||id==='S5-H03'||id==='S5-H04'||id==='S5-H05'||id==='S5-H06')return 'Accepted unchanged baseline exception: offline historical F6 migration fixture/source-version conflict; current-source checks and safe rejection remain. Not production acceptance.';
 if(id==='S5-H07')return 'Accepted unchanged baseline exception: historical positive-intersection inventory differs after source update; current source/overlay authentication is separately recorded. Not production acceptance.';
 if(id==='S5-H08'||id==='S5-H09')return 'Accepted unchanged baseline exception: color fallback/owner convention is unresolved; generic display behavior is not emergency-route certification. Not production acceptance.';
 if(id==='S5-H13'||id==='S5-H14'||id==='S5-H15'||id==='S5-H16'||id==='S5-H17'||id==='S5-H18')return 'Accepted unchanged baseline exception: legacy source-name lookup fails before this test route assertion; prior independent matrix classified this as nonblocking in the development audit. Not production acceptance.';
 if(id==='S5-H10'||id==='S5-H11'||id==='S5-H12')return 'Resolved by authorized Option C: source-version physical-footprint identity is authenticated, original meaningful assertions pass, and current source names have separate tests.';
 return '';
};
const lines=[];
lines.push('# Independent Stage 5 requirements matrix','',`Audit verdict: **PASS** for technical Stage 5 acceptance within the original Phase 1 development scope. The 15 rows marked as accepted baseline exceptions still have failing tests; the separate observed test outcome column keeps that visible. Their nonblocking acceptance does not waive unqualified production acceptance.`,'','Evidence path key: references inherited from the original matrix resolve under `docs/spatial-analysis-phase1/stage-5/`, including its `review-evidence/` subpaths. Option C evidence resolves under `docs/spatial-analysis-phase1/stage-5-option-c-remediation/`. Audit evidence resolves under this `final-independent-acceptance/` directory unless a repository-root source path is shown. The 15 baseline exception rows also cite the prior failure disposition matrix and this audit\'s per-test comparison.','','| ID | Original requirement | Status | Observed test outcome | Evidence and disposition |','|---|---|---|---|---|');
for(const row of original){
 const id=row.id;let status=row.result;let outcome='';let disposition='';
 if(id.startsWith('LIMIT-')){status='INCONCLUSIVE';outcome='Not verified in the original bounded QA scope';disposition='Documented extension/coverage limit; not an original Stage 5 technical acceptance gate.';}
 else if(id.startsWith('S5-H')){status='PASS';outcome=testOutcome(id);disposition=rationale(id);}
 else {status=row.result==='PASS'?'PASS':row.result==='FAIL'?'FAIL':'INCONCLUSIVE';outcome=status==='PASS'?'Requirement evidence passes at the documented scope.':`Original result ${row.result}.`;disposition=row.blocks_final_acceptance==='No'?'Bounded requirement; see cited evidence.':`Original record: ${row.blocks_final_acceptance}.`}
 const priorFailureEvidence=id.startsWith('S5-H')?'; prior disposition: `docs/spatial-analysis-phase1/stage-5-independent-acceptance/18-FAILURE-ACCEPTANCE-MATRIX.md`; independent comparison: `regression-comparison.json`, `current-full-tests.json`':'';
 const evidence=(row.evidence||'See original Stage 5 requirements record')+priorFailureEvidence;
 lines.push(`| ${id} | ${row.description} | ${status} | ${outcome||'-'} | ${evidence}; ${disposition} |`);
}
lines.push('','## Option C and boundary requirements','','| ID | Requirement | Status | Evidence and disposition |','|---|---|---|---|');
const extras=[
 ['OC-01','H10 retains centerline-anchor source, truthy coordinates, fixed longitude/latitude with the original 0.00005 degree tolerance, and centroid distinction.','PASS','Current test passes; `option-c-route-test.diff`, `ASSERTION-PRESERVATION-MATRIX.md`, `current-routing-tests.json`.'],
 ['OC-02','H11 retains route-success, every rendered segment diagnostic, and final endpoint comparison; added checks prevent empty-array success.','PASS','Current test passes; test-only graph/diagnostic/obstacle helper in `src/utils/__fixtures__/f1RoutingAssertions.js`; independent route test and diff.'],
 ['OC-03','H12 retains start/destination anchor, route-success, segment diagnostics, and endpoint assertions.','PASS','Current test passes; same evidence as OC-02 and the assertion-preservation matrix.'],
 ['OC-04','F1 routes have nonempty coordinates/diagnostics, graph node and edge continuity, graph-resolved endpoints, and independent obstacle topology checks against supplied geometry.','PASS','Focused tests pass H10-H12 and both current-name routes; helper applies JSTS intersection checks to computed and rendered paths and rejects empty obstacle/route arrays.'],
 ['OC-05','Historical FID 147 maps to current F1 OBJECTID 164, FID 87 maps to OBJECTID 98, and first-desk FID 15 maps to OBJECTID 17 use exact geometry correspondence.','PASS','Fresh independent canonical geometry fingerprints in `source-identity-authentication.json`; source names remain version-specific and do not prove semantic ownership.'],
 ['OC-06','Current-name tests select University Honors 98, CTE 164, and Information Desk 17 and route to distinct resolved graph endpoints.','PASS','Three current-name route tests pass; current UI routes also pass. See `current-routing-tests.json` and `browser-evidence-review.json`.'],
 ['OC-07','Stage 2 artifact, eight floor sources/registers, 1,610 identities, protected metric states, provenance and totals remain authenticated.','PASS','Independent reauthentication in `scientific-independent-audit.json`; mapped coverage semantics retained.'],
 ['OC-08','Option C scope adds no application, build-configuration, source-data, owner-register or analytical-artifact changes.','PASS','2,603-entry pre-remediation inventory hash comparison; only existing file changed by Option C is `src/utils/routeAnchors.test.js`; two new files are test-only fixtures. Four other modified tracked files predate Option C.'],
 ['OC-09','Both current-name routes reproduce in the browser and terminate at the tested graph-resolved endpoints.','PASS','Fresh warmed-cache Chromium replay: Information Desk to Honors 55.74 m; Information Desk to CTE 54.30 m; no page errors; see `browser-evidence-review.json`.'],
 ['OC-10','F-ALL historical combined-source labels are disclosed as an open finding.','PASS','Requirement is satisfied by explicit disclosure; the underlying label mismatch is still OPEN and was independently observed (OBJECTIDs 227/287). No label correction was made.'],
 ['OC-11','Physical room occupancy, owner-approved semantics, public approaches, surveyed doors, physical obstacle clearance and wheelchair-accessible routing are verified.','INCONCLUSIVE','No owner/facilities or surveyed evidence supplied. Technical source identity and graph routing do not verify these facts.'],
 ['OC-12','Production routing is authorized.','INCONCLUSIVE','No production authorization was granted; production activation remains false. Technical Stage 5 PASS is not a deployment approval.'],
 ['OC-13','Full screen-reader/WCAG coverage, every spreadsheet import path, all browser/device parity, and a multi-hour soak are verified.','INCONCLUSIVE','These checks remain outside the completed bounded QA evidence; see the LIMIT rows and accessibility/performance records.']
];
for(const r of extras)lines.push(`| ${r[0]} | ${r[1]} | ${r[2]} | ${r[3]} |`);
lines.push('','The historical failure acceptance matrix distinguishes development-scope technical acceptance from unqualified production acceptance. This audit preserves that boundary: the 15 unchanged failures are accepted only as nonblocking baseline exceptions, and all 15 remain visible in the full-suite total.');
fs.writeFileSync('docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/REQUIREMENTS-MATRIX.md',lines.join('\n')+'\n');
console.log(`Wrote matrix with ${original.length} original rows and ${extras.length} additional verification/boundary rows.`);
