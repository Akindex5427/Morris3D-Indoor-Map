# Spatial Analysis runtime repair — root cause

## Finding

The shared request that gates every floor is the Stage 2 artifact at `/data/space-analytics/phase1/area-analysis.json`, loaded by `useSpatialAnalysis.js`. The URL was hard-coded from the origin root. The eight floor source paths were also root-relative (`/rooms-….geojson`). When the local preview is mounted beneath a path, those requests escape the application mount. In Vite development, `BASE_URL` can still be `/` in that situation, so using it alone does not fix the mounted preview.

The selected-floor analysis and all eight comparison checks depend on the same artifact promise. A rejected artifact fetch therefore set the selected floor to an error and marked every comparison row as an error, which produced the blanket failure in the screenshot. That is a runtime loading failure; it is not a scientific verification decision.

The artifact and floor files are present. Requests to the Vite root returned HTTP 200, and the protected artifact, floor sources, and owner registers match their accepted checksums. The supplied screenshot contains no browser network log, so its exact browser-side network status (such as a host rejection or transport error) cannot be recovered. A controlled browser run mounted at `/preview/` reproduced the path-resolution defect and passed after correction.

## Correction

- Added `runtimeAssetUrl()` to resolve source paths beneath Vite's configured base, or beside the preview document when the dev server reports `/` for a nested mount.
- Configured relative Vite build paths and routed the artifact, F0–F7, F-ALL, and app data requests through the resolver. Canonical source and provenance path values remain unchanged.
- Added resource-specific loading errors that include the resolved URL and HTTP status. Load failures now display as data-loading errors; checksum and geometry mismatches remain source-integrity errors.
- Retry clears the cached artifact promise and repeats the failed load. Each floor source check still settles independently.

The production dashboard remains development-only, as before. The Stage 2 artifact is not copied into `dist`; no production feature was activated.
