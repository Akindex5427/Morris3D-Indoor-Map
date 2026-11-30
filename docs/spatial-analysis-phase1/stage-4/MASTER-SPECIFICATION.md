# CODEX MASTER IMPLEMENTATION SPECIFICATION

## Morris3D-IndoorMap — Spatial Analysis Phase 1: Floor Area, Space Classification & Immersive Interactive Analytics Dashboard

### PROJECT OBJECTIVE

Implement the first production-oriented, user-facing spatial-analysis capability inside the existing Morris3D-IndoorMap web application.

The feature shall be named:

**Floor Area & Space Analysis**

It must combine:

1. Owner-verified GIS classification data for floors F0–F7.
2. Validated geospatial area calculations.
3. Functional space and access classifications.
4. A sophisticated interactive statistical dashboard.
5. Bidirectional synchronization between the dashboard and existing 3D map.
6. Auditable results, provenance, uncertainty, and data-quality reporting.
7. Automated tests and regression protection.

The objective is a working analytical capability, not merely documentation, a mockup, or a collection of standalone scripts.

However, the implementation must not manufacture missing spatial measurements or classify unresolved geometry as verified.

---

# 1. EXISTING APPLICATION AND PROTECTED BASELINE

You are operating within the existing Morris3D-IndoorMap repository, an indoor 3D mapping application for Morris Library at Southern Illinois University Carbondale.

The previously inspected codebase uses React, Vite, Deck.gl, Mapbox GL, GeoJSON, and custom indoor navigation functionality.

Existing user-facing features include:

- 3D library visualization.
- Floor switching across F0–F7.
- Room visualization and search.
- Indoor routing.
- Multi-floor navigation.
- Floor Above and Below Analysis.

**Floor Above and Below Analysis is the latest implemented analytical feature and must remain fully functional.**

The repository also contains preliminary spatial-analysis materials, including:

- `docs/space-analytics-stage-1/`
- `docs/space-analytics-stage-2a/`
- `docs/space-analytics-stage-2b-f0/`
- `data/space-analytics/`
- `src/spaceAnalytics/`

These represent historical preparation, verification, and partial analytical infrastructure. Do not assume they constitute an operational Floor Area & Space Analysis feature.

Inspect the actual current repository before relying on any paths, dependencies, or architecture described here.

**Non-regression requirements:**

Do not remove, redesign, or break existing mapping, routing, search, camera, floor-switching, or Floor Above and Below Analysis functionality.

Do not create a second independent map application.

Reuse existing architecture and components wherever technically appropriate.

---

# 2. MANDATORY OWNER-VERIFICATION INPUTS

Eight owner-verification JSON files are expected in:

`data/owner-verification/`

Required filenames:

- `F0_owner_verification_register.json`
- `F1_owner_verification_register.json`
- `F2_owner_verification_register.json`
- `F3_owner_verification_register.json`
- `F4_owner_verification_register.json`
- `F5_owner_verification_register.json`
- `F6_owner_verification_register.json`
- `F7_owner_verification_register.json`

**These files are primary inputs for the classification and interpretation of the existing spatial features.**

Before implementing the analytical calculations:

1. Confirm that all eight files exist.
2. Parse each JSON file.
3. Validate its actual schema.
4. Inventory the owner decisions and their statuses.
5. Identify floor-specific classification rules.
6. Identify unresolved questions and historical interpretations.
7. Compare source feature identifiers against the current GeoJSON.
8. Record unmatched, ambiguous, duplicated, or stale identifiers.
9. Generate a machine-readable reconciliation report.
10. Preserve the original verification files without modification.

Do not assume that every register has the same schema.

Do not assume that every decision represents exactly one feature.

Do not assume that all records are fully owner-approved.

## Special treatment of F0

The F0 register was reconstructed from historical verification evidence.

Its confirmed model-based walkability rule states:

Within the F0 gross footprint, the area not occupied by other digitized polygons is considered walkable under the mapped-model convention.

This does not independently verify:

- Physical accessibility.
- Wheelchair accessibility.
- Corridor connectivity.
- Clearance widths.
- Walkable interiors of digitized rooms.

The historical projected uncovered area is approximately 2,389.946 m², but this is provisional and must be recalculated against the validated source version.

The F0 register also contains historical interpretations that may still require source-identifier reconciliation.

Do not promote reconstructed historical interpretations to newly approved owner decisions.

If available, inspect supporting F0 documents:

- `F0_reconstruction_evidence_report.md`
- `F0_area_audit_summary.json`
- `F0_area_reconciliation_report.md`
- `F0_structural_inventory_and_walkability_report.md`
- `F0-F7_Verification_Rulebook.md`

These are supporting evidence, not substitutes for the owner registers.

## Source identity

Use floor-scoped, source-version-aware identifiers.

Where available, incorporate:

- Floor.
- Original source dataset.
- Original feature ID or OBJECTID.
- Original feature name.
- Geometry fingerprint.
- Dataset checksum.
- Owner decision ID.
- Decision provenance.
- Approval status.

Never match solely on an OBJECTID that could have changed or been reused.

If a match is uncertain, report it rather than silently applying a classification.

---

# 3. IMPLEMENTATION STRATEGY

Execute this project in **five controlled stages**.

You must understand the entire specification before implementing Stage 1.

At the end of each stage:

1. Run relevant validation.
2. Run available automated tests.
3. Run the application build when appropriate.
4. Document changed files.
5. Report completed work and unresolved issues.
6. Stop and wait for explicit authorization before proceeding.

Do not automatically proceed to the next stage.

Do not silently change previously approved decisions.

---

# STAGE 1 — REPOSITORY AUDIT AND OWNER-DATA RECONCILIATION

## 1.1 Inspect the application

Inspect the actual current equivalents of:

- `src/App.jsx`
- `src/App.css`
- `src/components/Map3D.jsx`
- `src/components/RoomCorrespondencePanel.jsx`
- `src/hooks/useRoomCorrespondence.js`
- `src/utils/roomCatalog.js`
- `src/spaceAnalytics/schema.js`
- `src/spaceAnalytics/metadata.js`
- `src/spaceAnalytics/relationships.js`
- `data/space-analytics/current.json`
- Floor GeoJSON datasets.
- Existing tests and build scripts.

Identify how the application currently manages:

- Floor state.
- Feature selection.
- GeoJSON loading.
- Deck.gl layers.
- Sidebar visibility.
- Map highlighting.
- Analytical feature state.
- Existing geometry utilities.
- UI themes and responsive layouts.

Document the actual integration points.

## 1.2 Reconcile F0–F7 verification files

Create a deterministic importer and reconciliation process.

The importer must distinguish:

- Owner-confirmed decisions.
- Historical owner interpretations.
- Source-derived labels.
- Computational findings.
- Provisional classifications.
- Unresolved decisions.
- Invalid or conflicting records.

Preserve these distinctions throughout the analytical data model.

Generate a reconciliation report containing, for each floor:

- Number of source features.
- Number of owner decisions.
- Number of features covered by confirmed decisions.
- Number of unmatched decisions.
- Number of ambiguous matches.
- Number of unresolved classifications.
- Source-version and geometry mismatches.

Do not equate the number of owner decisions with the number of mapped features.

## 1.3 Establish the analytical classification schema

Represent these as independent dimensions:

**Functional classification**

Examples: study spaces, classrooms, offices, collections, circulation, restrooms, elevators, staircases, structural elements, mechanical rooms, and other mapped uses.

**Access classification**

Public, scheduled/authorized, staff-restricted, emergency-only, and unknown.

**Physical interpretation**

Walkable, obstruction, mixed walkable/obstruction, structural component, staircase component, elevator component, and unknown.

**Accessibility**

Confirmed wheelchair-accessible, confirmed not wheelchair-accessible, and unknown.

**Area-accounting role**

Complete footprint, open/common floor, room or functional zone, nested component, physical fixture, structural component, and unknown.

**Verification status**

Owner-confirmed, historical interpretation, provisional, unresolved, invalid, and other statuses required by the existing registers.

Preserve more granular source verification fields where available.

A public room is not automatically a through-route.

A restricted room is not automatically a physical obstruction.

A collection zone is not automatically entirely walkable or entirely obstructed.

A staircase is not wheelchair-accessible circulation.

## Stage 1 deliverables

- Repository architecture assessment.
- Owner-register importer.
- Classification schema.
- Reconciliation report.
- Source identity and provenance mapping.
- Importer and schema tests.
- Unresolved-issue register.

**STOP after Stage 1.**

---

# STAGE 2 — SPATIAL GEOMETRY AND AREA ANALYSIS ENGINE

Implement reusable analytical modules, preferably within the existing `src/spaceAnalytics/` architecture unless inspection establishes a better integration.

## 2.1 Geometry validation

Support:

- Polygon.
- MultiPolygon.
- Interior rings and holes.
- Nested polygons.
- Overlapping polygons.
- Floor footprints.
- Structural and fixture polygons.

Validate:

- Coordinate order.
- Source CRS assumptions.
- Ring validity.
- Self-intersections.
- Non-finite coordinates.
- Empty geometries.
- Out-of-footprint features.
- Feature containment.
- Unexpected overlaps.
- Geometry version and source provenance.

Do not silently repair source geometry.

Any geometry correction must be auditable and versioned.

## 2.2 Area calculations

Use a documented geospatial area method.

For projected calculations, evaluate EPSG:26916 or EPSG:32616 for the Carbondale region, using a verified transformation.

A validated geodesic method is also acceptable.

Never compute square metres directly from raw longitude/latitude planar coordinates.

Do not assume stored `Shape_Area` values are authoritative.

Record calculation method, source version, coordinate assumptions, and units.

## 2.3 Implement the following metrics

**Metric A — Gross Floor Area**

Calculate only from a validated complete floor footprint.

If unavailable, display:

`Not yet verified`

**Metric B — Mapped Polygon Coverage**

Calculate the union of eligible mapped features.

Distinguish this from gross floor area.

**Metric C — Functional Category Area**

Calculate area associated with each functional category.

Prevent double-counting of nested or overlapping features.

Where category areas are non-additive, explicitly label them as such.

**Metric D — Access Classification Area**

Calculate areas associated with public, scheduled, restricted, and unknown access.

Do not call public-access area net walkable area.

**Metric E — Physical Obstruction Area**

Calculate only from independently supported physical obstruction geometries.

**Metric F — Net Walkable or Usable Area**

Calculate only when sufficient geometry exists.

For mixed shelving and aisle polygons without individual shelf footprints, return:

`Insufficient geometry`

Do not estimate an arbitrary shelving percentage.

**Metric G — Verification and Data Quality**

Calculate feature counts, verified classification coverage, unresolved records, geometry errors, and floor-boundary status.

## 2.4 Non-overlapping area allocation

Use geometric unions and differences where required.

Respect documented area-accounting precedence rules only for correctly classified and verified features.

Never add a complete footprint polygon to its contained room polygons.

Do not double-count overlapping staircase components.

Preserve distinct vertically separated components even where their 2D footprints overlap.

Do not confuse 2D horizontal area with 3D surface area or volume.

## 2.5 Result contracts

Each calculated metric must include:

- Metric identifier.
- Floor.
- Numeric value, or null when unavailable.
- Units.
- Calculation status.
- Source dataset version.
- Methodology.
- Verification state.
- Applicable warnings.
- Calculation timestamp or reproducible version metadata.

Use null or an explicit unavailable state for missing measurements, never a fabricated zero.

## Stage 2 deliverables

- Geometry-validation engine.
- Area-calculation engine.
- Non-overlapping allocation logic.
- Per-floor metric outputs.
- Calculation documentation.
- Automated numerical and topology tests.

**STOP after Stage 2.**

---

# STAGE 3 — IMMERSIVE INTERACTIVE SPATIAL ANALYTICS DASHBOARD

This stage is mandatory.

The final interface must be a polished, visually engaging analytical experience integrated into the existing 3D webapp.

Do not implement a separate dashboard website.

## 3.1 Dashboard architecture

Implement a **hybrid dashboard** consisting of:

**A. Semi-transparent 3D map overlay**

A compact floating analytical display positioned over the existing map without obscuring essential map controls.

It should display:

- Selected floor.
- Verified gross floor area, when available.
- Mapped coverage.
- Selected analytical category.
- Data verification status.
- Key warnings or unavailable measurements.

Use restrained transparency, optional backdrop blur, and readable contrast.

**B. Collapsible analytical side panel**

A detailed dashboard panel containing:

- Interactive charts.
- Numerical summaries.
- Category comparisons.
- Access classifications.
- Data-quality information.
- Feature inspection.
- Analytical controls.

The panel should support expand, collapse, and resizing where feasible.

Its state must not disrupt map navigation.

## 3.2 Statistical graphics

Provide:

**Functional space chart**

Interactive horizontal bar chart showing area by functional category.

**Access classification chart**

Interactive donut or stacked bar chart showing mapped areas by access category.

**Floor comparison chart**

Compare F0–F7 using metrics that are valid and comparable across the selected floors.

**Data-quality visualization**

Display classification completeness, unresolved records, and geometric validation status.

**Metric cards**

Show key values in m², with optional ft² conversion.

Use an appropriate React charting library if one is not already installed.

Avoid introducing unnecessary dependencies.

All chart values must originate from the validated analysis engine.

Do not use hardcoded illustrative values in production.

## 3.3 Bidirectional map–chart interaction

Implement the following behavior:

1. Selecting a chart category highlights its corresponding features in the 3D map.
2. Selecting a mapped feature updates the dashboard's detail view.
3. Changing the floor updates the dashboard.
4. Changing the analytical category updates map highlighting.
5. Clearing the selection restores normal visualization.
6. Opening and closing the dashboard preserves camera state.
7. Existing room selection and routing interactions remain functional.

Reuse existing Deck.gl layer and selection mechanisms.

Do not modify source GeoJSON to create highlighting.

## 3.4 Analytical map modes

Provide analytical visualization modes for:

- Functional category.
- Access classification.
- Physical obstruction classification.
- Verification status.

Use a consistent legend.

Allow users to return to the standard 3D map appearance.

Do not infer accessibility from map colors or categories.

## 3.5 Dashboard design

The interface should feel like an integrated GIS analytical application, not a generic admin template.

Design principles:

- Consistent with the existing application.
- Professional, restrained visual hierarchy.
- Semi-transparent floating surfaces.
- Legible numerical typography.
- Clear chart legends.
- Responsive layout.
- Accessible color contrast.
- Keyboard-accessible controls.
- Appropriate tooltips.
- Smooth but restrained transitions.

Support desktop, tablet, and mobile layouts.

On smaller screens, use a drawer or bottom-sheet pattern if more appropriate than a floating side panel.

Do not obstruct map controls or interfere with touch gestures.

## 3.6 Data-status presentation

Every metric must visually distinguish:

- Verified.
- Provisional.
- Unavailable.
- Invalid.

Do not use a misleading zero for unavailable values.

Do not display percentages when the denominator is unverified or inappropriate.

For charts containing non-additive categories, clearly explain the overlap.

For incomplete floors, display useful validated information while explicitly identifying unavailable metrics.

## Stage 3 deliverables

- Working analytical dashboard.
- Semi-transparent map overlay.
- Collapsible analytical side panel.
- Interactive charts.
- Map/chart synchronization.
- Analytical map visualization modes.
- Responsive and accessible behavior.

**STOP after Stage 3.**

---

# STAGE 4 — BUILDING-WIDE ANALYSIS, COMPARISON AND REPORTING

Extend the floor-level analysis into a building-wide analytical interface.

## 4.1 Building-wide comparisons

Allow users to compare F0–F7 using:

- Verified gross floor area.
- Mapped polygon coverage.
- Functional category areas.
- Access classification areas.
- Confirmed physical-obstruction areas.
- Data-completeness indicators.

Only aggregate comparable, non-overlapping metrics.

Do not report an eight-floor building total as complete if any required floor is missing validated data.

Instead, display a clearly labeled partial total with its included floors and exclusions.

## 4.2 Interactive comparison

Selecting a floor from a comparison chart should update the existing floor visualization.

Selecting a category should filter or highlight relevant features where supported.

Provide clear legends and units.

## 4.3 Analytical reporting

Implement export capability for validated analysis results, preferably CSV and JSON initially.

Exports must include:

- Floor.
- Metric.
- Value.
- Units.
- Verification status.
- Methodology.
- Data provenance.
- Warnings.

Do not export provisional results without their status and limitations.

## 4.4 Future extensibility

Structure the analytical framework so future features can reuse the validated classification and geometry layers.

Potential future analyses include:

- Detailed obstruction analysis.
- Net usable space analysis.
- Accessibility and circulation analysis.
- Space utilization.
- Evacuation and egress analysis.
- Floor-to-floor spatial relationships.

Do not implement these future analyses during this phase unless required for the defined metrics.

Do not replace the existing routing engine.

## Stage 4 deliverables

- Building-wide comparison dashboard.
- Floor comparison interactions.
- Exportable analytical results.
- Documented reusable architecture.

**STOP after Stage 4.**

---

# STAGE 5 — TESTING, QUALITY ASSURANCE AND FINAL INTEGRATION

## 5.1 Required automated tests

Use the repository's existing testing framework.

Cover at least:

1. Correct known-polygon area.
2. Polygon holes.
3. MultiPolygon geometry.
4. Nested room and footprint polygons.
5. Overlapping feature unions.
6. Invalid geometry.
7. Missing complete floor boundaries.
8. Unknown owner classifications.
9. Historical and provisional owner decisions.
10. Duplicate or stale source identifiers.
11. Different floors sharing OBJECTIDs.
12. Mixed shelving and aisle polygons.
13. Restricted rooms that are not physical obstructions.
14. Staircases and accessibility classification.
15. Emergency-only versus routine-access classification.
16. Missing source CRS.
17. Correct m² and ft² conversions.
18. Unavailable metric handling.
19. Category chart interaction.
20. 3D map highlighting.
21. Floor selection synchronization.
22. Dashboard collapse and expansion.
23. Building-wide partial totals.
24. Export provenance.
25. Preservation of existing routing.
26. Preservation of Floor Above and Below Analysis.

Use deterministic fixtures with independently established expected values.

## 5.2 Regression checks

Verify that:

- The existing 3D map loads.
- Floor switching works.
- Search works.
- Room selection works.
- Routing works.
- Floor Above and Below Analysis works.
- The new dashboard opens and closes correctly.
- Chart selections do not break map interaction.
- The application builds successfully.

Run the repository's actual test and build commands.

Where applicable, run:

`npm test -- --run`

`npm run build`

Inspect package scripts before assuming these commands are correct.

Do not claim tests passed if they were not executed.

## 5.3 Production safeguards

Do not silently change:

`data/space-analytics/current.json`

or its existing production-activation semantics.

If it currently contains:

`"production_activation": false`

preserve that setting unless there is an explicitly justified and approved migration.

The new interface may operate with verified and clearly labeled provisional results under a separate feature flag.

Do not enable production-authoritative metrics merely because the dashboard renders successfully.

## 5.4 Final documentation

Produce a final report describing:

- Architecture.
- Changed files.
- Imported verification data.
- Source identifier reconciliation.
- Implemented metrics.
- Available floor-level results.
- Unavailable measurements.
- Dashboard functionality.
- Tests executed.
- Test results.
- Remaining limitations.
- Future implementation priorities.

Separate implemented functionality from unverified scientific findings.

## Stage 5 deliverables

- Tested integrated implementation.
- Regression-test report.
- Final data-quality report.
- Technical documentation.
- Remaining-issues register.
- Final implementation summary.

**STOP after Stage 5 and present the completed implementation for review.**

---

# GLOBAL IMPLEMENTATION RESTRICTIONS

These restrictions apply throughout all five stages.

1. Do not fabricate GIS measurements.
2. Do not assume a feature is owner-approved because it appears in a verification register.
3. Do not silently modify source GeoJSON.
4. Do not overwrite owner-verification files.
5. Do not treat staff-restricted areas as physical obstructions.
6. Do not treat public-access areas as automatically walkable.
7. Do not treat book-collection zones as entirely shelving or entirely circulation.
8. Do not calculate net walkable area without sufficient geometry.
9. Do not double-count nested or overlapping polygons.
10. Do not claim a floor has a verified gross footprint without sufficient evidence.
11. Do not modify existing routing logic.
12. Do not break Floor Above and Below Analysis.
13. Do not replace the existing application architecture unnecessarily.
14. Do not fabricate test results.
15. Do not promote provisional results into authoritative production metrics.
16. Do not silently resolve contradictory historical evidence.
17. Do not treat the F0 reconstructed register as universally approved.
18. Do not use mock dashboard statistics in the final analytical interface.

---

# REQUIRED REPORT FORMAT AT EACH STAGE

At the end of every stage, report:

**Stage completed:** Name and number.

**Files created:** Exact paths.

**Files modified:** Exact paths.

**Implementation completed:** Actual working capabilities.

**Validation:** Commands executed and results.

**Data limitations:** Missing inputs, unresolved classifications, or geometry issues.

**Regression status:** Whether protected existing functionality was tested.

**Next stage:** Proposed work only; do not execute until authorized.

---

# INITIAL EXECUTION INSTRUCTION

Read and understand this complete specification.

Inspect the current repository, including the eight JSON files in `data/owner-verification/`.

Execute **STAGE 1 ONLY: Repository Audit and Owner-Data Reconciliation**.

Do not implement Stage 2, Stage 3, Stage 4, or Stage 5 yet.

At the end of Stage 1, provide the required report and stop for my review and authorization.

The eventual success criterion for the entire project is a functional, scientifically defensible, visually immersive Floor Area & Space Analysis dashboard integrated into the existing Morris3D-IndoorMap application, using owner-verified data where available and transparently reporting unresolved measurements.