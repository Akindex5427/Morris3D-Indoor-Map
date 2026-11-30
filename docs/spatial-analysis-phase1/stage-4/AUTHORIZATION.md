# STAGE 4 AUTHORIZATION — Building-Wide Analysis, Comparison and Reporting

## Morris3D-IndoorMap — Spatial Analysis Phase 1

I have reviewed the Stage 3 implementation, remediation reports, independent-review evidence package, and validation results.

Stage 3 is accepted for progression, subject to its documented scientific limitations, unresolved owner-verification issues, and existing baseline regression failures.

I authorize **Stage 4 ONLY** of the original CODEX MASTER IMPLEMENTATION SPECIFICATION, subject to the conditions below.

**Do not begin Stage 5. Do not deploy or activate production spatial analysis.**

---

## 1. Scope of authorization

Implement Stage 4 — Building-Wide Analysis, Comparison and Reporting, as defined in Sections 4.1–4.4 of the original master specification.

Extend the existing Stage 3 Floor Area & Space Analysis dashboard to provide:

1. Building-wide analytical comparisons across F0–F7.
2. Interactive cross-floor comparison and map synchronization.
3. Defensible building-wide aggregation where supported by the available geometry and evidence.
4. Exportable analytical results in CSV and JSON formats.
5. Explicit metric availability, provenance, verification status, and data-quality reporting.
6. A reusable analytical architecture supporting future extensions.

Integrate these capabilities into the existing React/Vite/Deck.gl/Mapbox application.

Reuse the established Stage 1 classification and provenance infrastructure, Stage 2 analytical engine, and Stage 3 dashboard.

Do not create a separate analytical application.

Do not replace or unnecessarily refactor existing components.

Preserve the current Stage 3 interface, including the floating summary, collapsible analytical panel, floor comparison chart, four analytical map modes, and bidirectional chart–map synchronization.

---

## 2. Mandatory Stage 3 baseline and source-integrity verification

Before implementing Stage 4:

- Inspect the actual current repository and confirm the active branch is `feature/spatial-analysis-phase1`.
- Review the original master specification.
- Review Stage 1 reconciliation and readiness findings.
- Review Stage 2 metric availability and calculation documentation.
- Review Stage 3 remediation reports and independent-review evidence.
- Confirm that the current Stage 2 calculation artifact and manifest match their expected checksums.
- Verify current F0–F7 source hashes and geometry fingerprints against the analytical artifact.
- Identify existing Stage 3 components and state-management mechanisms that can be reused.

Do not recalculate or replace the validated Stage 2 analytical artifact unless a demonstrable defect makes correction essential.

If a Stage 2 calculation defect is discovered, document it and stop for authorization before modifying the approved engine or evidence.

Do not silently modify source geometries, classification records, owner decisions, or calculation methodology.

### Existing regression baseline

The accepted Stage 3 remediation reports:

- 416 automated tests passed.
- 18 existing baseline failures.
- 0 skipped tests.
- 57 browser scenarios passed.
- Production build passed.
- No newly introduced automated regression failures.

Treat these results as the established Stage 3 comparison baseline, subject to verification against the repository's retained evidence.

Do not suppress, delete, skip, or rewrite failing tests merely to obtain a green test suite.

---

## 3. Mandatory building-wide metric availability restrictions

Use the Stage 2 metric availability matrix as a binding scientific constraint.

The currently established availability is:

| Metric | Status across F0–F7 |
|---|---|
| Gross floor area | UNAVAILABLE |
| Mapped polygon coverage | Technically VERIFIED |
| Functional classification area | PROVISIONAL |
| Access classification area | PROVISIONAL |
| Physical obstruction area | UNAVAILABLE |
| Net usable or walkable area | UNAVAILABLE |

These statuses must remain unchanged unless new, independently supportable evidence is established and explicitly approved.

### 3.1 Gross floor area

Do not calculate or display a verified building-wide gross floor area without validated complete floor footprints.

Do not substitute mapped polygon coverage for gross floor area.

Where gross floor area is unavailable, display an explicit unavailable status and explanation.

### 3.2 Mapped polygon coverage

Use Stage 2 metric B for building-wide comparisons.

Mapped polygon coverage represents the dissolved union of eligible mapped polygons on each floor.

A sum across floors may be reported only as an explicitly labeled aggregate of mapped horizontal floor-level coverage, with the included floors, units, methodology, and verification status.

Do not label this sum:

- Gross building area.
- Net usable building area.
- Total walkable area.
- Total occupied floor area.

Preserve the distinction between horizontal projected grid area and actual 3D surface area.

### 3.3 Functional classification area

Use Stage 2 metric C.

Preserve provisional classification status.

Respect existing exclusive/shared allocation rules.

Do not add overlapping category areas as though they represent mutually exclusive physical space.

Unknown, mixed, ambiguous, and shared allocations must remain separately identifiable.

### 3.4 Access classification area

Use Stage 2 metric D.

Preserve provisional classification status.

Do not infer physical accessibility, wheelchair accessibility, connected circulation, or walkability from access classification.

Restricted access does not imply physical obstruction.

### 3.5 Physical obstruction and net usable area

Physical obstruction and net usable/walkable area remain UNAVAILABLE.

Do not generate fabricated building-wide totals.

Do not treat missing measurements as zero.

Do not estimate shelving obstruction using arbitrary percentages.

Do not infer walkable space from uncovered polygons.

Preserve the F0 historical uncovered-area restriction. The historical 2,389.946 m² result must not be reused as a verified current measurement.

---

## 4. Building-wide aggregation and comparison engine

Implement a reusable building-wide aggregation layer using validated Stage 2 results.

Do not duplicate geometry calculations unnecessarily.

The aggregation layer must:

1. Accept per-floor analytical results with their existing metric contracts.
2. Validate floor identity and source-version consistency.
3. Validate measurement units and methodology.
4. Reject incompatible metrics from aggregation.
5. Distinguish additive, non-additive, and unavailable measurements.
6. Prevent double counting within floors.
7. Preserve separate floor identities when summing horizontal coverage across levels.
8. Track included and excluded floors.
9. Propagate verification status and warnings.
10. Return explicit unavailable or partial results when required evidence is missing.

### Partial totals

If a building-wide total cannot include all required floors, do not present it as complete.

Instead, provide:

- The calculated partial value, where defensible.
- Included floors.
- Excluded floors.
- Reasons for exclusion.
- Units.
- Calculation methodology.
- Verification status.
- Relevant data-quality warnings.

Do not use zero as a substitute for unavailable data.

### Classification aggregation

Where category allocations overlap, preserve the Stage 2 exclusive/shared allocation model.

Do not sum independent category unions into a purported building-wide total unless their non-overlapping accounting has been established.

Clearly label non-additive category comparisons.

### Provenance

Every aggregate result must retain traceability to its contributing floor-level metrics, source datasets, calculation versions, and verification evidence.

A technically valid calculation must not automatically become an owner-authoritative result.

---

## 5. Mandatory building-wide dashboard functionality

Extend the existing Stage 3 analytical interface.

### 5.1 Building-wide comparison view

Provide an interactive comparison view covering F0–F7.

Include:

- Mapped polygon coverage.
- Functional category comparisons.
- Access classification comparisons.
- Verification and data-completeness indicators.
- Explicit unavailable states for unsupported metrics.

Use consistent units and labels.

Distinguish verified technical measurements from provisional classifications.

Do not display unsupported percentages or imply that mapped coverage represents the percentage of a complete building footprint.

### 5.2 Cross-floor interactions

Implement the interactive behavior required by Section 4.2 of the original specification.

Selecting a floor in a building-wide comparison must update the existing floor visualization.

Selecting a category must highlight or filter relevant source features where supported.

Preserve:

- Existing floor-switching behavior.
- Map camera state where appropriate.
- Existing room selection.
- Routing and multi-floor navigation.
- Floor Above and Below Analysis.
- Stage 3 analytical map modes.
- Existing chart-to-map and map-to-chart synchronization.

Ensure that changing floors clears or updates stale analytical selections appropriately.

Do not create conflicting independent floor states.

### 5.3 Visual design

Maintain the established immersive GIS dashboard design.

Use the existing floating overlay and analytical panel architecture.

Building-wide comparisons must remain readable and usable on desktop, tablet, and mobile layouts.

Do not obstruct essential map controls.

Preserve keyboard accessibility, clear legends, readable contrast, and responsive behavior.

Avoid unnecessary dependencies and excessive rendering overhead.

---

## 6. Analytical exports — CSV and JSON

Implement export capability for validated analytical results.

Support both CSV and JSON.

Exports must reflect the actual analytical results shown in the application.

Do not generate illustrative, mock, or hardcoded values.

### Required export fields

Each exported metric record must include, where applicable:

- Floor or building-wide scope.
- Metric identifier.
- Metric name.
- Numeric value or explicit null.
- Units.
- Calculation status.
- Verification status.
- Source dataset identity.
- Source version or checksum.
- Calculation methodology.
- Calculation artifact or manifest version.
- Included floors.
- Excluded floors.
- Warnings.
- Data-quality limitations.
- Provenance references.

For unavailable measurements, preserve null values and the reason for unavailability.

Do not export an unavailable metric as numeric zero.

For provisional classifications, preserve their provisional status in every relevant exported record.

### Export consistency

Ensure that:

1. CSV and JSON exports agree numerically.
2. Exported results match the displayed analytical results.
3. Floor-level and building-wide results remain distinguishable.
4. Non-additive classifications are explicitly identified.
5. Missing floor evidence is disclosed.
6. No export silently promotes provisional data to verified status.

Add deterministic tests for export values, formatting, null handling, status propagation, and provenance.

---

## 7. Known baseline failures and Stage 4 dependency assessment

The existing 18 automated failures must remain visible and documented.

Their known categories are:

- Six F6 floor-synchronization failures.
- One spatial-relationship failure.
- Two feature-color failures.
- Nine routing-anchor failures.

Before implementing building-wide calculations that depend on floor synchronization or spatial relationships, assess whether these failures could invalidate the proposed results.

Do not assume that unchanged baseline failures are harmless.

If a known failure affects Stage 4 calculations:

- Identify the affected functionality.
- Explain the dependency.
- Isolate or disable the unsupported calculation where necessary.
- Preserve the underlying evidence.
- Report the limitation.

If the failure prevents a mandatory Stage 4 requirement from being implemented defensibly, stop and request authorization for the required correction.

Do not undertake unrelated baseline repairs as part of Stage 4.

Do not modify the existing routing engine.

---

## 8. Future extensibility restrictions

Structure Stage 4 analytical components for reuse by future capabilities.

Potential future work includes:

- Detailed physical obstruction analysis.
- Net usable space analysis.
- Accessibility and circulation analysis.
- Space utilization.
- Evacuation and egress analysis.
- Floor-to-floor spatial relationships.

Do not implement these future capabilities during Stage 4.

Do not invent missing source geometry or owner-verification evidence to enable them.

Maintain clear separation between:

- Source data.
- Owner interpretation.
- Geometric calculation.
- Analytical aggregation.
- Dashboard presentation.
- Export formatting.

Document reusable interfaces and extension points.

---

## 9. Regression protection and production safeguards

Preserve all existing application functionality.

Specifically protect:

- 3D building visualization.
- F0–F7 floor switching.
- Room search.
- Room selection.
- Single-floor routing.
- Multi-floor routing.
- Floor Above and Below Analysis.
- Existing floor relationships.
- Stage 3 analytical charts.
- Four analytical map modes.
- Analytical highlighting.
- Floating summary and collapsible panel.
- Light/dark themes.
- Mobile responsiveness.
- Camera preservation.

Do not modify Netlify deployment configuration.

Do not merge into `master`.

Do not push changes or deploy.

Remain on:

`feature/spatial-analysis-phase1`

Preserve the existing production-activation safeguards, including the semantics of:

`data/space-analytics/current.json`

Do not activate production-authoritative spatial analysis.

---

## 10. Mandatory testing and validation

Implement automated tests for the Stage 4 aggregation and export functionality.

Include deterministic fixtures with independently established expected results.

Test at least:

1. Correct building-wide aggregation of comparable mapped coverage.
2. Preservation of separate floor identities.
3. Partial totals when floors are missing.
4. Rejection of incompatible measurement units.
5. Rejection of incompatible calculation methods.
6. Prevention of double counting.
7. Exclusive/shared category allocation handling.
8. Unavailable gross floor area.
9. Unavailable physical obstruction.
10. Unavailable net usable area.
11. Provisional functional classifications.
12. Provisional access classifications.
13. Unknown and mixed classifications.
14. Source-version and checksum mismatch behavior.
15. Correct floor selection from comparison charts.
16. Category-to-map highlighting.
17. Clearing stale selections after floor changes.
18. CSV export correctness.
19. JSON export correctness.
20. Exported provenance and warnings.
21. Missing-value and null handling.
22. Consistency between displayed and exported results.
23. Preservation of routing.
24. Preservation of Floor Above and Below Analysis.
25. Responsive and accessible dashboard behavior.

Run the repository's actual full automated test suite and production build.

Perform browser-level validation of the new building-wide interactions.

Compare the complete test results against the accepted Stage 3 baseline:

**416 passed, 18 existing failures, 0 skipped.**

Report:

- New passing tests.
- New failures.
- Existing unchanged failures.
- Skipped tests.
- Build errors and warnings.
- Browser interaction results.

Do not claim the entire test suite passes while the existing 18 failures remain.

Do not suppress tests to improve reported results.

---

## 11. Mandatory Stage 4 deliverables

At the end of Stage 4, provide:

1. Complete Stage 4 implementation report.
2. Exact list of files created.
3. Exact list of files modified.
4. Building-wide aggregation architecture and calculation contracts.
5. F0–F7 comparison results and metric-availability matrix.
6. Building-wide totals with explicit completeness and verification statuses.
7. Functional and access classification comparison results.
8. CSV and JSON export examples.
9. Export schema and provenance documentation.
10. Automated test results and full regression comparison.
11. Browser-level integration validation.
12. Production build results.
13. Confirmation that protected Stage 1 and Stage 2 data remain unchanged.
14. Confirmation that existing Stage 3 functionality remains operational.
15. Known limitations and unresolved issues.
16. Recommendations for Stage 5 testing and final integration.

Save the Stage 4 reports and supporting evidence under:

`docs/spatial-analysis-phase1/stage-4/`

Include machine-readable validation results wherever feasible.

Document any unavailable metrics and unresolved owner-verification dependencies.

---

## 12. Required completion report format

At completion, report:

**Stage completed:** Stage 4 — Building-Wide Analysis, Comparison and Reporting.

**Files created:** Exact paths.

**Files modified:** Exact paths.

**Implementation completed:** Actual working capabilities.

**Validation:** Commands executed and results.

**Data limitations:** Missing evidence, unresolved classifications, and unavailable metrics.

**Regression status:** Comparison with the accepted Stage 3 baseline.

**Next stage:** Stage 5 proposed work only.

Do not claim that Stage 5 has started.

---

## 13. Final authorization boundary

This authorization covers **Stage 4 ONLY**.

Do not begin Stage 5.

Do not merge into `master`.

Do not push changes.

Do not deploy.

Do not modify Netlify configuration.

Do not enable production-authoritative spatial analysis.

Do not silently change source GeoJSON, owner-verification registers, Stage 2 calculations, or protected analytical evidence.

When Stage 4 implementation and validation are complete, **STOP**.

Present the full implementation report, validation evidence, unresolved issues, and regression comparison for independent review.

**Await my explicit authorization before proceeding to Stage 5.**