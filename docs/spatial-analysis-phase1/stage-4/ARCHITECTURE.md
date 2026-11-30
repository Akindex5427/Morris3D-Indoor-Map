# Stage 4 aggregation and interaction contracts

Stage 4 extends the existing dashboard in local development. App remains the single owner of the displayed floor and route state. No new map, routing engine, geometry engine, production flag, dependency or deployment configuration is introduced.

## Data boundaries

1. The existing `validateDashboardArtifact` authenticates the complete Stage 2 artifact bytes against the accepted checksum and checks its full calculation manifest.
2. `verifyBuildingSource` verifies the current per-floor source checksum and every feature geometry fingerprint, membership and unique identity. The all-floor loader retains each failure independently. Aborted or superseded requests cannot publish stale results.
3. `aggregateBuildingAnalysis({ floorResults, manifest, checks, artifactSha256, requiredFloors })` accepts authenticated saved results and completed source checks. It validates floor identity, source and calculation versions, units, method, membership and allocation conservation. It performs arithmetic only, with compensated summation, and never computes or repairs geometry. Its caller must authenticate the artifact; a caller-created boolean is not independent source evidence.
4. `BuildingAnalysisPanel` reads the resulting records. The CSV and JSON serializers consume those same records. Exports retain full calculation precision while the UI formats area to two decimal places.

The aggregation version is `morris-building-analysis/v1`. Required floors default to the eight distinct F0–F7 identities. Duplicate required identities are rejected; duplicated input/proof identities exclude the affected floor rather than choosing an arbitrary result. Each record carries its included/excluded floors and reasons. No contributors yields null. Some contributors yields a PARTIAL result; no missing floor becomes zero.

## Quantity and allocation

Metric B is the sum of saved dissolved mapped horizontal coverage across separate levels, in projected grid m². A floor union is used once. Vertically separated floors remain separate even where their XY footprints coincide. This quantity is not gross building area, net usable area, total occupied area, walkability, surveyed ground area or 3D surface area.

C/D collection records have null scalar values. Category unions may be compared and summed across distinct floors for the same category, but must not be added across categories. A separate representation reports each category's exclusive allocation and the shared/ambiguous bucket. Their sum must conserve the saved semantic union within Stage 2 tolerances. Source features must be accounted for exactly once by category membership and explicit exclusions; repeated category memberships, unknown IDs, excluded invalid geometry, unapproved precedence and non-conserved allocations are rejected. Unknown and mixed remain separate categories. A category absent from an otherwise validated complete allocation is a proven zero, explicitly documented as such; a missing/invalid allocation yields null instead.

C/D values and semantics stay PROVISIONAL. Technical arithmetic never confers owner authority. Gross, obstruction, net usable and the historical F0 uncovered quantity remain unavailable under this authorization. G records report counts of mapped source features/evidence, not floor-footprint completeness. A small or zero unknown count does not establish owner approval.

## Interaction and state

The existing `useSpatialAnalysis` reuses its artifact promise and all-floor source requests. Its `building` report is memoized from that artifact and the verification outcomes. The original Stage 3 comparison rows, panel, summary, tabs and map modes remain available.

Building comparison buttons call the existing App floor handler only when changing floor. Same-floor category selection preserves the existing room search/selection and camera. A floor-scoped pending analytical selection is applied only when the destination floor's map binding is ready. Ordinary floor changes clear stale analytical selections, including when returning to an earlier floor. A later map pick/search can replace the analytical selection normally. Existing temporary layers supply highlighting; source geometry is never modified. Exclusive/shared selections highlight contributing source polygons, not invented clipped boundaries.

The building section uses native details, labels, selects and buttons within the existing scrollable/resizable overlay. Bars use one comparison scale; their lengths are not percentages of gross floor area. The existing map controls and compact summary remain separate.

## Extension points and exclusions

The source verifier, aggregation adapter, record contract, UI and export formatter are distinct modules. A future independently approved artifact adapter can add validated comparable quantities without embedding geometry calculations in the UI or serializer. Changing scientific availability requires separately approved evidence and contract changes. Stage 4 adds no obstruction estimation, net-space inference, accessibility/circulation, utilization, egress, cross-floor geometry relationships or migration of owner decisions.

The older floor-synchronization and spatial-relationship modules are not dependencies of the aggregation. Their known failures and related limits are assessed in `BASELINE-DEPENDENCIES.md`; no underlying repair or clean-regression claim is made.
