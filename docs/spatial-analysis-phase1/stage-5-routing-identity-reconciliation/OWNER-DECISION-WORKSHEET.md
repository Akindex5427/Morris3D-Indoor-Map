# Owner-decision worksheet — primary review document

**Review status: READY. Every decision/approval field below is UNDECIDED. Stage 5 acceptance remains INCONCLUSIVE.** This worksheet records an owner choice; it does not grant permission to implement it.

## Start with the physical locations

![Historical and current F1 side by side](review-evidence/figures/owner-side-by-side.png)

The **western larger southern footprint** is today's **Center for Teaching Excellence (0110), individual F1 OBJECTID 164**. Historical tests called that same footprint University Honors (FID 147; combined ID 287).

The **eastern smaller southern footprint** is today's **University Honors (0181), individual F1 OBJECTID 98**. Historical tests called that footprint Center for Teaching Excellence (FID 87; combined ID 227).

The information desk lies north of both destinations. Its seven digitized staff-workspace pieces are individual OBJECTIDs 17–23. The original first matching piece corresponds to 17; all seven currently select the same graph approach. **F1-083 already resolves their restricted staff classification.** The outstanding routing decision is which public/common-space approach is intended for these scenarios; do not reapprove public access or wheelchair accessibility of the desk polygons.

The drawings derive from GeoJSON, not an authoritative architectural plan. Colored footprints alone do not prove a departmental move or door approval. Both routes work against the supplied graph/obstacles; neither result decides which historical contract the owner intends.

## Available interpretations

| Option | Plain-language effect |
| --- | --- |
| A | Keep the historical physical locations: old Honors route to today's western CTE; old CTE route to today's eastern Honors. |
| B | Follow today's department names: Honors to the east; CTE to the west. This changes the original physical destinations. |
| C | Keep physical route checks for both locations and record naming/organizational decisions separately. |
| D | Retire the old named contract only with authoritative proof and equivalent replacement coverage. No retirement approval currently exists. |

Technical recommendation is C, with no owner choice implied. Full comparison: [OPTIONS-AND-RISKS.md](OPTIONS-AND-RISKS.md). Current source reference for review is `6e68f42de4ec8f1ec02316af25d6478d68e309b6`, F1 SHA-256 `cbb34f79d4f84711467517b77ad57ae9c2d23e5c199fc0ff5d8a6e11c7f66daf`. This is a candidate evidence reference, not a populated approval field.

Candidate graph approaches (longitude, latitude): west (-89.22050919074745, 37.71504479937819); east (-89.22045346311371, 37.715043956683424); desk/common-space graph point (-89.22070127905445, 37.71540458842678). West and east endpoints differ by 4.914817 m. They are computed graph points; approval must identify the intended real service approach or a supported selection rule, not merely endorse a technical node number.

## S5-H10

**Original purpose:** Select an explicit encoded anchor near the old Honors physical location, avoiding centroid coordinates. The named lookup and fixed physical reference jointly constrain the historical case.

**Current failure:** `Unable to find room "University honors" in the requested dataset.` Routing assertions have not executed.

**Historical location:** Western larger southern footprint, original individual FID 147; later individual OBJECTID 164; combined OBJECTID 287.

**Current feature at that location:** Individual OBJECTID 164, Center for Teaching Excellence (0110).

**Current feature carrying the department name:** Individual OBJECTID 98, University Honors (0181), eastern smaller southern footprint.

**Anchor difference:** Same-footprint resolved anchor is unchanged and 1.690491 m from the fixed reference, within the original per-axis tolerance. Current named Honors is 6.603033 m away and fails the original longitude tolerance.

**Interpretations and evidence:** A follows the authenticated historical geometry and graph approach; B follows current source names and current owner service classifications; C keeps these as separately traceable contracts; D requires additional retirement authority. Exact individual-geometry equality supports A, but does not decide semantic identity. Both current named routes succeed, supporting B's technical feasibility without deciding historical intent.

**Risk of choosing incorrectly:** A name-only change silently switches physical destination; loosening the tolerance masks that change.

**Exact decision required:** Choose whether Honors means the old western footprint or the currently named eastern destination; approve the corresponding anchor rule and disposition of the fixed-coordinate assertion.

| Owner field | Value |
| --- | --- |
| Chosen interpretation | UNDECIDED |
| Authoritative current source ID | UNDECIDED |
| Authoritative source-version reference | UNDECIDED |
| Intended physical destination | UNDECIDED |
| Intended routing anchor or anchor-selection rule | UNDECIDED |
| Disposition of historical test | UNDECIDED |
| Replacement coverage, if applicable | UNDECIDED |
| Supporting owner evidence | UNDECIDED |
| Approving authority | UNDECIDED |
| Approval date | UNDECIDED |
| Approval reference | UNDECIDED |

Separate acceptance disposition: **INCONCLUSIVE**, pending owner decision, separately authorized remediation if needed, and independent reverification.

## S5-H11

**Original purpose:** Route from the first desk feature to the old Honors resolved graph approach; test route success, supplied diagnostics, and endpoint consistency.

**Current failure:** `Unable to find room "information desk" in the requested dataset.` Routing assertions have not executed.

**Historical location:** First information-desk Polygon FID 15 to western Honors FID 147; no union of the seven desk features.

**Current feature at that location:** Start individual OBJECTID 17 (one of 17–23); destination OBJECTID 164, CTE (0110).

**Current feature carrying the department name:** Desk group 17–23 has a longer current name; named Honors is OBJECTID 98, eastern footprint.

**Anchor difference:** Desk resolved coordinate is unchanged. Keeping the old footprint retains the western destination anchor; following current Honors moves the resolved endpoint 4.914817 m eastward.

**Interpretations and evidence:** A follows the authenticated historical geometry and graph approach; B follows current source names and current owner service classifications; C keeps these as separately traceable contracts; D requires additional retirement authority. Exact individual-geometry equality supports A, but does not decide semantic identity. Both current named routes succeed, supporting B's technical feasibility without deciding historical intent.

**Risk of choosing incorrectly:** Changing only the desk lookup reveals a second obsolete destination lookup; substituting both by name can validate a different route while leaving H10 inconsistent.

**Exact decision required:** Inherit the H10 destination interpretation; establish the intended start/approach in common space and preserve the route/obstacle/endpoint contract.

| Owner field | Value |
| --- | --- |
| Chosen interpretation | UNDECIDED |
| Authoritative current source ID | UNDECIDED |
| Authoritative source-version reference | UNDECIDED |
| Intended physical destination | UNDECIDED |
| Intended routing anchor or anchor-selection rule | UNDECIDED |
| Disposition of historical test | UNDECIDED |
| Replacement coverage, if applicable | UNDECIDED |
| Supporting owner evidence | UNDECIDED |
| Approving authority | UNDECIDED |
| Approval date | UNDECIDED |
| Approval reference | UNDECIDED |

Separate acceptance disposition: **INCONCLUSIVE**, pending owner decision, separately authorized remediation if needed, and independent reverification.

## S5-H12

**Original purpose:** Select the explicit historical CTE centerline approach and stop on the graph there. The body checks endpoint consistency but contains no separate assertion for a surveyed doorway or graph-edge membership.

**Current failure:** `Unable to find room "information desk" in the requested dataset.` Routing assertions have not executed.

**Historical location:** First desk Polygon FID 15 to eastern CTE FID 87; combined CTE OBJECTID 227 is corroborating evidence.

**Current feature at that location:** Start OBJECTID 17; destination OBJECTID 98, University Honors (0181).

**Current feature carrying the department name:** Center for Teaching Excellence (0110), OBJECTID 164, western larger footprint.

**Anchor difference:** Historical CTE resolved anchor equals current Honors anchor exactly. Following current CTE changes the endpoint by 4.914817 m. No H10-style fixed literal is present in H12.

**Interpretations and evidence:** A follows the authenticated historical geometry and graph approach; B follows current source names and current owner service classifications; C keeps these as separately traceable contracts; D requires additional retirement authority. Exact individual-geometry equality supports A, but does not decide semantic identity. Both current named routes succeed, supporting B's technical feasibility without deciding historical intent.

**Risk of choosing incorrectly:** A route to current CTE can pass generic assertions while never exercising the old eastern destination; source label authority alone does not settle historical coverage.

**Exact decision required:** Choose the eastern historical CTE footprint or western current named CTE, identify the allowed service approach, and approve the endpoint rule and historical-test disposition.

| Owner field | Value |
| --- | --- |
| Chosen interpretation | UNDECIDED |
| Authoritative current source ID | UNDECIDED |
| Authoritative source-version reference | UNDECIDED |
| Intended physical destination | UNDECIDED |
| Intended routing anchor or anchor-selection rule | UNDECIDED |
| Disposition of historical test | UNDECIDED |
| Replacement coverage, if applicable | UNDECIDED |
| Supporting owner evidence | UNDECIDED |
| Approving authority | UNDECIDED |
| Approval date | UNDECIDED |
| Approval reference | UNDECIDED |

Separate acceptance disposition: **INCONCLUSIVE**, pending owner decision, separately authorized remediation if needed, and independent reverification.

## Shared dependencies and review process

The Honors destination decision may resolve the interpretation shared by H10/H11. The desk/common-space approach decision may serve H11/H12. Record its reference under each affected test; maintain three separate acceptance dispositions. The CTE decision must identify its physical location even if the owner selects the same general option for both departments.

Review the side-by-side sheet and [five figures](VISUAL-COMPARISON.md), record the location/anchor rule and authoritative source reference, attach owner evidence explaining the intended contract, and complete approval identity/date/reference. If no authoritative basis distinguishes A/B, leave the fields UNDECIDED. Any retirement must state equivalent replacement coverage. After an authorized owner decision, seek separate implementation authorization for the [future specification](REMEDIATION-SPECIFICATION.md). No choice, remediation, or acceptance is performed by this worksheet.
