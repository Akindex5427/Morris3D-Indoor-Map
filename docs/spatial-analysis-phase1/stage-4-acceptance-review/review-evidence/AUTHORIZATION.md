# CODEX PROMPT — STAGE 4 INDEPENDENT ACCEPTANCE AND STAGE 5 READINESS REVIEW

## Project

Morris3D-IndoorMap — Morris Library, Southern Illinois University Carbondale

Current development branch: `feature/spatial-analysis-phase1`

**Authorization: AUDIT ONLY. No implementation or remediation is authorized.**

## Objective

Conduct an independent, evidence-based technical acceptance review of the completed Stage 4 — Building-Wide Analysis, Comparison and Reporting.

Determine whether Stage 4 meets its authorized requirements and whether the repository is ready to proceed to Stage 5 — Final Testing, Quality Assurance, and Integration.

Do not begin Stage 5.

Do not assume that the Stage 4 completion report proves successful implementation. Independently inspect the actual source code, analytical outputs, tests, and browser behavior.

## 1. Repository and Scope Verification

Inspect the current repository and confirm:

- The active branch is `feature/spatial-analysis-phase1`.
- Stage 4 modifications remain within the authorized scope.
- No protected Stage 1 or Stage 2 evidence was altered.
- No original GeoJSON source geometry was modified.
- No unauthorized dependencies, routing changes, deployment changes, or production activation occurred.
- No push, merge, or deployment was performed.

Compare the repository against the accepted pre-Stage-4 baseline.

Identify all modified, added, deleted, and untracked files.

Do not assume that untracked files are unauthorized; distinguish expected Stage 4 additions from unexpected changes.

## 2. Building-Wide Analytical Verification

Independently inspect the implementation and verify that:

1. All eight floors, F0–F7, participate in building-wide analysis when their evidence passes validation.
2. The reported 35,106.92 m² is reproducible from the authenticated Stage 2 analytical artifact.
3. Building-wide mapped coverage is calculated by summing compatible per-floor horizontal coverage, without incorrectly dissolving vertically distinct floors together.
4. No source geometry is recalculated, silently repaired, or modified by Stage 4.
5. Missing or invalid floor data produces explicitly partial or unavailable results, rather than fabricated zero values.
6. Duplicate floor identities, mismatched source hashes, invalid provenance, and incompatible measurement methods are rejected.
7. Functional and access classifications remain provisional.
8. Category unions are not incorrectly added across overlapping categories.
9. Exclusive/shared category allocations conserve the validated semantic union.
10. Gross floor area, physical obstruction, net usable/walkable area, and historical F0 uncovered area remain unavailable without independently approved evidence.

Verify that all reported quantities retain their correct units, methodology, calculation status, verification status, and provenance.

## 3. Dashboard and User Interaction Verification

Inspect the actual React components and application behavior.

Verify that:

- Stage 3 dashboard functionality remains intact.
- Building-wide comparisons display correct values and statuses.
- F0–F7 comparison charts remain available.
- Cross-floor highlighting selects the correct source features.
- Changing floors does not leave stale analytical highlights.
- Same-floor selections do not unnecessarily reset search, routing, or camera state.
- Existing room search and routing functionality remain usable.
- The existing map and floor controls remain authoritative.
- Compact, expanded, and mobile dashboard layouts work.
- Keyboard navigation, focus indicators, ARIA labels, and contrast remain acceptable.

Test representative scenarios on F0, F1, F3, F6, F7, and F-ALL where applicable.

Pay particular attention to the known historical F6 synchronization and routing-related failures.

## 4. CSV and JSON Export Verification

Independently inspect the export implementation.

Verify:

- CSV and JSON are generated from the same validated analytical records used by the dashboard.
- Exported numeric values preserve calculation precision.
- Null values remain null and are not converted to zero.
- Partial results identify included and excluded floors and their reasons.
- Provisional and unavailable statuses are preserved.
- Source identifiers, checksums, methodology, and provenance are retained.
- CSV escaping, embedded quotes, line breaks, and spreadsheet-formula injection protection work correctly.
- Repeated exports of unchanged inputs are deterministic.
- Browser download controls produce valid files matching the displayed analysis.

Perform actual export tests, not only source-code inspection.

## 5. Automated Regression Verification

Run the complete automated test suite.

Capture the full raw test output and machine-readable results.

The reported Stage 4 baseline is:

- 465 total tests
- 447 passed
- 18 failed
- 0 skipped
- 0 new final failures

Independently verify these numbers.

Compare all current failures against the accepted pre-Stage-4 failure baseline.

The historical failure families are:

- Six F6 floor-synchronization failures
- One spatial-relationship failure
- Two feature-color failures
- Nine routing-anchor failures

For each failing test, determine whether its identity and failure mechanism match the historical baseline.

Do not classify a failure as historical merely because the total number of failures is unchanged.

Report any newly failing, changed, or unexpectedly passing tests separately.

Do not modify existing tests to make the suite pass.

## 6. Browser Regression Verification

Run the Stage 4 browser regression scenarios against the actual application.

The completion report claims 77 successful final browser scenarios.

Independently confirm the coverage and results, including:

- Floor switching and building comparisons
- Category and coverage selections
- Cross-floor highlighting
- Existing room search and routing
- Dashboard state preservation
- CSV and JSON downloads
- Loading, missing-data, and error states
- Responsive layouts
- Keyboard and accessibility behavior

Record the exact number of scenarios executed, passed, failed, and skipped.

Capture screenshots and browser-console errors.

Do not claim that browser scenarios passed unless they were actually executed.

## 7. Production Build Verification

Run the production build locally without deploying it.

Capture:

- Exact build command
- Exit code
- Full build log
- Build warnings
- Bundle-size observations
- Any new build regressions

A successful build with warnings must be reported accurately.

## 8. Data Integrity and Provenance Verification

Verify the Stage 2 artifact checksum, calculation manifest, protected inputs, and source geometry fingerprints.

Confirm that all 1,610 source-feature identities remain accounted for across F0–F7.

Preserve the known F0 owner-source checksum mismatch and the unresolved owner-authority limitations.

Confirm that technical source verification has not been misrepresented as owner approval.

Document any discrepancy between the Stage 4 report and actual repository evidence.

## 9. Stage 5 Readiness Assessment

Provide a formal assessment using these outcomes:

**PASS:** Stage 4 satisfies its authorized requirements, and no unresolved issue blocks Stage 5.

**PASS WITH CONDITIONS:** Stage 4 satisfies its core requirements, but documented limitations or nonblocking defects require explicit Stage 5 treatment.

**FAIL:** Material requirements are missing, scientific integrity is compromised, or new regressions prevent acceptance.

Classify each finding as:

- BLOCKER
- HIGH
- MEDIUM
- LOW
- INFORMATIONAL

For every finding, include:

- Finding ID
- Severity
- Requirement affected
- Actual evidence
- Exact file path and line number where applicable
- Reproduction steps
- Impact
- Recommended corrective action
- Whether it blocks Stage 5

Explicitly assess whether the 18 historical test failures are acceptable as documented Stage 5 risks or whether any require remediation before Stage 5 begins.

Do not silently waive them.

## 10. Required Deliverables

Create the following files under:

`docs/spatial-analysis-phase1/stage-4-acceptance-review/`

1. `ACCEPTANCE-REPORT.md` — formal findings, evidence, and overall verdict.
2. `REQUIREMENTS-MATRIX.md` — each Stage 4 requirement mapped to implementation and validation evidence.
3. `REGRESSION-COMPARISON.md` — exact comparison with the accepted historical failure baseline.
4. `STAGE-5-READINESS.md` — blockers, risks, prerequisites, and recommended Stage 5 scope.
5. `FILES.md` — exact inventory of review artifacts and any repository changes.
6. `full-tests.json` — raw machine-readable automated test results.
7. `browser-results.json` — executed browser scenario results.
8. `build.log` — complete production build output.
9. `integrity-verification.json` — source and artifact integrity checks.
10. `review-evidence/` — relevant screenshots, export samples, and supporting evidence.

If any required verification cannot be performed, mark it **NOT VERIFIED**, explain why, and identify the evidence needed.

Do not fabricate test results or screenshots.

The only authorized filesystem changes are creation of review documentation and evidence under the specified review directory. Any unavoidable temporary build/test outputs must not be committed.

## 11. Strict Preservation Rules

You are NOT authorized to:

- Begin Stage 5
- Modify application source code
- Modify existing tests
- Repair the 18 baseline failures
- Recalculate or modify Stage 2 analytical data
- Change owner-verification registers
- Modify original GeoJSON geometry
- Add dependencies
- Change production feature flags
- Change Git branches
- Commit, push, merge, or deploy
- Modify Netlify configuration

If an issue requires code changes, document it and recommend a separate remediation authorization.

## Final Response Format

When the audit is complete, report:

**Stage reviewed:** Stage 4 — Building-Wide Analysis, Comparison and Reporting

**Overall verdict:** PASS / PASS WITH CONDITIONS / FAIL

**Requirements:** Number passed, failed, and not verified

**Automated tests:** Passed / failed / skipped, with baseline comparison

**Browser scenarios:** Passed / failed / skipped

**Production build:** Passed / failed

**Scientific and source integrity:** Verified / not verified, with limitations

**Blocking findings:** Exact count and identifiers

**Stage 5 readiness:** READY / READY WITH CONDITIONS / NOT READY

**Files created:** Exact paths

**Files modified outside review evidence:** None, or disclose every deviation

**Stage 5 started:** NO

**Production deployment performed:** NO

Stop after completing the review. Await explicit authorization for any remediation or Stage 5 implementation.