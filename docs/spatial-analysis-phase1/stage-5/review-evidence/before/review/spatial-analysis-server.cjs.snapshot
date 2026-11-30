// Local QA only: avoid Vite's configured automatic browser opening.
const { createServer } = require('vite');
createServer({ server: { host: '127.0.0.1', port: 3004, strictPort: true, open: false } })
  .then(server => server.listen()).then(server => server.printUrls()).catch(error => { console.error(error); process.exitCode = 1; });
