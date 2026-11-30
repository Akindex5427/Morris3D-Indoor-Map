const path = require('node:path');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();
if (branch !== 'feature/spatial-analysis-phase1') throw new Error(`Stage 2 requires feature/spatial-analysis-phase1; found ${branch}`);
fs.mkdirSync('.tmp', { recursive: true });
require('esbuild').buildSync({ entryPoints: ['scripts/analyzeAreaEngine.mjs'], bundle: true, platform: 'node', format: 'cjs',
  outfile: '.tmp/analyze-area-engine.cjs', logLevel: 'warning' });
require(path.resolve('.tmp/analyze-area-engine.cjs'));
