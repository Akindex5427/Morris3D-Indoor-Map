const fs = require('node:fs');
const {spawnSync} = require('node:child_process');
const out = 'docs/spatial-analysis-phase1/stage-5-option-c-remediation';
const mode = process.argv[2];
if (mode === 'regressions') {
  const runs = [];
  for (const name of ['routing', 'focused', 'full', 'build']) {
    const run = spawnSync(process.execPath, [__filename, name], {stdio:'inherit', env:process.env});
    runs.push({mode:name, exit:run.status});
  }
  fs.writeFileSync(out + '/review-evidence/regression-executions.json', JSON.stringify(runs, null, 2) + '\n');
  process.exit(runs.some(r => ![0,1].includes(r.exit)) ? 2 : 0);
}
const focused = ['src/spaceAnalytics/areaEngine.test.js','src/spaceAnalytics/areaGeometry.test.js','src/spaceAnalytics/ownerReconciliation.test.js','src/spaceAnalytics/classificationSchema.test.js','src/spaceAnalytics/buildingAnalysis.test.js','src/spaceAnalytics/analysisExports.test.js','src/spaceAnalytics/sourceVerificationState.test.js','src/spaceAnalytics/dashboardData.test.js','src/spaceAnalytics/dashboardRemediation.test.jsx','src/components/SpatialAnalysisDashboard.test.jsx','src/components/BuildingAnalysisPanel.test.jsx','src/utils/analysisSpeech.test.js'];
const selections = {
  'historical': ['src/utils/routeAnchors.test.js', '-t', 'S5-H1[012]'],
  'f1': ['src/utils/routeAnchors.test.js', '-t', 'room_level_1'],
  'anchors': ['src/utils/routeAnchors.test.js'],
  'routing': ['routing/', 'src/utils/routeAnchors.test.js', 'src/utils/roomCatalog.test.js', 'src/utils/routeProximity.test.js', 'src/utils/routeInstructions.test.js', 'src/utils/routeLabelIdentity.test.js', 'src/utils/routeLandmarks.test.js'],
  'focused': focused,
};
const args = mode === 'build' ? ['node_modules/vite/bin/vite.js', 'build', '--outDir', out + '/review-evidence/production-build'] : ['node_modules/vitest/vitest.mjs', 'run', '--cache=false', ...(selections[mode] || []), '--reporter=verbose', '--reporter=json', '--outputFile=' + out + '/' + mode + '-tests.json'];
const started = new Date().toISOString();
const r = spawnSync(process.execPath, args, {encoding:'utf8', maxBuffer:64*1024*1024, env:{...process.env,GIT_OPTIONAL_LOCKS:'0'}});
fs.writeFileSync(out + '/review-evidence/' + mode + '.log', (r.stdout || '') + (r.stderr || ''));
fs.writeFileSync(out + '/review-evidence/' + mode + '-execution.json', JSON.stringify({command:['node',...args],started,ended:new Date().toISOString(),exit:r.status,error:r.error?.message || null},null,2)+'\n');
console.log(JSON.stringify({mode,exit:r.status,error:r.error?.message || null}));
process.exitCode = r.status ?? 1;
