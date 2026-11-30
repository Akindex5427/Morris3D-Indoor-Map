# Individual acceptance decisions for all 18 failures

All 18 original tests remain FAIL. Earliest independently evidenced failing revision is `c7d3b5ca17266527eec266a3b4bb122568b2cc9e`, reproduced during Stage 1 review; this is not a claim that it was the introducing commit. Current full-suite exit is 1. Test sources still match that revision after CRLF normalization. Original/current messages and stacks are preserved in historical-failures.json. No test was repaired, renamed, skipped or waived as passing.

**15 nonblocking within this development-stage audit; 0 confirmed blocking implementation defects; 3 inconclusive and preventing PASS.** Nonblocking does not authorize production or fixture replacement.

| ID / prior ID | Exact file and full test name | Classification | Severity | Does this unresolved failure block Stage 5 acceptance? |
|---|---|---|---|---|
| F01 / S5-H01 | src/spaceAnalytics/floorSynchronization.test.js — targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change | CONFIRMED SOURCE/FIXTURE VERSION CONFLICT | MEDIUM | No, for the documented development scope only: Offline historical migration fixture; current authenticated dashboard/aggregation does not consume this stale metadata. Safe rejection prevents unauthorized source migration. Current-source invariants independently checked. |
| F02 / S5-H02 | src/spaceAnalytics/floorSynchronization.test.js — targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor | CONFIRMED SOURCE/FIXTURE VERSION CONFLICT | MEDIUM | No, for the documented development scope only: Offline historical migration fixture; current authenticated dashboard/aggregation does not consume this stale metadata. Safe rejection prevents unauthorized source migration. Current-source invariants independently checked. |
| F03 / S5-H03 | src/spaceAnalytics/floorSynchronization.test.js — targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints | CONFIRMED SOURCE/FIXTURE VERSION CONFLICT | MEDIUM | No, for the documented development scope only: Offline historical migration fixture; current authenticated dashboard/aggregation does not consume this stale metadata. Safe rejection prevents unauthorized source migration. Current-source invariants independently checked. |
| F04 / S5-H04 | src/spaceAnalytics/floorSynchronization.test.js — targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved | CONFIRMED SOURCE/FIXTURE VERSION CONFLICT | MEDIUM | No, for the documented development scope only: Offline historical migration fixture; current authenticated dashboard/aggregation does not consume this stale metadata. Safe rejection prevents unauthorized source migration. Current-source invariants independently checked. |
| F05 / S5-H05 | src/spaceAnalytics/floorSynchronization.test.js — targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration | CONFIRMED SOURCE/FIXTURE VERSION CONFLICT | MEDIUM | No, for the documented development scope only: Offline historical migration fixture; current authenticated dashboard/aggregation does not consume this stale metadata. Safe rejection prevents unauthorized source migration. Current-source invariants independently checked. |
| F06 / S5-H06 | src/spaceAnalytics/floorSynchronization.test.js — targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone | CONFIRMED SOURCE/FIXTURE VERSION CONFLICT | MEDIUM | No, for the documented development scope only: Offline historical migration fixture; current authenticated dashboard/aggregation does not consume this stale metadata. Safe rejection prevents unauthorized source migration. Current-source invariants independently checked. |
| F07 / S5-H07 | src/spaceAnalytics/relationships.test.js — real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update | CONFIRMED SOURCE/FIXTURE VERSION CONFLICT | MEDIUM | No, for the documented development scope only: Second overlay and current-source authentication independently validate the current result; no protected area-engine modification or measurement discrepancy. |
| F08 / S5-H08 | src/utils/featureColors.test.js — featureColors restores missing level-6 room colors from the all-floor dataset | UNRESOLVED PRODUCT OR OWNER CONTRACT | LOW | No, for the documented development scope only: Default is generic presentation, not emergency-route certification; names and explicit analytical labels remain. No invented semantic color is needed for authenticated coverage. |
| F09 / S5-H09 | src/utils/featureColors.test.js — featureColors restores missing level-2 display colors from the all-floor dataset | UNRESOLVED PRODUCT OR OWNER CONTRACT | LOW | No, for the documented development scope only: Default is generic presentation, not emergency-route certification; names and explicit analytical labels remain. No invented semantic color is needed for authenticated coverage. |
| F10 / S5-H10 | src/utils/routeAnchors.test.js — room_level_1 routing anchors uses the encoded centerline anchor for University honors | UNRESOLVED PRODUCT OR OWNER CONTRACT | MEDIUM | Prevents PASS until the historical destination/anchor contract is resolved: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions. |
| F11 / S5-H11 | src/utils/routeAnchors.test.js — room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles | UNRESOLVED PRODUCT OR OWNER CONTRACT | MEDIUM | Prevents PASS until the historical destination/anchor contract is resolved: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions. |
| F12 / S5-H12 | src/utils/routeAnchors.test.js — room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor | UNRESOLVED PRODUCT OR OWNER CONTRACT | MEDIUM | Prevents PASS until the historical destination/anchor contract is resolved: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions. |
| F13 / S5-H13 | src/utils/routeAnchors.test.js — room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph | CONFIRMED OBSOLETE TEST EXPECTATION | MEDIUM | No, for the documented development scope only: Named service wording changed; the physical-footprint crosswalk is unique for these two destinations. |
| F14 / S5-H14 | src/utils/routeAnchors.test.js — room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component | CONFIRMED OBSOLETE TEST EXPECTATION | MEDIUM | No, for the documented development scope only: The renamed service footprint is unique. F4 is centerline-only; this does not prove obstacle clearance on F4. |
| F15 / S5-H15 | src/utils/routeAnchors.test.js — room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors | CONFIRMED OBSOLETE TEST EXPECTATION | MEDIUM | No, for the documented development scope only: This accepts the explicit-anchor normalization invariant, not an owner-approved change of room use. |
| F16 / S5-H16 | src/utils/routeAnchors.test.js — inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor | CONFIRMED OBSOLETE TEST EXPECTATION | MEDIUM | No, for the documented development scope only: The invariant is precedence on a room with an explicit anchor. It does not require acceptance of the legacy Honors destination contract. |
| F17 / S5-H17 | src/utils/routeAnchors.test.js — geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided | CONFIRMED OBSOLETE TEST EXPECTATION | MEDIUM | No, for the documented development scope only: The invariant is fallback selection; this probe does not certify every multipart desk approach. |
| F18 / S5-H18 | src/utils/routeAnchors.test.js — geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles | CONFIRMED OBSOLETE TEST EXPECTATION | MEDIUM | No, for the documented development scope only: The generic geometry-fallback invariant is checked for both physical interpretations; neither historical named destination is silently chosen. |

## F01 — targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change

Original first error: `AssertionError: expected [ 137, 138, 139, 140, 146 ] to deeply equal [ 137, 138, 139, 140 ]`

Current first error: `AssertionError: expected [ 137, 138, 139, 140, 146 ] to deeply equal [ 137, 138, 139, 140 ]`

Cause: Current raw IDs remove 137/138/139/140/146 and add 151/152/153/154/156; 133 unchanged, zero same-ID modifications. The expected four replacements and separate height-only edit describe another source version.

Behavior reached: Only assertions before the reported failure execute; later historical expectations remain unexecuted.

Independent evidence: Raw ID-set calculation corroborates synchronizer; no current height-only change. Current authenticated F6 has 138 valid features.

Contract: Current-source preservation/validation invariants remain valid; historical source fixture is incompatible.

Coverage gap: Original historical migration scenario is not a valid current-source fixture.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json; `historical-failures.json` row F01; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F02 — targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor

Original first error: `AssertionError: expected [ '6:1610', '6:1611', '6:1612', …(2) ] to deeply equal [ '6:1609', '6:1610', '6:1611', …(2) ]`

Current first error: `AssertionError: expected [ '6:1610', '6:1611', '6:1612', …(2) ] to deeply equal [ '6:1609', '6:1610', '6:1611', …(2) ]`

Cause: Combined added IDs are 1610/1611/1612/1614/1615; expected 1609–1613 is stale. Removed 1508–1511; 1604 preserved objects, zero unrelated edits.

Behavior reached: Only assertions before the reported failure execute; later historical expectations remain unexecuted.

Independent evidence: Current combined-source delta retains unrelated floors and avoids source mutation.

Contract: Current-source preservation/validation invariants remain valid; historical source fixture is incompatible.

Coverage gap: Original historical migration scenario is not a valid current-source fixture.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json; `historical-failures.json` row F02; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F03 — targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints

Original first error: `AssertionError: expected [ '152', '153', '154', '151', '156' ] to deeply equal [ '147', '148', '149', '150', '146' ]`

Current first error: `AssertionError: expected [ '152', '153', '154', '151', '156' ] to deeply equal [ '147', '148', '149', '150', '146' ]`

Cause: Closest individual IDs are 152/153/154/151/156, not 147/148/149/150/146. Current IoUs range 0.96004–0.99977, so the old low-IoU/elevation assertions describe another export.

Behavior reached: Only assertions before the reported failure execute; later historical expectations remain unexecuted.

Independent evidence: Full overlap candidates and original properties retained in f6-investigation.json; approximate XY overlap remains distinct from exact identity.

Contract: Current-source preservation/validation invariants remain valid; historical source fixture is incompatible.

Coverage gap: Original historical migration scenario is not a valid current-source fixture.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json; `historical-failures.json` row F03; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F04 — targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved

Original first error: `TypeError: Cannot read properties of undefined (reading 'match_status')`

Current first error: `TypeError: Cannot read properties of undefined (reading 'match_status')`

Cause: Hard-coded combined ID 1609 is absent, so match_status dereference fails. New combined IDs remain unresolved under exact-footprint matching.

Behavior reached: Only assertions before the reported failure execute; later historical expectations remain unexecuted.

Independent evidence: The original test reaches its valid 138-feature/catalog checks first. Independent raw source and current artifact authentication confirm membership; no approximate overlap is promoted to identity.

Contract: Current-source preservation/validation invariants remain valid; historical source fixture is incompatible.

Coverage gap: Original historical migration scenario is not a valid current-source fixture.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json; `historical-failures.json` row F04; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F05 — targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration

Original first error: `Error: Unrelated floor source changed`

Current first error: `Error: Unrelated floor source changed`

Cause: F6-only migration receives old F0 hash 20b36e… versus current a3de5b… and correctly rejects unrelated source drift.

Behavior reached: Only assertions before the reported failure execute; later historical expectations remain unexecuted.

Independent evidence: Separate current-context synthetic approval probe preserves complete approval payload and unrelated F4 approved row. No real owner approval is added.

Contract: Current-source preservation/validation invariants remain valid; historical source fixture is incompatible.

Coverage gap: Original historical migration scenario is not a valid current-source fixture.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json; `historical-failures.json` row F05; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F06 — targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone

Original first error: `AssertionError: expected false to be true // Object.is equality`

Current first error: `AssertionError: expected false to be true // Object.is equality`

Cause: metadata.f6-sync.v1.json references obsolete F0/F6 sources and IDs; validation rejects 3614 inconsistencies before booth assertions.

Behavior reached: Only assertions before the reported failure execute; later historical expectations remain unexecuted.

Independent evidence: Fresh in-memory current-context migration remains provisional with zero enclosed rooms and null allocated area; nonzero allocation and enclosed-room count mutations are rejected.

Contract: Current-source preservation/validation invariants remain valid; historical source fixture is incompatible.

Coverage gap: Original historical migration scenario is not a valid current-source fixture.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json; `historical-failures.json` row F06; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F07 — real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update

Original first error: `AssertionError: expected [ …(791) ] to deeply equal [ …(790) ]`

Current first error: `AssertionError: expected [ …(791) ] to deeply equal [ …(790) ]`

Cause: 790 historical versus 791 current pairs masks 155 current-only and 154 historical-only identities: F0 153/152 and F6 2/2. Unrelated floors agree.

Behavior reached: Current diagnostics calculated; mismatch at identity-set comparison; later efficiency assertion not reached.

Independent evidence: Independent JSTS overlay found exactly all 791 current positive pairs, zero discrepancies/errors; max area difference 5.684341886080802e-14 m². Historical F0 source hash authenticated; 146 of 148 old footprints uniquely match, including old floor ID123 -> current121.

Contract: Historical expected set is not authoritative for the currently authenticated source version.

Coverage gap: Historical-to-current semantic owner decisions are not reassigned by the geometry crosswalk.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/relationship-investigation.json; review-evidence/historical-f0-crosswalk.json; `historical-failures.json` row F07; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F08 — featureColors restores missing level-6 room colors from the all-floor dataset

Original first error: `AssertionError: expected 2 to be +0 // Object.is equality`

Current first error: `AssertionError: expected 2 to be +0 // Object.is equality`

Cause: F2:266 and F6:143/144 lack source color and have no colored emergency-exit reference/name fallback. Parser renders the established default RGB [100,150,200].

Behavior reached: Enrichment runs and missing-count assertion fails; later named-color assertions not reached.

Independent evidence: Current source properties, reference scan and actual fallback output checked directly. Analytical thematic styling uses separate explicit categories and labels.

Contract: Completeness of recovered color properties is not supported by an approved emergency-exit color convention.

Coverage gap: An emergency-exit-specific display convention has not been approved.

User impact: Bounded default-color presentation gap; no demonstrated egress/safety meaning is asserted by this color.

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Owner/product decision on a documented display convention, followed by narrow implementation/test authorization.

Evidence: review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F08; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F09 — featureColors restores missing level-2 display colors from the all-floor dataset

Original first error: `AssertionError: expected 1 to be +0 // Object.is equality`

Current first error: `AssertionError: expected 1 to be +0 // Object.is equality`

Cause: F2:266 and F6:143/144 lack source color and have no colored emergency-exit reference/name fallback. Parser renders the established default RGB [100,150,200].

Behavior reached: Enrichment runs and missing-count assertion fails; later named-color assertions not reached.

Independent evidence: Current source properties, reference scan and actual fallback output checked directly. Analytical thematic styling uses separate explicit categories and labels.

Contract: Completeness of recovered color properties is not supported by an approved emergency-exit color convention.

Coverage gap: An emergency-exit-specific display convention has not been approved.

User impact: Bounded default-color presentation gap; no demonstrated egress/safety meaning is asserted by this color.

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Owner/product decision on a documented display convention, followed by narrow implementation/test authorization.

Evidence: review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F09; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F10 — room_level_1 routing anchors uses the encoded centerline anchor for University honors

Original first error: `Error: Unable to find room "University honors" in the requested dataset.`

Current first error: `Error: Unable to find room "University honors" in the requested dataset.`

Cause: Legacy combined University Honors polygon 287 maps to current CTE OBJECTID164; legacy CTE polygon227 maps to current Honors OBJECTID98. Name-only substitution changes physical identity. The fixed old Honors anchor differs from the current Honors target by more than the old 0.00005-degree longitude assertion tolerance.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: Current F1 17→98 and 17→164, F3 239→270, F5 138→121, F1→F4 elevator, inline precedence and geometry fallback probes pass with nonempty segment/obstacle assertions where configured.

Contract: Historical named-destination/anchor intent unresolved

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current route failure demonstrated; physical destination/anchor intent of the legacy named scenario cannot be accepted solely from different live routes.

Decision: **INCONCLUSIVE**. Prevents PASS until the historical destination/anchor contract is resolved.

Required action: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F10; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F11 — room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles

Original first error: `Error: Unable to find room "information desk" in the requested dataset.`

Current first error: `Error: Unable to find room "information desk" in the requested dataset.`

Cause: Legacy combined University Honors polygon 287 maps to current CTE OBJECTID164; legacy CTE polygon227 maps to current Honors OBJECTID98. Name-only substitution changes physical identity. The fixed old Honors anchor differs from the current Honors target by more than the old 0.00005-degree longitude assertion tolerance.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: Current F1 17→98 and 17→164, F3 239→270, F5 138→121, F1→F4 elevator, inline precedence and geometry fallback probes pass with nonempty segment/obstacle assertions where configured.

Contract: Historical named-destination/anchor intent unresolved

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current route failure demonstrated; physical destination/anchor intent of the legacy named scenario cannot be accepted solely from different live routes.

Decision: **INCONCLUSIVE**. Prevents PASS until the historical destination/anchor contract is resolved.

Required action: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F11; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F12 — room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor

Original first error: `Error: Unable to find room "information desk" in the requested dataset.`

Current first error: `Error: Unable to find room "information desk" in the requested dataset.`

Cause: Legacy combined University Honors polygon 287 maps to current CTE OBJECTID164; legacy CTE polygon227 maps to current Honors OBJECTID98. Name-only substitution changes physical identity. The fixed old Honors anchor differs from the current Honors target by more than the old 0.00005-degree longitude assertion tolerance.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: Current F1 17→98 and 17→164, F3 239→270, F5 138→121, F1→F4 elevator, inline precedence and geometry fallback probes pass with nonempty segment/obstacle assertions where configured.

Contract: Historical named-destination/anchor intent unresolved

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current route failure demonstrated; physical destination/anchor intent of the legacy named scenario cannot be accepted solely from different live routes.

Decision: **INCONCLUSIVE**. Prevents PASS until the historical destination/anchor contract is resolved.

Required action: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F12; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F13 — room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph

Original first error: `Error: Unable to find room "siu press" in the requested dataset.`

Current first error: `Error: Unable to find room "siu press" in the requested dataset.`

Cause: Exact legacy-name fixture lookup throws before route/anchor assertions. Current-source geometry crosswalk and new exact-ID route probes were constructed independently.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: Legacy combined SIU Press 876 exactly matches current F3 OBJECTID239; Lerner 906 matches current270. route-F3-239-270 independently asserts success, nonempty obstacle-valid segments and final endpoint equality.

Contract: The generic routing invariant remains valid; the legacy exact-name lookup is obsolete for current sources.

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F13; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F14 — room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component

Original first error: `Error: Unable to find room "circulation desk" in the requested dataset.`

Current first error: `Error: Unable to find room "circulation desk" in the requested dataset.`

Cause: Exact legacy-name fixture lookup throws before route/anchor assertions. Current-source geometry crosswalk and new exact-ID route probes were constructed independently.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: Legacy Circulation Desk 355 exactly matches current F1 OBJECTID240. F1-F4-connector independently asserts elevator selection and connector-bound destination start; saved route also retains two F4 connector access options.

Contract: The generic routing invariant remains valid; the legacy exact-name lookup is obsolete for current sources.

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F14; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F15 — room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors

Original first error: `Error: Unable to find room "study group 0580b" in the requested dataset.`

Current first error: `Error: Unable to find room "study group 0580b" in the requested dataset.`

Cause: Exact legacy-name fixture lookup throws before route/anchor assertions. Current-source geometry crosswalk and new exact-ID route probes were constructed independently.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: Legacy Study Group 0580B 1327 exactly matches current F5 OBJECTID121 Faculty Research 0580B. Saved endpoint uses level5_centerline_anchor and has snappedTarget; route-F5-138-121 reaches it.

Contract: The generic routing invariant remains valid; the legacy exact-name lookup is obsolete for current sources.

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F15; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F16 — inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor

Original first error: `Error: Unable to find room "University honors" in the requested dataset.`

Current first error: `Error: Unable to find room "University honors" in the requested dataset.`

Cause: Exact legacy-name fixture lookup throws before route/anchor assertions. Current-source geometry crosswalk and new exact-ID route probes were constructed independently.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: inline-precedence verifies the current authenticated Honors geometry resolves to an explicit centerline anchor, then a cloned inline door coordinate overrides that anchor.

Contract: The generic routing invariant remains valid; the legacy exact-name lookup is obsolete for current sources.

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F16; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F17 — geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided

Original first error: `Error: Unable to find room "information desk" in the requested dataset.`

Current first error: `Error: Unable to find room "information desk" in the requested dataset.`

Cause: Exact legacy-name fixture lookup throws before route/anchor assertions. Current-source geometry crosswalk and new exact-ID route probes were constructed independently.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: fallback-current-geometry resolves current information-desk OBJECTID17 without an anchor index and asserts a non-room_centroid target. The first old desk footprint uniquely maps to17; other desk subfeatures are recorded in the crosswalk.

Contract: The generic routing invariant remains valid; the legacy exact-name lookup is obsolete for current sources.

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F17; `independent-tests.json`; `../stage-1-review/test-comparison.json`.

## F18 — geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles

Original first error: `Error: Unable to find room "information desk" in the requested dataset.`

Current first error: `Error: Unable to find room "information desk" in the requested dataset.`

Cause: Exact legacy-name fixture lookup throws before route/anchor assertions. Current-source geometry crosswalk and new exact-ID route probes were constructed independently.

Behavior reached: Fixture lookup only; the named historical route/anchor assertions do not execute.

Independent evidence: fallback-current-geometry and fallback-alternate-identity test both current Honors98 and current CTE164 from desk17 with no anchor index, nonempty routes and obstacle-valid segments.

Contract: The generic routing invariant remains valid; the legacy exact-name lookup is obsolete for current sources.

Coverage gap: The historical test remains failed; independent current-source probes are explicitly separate and do not substitute a PASS for it.

User impact: No current implementation defect demonstrated by this failing assertion

Decision: **NONBLOCKING**. No, for the documented development scope only.

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json; `historical-failures.json` row F18; `independent-tests.json`; `../stage-1-review/test-comparison.json`.
