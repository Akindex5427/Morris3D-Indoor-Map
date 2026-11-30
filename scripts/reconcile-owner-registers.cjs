// Match the repository's existing offline esbuild tooling convention.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();
if (branch !== 'feature/spatial-analysis-phase1') throw new Error(`Refusing to generate Stage 1 artifacts on ${branch}`);
fs.mkdirSync('.tmp', { recursive: true });
require('esbuild').buildSync({ entryPoints: ['scripts/reconcileOwnerRegisters.mjs'], bundle: true, platform: 'node', format: 'cjs', outfile: '.tmp/reconcile-owner-registers.cjs', logLevel: 'warning' });
require(path.resolve('.tmp/reconcile-owner-registers.cjs'));
