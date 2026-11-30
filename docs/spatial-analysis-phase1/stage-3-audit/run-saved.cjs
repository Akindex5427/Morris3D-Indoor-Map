// Rerun reviewed scenarios with audit-only output paths; source scripts remain unchanged.
const fs = require('node:fs');
const out = 'docs/spatial-analysis-phase1/stage-3-audit';
const name = process.argv[2];
if (!['browser', 'integration'].includes(name)) throw new Error('Choose browser or integration');
const source = fs.readFileSync(`review/spatial-analysis-${name}.cjs`, 'utf8')
  .replace("const out = 'docs/spatial-analysis-phase1/stage-3';", `const out = '${out}';`);
eval(source);
