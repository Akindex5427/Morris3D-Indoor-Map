# CODEX PROMPT — STAGE 5 ACCEPTANCE BLOCKER RESOLUTION

## University Honors / Center for Teaching Excellence Historical Routing Identity and Anchor Reconciliation

**Project:** Morris3D-IndoorMap — Spatial Analysis Phase 1  
**Working branch:** `feature/spatial-analysis-phase1`  
**Task type:** Evidence gathering, historical reconstruction, owner-decision preparation  
**Authorization:** READ-ONLY INVESTIGATION — NO IMPLEMENTATION  
**Stage 5 independent acceptance status:** INCONCLUSIVE  
**Blocking findings:** S5-H10, S5-H11, S5-H12  
**Deployment, commit, merge, push:** NOT AUTHORIZED

---

# 1. MISSION

Conduct a focused, forensic investigation of the three unresolved historical routing contracts preventing Stage 5 independent acceptance.

The independent Stage 5 audit concluded:

- Stage 5 implementation is complete.
- Scientific integrity is preserved.
- S4-AR-01 and S4-AR-02 verification passed within documented scope.
- The automated test suite contains 474 tests: 456 passed and 18 failed.
- Fifteen historical failures were individually classified as nonblocking for the development-stage audit.
- Three historical routing failures remain INCONCLUSIVE.
- No confirmed CRITICAL or HIGH implementation defect was found.
- Stage 5 independent acceptance remains INCONCLUSIVE.

The three unresolved tests concern the historical University Honors and Center for Teaching Excellence destinations and their associated routing anchors.

**Your assignment is not to repair these tests.**

Your assignment is to reconstruct their original intended behavior, establish the exact relationship between historical and current physical spaces, identify all plausible interpretations, and prepare an evidence package allowing an authorized project/data owner to make an informed decision.

Do not assume that current room names, historical room names, OBJECTIDs, or geometric overlaps are interchangeable.

Do not declare the owner decision yourself.

---

# 2. STRICT AUTHORIZATION BOUNDARY

You MAY:

- Inspect repository history and source files.
- Read prior stage reports and audit evidence.
- Inspect historical and current GeoJSON.
- Examine routing source code and test assertions.
- Run existing tests without modifying them.
- Execute temporary independent routing probes.
- Calculate geometric relationships.
- Generate comparison tables, diagrams, overlays, and screenshots.
- Prepare proposed owner-decision alternatives.
- Create documentation and evidence in the dedicated investigation directory.

You MAY NOT:

- Modify GeoJSON.
- Change source feature identities.
- Modify owner-verification registers.
- Change room names or classifications.
- Modify route graph or anchor data.
- Modify application source code.
- Modify existing test assertions or fixtures.
- Introduce aliases into production code.
- Change the Stage 2 analytical artifact.
- Change scientific methodology.
- Mark failed tests as passed.
- Change feature flags.
- Commit, merge, push, reset, clean, or deploy.
- Declare Stage 5 accepted.

All investigative outputs must be isolated under:

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/`

If testing requires temporary runtime artifacts, isolate them from application source and existing evidence. Preserve the initial working tree and record any unavoidable generated files.

Do not remove pre-existing files or use destructive cleanup commands.

---

# 3. AUTHENTICATE THE INVESTIGATION BASELINE

Before analysis, inspect:

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/ACCEPTANCE-REPORT.md`

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/18-FAILURE-ACCEPTANCE-MATRIX.md`

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/FINAL-ACCEPTANCE-READINESS.md`

`docs/spatial-analysis-phase1/stage-5-independent-acceptance/UNRESOLVED-ISSUES.md`

Also inspect the relevant evidence files:

- `historical-failures.json`
- `review-evidence/route-investigation.json`
- `review-evidence/identity-and-color-investigation.json`
- `review-evidence/historical-f0-crosswalk.json`
- `review-evidence/routes-review.cjs`
- `review-evidence/routes-execution.log`
- `review-evidence/ui/results.json`

Verify paths against the actual repository.

Inspect the original routing tests:

`src/utils/routeAnchors.test.js`

Inspect the corresponding routing implementation, anchor lookup, route graph construction, obstacle handling, and source-loading logic.

Record:

- Branch and HEAD.
- Working-tree status.
- Relevant source hashes.
- Original test identities.
- Original failure messages.
- Historical source revisions.
- Current source revisions.
- Applicable owner decisions and limitations.

If historical files are unavailable, do not reconstruct them by assumption.

Document the missing evidence.

---

# 4. INVESTIGATE THE THREE BLOCKING TESTS

The findings requiring resolution are:

## S5-H10 — Historical University Honors centerline anchor

Test:

`room_level_1 routing anchors uses the encoded centerline anchor for University honors`

Reported failure:

`Unable to find room "University honors" in the requested dataset.`

Investigate:

1. Which historical source dataset the test expected.
2. The historical University Honors feature identity.
3. The historical destination geometry.
4. The expected encoded centerline anchor.
5. The anchor's coordinates and source.
6. The current feature occupying the same physical footprint.
7. The current University Honors feature.
8. Whether the historical anchor still corresponds to an authenticated current routing graph.
9. Whether the original test intended to preserve a physical destination, a department name, a specific anchor, or a combination.

Do not assume the test should simply use current University Honors by name.

## S5-H11 — Historical University Honors route and obstacle avoidance

Test:

`room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles`

Reported failure:

`Unable to find room "information desk" in the requested dataset.`

Investigate both the starting point and destination.

Determine:

1. Which historical information-desk geometry the test intended.
2. Its current source identity.
3. Whether the historical desk was a single feature or multipart/grouped features.
4. The historical University Honors destination.
5. The intended destination anchor.
6. The route graph and connector assumptions.
7. The exact obstacle-clearance assertion.
8. Whether the intended route remains physically meaningful under current geometry.

Do not treat a successful route between two different current rooms as proof of the historical test.

## S5-H12 — Historical Center for Teaching Excellence route endpoint

Test:

`room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor`

Reported failure:

`Unable to find room "information desk" in the requested dataset.`

Investigate:

1. Historical information-desk source and anchor.
2. Historical Center for Teaching Excellence identity.
3. Historical CTE physical footprint.
4. Current CTE physical footprint.
5. Current University Honors physical footprint.
6. Original graph and endpoint assertions.
7. Whether the expected endpoint represents a physical doorway, encoded centerline anchor, or a historically named destination.

Determine whether the current room name or historical physical footprint is the correct interpretation of the test's original contract.

**For all three tests, inspect the complete test bodies and subsequent assertions, not only the first failure message.**

---

# 5. RECONSTRUCT HISTORICAL AND CURRENT ROOM IDENTITIES

The independent audit identified the following preliminary geometric correspondences:

| Historical source identity | Current source identity |
|---|---|
| Legacy combined University Honors, OBJECTID 287 | Current F1 Center for Teaching Excellence, OBJECTID 164 |
| Legacy combined Center for Teaching Excellence, OBJECTID 227 | Current F1 University Honors, OBJECTID 98 |

These are findings to authenticate independently.

They are not approved semantic identity mappings.

## Required comparison

For each historical and current feature, record:

- Source filename.
- Source revision and checksum.
- Floor.
- Source identity namespace.
- OBJECTID.
- Display name.
- Original feature properties.
- Geometry type.
- Polygon footprint.
- Centroid.
- Bounding box.
- Area.
- Coordinate reference system.
- Source geometry fingerprint.
- Routing-anchor properties.
- Available owner-verification evidence.
- Relevant date or source-version context.

Distinguish clearly among:

**Geometric identity:** Two features occupy the same or substantially the same footprint.

**Semantic identity:** Two features refer to the same named room, service, or organizational destination.

**Routing identity:** Two features refer to the same graph destination and physical approach point.

**Owner-approved identity:** A relationship explicitly established by authoritative owner evidence.

A geometric match alone does not establish the other three.

## Geometry comparison

Calculate, where applicable:

- Exact geometry equality.
- Intersection-over-union.
- Symmetric difference.
- Centroid displacement.
- Boundary displacement.
- Relative area difference.
- Door/anchor displacement.
- Distance to routing centerlines.

Use a suitable projected coordinate system for distance and area calculations.

Do not use longitude/latitude degree differences as physical distances without a documented conversion.

Preserve the original coordinates in the evidence.

If the geometries are exact matches, state that explicitly.

If they differ, quantify the difference.

---

# 6. RECONSTRUCT THE HISTORICAL ROUTING CONTRACT

Inspect repository history, original routing test development, source fixtures, route graph versions, and available documentation.

Determine, as far as the evidence allows:

1. When each historical test was introduced.
2. Which source revision it used.
3. Which physical room it targeted.
4. Whether it was written before or after a room renaming or relocation.
5. Whether historical room naming reflected organizational use or physical geometry.
6. Which routing anchor was expected.
7. Whether the anchor was derived from a doorway, centerline, geometry fallback, or hard-coded reference.
8. Whether the historical route was intended to test destination identity, routing behavior, obstacle avoidance, or all three.
9. Which assertions remain valid independent of room naming.
10. Which assertions depend on unresolved owner intent.

The earlier audit found that the historical fixed Honors anchor differs from the current Honors target by more than the historical longitude tolerance.

Independently quantify that difference.

Do not change the tolerance.

Identify whether the difference represents:

- A physical destination change.
- A routing-anchor change.
- A source-version mismatch.
- A stale test assumption.
- An unresolved historical ambiguity.

Where evidence is insufficient, use INCONCLUSIVE.

---

# 7. GENERATE VISUAL FLOOR-PLAN EVIDENCE

This is a mandatory deliverable.

Prepare clear visual comparisons of the historical and current F1 geometries.

Use the repository's actual authenticated floor geometry, not invented floor-plan drawings.

If an authoritative architectural floor plan is available, identify its source and use it as supporting context. Otherwise, label the images as **GeoJSON-derived spatial overlays**, not architectural floor plans.

## Required visualizations

### Figure 1 — Historical F1 layout

Show:

- Historical University Honors polygon.
- Historical Center for Teaching Excellence polygon.
- Historical information-desk geometry.
- Relevant corridor and routing centerlines.
- Historical anchors.
- Historical source IDs and room labels.

### Figure 2 — Current F1 layout

Show:

- Current University Honors OBJECTID 98.
- Current Center for Teaching Excellence OBJECTID 164.
- Current information-desk geometry.
- Relevant corridors and centerlines.
- Current anchors.
- Current source IDs and room labels.

### Figure 3 — Historical/current geometry overlay

Overlay the historical and current footprints using distinct colors, line patterns, and labels.

Show exact overlaps and any differences.

Include a legend explaining that geometric correspondence does not establish owner-approved semantic identity.

### Figure 4 — Routing anchor comparison

Show:

- Historical University Honors anchor.
- Historical CTE anchor.
- Current University Honors anchor.
- Current CTE anchor.
- Relevant information-desk anchor.
- Centerline graph.
- Doorway or geometry-derived anchor where available.

Annotate measured displacements.

### Figure 5 — Candidate routing scenarios

Show independently tested routes for both plausible interpretations:

**Scenario A:** Preserve historical physical footprints.

**Scenario B:** Preserve current named destinations.

For each scenario, display the actual starting point, destination, anchor, route, and tested obstacles.

Do not imply either scenario is owner-approved.

## Visual requirements

Each visualization must include:

- Floor designation.
- Data source/version.
- Clear legend.
- OBJECTID namespace.
- Scale or documented coordinate system.
- Orientation.
- Source provenance.
- Labels that do not obscure critical geometry.

Export high-resolution PNG or SVG evidence.

Provide a side-by-side comparison sheet suitable for review by a nontechnical project owner.

Do not alter the application UI to create these figures.

---

# 8. EXECUTE INDEPENDENT, NON-DESTRUCTIVE ROUTING PROBES

Construct temporary investigation-only tests using authenticated source IDs.

Test the following independently:

1. Current information desk to current University Honors OBJECTID 98.
2. Current information desk to current Center for Teaching Excellence OBJECTID 164.
3. Historical University Honors physical footprint mapped to the current graph.
4. Historical CTE physical footprint mapped to the current graph.
5. Historical encoded anchor versus current encoded anchor.
6. Explicit centerline-anchor selection.
7. Inline-door anchor precedence where relevant.
8. Geometry-derived fallback where relevant.
9. Obstacle-clearance behavior.
10. Route endpoint consistency.

For each probe, record:

- Exact input identities.
- Source versions.
- Route graph version.
- Selected anchor.
- Anchor source.
- Route status.
- Final endpoint.
- Endpoint-to-anchor distance.
- Obstacle intersection result.
- Any fallback used.
- Actual assertions executed.
- PASS / FAIL / INCONCLUSIVE.

Do not claim that these probes make the original three tests pass.

They provide independent evidence for the owner's decision.

If a probe reveals a genuine current routing defect, document it as a separate finding.

Do not repair it during this investigation.

---

# 9. OWNER-DECISION ALTERNATIVES

Prepare a neutral decision analysis.

At minimum, evaluate the following alternatives.

## Option A — Preserve historical physical destinations

Interpret the historical tests as contracts tied to the original physical footprints.

Determine the current feature IDs and anchors representing those footprints.

Explain how this interpretation affects the three tests and the physical routes they validate.

## Option B — Preserve current named destinations

Interpret the tests as contracts tied to the currently named University Honors and Center for Teaching Excellence destinations.

Determine the current IDs and anchors.

Explain which original physical-location assertions would change.

## Option C — Separate physical-routing invariants from historical naming

Retain valid route graph, anchor, endpoint, and obstacle assertions while treating obsolete historical name assumptions as a separate contract requiring authoritative resolution.

Explain which assertions can be preserved without making an unsupported identity decision.

## Option D — Formally retire the historical named-destination contract

Consider this option only if authoritative evidence establishes that the historical contract is no longer applicable.

Retiring a historical contract does not automatically authorize deleting its test or reducing routing coverage.

Identify equivalent replacement coverage that would be required under a future implementation authorization.

## Evaluation criteria

Compare the options against:

- Scientific/source integrity.
- Historical test intent.
- Current routing behavior.
- Physical destination correctness.
- Owner-authority requirements.
- Risk of misleading users.
- Preservation of meaningful assertions.
- Minimal implementation change.
- Reproducibility.
- Auditability.

You may identify an evidence-supported preferred interpretation, but clearly label it as a **technical recommendation, not an owner decision**.

If the evidence cannot distinguish the alternatives, say so.

---

# 10. PREPARE AN OWNER-DECISION WORKSHEET

Create a document that a project/data owner can review without reading application source code.

For each of S5-H10, S5-H11, and S5-H12, present:

1. What the original test was trying to establish.
2. What currently fails.
3. Which physical location the historical test referenced.
4. Which current feature occupies that location.
5. Which current feature carries the historical name.
6. Whether their routing anchors differ.
7. The possible interpretations.
8. The evidence supporting each interpretation.
9. Risks of choosing incorrectly.
10. The exact decision required.

Provide explicit fields for:

- Chosen interpretation.
- Authoritative current source ID.
- Authoritative source-version reference.
- Intended physical destination.
- Intended routing anchor or anchor-selection rule.
- Disposition of the historical test.
- Replacement coverage, if applicable.
- Supporting owner evidence.
- Approving authority.
- Approval date.
- Approval reference.

Leave all approval fields **UNDECIDED**.

Do not populate them with inferred approvals.

Where a single owner decision can resolve multiple tests, identify the dependency while preserving a separate acceptance disposition for each test.

The worksheet must not ask the owner to approve a technical ID without also identifying its physical location.

---

# 11. PRESERVE SCIENTIFIC AND SOURCE INTEGRITY

Before and after the investigation, verify:

- Eight authenticated floor sources remain unchanged.
- Eight owner-verification registers remain unchanged.
- All 1,610 source-feature identities remain unchanged.
- Stage 2 analytical artifact remains unchanged.
- Existing F0 mismatch remains disclosed.
- No routing or source identities were reassigned.
- No analytical classifications were promoted.
- No test fixtures were changed.
- No application source was modified.

Stage 2 artifact expected SHA-256:

`4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`

Preserve the established distinction between mapped polygon coverage, gross area, physical obstruction, and walkable area.

The investigation must not introduce new scientific claims.

Compare all protected files against the initial baseline.

Report any unexplained changes.

---

# 12. REQUIRED DELIVERABLES

Create:

`docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/`

## A. `INVESTIGATION-REPORT.md`

Include:

- Executive summary.
- Investigation scope.
- Sources examined.
- Historical reconstruction.
- Current identity analysis.
- Routing-anchor findings.
- Confidence and uncertainty.
- Confirmed versus unresolved facts.
- Recommended owner-decision process.
- Whether the evidence package is complete.

## B. `HISTORICAL-CURRENT-IDENTITY-MATRIX.md`

Provide a feature-level comparison of:

- Legacy University Honors.
- Legacy Center for Teaching Excellence.
- Current University Honors.
- Current Center for Teaching Excellence.
- Historical/current information-desk identities.
- Relevant anchors and route graph nodes.

Include exact source namespaces and provenance.

## C. `ROUTING-ANCHOR-RECONCILIATION.md`

Document:

- Historical anchor coordinates.
- Current anchor coordinates.
- Anchor-selection mechanisms.
- Route graph relationships.
- Measured displacement.
- Endpoint behavior.
- Obstacle checks.
- Any unresolved differences.

## D. `THREE-TEST-ROOT-CAUSE.md`

Provide separate detailed analyses of:

- S5-H10.
- S5-H11.
- S5-H12.

For each, distinguish the first failing lookup from assertions that have never executed.

## E. `VISUAL-COMPARISON.md`

Embed or link to the five required spatial figures.

Explain each figure in language suitable for the project owner.

## F. `OWNER-DECISION-WORKSHEET.md`

Provide the owner-facing decisions, alternatives, supporting evidence, and unfilled approval fields.

This must be the primary document for the subsequent owner review.

## G. `OPTIONS-AND-RISKS.md`

Compare Options A–D, including consequences for test coverage, source identity, physical destinations, and acceptance.

## H. `REMEDIATION-SPECIFICATION.md`

Prepare a **proposed future remediation specification only**.

For each owner-decision outcome, identify:

- Files that would require modification.
- Exact assertions that would need updating.
- Assertions that must remain intact.
- Required replacement tests.
- Routing behavior that must not change.
- Regression tests to execute.
- Independent reverification criteria.

Do not implement the specification.

## I. `SOURCE-INTEGRITY.md`

Provide pre/post source hashes and an explicit preservation verdict.

## J. `FILES.md`

List all files created during this investigation.

Distinguish evidence from original application files.

## K. Machine-readable evidence

Include, where applicable:

- `historical-current-crosswalk.json`
- `geometry-comparison.json`
- `anchor-comparison.json`
- `routing-probes.json`
- `three-test-findings.json`
- `owner-decision-options.json`
- `source-integrity.json`
- `files-manifest.json`

Store figures, logs, and investigative scripts in:

`review-evidence/`

Do not overwrite previous Stage 5 evidence.

---

# 13. INVESTIGATION COMPLETION CRITERIA

This evidence-gathering task is complete only when:

1. All three historical test bodies have been inspected.
2. Historical and current source identities are documented.
3. The preliminary 287→164 and 227→98 correspondences are independently verified or corrected.
4. Information-desk identity and source-version differences are investigated.
5. Historical and current anchors are compared.
6. Independent current-source route probes are documented.
7. All five visual comparisons are generated, or an explicit evidence limitation explains why a particular figure cannot be produced.
8. Owner-decision alternatives are presented without invented authority.
9. Each of the three tests has an explicit unresolved decision statement.
10. Protected files remain unchanged.
11. The future remediation specification is prepared but not executed.
12. The owner-decision worksheet is ready for review.

If the required historical evidence is unavailable, report the investigation as INCOMPLETE or EVIDENCE-LIMITED.

Do not substitute a plausible reconstruction for authenticated evidence.

---

# 14. FINAL RESPONSE REQUIRED FROM CODEX

At completion, report:

1. **Investigation status:** COMPLETE / INCOMPLETE / EVIDENCE-LIMITED.
2. Whether historical/current geometric correspondences were confirmed.
3. Historical and current University Honors IDs.
4. Historical and current Center for Teaching Excellence IDs.
5. Information-desk identity findings.
6. Whether anchor differences were confirmed and quantified.
7. Independent routing probe results.
8. Whether a current routing defect was discovered.
9. Which owner decisions remain necessary.
10. Whether a technically preferred interpretation exists and its limitations.
11. Whether the owner-decision worksheet is ready.
12. Source-integrity result.
13. Exact paths to all reports and figures.
14. Confirmation that no application, test, fixture, GeoJSON, or owner-verification file was modified.
15. Confirmation that no commit, push, merge, or deployment occurred.

**Do not report Stage 5 acceptance as PASS.**

The existing independent verdict remains INCONCLUSIVE until the authorized owner decisions, any approved narrow remediation, and subsequent independent reverification have been completed.

---

# 15. FINAL STOP CONDITION

After generating the evidence package:

**STOP.**

Do not automatically select an owner-decision option.

Do not modify tests.

Do not implement routing changes.

Do not update historical identities.

Do not perform an acceptance rerun that claims the blockers are resolved.

Do not deploy.

Wait for the project owner's review and separate authorization.

**Begin the read-only Stage 5 Routing Identity and Anchor Reconciliation investigation now.**