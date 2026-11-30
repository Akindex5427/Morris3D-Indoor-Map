# Repository architecture assessment

This is Stage 1 of the new Floor Area & Space Analysis specification. It is separate from the historical `docs/space-analytics-stage-1/` and Stage 2A/2B audits. The implementation is confined to `feature/spatial-analysis-phase1`, starting at commit `6e68f42de4ec8f1ec02316af25d6478d68e309b6` with a clean working tree. No ancestor or repository `AGENTS.md` was found. The Sites skill's local-only workflow applies; no hosting registration or deployment is part of this work.

## Existing application and integration points

| Concern | Actual implementation | Integration implication for a later authorized stage |
| --- | --- | --- |
| Application | `src/App.jsx`, React 18; Vite 5 configuration in `vite.config.js` | Extend the existing application. There is no operational Floor Area & Space Analysis dashboard today. |
| Floor state | `selectedFloor` defaults to 1; `selectedFloors` supports multiple floors; `handleFloorChange` resets room/search highlights while preserving `routeContext` | Share these states and handler. Preserve the special `all` value and F0/-1 basement alias. Do not introduce independent analytical floor state that drifts from the map. |
| Authoritative data | `src/utils/roomCatalog.js`: `FLOOR_POLYGON_MAP`, `ROOM_FLOORS`, `buildFloorCatalog`, `roomCatalogStore`; `src/hooks/useRoomCatalog.js` uses `useSyncExternalStore` | Use individual F0–F7 sources for analytical identity. Store loads and caches floors, publishes snapshots and protects against stale responses. |
| Display source | Single-floor display uses catalog data; F-ALL uses `public/rooms-all-WGS-v6.geojson` | Combined export IDs are not authoritative floor IDs. Existing exact footprint bridges must remain separate from the new versioned analytical identity. |
| Selection/search | `handleRoomSelect`, `selectedFeatureDetails`, `highlightedRoomId`; `__roomSearchKey`, `exactAuthoritativeMatches`, `linkRouteFeatureIdentities` | Later feature inspection can subscribe to this selection. The new ledger supplies `catalog_key` for joining only after validating the current dataset hash. Never apply its old key to a changed dataset without checking provenance. |
| Rendering | `src/components/Map3D.jsx` calls `useIndoorBuilding` from `IndoorBuilding.jsx`; Deck.gl indoor, wall, light, route and correspondence layers | Later analytical layers should use existing elevations, picking and floor visibility. Add category state without modifying source features or replacing ordinary room picking. |
| Camera | `App` owns `viewState`, search/route/focus requests; `Map3D` also supports internal state and `useMapCameraNavigation` | Panel toggles must preserve camera state. Only an explicit focus action should fit a selection. |
| Sidebar | `sidebarCollapsed`, `sidebarWidth`, `layoutMode`, `layoutSignal`; desktop drag/keyboard resize, mobile/tablet drawer, route planner and correspondence panel | Reuse the layout, inert/ARIA handling and resize signal. Route and correspondence views must remain functional. |
| Floor Above and Below Analysis | `useRoomCorrespondence`, `src/workers/roomCorrespondence.worker.js`, `RoomCorrespondencePanel.jsx`, `src/layers/roomCorrespondenceLayers.js` | Worker sequences reject stale results; catalog versions trigger refresh. Current gold/teal/indigo reference/candidate/intersection overlays and focus interactions are protected. Do not replace these states or worker. |
| Routing | `routing/`, `ROUTER_CONFIG`, floor-specific centerlines/walkable/obstacle files, route anchors, `routeContext`, `useRoutePreview` | Owner statements about circulation are evidence only. This stage does not mutate networks, route costs, connector accessibility or centerlines. |
| Themes/responsiveness | `src/index.css` design variables and `body.dark-mode`; `src/App.css` responsive sidebars, controls, existing transparent surfaces and correspondence classes | Later dashboard should reuse color, typography, radius and spacing tokens. Stage 1 has no CSS or rendered component edits. |

## Existing analytical infrastructure

`src/spaceAnalytics/schema.js` is the isolated Stage 2A `morris-space-metadata/v1` model. It combines geometry roles and functional categories with proposals, logical spaces, membership, parentage and explicit approval history. `metadata.js` checks source hashes, approval values, reviewer/date provenance, membership and relationships; it should not be bypassed or rewritten to import these new registers. The new schema is deliberately a separate, additive contract because access, physical interpretation and accessibility are independent dimensions absent from that legacy classification contract.

`relationships.js` uses JSTS and the existing correspondence index to compare same-floor footprints, including containment/overlap with tolerances, and caches results by version. `roomCorrespondence.js` validates polygon rings/topology and projects via a local spherical Lambert azimuthal equal-area implementation (`d3-geo`); it uses `polyclip-ts` intersections. This is useful reusable infrastructure, but its existing results are not automatically a validated production gross/net area engine. Stage 2 must evaluate projection assumptions, topology, unions, differences, footprint sufficiency and numerical accuracy before reusing it for new metrics. No new spatial operations are run in Stage 1.

`scripts/spaceAnalyticsContext.mjs` provides an offline source registry, source hashes and F-ALL footprint crosswalk. Its legacy IDs/footprint signatures differ from this new importer’s explicit, exact geometry fingerprint. Both are named and versioned; neither is silently substituted for the other.

`data/space-analytics/current.json` points to `metadata.f6-sync.v1.json` / `metadata.f6-sync.schema.json` and has `production_activation: false`. The pointer and its activation semantics remain untouched. Historical Stage 2B F0 evidence is read as supporting evidence; its approvals or calculated measurements are not silently migrated into the reconstructed owner register.

## Stage 1 implementation

The importer is offline and read-only with respect to owner registers, GeoJSON, runtime code and the old metadata pointer. It uses existing floor configuration/catalog identity and Node SHA-256. There are no new dependencies or package-script changes.

1. `scripts/reconcile-owner-registers.cjs` enforces the requested branch and bundles the offline entry using the repository's existing esbuild convention.
2. `scripts/reconcileOwnerRegisters.mjs` reads all eight floor/register pairs, records support/protection hashes and emits deterministic artifacts; `--check` compares freshly derived outputs byte-for-byte without changing the tracked artifacts.
3. `classificationSchema.js` defines independent dimensions, evidence kinds, verification states and validation.
4. `ownerClassificationRules.js` is an explicit owner-vocabulary crosswalk. It does not classify arbitrary text by keywords. Unsupported terms remain unresolved.
5. `ownerReconciliation.js` validates heterogeneous schemas, retains raw records, splits multipart/per-ID claims, matches candidates, gates classifications and records provenance/issues.

The machine-readable full ledger lives in `data/space-analytics/phase1/owner-reconciliation.json`; it is not imported by the runtime or copied into `public/`. Future stages must explicitly decide how reviewed subsets become browser assets. This preserves production behavior and avoids shipping the multi-megabyte audit ledger merely to render a dashboard.

## Existing tests and build

`package.json` exposes `npm test` → Vitest and `npm run build` → Vite. Tests are colocated under `src/` and `routing/`; there is no root `tests/` directory. Existing suites cover route planning/anchors/instructions, catalog/search identity, floor synchronization, building/wall layers, correspondence workers/panel/intersections, camera and lighting. Some component tests use server rendering rather than a browser. Consequently passing tests and build do not by themselves verify live Mapbox/Deck.gl rendering or pointer/touch behavior.

The final executed commands and results are recorded in `STAGE-1-REPORT.md`. Stage 2 geometry calculations and later dashboard, building comparisons, exports and full browser QA require separate authorization under the master specification.
