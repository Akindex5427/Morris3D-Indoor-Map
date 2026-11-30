# CODEX AUTHORIZATION — STAGE 5 OPTION C FOCUSED REMEDIATION

## Historical Routing Identity and Anchor Test-Contract Reconciliation

**Project:** Morris3D-IndoorMap — Spatial Analysis Phase 1  
**Branch:** `feature/spatial-analysis-phase1`  
**Authorization:** Project-owner approval of Option C technical routing-test strategy and narrowly scoped test-only remediation  
**Findings:** S5-H10, S5-H11, S5-H12  
**Stage 5 acceptance:** INCONCLUSIVE — unchanged until independent reverification  
**Scientific model:** PROTECTED  
**Production deployment:** NOT AUTHORIZED

---

# 1. OWNER AUTHORIZATION AND SCOPE

The project owner has selected **Option C — Separate Physical-Routing Invariants from Historical Naming Contracts** as the technical test-design strategy.

This authorizes preserving meaningful routing assertions for both historically tested physical footprints while independently validating the current source-version room names.

This authorization does NOT constitute:

- Approval of physical room assignments.
- Certification of current department occupancy.
- Approval of a public entrance or service approach.
- Confirmation of wheelchair accessibility.
- Approval of surveyed doorway coordinates.
- Permission to change GeoJSON or routing algorithms.
- Permission to modify owner-verification decisions.
- Permission to activate or deploy the application.
- Final Stage 5 acceptance.

The current individual-floor source identities may be used as **version-specific technical test fixtures**, not as independently approved real-world entrance or occupancy records.

Record this distinction explicitly in every decision and remediation report.

---

# 2. REQUIRED EVIDENCE REVIEW

Before modifying tests, inspect the complete Stage 5 independent acceptance and routing reconciliation packages.

Required files include:

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/ACCEPTANCE-REPORT.md`

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/18-FAILURE-ACCEPTANCE-MATRIX.md`

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/INVESTIGATION-REPORT.md`

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/HISTORICAL-CURRENT-IDENTITY-MATRIX.md`

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/ROUTING-ANCHOR-RECONCILIATION.md`

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/THREE-TEST-ROOT-CAUSE.md`

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/OWNER-DECISION-WORKSHEET.md`

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/REMEDIATION-SPECIFICATION.md`

Inspect the original test bodies and their routing implementation.

Do not rely solely on the executive summaries.

If the required evidence is missing or conflicts materially with the following authorization, STOP and report the discrepancy. Do not guess.

---

# 3. AUTHORIZED TECHNICAL IDENTITY CONTRACT

The investigation established these exact individual-floor geometry correspondences.

| Historical test identity | Current F1 source identity | Current source label |
|---|---|---|
| University Honors, FID 147, western footprint | OBJECTID 164 | Center for Teaching Excellence (0110) |
| Center for Teaching Excellence, FID 87, eastern footprint | OBJECTID 98 | University Honors (0181) |
| Information Desk, first Polygon FID 15 | OBJECTID 17 | Danielle C. Baker Research & Information Desk (0161) |

Historical desk FIDs 15–21 correspond to current individual-floor OBJECTIDs 17–23.

The original historical test fixture selected the first desk component, not the union of all seven desk polygons.

The technical test contract shall therefore preserve:

**Western historical physical destination**

- Current individual F1 OBJECTID 164.
- Historical University Honors physical footprint.
- Existing western encoded centerline-anchor behavior.
- Original fixed-coordinate assertion where applicable.
- No claim that the western footprint remains University Honors.

**Eastern historical physical destination**

- Current individual F1 OBJECTID 98.
- Historical Center for Teaching Excellence physical footprint.
- Existing eastern encoded centerline-anchor behavior.
- No claim that the eastern footprint remains CTE.

**Historical information-desk start**

- Current individual F1 OBJECTID 17 as the source-version equivalent of the original selected Polygon.
- Preserve its original technical graph-start semantics.
- Do not infer that the digitized staff-workspace polygon is publicly traversable.
- Do not reinterpret F1-083 or approve a new public-access classification.

**Current naming contract**

Separately validate that the current individual F1 source identifies:

- University Honors (0181) as OBJECTID 98.
- Center for Teaching Excellence (0110) as OBJECTID 164.

This is source-version consistency testing, not independent certification of actual department occupancy.

Never identify a historical physical destination solely by its current display name.

---

# 4. AUTHORIZED CODE CHANGE BOUNDARY

You may modify:

`src/utils/routeAnchors.test.js`

You may add narrowly scoped test-only files if necessary to preserve clear separation between:

1. Historical physical-routing invariants.
2. Current source-name and identity invariants.

You may create new reports and machine-readable evidence under:

`docs/spatial-analysis-phase1/stage-5-option-c-remediation/`

Do not modify:

- Application source.
- Routing algorithms.
- Graph construction.
- Centerline GeoJSON.
- Walkable/obstacle GeoJSON.
- Room GeoJSON.
- Combined F-ALL GeoJSON.
- Owner-verification registers.
- Stage 2 analytical artifact.
- Existing Stage 1–5 evidence.
- Dependency files.
- Build configuration.
- Feature flags.
- Git metadata or history.

Do not change test discovery settings, disable assertions, introduce unconditional mocks, or skip tests.

No commits, pushes, merges, resets, cleans, or deployments are authorized.

---

# 5. REMEDIATE S5-H10

Original test:

`room_level_1 routing anchors uses the encoded centerline anchor for University honors`

The historical test refers to the **western physical footprint**, now current F1 OBJECTID 164.

Required correction:

1. Replace obsolete name-only fixture selection with an authenticated current-source identity lookup.
2. Verify that the selected geometry corresponds to the historical western footprint.
3. Preserve the explicit encoded-centerline-anchor assertion.
4. Preserve the original fixed-coordinate reference and its original tolerance.
5. Preserve assertions distinguishing the encoded anchor from centroid-based selection.
6. Ensure the test does not incorrectly assert that OBJECTID 164 is currently named University Honors.
7. Update the test description to identify the historical physical contract accurately.

The investigation reports that the same-footprint resolved anchor remains within the original tolerance.

Independently verify this claim.

**Do not loosen the tolerance to obtain PASS.**

If the original coordinate assertion fails for the authenticated western footprint, STOP and report the discrepancy.

---

# 6. REMEDIATE S5-H11

Original test:

`room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles`

The original physical scenario was:

- First information-desk component.
- Western historical University Honors footprint.

Authorized current-source test identities:

- Start: F1 OBJECTID 17.
- Destination: F1 OBJECTID 164.

Required correction:

1. Use explicit, source-version-aware feature selection.
2. Preserve the original physical destination.
3. Preserve route-success assertions.
4. Preserve meaningful centerline and anchor assertions.
5. Preserve supplied-obstacle avoidance checks.
6. Preserve endpoint consistency with the graph-resolved target.
7. Verify that the route contains meaningful nonempty segments.
8. Retain diagnostics for failed routes and obstacle intersections.
9. Do not substitute the eastern current Honors footprint.
10. Do not assert that the desk staff workspace is a public walking corridor.

Distinguish:

- Raw encoded coordinates.
- Graph-resolved/snapped endpoints.
- Physical surveyed door coordinates.

The investigation found that graph snapping can change raw endpoint coordinates.

Do not weaken a valid original assertion merely to accommodate snapping.

If the original assertion is specifically about a raw coordinate, retain that contract unless the investigation evidence establishes that it was incorrectly formulated. Document any necessary distinction explicitly.

No physical entrance or accessibility approval is implied.

---

# 7. REMEDIATE S5-H12

Original test:

`room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor`

The original physical scenario was:

- First information-desk component.
- Eastern historical CTE footprint.

Authorized current-source test identities:

- Start: F1 OBJECTID 17.
- Destination: F1 OBJECTID 98.

Required correction:

1. Use the authenticated current individual-floor identities.
2. Preserve the eastern historical physical destination.
3. Preserve the encoded centerline-anchor selection requirement.
4. Preserve route-success and endpoint-consistency assertions.
5. Verify that the route terminates at the graph-resolved target.
6. Retain meaningful graph and obstacle checks supported by the original test contract.
7. Do not silently substitute the western current CTE footprint.
8. Do not claim the graph endpoint is a surveyed public doorway.

If the test name changes, retain a traceable mapping to S5-H12 and the original assertion identity.

---

# 8. ADD SEPARATE CURRENT-NAME COVERAGE

Option C requires a separate source-name contract.

Add focused tests that verify the current individual F1 source has:

- OBJECTID 98: University Honors (0181).
- OBJECTID 164: Center for Teaching Excellence (0110).

These tests must also verify that:

- The two identities are distinct.
- Their source geometries correspond to the authenticated current features.
- Their selected graph approaches are distinguishable.
- Source-name checks do not replace the historical physical-route tests.
- No source identity is inferred from a display name alone.

Where practical, independently verify that both current destinations can be selected and routed to using their current source identities.

Preserve a distinction between current application naming and authoritative real-world occupancy.

Do not alter the combined F-ALL export during this task.

If historical names in the combined export create an independently demonstrated user-visible inconsistency, record it as a separate finding for future authorization.

---

# 9. PRESERVE ROUTING ASSERTION STRENGTH

This is a mandatory acceptance condition.

The remediation must not make tests pass by reducing their scientific or routing value.

Do not:

- Delete obstacle assertions.
- Replace meaningful route checks with `toBeTruthy()`.
- Increase tolerances without evidence.
- Skip failing tests.
- Use a different destination merely because its name matches.
- Accept empty route geometry.
- Replace exact endpoint checks with unchecked success flags.
- Assert a snapped graph endpoint equals an unsnapped raw coordinate without verifying the selection rule.
- Change production route logic to satisfy historical fixtures.

Prepare a before/after assertion matrix.

For every original assertion, classify it as:

- PRESERVED UNCHANGED.
- PRESERVED WITH AUTHENTICATED IDENTITY UPDATE.
- RESTRUCTURED WITHOUT LOSS OF COVERAGE.
- REQUIRES OWNER DECISION.
- NOT EXECUTED / UNRESOLVED.

Any removed or weakened assertion requires explicit justification and separate authorization.

If the remediation cannot preserve the valid routing invariants, STOP instead of forcing PASS.

---

# 10. PHYSICAL AUTHORITY REMAINS PENDING

The project owner authorizes technical routing-test design only.

Do not populate the owner worksheet as though physical locations or approaches were approved by Morris Library facilities staff.

Record:

**Technical test-contract selection:** Option C — project-owner authorized.

**Historical physical-route preservation:** Authorized as regression-test coverage for the authenticated source version.

**Current source labels:** Verified source facts, not independent real-world occupancy certification.

**Public approach and entrance approval:** PENDING EXTERNAL CONFIRMATION.

**Physical obstacle clearance:** NOT CERTIFIED.

**Wheelchair accessibility:** NOT CERTIFIED.

**Surveyed doorway locations:** NOT VERIFIED.

**Production routing authorization:** NOT GRANTED.

Prepare a separate, concise facilities-confirmation document requesting authoritative evidence for:

1. Current University Honors and CTE physical locations.
2. Approved visitor approaches to each service.
3. Approved public/common-space approach to the information desk.
4. Actual accessible entrances and route restrictions.
5. Any relevant architectural plans or updated service-location records.

Do not require a facilities response merely to verify that a historical graph-regression test computes correctly.

However, do not use the corrected test results as certification of physical accessibility or public navigation safety.

---

# 11. TEST EXECUTION

First, capture the unchanged baseline.

Then run:

1. The three original historical tests after narrow correction.
2. All F1 routing-anchor tests.
3. All other routing-anchor tests.
4. Relevant routing and graph tests.
5. Relevant source-identity tests.
6. Relevant obstacle and endpoint tests.
7. Stage 2 scientific-integrity checks.
8. Stage 4 S4-AR-01 regression checks.
9. Stage 5 focused tests.
10. The complete automated suite.
11. Relevant browser routing scenarios.
12. Production build.

Compare results against the independent Stage 5 baseline:

- 474 total tests.
- 456 passed.
- 18 historical failures.
- 0 skipped.

The three remediated failures should be evaluated individually.

If only those three failures are resolved, 15 historical failures may remain. If new tests are added, the total count will change.

**Do not require a particular total count by suppressing or excluding tests.**

For every test, record actual identity, assertion, and result.

Any newly introduced failure requires investigation.

No baseline failure may be silently hidden or reclassified.

---

# 12. SCIENTIFIC-INTEGRITY GATE

Reauthenticate the protected Stage 2 artifact.

Expected SHA-256:

`4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`

Verify:

- All eight floor sources remain unchanged.
- All eight owner-verification registers remain unchanged.
- All 1,610 source identities remain unchanged.
- F0 owner/source mismatch remains disclosed.
- The analytical calculation version remains unchanged.
- All protected metric statuses remain unchanged.
- No source geometry was rewritten.
- No owner decision was fabricated.
- No application code or production feature flag was changed.

Expected authenticated mapped coverage:

- Complete building: 35106.92340311711 m².
- Excluding F6: 30814.653632913716 m².

These are technical mapped-coverage values, not gross floor area or walkable area.

If any protected scientific input changes, STOP and report a blocking integrity failure.

---

# 13. REQUIRED DELIVERABLES

Create:

`docs/spatial-analysis-phase1/stage-5-option-c-remediation/`

Required reports:

**`OWNER-TECHNICAL-DECISION.md`**

Record the Option C technical authorization, its scope, evidence, and all explicitly unapproved physical-authority matters.

Do not invent a person's name, signature, approval date, or external owner confirmation.

**`TEST-CONTRACT-CROSSWALK.md`**

Map S5-H10/H11/H12 from historical identities to authenticated current-source test fixtures.

**`ASSERTION-PRESERVATION-MATRIX.md`**

Document each original assertion and its treatment.

**`REMEDIATION-REPORT.md`**

Describe exact changes, rationale, and results.

**`TEST-RESULTS.md`**

Include focused, full-suite, browser, and build results.

**`SCIENTIFIC-INTEGRITY.md`**

Record protected-source verification and numerical checks.

**`PENDING-FACILITIES-CONFIRMATION.md`**

List physical-location, approach, and accessibility questions requiring separate authority.

**`ACCEPTANCE-READINESS.md`**

State whether the corrected technical tests are ready for independent acceptance review.

Explicitly separate technical acceptance from physical-route certification and production deployment.

**`FILES.md`**

List all changed and created files.

Also provide machine-readable evidence, including:

- `historical-test-crosswalk.json`
- `assertion-preservation.json`
- `focused-tests.json`
- `full-tests.json`
- `browser-results.json`
- `scientific-integrity.json`
- `source-integrity.json`
- `findings.json`
- `files-manifest.json`

Preserve original Stage 5 and independent acceptance reports unchanged.

---

# 14. COMPLETION AND STOP RULES

The authorized remediation is complete only when:

1. Option C technical scope is documented.
2. All three historical tests have an explicit, authenticated physical identity.
3. Original meaningful assertions are preserved.
4. Current-name tests are separate from historical physical-route tests.
5. Test results are recorded honestly.
6. All other historical failures remain visible.
7. Scientific sources remain unchanged.
8. Physical-authority limitations remain explicit.
9. No unauthorized application changes occurred.
10. No Git commit, push, merge, or deployment occurred.

Do not declare Stage 5 accepted merely because the three tests pass.

A **new independent Stage 5 acceptance verification** must follow this remediation.

At completion, report:

- Exact files changed.
- S5-H10/H11/H12 outcomes.
- Remaining automated failures.
- New test coverage.
- Scientific-integrity verdict.
- Pending facilities decisions.
- Independent acceptance readiness.
- Confirmation of no unauthorized changes.

**STOP after producing the remediation and evidence package.**

Do not start another implementation stage.

Do not independently grant final acceptance.

Do not deploy.

**Begin the authorized Option C technical test-contract remediation now.**