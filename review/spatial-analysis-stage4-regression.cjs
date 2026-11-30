// Rerun the accepted scenarios while preserving every Stage 3 evidence file.
const fs = require('node:fs');
const name = process.argv[2];
const allowed = ['browser','integration','remediation','remediation-integration'];
if (!allowed.includes(name)) throw new Error('Choose an existing spatial-analysis browser suite.');
const out = `docs/spatial-analysis-phase1/stage-4/regression/${name}`;
fs.mkdirSync(out,{recursive:true});
const source = fs.readFileSync(`review/spatial-analysis-${name}.cjs`,'utf8');
const pattern = /const out = 'docs\/spatial-analysis-phase1\/stage-3(?:-remediation)?';/;
if (!pattern.test(source)) throw new Error('Expected evidence output boundary not found.');
eval(source.replace(pattern, `const out = '${out}';`));
