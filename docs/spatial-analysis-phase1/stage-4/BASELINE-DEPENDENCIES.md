# Stage 4 baseline and dependency assessment

The original master specification and the Stage 4 authorization are preserved beside this report with attachment hashes. The pre-stage snapshot records 1,110 existing repository files and all 2,903 Git files. The accepted Stage 3 review ZIP still matches its delivered SHA-256. `baseline-verification.json` verifies the Stage 2 artifact, complete calculation manifest, engine/supporting-input hashes, all eight current source files and all 1,610 feature geometry fingerprints. No areas were recalculated.

The retained Stage 3 baseline is 416 passing tests, 18 failures, no skipped tests, 57 successful browser scenarios and a successful production build. These are historical results; Stage 4 must run and compare a new full suite.

| Existing failure family | Dependency assessment and restriction |
| --- | --- |
| Six F6 floor-synchronization failures | Legacy export-migration IDs and metadata fixtures do not govern the approved Stage 2 calculation artifact. Stage 4 will verify the exact per-floor datasets and fingerprints, not migrate or use the combined display export as an area source. Source mismatches will exclude affected floors. No use of `floorSynchronization.js` for aggregation. |
| One spatial-relationship failure | Legacy intersection inventory expectations do not supply Stage 2 metric B or its conservative C/D allocations. Stage 4 will sum saved, compatible per-floor results and verify exclusive/shared conservation. It will not recompute relationships using `relationships.js`, infer connectivity, or create floor-to-floor calculations. |
| Two feature-color failures | Existing F2/F6 fallback colors are a display gap. Stage 3 category colors and source-scoped highlighting are reusable; normal map appearance and tests remain unchanged. This does not supply semantic or geometric evidence. |
| Nine routing-anchor failures | Historical room names prevent some route assertions from executing. Routing is outside the calculation dependency graph; no route-derived area or accessibility metric will be generated. Existing tests remain visible, and current single/multi-floor routes require live browser regression checks. |

No inspected failure invalidates arithmetic on the hash-verified Stage 2 B/C/D outputs. This assessment is scoped to those saved quantities; it is not a finding that the legacy failures are harmless. Gross footprint, obstruction, net usable/walkable area, physical accessibility, connected circulation and the historical F0 uncovered value remain unsupported.

Reusable integration points: `useSpatialAnalysis` owns the existing analytical selection/mode and artifact loading, while App owns the floor state. `SpatialAnalysisDashboard` owns its panel, compact summary and charts. `selectionFeatureIds` and the existing temporary Deck.gl layers resolve verified source memberships. Building comparisons will call the existing floor handler and use floor-scoped analytical selections; no independent map-floor state or routing changes are needed.
