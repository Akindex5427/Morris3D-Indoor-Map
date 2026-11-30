# Three-test root cause

All three full bodies and subsequent assertions were inspected in current and authenticated introduction snapshots. Each currently fails during `getRoom`, which uses case-insensitive **whole-string equality**, not the production name normalizer. New department names include room numbers; the desk name is expanded. No assertion below executes in the current original tests. Their saved current failures are in [three-test-findings.json](three-test-findings.json); verbatim stack traces and all 23 focused test results are in [existing-route-tests.json](review-evidence/existing-route-tests.json).

All three are present in the earliest reachable May 5, 2026 test-file snapshot. The parent lacks that file. The fixed reference/explicit-anchor assertions precede October 26 current labels. Original sources were the **individual-floor** export, not combined IDs 287/227. [Historical reconstruction](INVESTIGATION-REPORT.md) and [source versions](HISTORICAL-CURRENT-IDENTITY-MATRIX.md) provide provenance.

## S5-H10 — room_level_1 routing anchors uses the encoded centerline anchor for University honors

Test definition: `src/utils/routeAnchors.test.js:168`. First failure: `Unable to find room "University honors" in the requested dataset.`

Intent evidenced by code: Select an explicit encoded anchor near the old Honors physical location, avoiding centroid coordinates. The named lookup and fixed physical reference jointly constrain the historical case.

Historical source/location: Western larger southern footprint, original individual FID 147; later individual OBJECTID 164; combined OBJECTID 287. Current physical counterpart: Individual OBJECTID 164, Center for Teaching Excellence (0110). Current semantic name: Individual OBJECTID 98, University Honors (0181), eastern smaller southern footprint.

Assertions after the failing lookup (all **NOT REACHED**):

- target.debug.source equals level1_centerline_anchor.
- target coordinate exists; absolute longitude and latitude differences from (-89.22052834598013, 37.71504417328312) each ≤ 0.00005 degrees.
- target longitude differs exactly from getRoomCentroid(room).lng.
- target latitude differs exactly from getRoomCentroid(room).lat.

Anchor evidence: Same-footprint resolved anchor is unchanged and 1.690491 m from the fixed reference, within the original per-axis tolerance. Current named Honors is 6.603033 m away and fails the original longitude tolerance.

Unresolved owner decision: **Choose whether Honors means the old western footprint or the currently named eastern destination; approve the corresponding anchor rule and disposition of the fixed-coordinate assertion.**

Risk: A name-only change silently switches physical destination; loosening the tolerance masks that change. Acceptance disposition remains **INCONCLUSIVE**.

## S5-H11 — room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles

Test definition: `src/utils/routeAnchors.test.js:188`. First failure: `Unable to find room "information desk" in the requested dataset.`

Intent evidenced by code: Route from the first desk feature to the old Honors resolved graph approach; test route success, supplied diagnostics, and endpoint consistency.

Historical source/location: First information-desk Polygon FID 15 to western Honors FID 147; no union of the seven desk features. Current physical counterpart: Start individual OBJECTID 17 (one of 17–23); destination OBJECTID 164, CTE (0110). Current semantic name: Desk group 17–23 has a longer current name; named Honors is OBJECTID 98, eastern footprint.

Assertions after the failing lookup (all **NOT REACHED**):

- result.success equals true.
- every rendered segment is valid and has intersectsObstacle false.
- finalGraphEnd exists; its longitude and latitude each differ from endTarget.coordinates by at most 0.00005 degrees.

Anchor evidence: Desk resolved coordinate is unchanged. Keeping the old footprint retains the western destination anchor; following current Honors moves the resolved endpoint 4.914817 m eastward.

Unresolved owner decision: **Inherit the H10 destination interpretation; establish the intended start/approach in common space and preserve the route/obstacle/endpoint contract.**

Risk: Changing only the desk lookup reveals a second obsolete destination lookup; substituting both by name can validate a different route while leaving H10 inconsistent. Acceptance disposition remains **INCONCLUSIVE**.

## S5-H12 — room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor

Test definition: `src/utils/routeAnchors.test.js:218`. First failure: `Unable to find room "information desk" in the requested dataset.`

Intent evidenced by code: Select the explicit historical CTE centerline approach and stop on the graph there. The body checks endpoint consistency but contains no separate assertion for a surveyed doorway or graph-edge membership.

Historical source/location: First desk Polygon FID 15 to eastern CTE FID 87; combined CTE OBJECTID 227 is corroborating evidence. Current physical counterpart: Start OBJECTID 17; destination OBJECTID 98, University Honors (0181). Current semantic name: Center for Teaching Excellence (0110), OBJECTID 164, western larger footprint.

Assertions after the failing lookup (all **NOT REACHED**):

- startTarget.coordinates exists.
- endTarget.debug.source equals level1_centerline_anchor.
- result.success equals true.
- every rendered segment is valid and has intersectsObstacle false.
- finalGraphEnd exists; its longitude and latitude each differ from endTarget.coordinates by at most 0.00005 degrees.

Anchor evidence: Historical CTE resolved anchor equals current Honors anchor exactly. Following current CTE changes the endpoint by 4.914817 m. No H10-style fixed literal is present in H12.

Unresolved owner decision: **Choose the eastern historical CTE footprint or western current named CTE, identify the allowed service approach, and approve the endpoint rule and historical-test disposition.**

Risk: A route to current CTE can pass generic assertions while never exercising the old eastern destination; source label authority alone does not settle historical coverage. Acceptance disposition remains **INCONCLUSIVE**.

## Common technical interpretation and evidence limits

H11 fails before resolving its start or evaluating the Honors lookup. H12 likewise fails before resolving its start or evaluating the CTE lookup. Fixing the first error alone would not authenticate either destination. Independent current-ID successes are separate evidence and cannot be reported as original-test passes.

The fixed H10 anchor combines destination identity and routing behavior. H11/H12 retain useful success/endpoint/diagnostic invariants independent of obsolete display text, once a physical destination is specified. They have no separate door-swing, interior access, wheelchair-clearance, or exact graph-membership assertion. The original `.every` check admits an empty array and current unsimplified diagnostics suppress explicit collision testing. Independent nonempty-route and polygon-overlay checks address that verification gap without modifying the original assertions.

The source-label change and exact footprints are confirmed. An actual organizational relocation versus corrected legacy naming remains INCONCLUSIVE. Current code behavior does not settle that owner question. One destination decision can cover H10/H11, and one desk-approach decision can cover H11/H12; separate acceptance dispositions must still be recorded for all three. [Worksheet](OWNER-DECISION-WORKSHEET.md) preserves that separation.
