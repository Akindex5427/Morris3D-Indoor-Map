# Unresolved findings

| Severity | Count |
|---|---|
| CRITICAL | 0 |
| HIGH | 0 |
| MEDIUM | 16 |
| LOW | 4 |
| INFORMATIONAL | 2 |

No CRITICAL/HIGH defect was confirmed. Three MEDIUM historical routing-contract decisions prevent PASS and final-acceptance readiness. All18 original failures remain enabled. Counts include historical failures individually, CSV limitation and the newly explicit LOW WebKit presentation issue; information-only limitations are separate.

## S5-H01 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/spaceAnalytics/floorSynchronization.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H02 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/spaceAnalytics/floorSynchronization.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H03 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/spaceAnalytics/floorSynchronization.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H04 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/spaceAnalytics/floorSynchronization.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H05 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/spaceAnalytics/floorSynchronization.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H06 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/spaceAnalytics/floorSynchronization.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/f6-investigation.json; review-evidence/historical-f0-crosswalk.json; scientific-integrity.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H07 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/spaceAnalytics/relationships.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/relationship-investigation.json; review-evidence/historical-f0-crosswalk.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H08 — LOW

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/featureColors.test.js; select exact fullName in historical-failures.json

User impact: Bounded default-color presentation gap; no demonstrated egress/safety meaning is asserted by this color.

Evidence: review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Owner/product decision on a documented display convention, followed by narrow implementation/test authorization.

## S5-H09 — LOW

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/featureColors.test.js; select exact fullName in historical-failures.json

User impact: Bounded default-color presentation gap; no demonstrated egress/safety meaning is asserted by this color.

Evidence: review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Owner/product decision on a documented display convention, followed by narrow implementation/test authorization.

## S5-H10 — MEDIUM

Status: OPEN. Acceptance disposition: INCONCLUSIVE. Prevents PASS: True.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current route failure demonstrated; physical destination/anchor intent of the legacy named scenario cannot be accepted solely from different live routes.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions.

## S5-H11 — MEDIUM

Status: OPEN. Acceptance disposition: INCONCLUSIVE. Prevents PASS: True.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current route failure demonstrated; physical destination/anchor intent of the legacy named scenario cannot be accepted solely from different live routes.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions.

## S5-H12 — MEDIUM

Status: OPEN. Acceptance disposition: INCONCLUSIVE. Prevents PASS: True.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current route failure demonstrated; physical destination/anchor intent of the legacy named scenario cannot be accepted solely from different live routes.

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Owner confirms intended current source ID and anchor for each legacy University Honors/CTE scenario, or authoritatively retires that historical contract. Then authorize exact fixture remediation and rerun without weakened assertions.

## S5-H13 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H14 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H15 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H16 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H17 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S5-H18 — MEDIUM

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: npm test -- --run src/utils/routeAnchors.test.js; select exact fullName in historical-failures.json

User impact: No current implementation defect demonstrated by this failing assertion

Evidence: review-evidence/route-investigation.json; review-evidence/identity-and-color-investigation.json; review-evidence/ui/results.json

Required action: Keep failure visible; separately authorize an evidence-bound fixture/test correction without weakening its valid invariant.

## S4-AR-04 — LOW

Status: OPEN. Acceptance disposition: NONBLOCKING within authenticated current-data scope. Prevents PASS: False.

Reproduction: state-and-export.cjs produces 15 native-serializer samples; spreadsheet.ps1 imports via Open and OpenText-UTF8-General.

User impact: Leading LF/spaces are not apostrophe-prefixed. No exploit in tested Excel pathways; other spreadsheet normalization behavior remains unverified.

Evidence: export-security.json; review-evidence/spreadsheet/

Required action: Define supported spreadsheet/import modes and validate before using untrusted text or claiming universal formula safety.

## S5IA-P01 — LOW

Status: OPEN. Acceptance disposition: NONBLOCKING. Prevents PASS: False.

Reproduction: Open Spatial Analysis at 390px in WebKit26.0; Function tab wraps Function as Functio/n.

User impact: Minor awkward tab label; keyboard and activation work, no clipping demonstrated.

Evidence: review-evidence/resume-webkit-390.png; review-evidence/resume-engines.json

Required action: Consider a separately authorized responsive label/layout correction.

## S5IA-G01 — INFORMATIONAL

Status: DISCLOSED. Acceptance disposition: NONBLOCKING; no scientific/source/history mutation demonstrated. Prevents PASS: False.

Reproduction: Compare audit-baseline.json Git hashes against source-integrity.json and resume-git-metadata.json.

User impact: Cannot claim all Git metadata byte-identical across interruption. Changes are tool-specific gk config, Codex capture refs and new blobs/trees; branch, HEAD, index, branch refs and ordinary reflogs unchanged.

Evidence: source-integrity.json; review-evidence/resume-object-types.txt; review-evidence/resume-git-metadata.json

Required action: Preserve metadata observations; do not attribute the writer without process evidence.

## S5IA-E01 — INFORMATIONAL

Status: LIMITATION. Acceptance disposition: NONBLOCKING scope limitation. Prevents PASS: False.

Reproduction: Initial WebKit1440 page closed; separate-browser 1440/390 retries pass. Initial runtime/replay attempts encountered reload/resource failures.

User impact: Sampled engine smoke coverage; no complete Firefox/WebKit parity, screen-reader, all-background contrast or long-soak certification.

Evidence: independent-browser.json; accessibility.json; performance.json

Required action: Require targeted assistive-technology, supported-device and long-session checks before wider production consideration.
