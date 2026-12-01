# Spatial Analysis runtime repair — implementation

## Changes

- Added base-aware runtime data URL resolution while retaining the accepted root-relative source IDs and provenance.
- Updated the Spatial Analysis artifact and per-floor source loader, room catalog, all-floor map loader, route-data loader, and `IndoorBuilding` data fetch to resolve against the mounted application path.
- Added resource-specific HTTP/network error details, separate loading and integrity messages, and the label **Retry loading data**.
- Comparison rows now distinguish a load error from a metric marked unavailable in the approved artifact. Ready analyses identify that data loaded and the floor analysis completed.
- Made the panel, header, body, comparison, floor rows, building result, metric details, and other non-control surfaces transparent. Removed the backdrop blur and panel shadow. Text outlines support contrast; select, search, and action controls retain their own restrained surfaces.
- Kept collapse/expand, scroll, resizing, map interaction, and responsive rules in place.
- Added targeted URL and dashboard regression tests plus a focused mounted-preview browser smoke script.

## Data and analyses

- F0–F7 load from their existing individual GeoJSON sources. The browser smoke measured each floor's existing metric B result and verified all eight comparison rows.
- Building mapped coverage is the existing Stage 2 result: **35,106.92340311711 m²**.
- Function and access results use the existing C/D artifact values and remain PROVISIONAL. Quality, source, and owner-verification views render from the existing artifact. Physical obstruction remains UNAVAILABLE as documented.
- F-ALL continues to use `rooms-all-WGS-v6.geojson`; its existing 1,609-feature combined source and historical-label limitation are unchanged.
- A/E/F remain unavailable as documented. The F0 owner-source mismatch disclosure remains unchanged.

## Modified application and test files

- `src/App.jsx`
- `src/components/BuildingAnalysisPanel.css`
- `src/components/IndoorBuilding.jsx`
- `src/components/SpatialAnalysisDashboard.css`
- `src/components/SpatialAnalysisDashboard.jsx`
- `src/components/SpatialAnalysisDashboard.test.jsx`
- `src/hooks/useSpatialAnalysis.js`
- `src/utils/roomCatalog.js`
- `src/utils/runtimeAssetUrl.js`
- `src/utils/runtimeAssetUrl.test.js`
- `vite.config.js`
- `review/spatial-analysis-runtime-smoke.cjs`

No source dataset, owner register, Stage 2 artifact, or scientific calculation file was changed. No deployment, commit, push, merge, or production activation occurred.
