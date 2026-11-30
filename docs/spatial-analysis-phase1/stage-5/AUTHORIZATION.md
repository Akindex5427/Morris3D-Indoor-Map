# STAGE 5 IMPLEMENTATION AUTHORIZATION
## Morris3D-IndoorMap — Spatial Analysis Phase 1
### Final Testing, Quality Assurance, Regression Remediation & Integration Validation

**Authorization:** Stage 5 implementation and QA only  
**Working branch:** `feature/spatial-analysis-phase1`  
**Project:** Morris3D-IndoorMap — Morris Library, Southern Illinois University Carbondale  
**Production deployment:** NOT AUTHORIZED  
**Git merge, commit or push:** NOT AUTHORIZED  
**Final project acceptance:** NOT AUTHORIZED

---

# 1. MISSION

Execute Stage 5 of the Spatial Analysis Phase 1 project.

Stages 1–4 established the analytical data foundation, area-calculation engine, immersive dashboard, building-wide aggregation, and export capabilities. Stage 4 also underwent remediation and independent acceptance review.

Your responsibility is to verify that these capabilities function correctly, reliably, and safely as part of the complete Morris3D-IndoorMap application.

Stage 5 is not a new feature-development stage.

Its primary purposes are:

1. End-to-end integration testing.
2. Investigation and controlled remediation of documented regressions.
3. Verification of the 18 historical automated test failures.
4. Functional and visual QA of the spatial-analysis interface.
5. Validation of scientific and numerical integrity.
6. Routing and Floor Above/Below Analysis compatibility.
7. Browser, accessibility, responsiveness, and performance testing.
8. Export and provenance integrity.
9. Production-build and feature-flag safety.
10. Preparation of a complete independent acceptance evidence package.

**Do not expand the scientific scope or invent new analytical capabilities.**

Do not interpret this authorization as permission to deploy the application.

---

# 2. REQUIRED PRE-IMPLEMENTATION AUDIT

Before modifying any application source, inspect the existing repository and all available documentation for Stages 1–4.

At minimum, inspect:

- Stage 1 repository audit, owner reconciliation, and readiness documents.
- Stage 2 calculation report and metric-availability documentation.
- Stage 3 implementation and remediation reports.
- Stage 4 implementation and acceptance reports.
- Stage 4 remediation reports.
- Stage 4 independent remediation acceptance reports.
- Existing source-integrity manifests.
- Existing test baselines and browser evidence.
- Existing unresolved-issues registers.

Relevant documentation locations include:

`docs/spatial-analysis-phase1/`

`docs/spatial-analysis-phase1/stage-4-remediation/`

`docs/spatial-analysis-phase1/stage-4-remediation-acceptance/`

Verify the actual filenames and paths before relying on them.

If the Stage 4 acceptance documents contain unresolved blockers or a NOT READY verdict, **stop before implementation and report the discrepancy**.

Do not substitute a previous implementation report for an independent acceptance report.

## Establish a baseline

Record:

- Git branch and HEAD.
- Working-tree status.
- Existing tracked and untracked changes.
- Current dependency versions.
- Node.js and package-manager versions.
- Production build baseline.
- Full automated test baseline.
- Existing browser regression baseline.
- Protected source checksums.
- Stage 2 analytical artifact checksum.
- Current production feature-flag state.

Do not reset, clean, overwrite, or discard pre-existing working-tree changes.

Create a dedicated Stage 5 evidence directory:

`docs/spatial-analysis-phase1/stage-5/`

Preserve the earlier stage reports unchanged.

---

# 3. SCIENTIFIC INTEGRITY — NONNEGOTIABLE

Stage 5 must preserve the authenticated Stage 2 scientific model.

## 3.1 Area measurement methodology

The approved methodology uses:

- EPSG:32616.
- Two-dimensional horizontal projected area.
- Polygon union coverage.
- Source-preserving geometry validation.
- Existing calculation and provenance versions.

The authenticated Stage 2 artifact SHA-256 is:

`4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`

The calculation version is:

`morris-area-engine/v1:sha256:caa1479ccc49a3e3a2483c1841997afb1637729920059ca4623942be77400c3f`

Do not change these artifacts or recalculate their results using a different methodology.

## 3.2 Reference measurements

The expected mapped polygon coverage values are:

| Floor | Area (m²) |
|---|---:|
| F0 | 5630.92474451664 |
| F1 | 5569.212031039911 |
| F2 | 4335.906537076231 |
| F3 | 2883.862927776302 |
| F4 | 2384.5888022828735 |
| F5 | 5697.771013230615 |
| F6 | 4292.269770203395 |
| F7 | 4312.387576991141 |

Expected building-wide total:

**35106.92340311711 m²**

Expected partial total excluding F6:

**30814.653632913716 m²**

These represent mapped horizontal polygon union coverage, not gross floor area, actual unobstructed area, or verified walkable space.

Verify numerical consistency throughout the application, including exports and dashboard summaries.

## 3.3 Metric availability

Preserve the approved classifications:

| Metric | Status |
|---|---|
| A — Gross floor area | UNAVAILABLE |
| B — Mapped polygon union coverage | Technically VERIFIED, subject to source verification |
| C — Functional classification | PROVISIONAL |
| D — Access classification | PROVISIONAL |
| E — Physical obstruction | UNAVAILABLE |
| F — Net usable/walkable area | UNAVAILABLE |

Preserve the historical F0 owner-source mismatch.

Do not promote technical source verification into owner approval.

Do not infer physical accessibility, walkability, or obstruction from functional categories or routing geometry.

## 3.4 Protected evidence

Do not modify:

- Original F0–F7 GeoJSON.
- Eight owner-verification registers.
- The 1,610 source-feature identities.
- Source geometry fingerprints.
- Stage 1 owner decisions.
- Stage 2 analytical artifacts.
- Stage 2 methodology and provenance.
- Historical F0 reconstruction evidence.
- Previous independent acceptance reports.

Any proposed scientific-data correction is outside Stage 5 authorization and requires separate owner approval.

---

# 4. STAGE 5 EXECUTION STRATEGY

Perform Stage 5 in five controlled work packages.

Do not skip directly to final reporting.

Each package must produce verifiable evidence before proceeding.

## WORK PACKAGE 5A — Baseline and Failure Triage

### Objective

Determine the exact current condition of the application and classify every known historical failure.

Run the complete automated test suite without changing tests.

The reported Stage 4 remediation baseline was:

- 474 tests total.
- 456 passed.
- 18 failed.
- 0 skipped.

The historical 18 failures were previously grouped as:

- Six F6 synchronization failures.
- One spatial relationship failure.
- Two feature-color failures.
- Nine route-anchor failures.

Verify these classifications against actual test identities and failure messages.

For each failure, document:

1. Exact test name and file.
2. First known failing stage, if established by evidence.
3. Actual failure mechanism.
4. Whether the failure is reproducible.
5. Whether it affects user-visible behavior.
6. Whether it is caused by production code, test assumptions, fixture drift, or environmental conditions.
7. Severity and regression risk.
8. Recommended correction.
9. Whether the correction is within Stage 5 authorization.

Do not label a failure historical solely because it was present in an earlier report.

### Remediation rules

You may correct an application defect when:

- The expected behavior is established by existing requirements or independently verified baseline behavior.
- The correction is narrow.
- Protected scientific evidence is not changed.
- Routing behavior is not silently redefined.
- Existing valid assertions are preserved.
- The correction has regression tests.

You may correct an obsolete test only when independent evidence establishes that the assertion no longer represents the approved application contract.

Document any such change explicitly, including the original and revised assertion and the supporting evidence.

Never weaken assertions merely to obtain a passing suite.

Do not hide failures through exclusions, skips, mocks, or changed test configuration.

If the proper correction is ambiguous or requires a new product decision, document the issue and leave it unresolved.

### Exit condition

Produce a complete 18-failure triage matrix and a proposed remediation scope.

Continue only with changes justified by that evidence.

---

## WORK PACKAGE 5B — Controlled Regression Remediation

### Objective

Resolve verified, in-scope application regressions without disturbing previously accepted behavior.

Prioritize:

**1. F6 synchronization**

Investigate interactions among:

- Selected-floor state.
- Floor navigation.
- Loaded source versions.
- Map rendering.
- Analytical verification state.
- Building-wide aggregation.
- Cache invalidation.

Ensure that fixes do not reintroduce S4-AR-01.

**2. Spatial relationships**

Verify that relationship calculations use the intended geometry, floor identities, and coordinate conventions.

Do not alter the Stage 2 area engine to compensate for a rendering or relationship-layer defect.

**3. Feature colors**

Check selected, highlighted, categorized, and default rendering states.

Preserve established spatial-analysis category styling and existing application visual conventions.

**4. Route anchors**

Investigate anchor selection, floor transitions, connector positioning, and endpoint consistency.

Preserve established routing semantics.

Do not replace routing algorithms or change route graph source data without separate authorization.

### Mandatory change discipline

For each correction:

- Reproduce the failure first.
- Record the root cause.
- Implement the smallest defensible fix.
- Add or preserve regression assertions.
- Run focused tests.
- Run affected integration tests.
- Check for unrelated behavior changes.
- Record modified files and rationale.

If a fix introduces a new failure, stop and resolve or revert that specific fix before continuing.

Do not silently perform unrelated refactoring.

### Exit condition

All resolved failures must have traceable before-and-after evidence.

Unresolved failures must be documented honestly, with severity and acceptance implications.

---

## WORK PACKAGE 5C — Full Application Integration Testing

### Objective

Verify that Spatial Analysis operates correctly within the existing Morris3D application.

### 5C.1 Floor navigation

Test:

- F0 through F7 individually.
- All-floor view.
- Rapid floor switching.
- Navigation while analysis is open.
- Navigation during loading.
- Navigation during failed verification.
- Return to a previously selected floor.
- Floor selection from different application controls.

Confirm a consistent authoritative floor-selection state.

### 5C.2 Spatial-analysis dashboard

Verify:

- Four analytical map modes.
- Floor comparison.
- Building-wide summary.
- Functional classifications.
- Access classifications.
- Category highlighting.
- Provisional and unavailable labels.
- Loading, retry, and error states.
- Numerical precision.
- Source provenance.
- Responsive presentation.

Test interactions in both directions: dashboard controls changing the map and map/floor controls changing the dashboard.

### 5C.3 Existing routing

Verify:

- Same-floor routes.
- Multi-floor routes.
- Stairs and elevator connectors.
- Route endpoints and anchors.
- Route recalculation.
- Route clearing.
- Floor changes during routing.
- Route rendering while Spatial Analysis is open.
- Search-to-route interactions.

Spatial Analysis must not alter established route behavior.

### 5C.4 Floor Above/Below Analysis

Verify:

- Existing reference/candidate floor selection.
- Overlap calculations.
- Rendered overlap geometry.
- Highlight states.
- Clearing overlays.
- Switching between Floor Above/Below Analysis and Spatial Analysis.

Ensure that one analysis mode does not leave stale layers, controls, or visual state in the other.

### 5C.5 Search, selection, and map controls

Verify:

- Search.
- Feature selection.
- Hover and click interactions.
- Camera controls.
- Zoom.
- Reset.
- Map layer visibility.
- Highlight clearing.
- Existing legends and informational panels.

Check for interaction conflicts, event propagation problems, and unexpected state persistence.

### 5C.6 Browser and viewport coverage

Use the project's supported browser matrix, if documented.

At minimum, test a Chromium-based desktop browser and representative narrow/mobile viewport behavior.

Where other browser engines are supported and available, test them as well.

Do not claim cross-browser coverage for engines that were not actually executed.

Test light and dark themes if both are supported.

Capture screenshots for representative successful and failing states.

### Exit condition

Produce an integration matrix showing PASS, FAIL, or NOT VERIFIED for every required interaction.

---

## WORK PACKAGE 5D — Reliability, Accessibility, Performance, and Security QA

### Objective

Identify defects that could compromise usability, stability, or integrity.

### 5D.1 Reliability

Test:

- Repeated opening and closing of analysis panels.
- Rapid interaction sequences.
- Interrupted source requests.
- Network errors.
- Missing source files.
- Corrupted source responses.
- Verification retries.
- Unmount/remount behavior.
- Superseded asynchronous responses.
- Browser refresh.
- Long-running sessions where practical.

Confirm that failures are visible and recoverable without presenting stale results as valid.

### 5D.2 S4-AR-01 regression lock

Reproduce the original defect again after all Stage 5 modifications.

Mandatory outcomes:

- Valid F0–F7: COMPLETE, 35106.92340311711 m².
- F6 pending or failed: F6 contribution withheld.
- F6 failed with seven valid floors: PARTIAL, 30814.653632913716 m².
- Navigation away from F6: failure persists.
- CSV and JSON exports: reflect the same current state.
- Successful fresh revalidation: complete result restored.
- Older asynchronous responses: cannot restore stale proof.
- No valid floor contributions: unavailable/null rather than fabricated zero.

This regression lock is mandatory even if Stage 5 changes appear unrelated to source verification.

### 5D.3 Accessibility

Audit:

- Keyboard navigation.
- Visible focus indicators.
- Accessible names.
- Semantic labels.
- Dialog/panel focus behavior.
- Escape and dismissal behavior.
- Screen-reader announcements where appropriate.
- Color contrast.
- Information conveyed by color alone.
- Responsive text and control sizes.
- Reduced-motion preferences where applicable.

Use automated accessibility tools where available and supplement them with manual checks.

Do not claim full WCAG conformance based only on an automated scan.

Correct narrow, independently confirmed accessibility defects within the existing UI scope.

Document issues requiring broader design decisions.

### 5D.4 Performance

Measure representative:

- Initial application load.
- Spatial Analysis activation.
- Floor switching.
- Building aggregation.
- Analytical map-mode switching.
- CSV/JSON export.
- Repeated panel opening.
- Memory usage and potential leaks.
- Rendering responsiveness.

Compare against an established baseline where available.

If no defensible baseline exists, report absolute observations and environmental conditions rather than inventing performance improvements.

Avoid unnecessary repeated calculations or source requests.

Do not rewrite the analytical architecture for speculative optimization.

### 5D.5 Export and input safety

Test:

- CSV and JSON schema consistency.
- Numeric precision.
- Null handling.
- Source provenance.
- Included and excluded floors.
- Formula-injection handling in CSV.
- Embedded newlines.
- Quoted fields.
- Leading spreadsheet formula characters.
- Malformed and unexpected input.
- Large exports.

Revisit the previously documented S4-AR-04 CSV concern.

If an exploitable or demonstrably unsafe condition is confirmed, implement a narrowly scoped correction and regression test.

Do not modify scientific results or their provenance to sanitize presentation fields.

### 5D.6 Browser harness reliability

Reassess S4-AR-02, the native voice-discovery browser race.

Distinguish:

- Application defects.
- Test-harness races.
- Environmental limitations.

Use deterministic readiness conditions where justified.

Do not weaken behavioral assertions.

### Exit condition

Publish findings with severity, reproduction instructions, evidence, and disposition.

---

## WORK PACKAGE 5E — Final Regression and Release-Readiness Evidence

### Objective

Produce a reproducible final Stage 5 evidence package.

After all authorized corrections:

1. Run every focused test.
2. Run the complete automated suite.
3. Run Stage 2 scientific-integrity tests.
4. Run Stage 3 dashboard regressions.
5. Run Stage 4 aggregation and export regressions.
6. Run the original S4-AR-01 reproduction.
7. Run independent browser integration scenarios.
8. Run accessibility checks.
9. Run production build.
10. Recalculate the protected-file hash comparison.
11. Review the complete source diff.
12. Confirm production feature flags remain unchanged.
13. Confirm no unauthorized Git operations occurred.

No tests may be skipped, deleted, disabled, or silently reclassified.

If the final suite still contains failures, report the exact identities and causes.

A green test suite is desirable but must never be achieved by compromising correctness.

---

# 5. REQUIREMENTS TRACEABILITY

Construct a requirements matrix covering the complete Spatial Analysis Phase 1 scope.

Include requirements from:

- Stage 1 data reconciliation.
- Stage 2 scientific calculation.
- Stage 3 immersive dashboard.
- Stage 4 building analysis and exports.
- Stage 4 remediation.
- Stage 5 integration and QA.

For each requirement, include:

- Requirement ID.
- Requirement description.
- Source document.
- Implementation location.
- Test method.
- Evidence path.
- Result: PASS, FAIL, or NOT VERIFIED.
- Severity if failed.
- Whether it blocks final acceptance.

Do not treat an earlier PASS as proof of continued correctness after Stage 5 changes.

---

# 6. DEFECT SEVERITY AND STOP RULES

Classify findings as:

**CRITICAL:** Scientific data corruption, unsafe production activation, severe security issue, or fundamental application failure.

**HIGH:** Incorrect verified analytics, persistent stale-source state, major routing regression, loss of protected provenance, or major integration failure.

**MEDIUM:** Significant usability, accessibility, browser, or export defect with a bounded impact.

**LOW:** Minor presentation or robustness issue.

**INFORMATIONAL:** Documented limitation or observation without a demonstrated defect.

Immediately stop the affected implementation work and report if:

- Protected scientific data must be changed.
- A Stage 2 measurement must be recalculated.
- A new scientific interpretation is required.
- Existing routing behavior cannot be preserved without a design decision.
- A production deployment or feature-flag change becomes necessary.
- The remediation requires substantial architectural replacement.
- The baseline cannot be established reliably.
- A new CRITICAL defect is found.

Continue independent testing of unaffected areas only when safe and useful.

Do not resolve ambiguous product requirements by assumption.

---

# 7. SOURCE CONTROL AND CHANGE SAFETY

All Stage 5 work must remain on:

`feature/spatial-analysis-phase1`

Before and after each work package:

- Capture the working-tree status.
- Record changed files.
- Preserve pre-existing uncommitted work.
- Check protected-file hashes.
- Document unexpected changes.

Do not:

- Reset or clean the repository.
- Overwrite existing stage evidence.
- Change Git configuration.
- Change deployment settings.
- Modify production feature flags.
- Upgrade dependencies without separate approval.
- Commit.
- Push.
- Merge.
- Deploy.

A successful local production build is not permission to publish it.

---

# 8. MANDATORY DELIVERABLES

Create the following directory:

`docs/spatial-analysis-phase1/stage-5/`

## A. `REPORT.md`

Include:

- Executive summary.
- Exact scope completed.
- Work-package results.
- Corrections implemented.
- Verification methodology.
- Full regression results.
- Browser results.
- Scientific-integrity findings.
- Accessibility findings.
- Performance findings.
- Export-security findings.
- Remaining defects.
- Overall Stage 5 implementation status.
- Whether the work is ready for independent acceptance.

## B. `TEST-RESULTS.md`

Include:

- Original test baseline.
- Pre-remediation Stage 5 test results.
- Post-remediation test results.
- Exact test identities.
- Pass/fail/skip counts.
- Browser scenario results.
- Build results.
- Coverage limitations.
- Commands executed.

## C. `REGRESSION-TRIAGE.md`

Provide the complete analysis of the original 18 historical failures.

For each failure, document root cause, disposition, correction if any, and final test outcome.

## D. `INTEGRATION-MATRIX.md`

Document end-to-end interactions across:

- Floor navigation.
- Spatial Analysis.
- Search.
- Routing.
- Floor Above/Below Analysis.
- Map controls.
- Building comparison.
- Exports.
- Responsive layouts.
- Browser compatibility.

## E. `ACCESSIBILITY-AND-PERFORMANCE.md`

Provide:

- Accessibility checks.
- Confirmed defects.
- Remediation status.
- Performance measurements.
- Test environment.
- Limitations.

## F. `SCIENTIFIC-INTEGRITY.md`

Include:

- Stage 2 artifact checksum.
- F0–F7 source checksums.
- Owner-register checksums.
- 1,610 feature-identity verification.
- Calculation-version confirmation.
- Area reference comparisons.
- Metric-availability confirmation.
- Owner-authority limitations.
- Protected-file change assessment.

## G. `FILES.md`

List:

- Every modified application file.
- Every modified test file.
- Every new file.
- Every deleted file.
- The purpose of each change.
- Any unexpected repository modifications.

Distinguish Stage 5 changes from pre-existing uncommitted changes.

## H. `UNRESOLVED-ISSUES.md`

For each issue:

- Finding ID.
- Severity.
- Reproduction.
- Impact.
- Current disposition.
- Required next action.
- Whether it blocks independent acceptance.

## I. `INDEPENDENT-ACCEPTANCE-READINESS.md`

Assess whether Stage 5 is ready for a separate independent acceptance audit.

Use:

- READY.
- NOT READY.
- INCONCLUSIVE.

Readiness is not final acceptance.

## J. Machine-readable evidence

Provide, where applicable:

- `baseline-tests.json`
- `final-tests.json`
- `focused-tests.json`
- `browser-results.json`
- `integration-results.json`
- `accessibility-results.json`
- `performance-results.json`
- `export-validation.json`
- `source-integrity.json`
- `s4-ar-01-regression.json`
- `build-results.json`
- `findings.json`
- `files-manifest.json`

Store scripts, screenshots, native exports, and raw logs in:

`docs/spatial-analysis-phase1/stage-5/review-evidence/`

Do not fabricate evidence for tests that could not be run.

---

# 9. STAGE 5 COMPLETION CRITERIA

Stage 5 may be reported as implementation-complete only when:

1. Every original historical failure has been independently classified.
2. All authorized corrections have been implemented and tested.
3. No new CRITICAL or HIGH defects remain unresolved.
4. S4-AR-01 remains independently reproducible as fixed.
5. Protected scientific sources and Stage 2 results remain unchanged.
6. Dashboard, building comparison, and exports remain consistent.
7. Routing and Floor Above/Below Analysis retain their approved behavior.
8. Required browser and integration checks have been completed or explicitly marked NOT VERIFIED.
9. Production build succeeds.
10. Production activation remains disabled.
11. Full evidence and unresolved-issues reports are complete.
12. No unauthorized Git or deployment operation has occurred.

Do not mark Stage 5 complete merely because the automated suite is green.

If these conditions are not met, report Stage 5 as INCOMPLETE or BLOCKED and explain why.

---

# 10. FINAL RESPONSE REQUIRED FROM CODEX

When finished, provide a concise summary containing:

1. **Stage 5 status:** COMPLETE / INCOMPLETE / BLOCKED.
2. **Independent acceptance readiness:** READY / NOT READY / INCONCLUSIVE.
3. Number of historical failures resolved and remaining.
4. Final automated test counts.
5. Browser and integration scenario counts.
6. S4-AR-01 regression result.
7. Production build result.
8. Scientific-integrity result.
9. Accessibility and performance findings.
10. Remaining CRITICAL, HIGH, MEDIUM, and LOW issues.
11. Exact files modified.
12. Exact paths to all mandatory reports.
13. Confirmation that no commit, push, merge, deployment, or production activation occurred.

**STOP after Stage 5 implementation, testing, and documentation.**

Do not perform the independent Stage 5 acceptance audit yourself.

Do not begin any subsequent stage.

Wait for explicit authorization.

---

# FINAL AUTHORIZATION BOUNDARY

You are authorized to perform Stage 5 testing, narrow evidence-supported remediation, integration validation, and documentation on the designated development branch.

You are not authorized to modify protected scientific evidence, change approved analytical definitions, introduce new scientific claims, merge code, push changes, deploy, or declare final project acceptance.

**Begin Stage 5 only after confirming the Stage 4 independent acceptance verdict and recording the pre-implementation baseline.**