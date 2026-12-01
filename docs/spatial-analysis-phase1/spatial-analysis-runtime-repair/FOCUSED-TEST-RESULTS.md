# Spatial Analysis runtime repair — focused test results

## Unit checks

Command: `npm test -- --run src/utils/runtimeAssetUrl.test.js src/utils/roomCatalog.test.js src/components/SpatialAnalysisDashboard.test.jsx`

- **27 tests passed** across 3 files.
- Covered root, relative, explicit mounted-base URL resolution; room catalog load/retry behavior; loading versus integrity/unavailable labels; transparent panel rules; existing metric rendering.

## Browser smoke

Command: `node review/spatial-analysis-runtime-smoke.cjs` with the local Playwright module configured.

- Ran Chromium at a simulated application mount of `/preview/`.
- Aborted the Stage 2 artifact request twice, confirmed the data-load error, used **Retry loading data**, and confirmed recovery.
- Confirmed F0–F7 display metric B values: 5,630.92; 5,569.21; 4,335.91; 2,883.86; 2,384.59; 5,697.77; 4,292.27; and 4,312.39 m².
- Confirmed all eight comparison rows become ready and the building aggregate remains **35,106.92340311711 m²**.
- Confirmed Function, Access, Owner-verification, Standard, and documented Physical-obstruction-unavailable modes, plus Quality and Source tabs.
- Confirmed F-ALL returns HTTP 200 with a FeatureCollection containing 1,609 features.
- Computed backgrounds for the panel, header, floor row, scroll area, comparison, comparison row, building total, and tabs were transparent; backdrop filter was `none`. Screenshot: [transparent-panel-smoke.png](transparent-panel-smoke.png).
- Collapse and expand succeeded. Browser page errors: **0**.

## Build and integrity

- `npm run build`: **passed**. Existing Vite CJS deprecation and large-chunk advisory remain. Build output uses relative asset paths; the Stage 2 artifact is not copied into `dist`.
- Stage 2 artifact SHA-256, all eight floor-source SHA-256 values, all eight owner-register SHA-256 values, and calculation version match their accepted references. Details are in [SOURCE-INTEGRITY.json](SOURCE-INTEGRITY.json).
- No broad historical acceptance campaign was rerun.
