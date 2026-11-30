# CODEX AUTHORIZATION — STAGE 5 INDEPENDENT ACCEPTANCE AUDIT

## Morris3D-IndoorMap — Spatial Analysis Phase 1

**Authorization:** Independent Stage 5 acceptance audit ONLY  
**Working branch:** `feature/spatial-analysis-phase1`  
**Project:** Morris3D-IndoorMap — Morris Library, Southern Illinois University Carbondale  
**Implementation changes:** NOT AUTHORIZED  
**Production deployment:** NOT AUTHORIZED  
**Git commit, push, merge, reset or clean:** NOT AUTHORIZED  
**Final project acceptance:** NOT AUTHORIZED until a separate owner decision

---

# 1. MISSION

Perform a fresh, adversarial, evidence-based **independent acceptance audit** of the completed Stage 5 implementation.

Stage 5 implementation reports claim:

- 474 automated tests: 456 passed, 18 historical failures, 0 skipped.
- 148 focused tests passed.
- 107 browser scenarios passed.
- 15 integration scenarios included within the browser count.
- Production build passed.
- Stage 2 scientific integrity preserved.
- S4-AR-01 stale-source regression remains fixed.
- S4-AR-02 native voice-discovery race corrected.
- 18 historical test failures investigated but not resolved.
- No CRITICAL or HIGH issues reported.
- 16 MEDIUM and 3 LOW issues remain.

**These are claims to verify, not acceptance conclusions.**

Your responsibility is to independently establish whether the implementation satisfies the Stage 5 authorization, whether its remaining risks are acceptable, and whether Spatial Analysis Phase 1 is eligible for a subsequent final acceptance decision.

Do not treat the implementation team's readiness statement as independent evidence.

Do not implement fixes, change application source, rewrite tests, relax assertions, or initiate deployment.

## Independence requirement

Act as a separate acceptance reviewer, not the original Stage 5 implementer.

You may inspect existing implementation evidence, but must construct independent verification wherever practical.

Do not merely rerun a Stage 5 script and reproduce its self-reported PASS count.

For critical acceptance requirements, inspect the implementation and independently verify observable behavior, numerical values, exported outputs, and failure-state transitions.

If the environment cannot support genuine independent verification, report INCONCLUSIVE rather than claiming PASS.

---

# 2. PRE-AUDIT BASELINE AND PROTECTION

Before executing tests:

1. Verify the working branch and HEAD.
2. Capture the full working-tree status, including tracked, untracked, and ignored files where relevant.
3. Record Node.js, package-manager, dependency, browser, and operating-system versions.
4. Inspect the Stage 5 authorization and all mandatory Stage 5 reports.
5. Inspect the latest independent Stage 4 remediation acceptance verdict.
6. Record production feature flags and deployment configuration.
7. Verify protected scientific source checksums.
8. Snapshot the initial file inventory and hashes so audit-generated evidence can be distinguished from existing files.

Do not assume that the repository is clean.

The project contains pre-existing uncommitted and untracked work. Preserve it exactly.

Do not compare Stage 5 changes only against Git HEAD. Use the actual pre-Stage 5 snapshot and `source.diff` to establish the correct change boundary.

Create a separate evidence directory:

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/`

Never overwrite:

`docs/spatial-analysis-phase1/stage-5/`

or any Stage 1–4 evidence.

If the required source repository, Stage 5 evidence, or authenticated scientific inputs are unavailable, identify the limitation immediately.

---

# 3. INDEPENDENT SCIENTIFIC-INTEGRITY AUDIT

Scientific integrity is a mandatory acceptance gate.

## 3.1 Authenticate the Stage 2 artifact

Expected SHA-256:

`4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`

Expected calculation version:

`morris-area-engine/v1:sha256:caa1479ccc49a3e3a2483c1841997afb1637729920059ca4623942be77400c3f`

Verify:

- Actual artifact bytes and checksum.
- Existing calculation implementation and version.
- EPSG:32616 projected coordinate system.
- Two-dimensional horizontal polygon-union methodology.
- All eight authenticated floor sources.
- All eight owner-verification registers.
- All 1,610 source-feature identities and fingerprints.
- Source-to-register associations.
- Existing reconciliation and owner-authority limitations.

Do not modify source geometry, reassign identities, or regenerate the authenticated artifact.

## 3.2 Independently verify numerical reference values

| Floor | Expected mapped coverage (m²) |
|---|---:|
| F0 | 5630.92474451664 |
| F1 | 5569.212031039911 |
| F2 | 4335.906537076231 |
| F3 | 2883.862927776302 |
| F4 | 2384.5888022828735 |
| F5 | 5697.771013230615 |
| F6 | 4292.269770203395 |
| F7 | 4312.387576991141 |

Expected complete building total:

**35106.92340311711 m²**

Expected partial total excluding F6:

**30814.653632913716 m²**

Independently compare the authenticated artifact, aggregation implementation, displayed results, and native CSV/JSON exports.

Use an explicit numerical tolerance appropriate to floating-point representation. Report the actual differences; do not conceal them through display rounding.

These values represent **mapped horizontal polygon-union coverage**, not gross floor area or walkable space.

## 3.3 Verify metric limitations

The following statuses must remain intact:

- Metric A — Gross floor area: UNAVAILABLE.
- Metric B — Mapped polygon union coverage: technically VERIFIED only for authenticated current sources.
- Metric C — Functional classification: PROVISIONAL.
- Metric D — Access classification: PROVISIONAL.
- Metric E — Physical obstruction: UNAVAILABLE.
- Metric F — Net usable/walkable area: UNAVAILABLE.

Also verify:

- F0 model/owner-source mismatch remains disclosed.
- Owner approval is not inferred from technical verification.
- Unavailable values remain null/unavailable, not zero.
- Functional and access classifications are not presented as measured physical obstructions.
- Overlapping category unions are not incorrectly added as mutually exclusive areas.
- Excluded source contributions cannot appear in verified building totals.

**Any scientific corruption, fabricated metric, unauthorized owner-authority promotion, or loss of provenance is a CRITICAL or HIGH acceptance blocker.**

---

# 4. INDEPENDENT AUDIT OF THE 18 HISTORICAL FAILURES

This is a mandatory primary workstream.

Do not accept the phrase "historical failure" as sufficient justification for leaving a test failing.

The Stage 5 implementation reported:

- Six F6 synchronization failures.
- One spatial relationship failure.
- Two feature-color failures.
- Nine route-anchor failures.

Independently reproduce all 18 failures without modifying the tests or their fixtures.

## 4.1 Test identity and provenance

For each failure, record:

1. Exact test file and test name.
2. Original failure message.
3. Current failure message.
4. First independently evidenced failing revision or stage.
5. Whether the test executes the behavior it claims to test.
6. Whether the implementation behavior is independently correct.
7. Whether the test's expected contract is obsolete, valid, or unresolved.
8. Whether a user-visible defect remains.
9. Severity and acceptance-blocking status.
10. Required remediation or owner decision.

Classify each finding as:

- CONFIRMED IMPLEMENTATION DEFECT.
- CONFIRMED OBSOLETE TEST EXPECTATION.
- CONFIRMED SOURCE/FIXTURE VERSION CONFLICT.
- UNRESOLVED PRODUCT OR OWNER CONTRACT.
- ENVIRONMENTAL FAILURE.
- INCONCLUSIVE.

Do not classify a test as obsolete merely because current production output differs from its assertion.

## 4.2 Six F6 synchronization failures

Independently investigate:

- Current versus historical F6 source versions.
- Removed and added OBJECTIDs.
- Combined versus individual floor feature identities.
- Geometry overlap and correspondence.
- Elevation-only changes versus XY changes.
- Historical F0 source mismatch.
- Owner-approved classification preservation.
- Booth metadata and allocation constraints.

Determine whether the failures are genuinely historical fixture drift or expose unresolved functional defects.

Do not rewrite expected IDs or approve migrations without authoritative evidence.

## 4.3 One spatial relationship failure

Investigate the reported 790-versus-791 positive-intersection discrepancy.

Determine:

- Which exact source identities differ.
- Whether the discrepancy follows authenticated source-version changes.
- Whether geometry or intersection calculations are incorrect.
- Whether the historical expected set remains authoritative.
- Whether the current relationship result is scientifically defensible.

Do not change the Stage 2 area methodology to force agreement.

## 4.4 Two feature-color failures

Investigate F2 OBJECTID 266 and F6 OBJECTIDs 143 and 144.

Verify:

- Existing source color properties.
- Existing fallback behavior.
- Emergency-exit naming conventions.
- Established visual and accessibility requirements.
- Whether a default color creates a misleading or unsafe interpretation.

Distinguish an unresolved presentation convention from a confirmed display defect.

Do not invent a new owner-approved color.

## 4.5 Nine route-anchor failures

These failures require especially careful treatment.

Stage 5 reports that obsolete room labels cause fixture lookup errors before route assertions execute.

Independently determine:

- Whether current room identities can be authoritatively mapped to historical identities.
- Whether the legacy University Honors geometry corresponds to current Center for Teaching Excellence.
- Whether a name-only substitution would misidentify a physical destination.
- Whether route-anchor selection is correct for authenticated current geometry.
- Whether centerline and inline-door anchor precedence is preserved.
- Whether routes avoid obstacles.
- Whether same-floor and multi-floor connectors behave correctly.
- Whether the failed historical assertions leave meaningful routing coverage gaps.

**Passing different live routes does not establish that these nine tests pass or that their intended assertions have been verified.**

Create independent, non-destructive route probes where possible, using source-authenticated destinations.

If a required routing contract remains ambiguous, classify it as an unresolved acceptance risk rather than silently accepting it.

## 4.6 Mandatory failure-by-failure decision

Produce an 18-row acceptance matrix.

For each test, explicitly answer:

**Does this unresolved failure block Stage 5 acceptance? Why or why not?**

A failure may be accepted as a documented limitation only when its scope, impact, historical provenance, and nonblocking status are supported by independent evidence.

Do not grant a blanket waiver to all 18 failures.

---

# 5. S4-AR-01 — MANDATORY INDEPENDENT REGRESSION REPRODUCTION

Reproduce the original Stage 4 stale-source defect using a fresh independent test path.

The historical failure involved an F6 checksum mismatch while the building-wide aggregate incorrectly retained a complete verified total.

The corrected implementation must demonstrate all of the following:

1. Eight authenticated floors produce COMPLETE with **35106.92340311711 m²**.
2. F6 pending verification cannot retain its previous verified contribution.
3. F6 checksum mismatch excludes F6.
4. Seven valid floors produce PARTIAL with **30814.653632913716 m²**.
5. Displayed floor membership matches the included sources.
6. JSON and CSV exports match the displayed state.
7. Navigating away from F6 does not restore its invalid contribution.
8. Revalidation of restored source bytes returns COMPLETE.
9. Older asynchronous successes cannot overwrite newer failures.
10. Older asynchronous failures cannot overwrite newer successes.
11. Network 404, 503, and aborted requests fail safely.
12. No valid floor contributions produce unavailable/null, not fabricated zero.
13. Source transitions do not briefly expose stale verified totals.
14. Exports do not disclose stale proof as current verified data.

Inspect the implementation of the verification store and selected-floor synchronization.

Where possible, independently inject controlled network delays and failures without changing original source files.

The original reproduction may be rerun as supporting evidence, but it cannot be the sole acceptance proof.

**Any recurrence of S4-AR-01 is HIGH and blocks acceptance.**

---

# 6. S4-AR-02 — NATIVE VOICE-DISCOVERY CORRECTION

Inspect the exact Stage 5 modifications to:

- `review/spatial-analysis-integration.cjs`
- `review/spatial-analysis-stage4-browser.cjs`

Verify against the pre-Stage 5 source snapshot that:

- Only the authorized harness correction was introduced.
- Native voice discovery is awaited deterministically.
- The rendered idle state is verified.
- Existing panel snapshot assertions remain intact.
- The enabled narration assertion is genuinely exercised.
- No audio mocking or artificial success was introduced.
- The scripts report unavailable native capabilities accurately.

Execute repeated runs sufficient to challenge the original race condition.

Distinguish a browser-environment limitation from an application defect.

Do not accept a passing result achieved by disabling the affected assertion.

---

# 7. FULL APPLICATION INTEGRATION ACCEPTANCE

Construct independent scenarios covering the following.

## 7.1 Floor state

- F0–F7.
- All-floor comparison.
- Rapid floor changes.
- Floor changes during pending and failed verification.
- Floor changes through different UI controls.
- Return to previously selected floors.
- Source failure persistence and retry.

## 7.2 Dashboard

- Four analytical map modes.
- Exact feature membership and highlighting.
- Functional and access classifications.
- Physical obstruction UNAVAILABLE.
- Verification provenance.
- Building summary and comparison.
- Category allocation and shared/ambiguous contributions.
- Collapsed and expanded states.
- Keyboard, pointer, and touch interaction.

## 7.3 Routing

- Same-floor routes.
- Multi-floor routes.
- Stairs and elevator connectors.
- Route endpoint identity.
- Anchor placement.
- Route recalculation and clearing.
- Floor changes during active routing.
- Dashboard and route overlays together.
- Search-to-route behavior.

## 7.4 Floor Above/Below Analysis

- Reference and candidate selection.
- Positive and absent intersections.
- Rendered overlap geometry.
- Selection clearing.
- Floor switching.
- Switching between analytical modes.
- No stale overlays or shared-state corruption.

## 7.5 General application

- Room search.
- Feature selection.
- Camera and zoom controls.
- Reset behavior.
- Legends.
- Dark and light themes.
- Narrow viewport layouts.
- Browser refresh.
- Panel opening and closing.

For every scenario, record the actual assertion, result, and evidence path.

Do not rely solely on screenshots where a programmatic state assertion is possible.

---

# 8. EXPORT INTEGRITY AND CSV SAFETY

Independently inspect native CSV and JSON exports.

Verify:

- Schema consistency.
- Exact included and excluded floors.
- All expected records and fields.
- Source provenance.
- Numeric precision.
- Null handling.
- Provisional classification status.
- Escaped quotation marks.
- Embedded newlines.
- Formula-leading characters.
- Spreadsheet import behavior.
- Malformed or unexpected text inputs.

Revisit **S4-AR-04**.

Stage 5 reports that Excel 16.0 did not evaluate formulas in nine tested exported samples and that an unsafe positive control did evaluate.

Independently determine whether this evidence covers the actual threat model.

Specifically examine formula interpretation after:

- Leading spaces.
- Tabs.
- CR/LF.
- Quoting and field boundaries.
- Spreadsheet import normalization.

Do not infer universal spreadsheet safety from one application version or one import pathway.

If a real exploit is demonstrated, record the exact native CSV bytes, reproduction environment, affected field, and security impact.

Do not modify the exporter during this audit.

Determine whether S4-AR-04 is an acceptance blocker, a bounded limitation, or inconclusive.

---

# 9. ACCESSIBILITY, BROWSER AND PERFORMANCE REVIEW

## Accessibility

Verify:

- Keyboard navigation and focus order.
- Visible focus.
- Accessible names.
- Panel dismissal and focus restoration.
- Tabs and radio controls.
- Text and contrast.
- Information not conveyed solely through color.
- Responsive control accessibility.
- Reduced-motion behavior where applicable.

Use independent automated checks and manual inspection where available.

Explicitly mark live screen-reader coverage NOT VERIFIED if it cannot be performed.

Do not claim WCAG conformance without sufficient evidence.

## Browser compatibility

Review the Chromium, Firefox, and WebKit evidence.

Reproduce representative tests independently in available engines.

Distinguish smoke coverage from complete functional parity.

Inspect the reported 390px WebKit tab wrapping and translucent light-panel presentation.

## Performance

Inspect the Stage 5 timing and memory measurements.

Reproduce representative:

- Panel activation.
- Floor switching.
- Map-mode switching.
- Aggregation.
- Export.
- Repeated opening and closing.

Report actual environment and absolute observations.

Do not infer absence of memory leaks from a bounded 25-cycle sample.

Do not claim performance improvement without a defensible matched baseline.

---

# 10. AUTOMATED TEST AND BUILD REPRODUCTION

Run:

1. The complete existing automated suite.
2. Focused scientific tests.
3. Dashboard tests.
4. Aggregation and export tests.
5. Source-verification state tests.
6. Speech and browser-harness checks.
7. Relevant routing and relationship tests.
8. Independent browser scenarios.
9. Production build.

Expected reported baseline:

- 474 total.
- 456 passed.
- 18 failed.
- 0 skipped.

Compare actual results by **test identity and assertion**, not just counts.

Investigate every additional failure, disappearance, rename, skip, or change in failure mechanism.

Do not modify test discovery settings to obtain a desired count.

The earlier Stage 5 evidence directory contains source backups using `.snapshot` extensions. Ensure audit artifacts do not accidentally become discoverable tests.

Preserve raw logs, exit codes, and command invocations.

Confirm that the production build:

- Succeeds.
- Does not activate Spatial Analysis in production.
- Does not unexpectedly include the protected analytical artifact.
- Does not change deployment configuration.
- Retains the authorized feature-flag state.

---

# 11. SOURCE DIFF, PROVENANCE AND GIT AUDIT

Independently inspect:

- Stage 5 `pre-stage5.json`.
- Stage 5 `source.diff`.
- Stage 5 `files-manifest.json`.
- Current working-tree status.
- Protected-file integrity records.
- Prior acceptance evidence.

Determine whether any application source, scientific artifact, test, fixture, configuration, dependency, or Git metadata was changed outside authorization.

Check actual file bytes, not only the implementation report.

Distinguish:

1. Pre-existing working-tree modifications.
2. Authorized Stage 5 changes.
3. New independent-audit evidence.
4. Unexpected changes.

Do not reset, clean, stage, commit, push, merge, or deploy.

If unexpected modifications are discovered, preserve evidence and report them.

---

# 12. ACCEPTANCE SEVERITY AND DECISION RULES

Use:

**CRITICAL:** Scientific corruption, severe security failure, unauthorized production activation, or fundamental system failure.

**HIGH:** Incorrect verified analytics, stale-source recurrence, major routing regression, protected provenance loss, or major integration failure.

**MEDIUM:** Significant bounded functionality, accessibility, export, or test-coverage gap.

**LOW:** Minor presentation or robustness defect.

**INFORMATIONAL:** Documented limitation without a demonstrated defect.

## Verdict rules

### PASS

May be issued only when:

- All mandatory scientific-integrity checks pass.
- No CRITICAL or HIGH blocker remains.
- S4-AR-01 independently passes.
- All 18 historical failures receive evidence-supported individual acceptance decisions.
- No unresolved failure conceals an unacceptable functional regression.
- Remaining limitations are explicitly disclosed and justified as nonblocking.
- Required integration, export, source-integrity, and build checks pass.
- The audit evidence is sufficient and reproducible.

A PASS does not mean every test is green or that production deployment is authorized.

### FAIL

Issue FAIL when:

- A mandatory acceptance requirement is violated.
- A CRITICAL or HIGH blocker is confirmed.
- A historical failure exposes an unacceptable current regression.
- Source integrity or scientific claims are compromised.
- A required safety or provenance control fails.

### INCONCLUSIVE

Issue INCONCLUSIVE when:

- A required test cannot be independently executed.
- Critical source evidence is missing.
- An unresolved owner contract prevents a defensible acceptance decision.
- The available evidence cannot establish whether a material risk is acceptable.

Do not transform NOT VERIFIED into PASS.

**The absence of newly discovered defects is not itself evidence of acceptance.**

---

# 13. REQUIRED INDEPENDENT AUDIT DELIVERABLES

Create:

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/`

Provide the following reports.

## A. `ACCEPTANCE-REPORT.md`

- Executive summary.
- Independent methodology.
- Evidence inspected.
- Fresh verification performed.
- Findings.
- Acceptance blockers.
- Final PASS / FAIL / INCONCLUSIVE verdict.
- Explicit limitations.
- Recommendation for the next authorization decision.

## B. `18-FAILURE-ACCEPTANCE-MATRIX.md`

For every historical failure:

- Exact identity.
- Historical/current evidence.
- Independently verified cause.
- Actual functionality tested.
- Coverage gaps.
- Severity.
- Blocking decision.
- Required action.

No blanket acceptance of the 18 failures.

## C. `SCIENTIFIC-INTEGRITY-AUDIT.md`

- Protected checksums.
- Stage 2 artifact authentication.
- 1,610 feature identities.
- F0–F7 measurements.
- Building totals.
- Metric status restrictions.
- Owner-authority limitations.
- Source-integrity verdict.

## D. `S4-AR-01-REGRESSION-AUDIT.md`

- Independent reproduction.
- State transitions.
- Failure and recovery.
- Async race testing.
- Display/export consistency.
- Verdict.

## E. `INTEGRATION-ACCEPTANCE-MATRIX.md`

- Floor navigation.
- Dashboard.
- Search.
- Routing.
- Floor Above/Below Analysis.
- Map controls.
- Browser and viewport coverage.
- Evidence and result per scenario.

## F. `EXPORT-AND-SECURITY-AUDIT.md`

- CSV/JSON integrity.
- Formula-injection assessment.
- Spreadsheet coverage.
- S4-AR-04 disposition.
- Remaining limitations.

## G. `ACCESSIBILITY-PERFORMANCE-AUDIT.md`

- Independent measurements.
- Browser observations.
- Accessibility findings.
- Performance limitations.
- NOT VERIFIED items.

## H. `REGRESSION-COMPARISON.md`

- Baseline versus current tests.
- Exact failure identity comparison.
- Build results.
- Browser scenario comparison.
- Stage 3/4 regression results.
- S4-AR-02 verification.

## I. `REQUIREMENTS-MATRIX.md`

For each acceptance requirement:

- Requirement ID.
- Source requirement.
- Evidence path.
- Independent test method.
- PASS / FAIL / NOT VERIFIED.
- Severity.
- Acceptance impact.

## J. `UNRESOLVED-ISSUES.md`

Include all open findings with:

- Finding ID.
- Severity.
- Reproduction.
- User impact.
- Evidence.
- Acceptance-blocking status.
- Required owner or developer action.

## K. `FINAL-ACCEPTANCE-READINESS.md`

Explicitly distinguish:

- Stage 5 independent acceptance verdict.
- Eligibility for a separate final project acceptance decision.
- Production deployment readiness.
- Remaining approvals and limitations.

Do not automatically equate these three decisions.

## L. `FILES.md`

Inventory all audit-created and modified files.

## M. Machine-readable evidence

Where applicable:

- `audit-baseline.json`
- `independent-tests.json`
- `independent-browser.json`
- `historical-failures.json`
- `scientific-integrity.json`
- `source-integrity.json`
- `s4-ar-01-regression.json`
- `export-security.json`
- `accessibility.json`
- `performance.json`
- `build-results.json`
- `requirements-matrix.json`
- `findings.json`
- `files-manifest.json`

Store raw logs, scripts, screenshots, and actual exports in:

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/review-evidence/`

Do not fabricate unavailable evidence.

---

# 14. FINAL RESPONSE REQUIRED FROM CODEX

When the audit is complete, report:

1. **Independent Stage 5 verdict:** PASS / FAIL / INCONCLUSIVE.
2. Scientific-integrity verdict.
3. S4-AR-01 independent regression verdict.
4. S4-AR-02 verification verdict.
5. Full automated test counts.
6. Exact disposition of all 18 historical failures.
7. Number of historical failures accepted as nonblocking, blocking, or inconclusive.
8. Browser and integration test results.
9. Export and CSV-security verdict.
10. Accessibility and performance findings.
11. Remaining CRITICAL, HIGH, MEDIUM, and LOW issues.
12. Production-build and feature-flag results.
13. Exact audit report paths.
14. Exact repository modifications, if any.
15. Whether the project is eligible for a separate final acceptance decision.
16. Confirmation that no unauthorized Git, implementation, deployment, or production activation occurred.

**STOP after completing the independent audit.**

Do not remediate findings.

Do not start another development stage.

Do not commit, push, merge, or deploy.

Wait for explicit authorization.

---

# FINAL AUTHORIZATION BOUNDARY

You are authorized to inspect the repository, execute independent tests, reproduce defects in a controlled and reversible manner, and write evidence exclusively to the new Stage 5 independent acceptance directory.

You are not authorized to alter application behavior, scientific evidence, historical tests, owner decisions, production configuration, or Git history.

**Begin the Stage 5 Independent Acceptance Audit now.**
