// Preserve previous implementation and audit evidence while rerunning their scenarios.
const fs = require('node:fs');
const out = 'docs/spatial-analysis-phase1/stage-3-remediation';
const name = process.argv[2];
if (!['browser', 'integration'].includes(name)) throw new Error('Choose browser or integration');
eval(fs.readFileSync(`review/spatial-analysis-${name}.cjs`, 'utf8')
  .replace("const out = 'docs/spatial-analysis-phase1/stage-3';", `const out = '${out}';`));
