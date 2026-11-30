# Stage 5 regression triage

Fresh valid baseline: 474 tests, 456 passed, 18 failed, zero skipped. Build exit 0; existing browser baseline 28 passed. The first attempted full run was invalidated because evidence backups were discoverable as tests; unchanged bytes now have `.snapshot` extensions. Its raw output is retained separately and excluded from valid result counts.

The Stage 1 master reproduction establishes the earliest known failing baseline. Current reproduction, code inspection and the geometry/color probe independently establish the present causes.

## S5-H01 — src/spaceAnalytics/floorSynchronization.test.js

**targeted F6 geometry synchronization finds every removed/added feature and the separate height-only change**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** Expected removed F6 IDs [137,138,139,140]; current delta also removes 146. Expected added [147,148,149,150] no longer describe current [151,152,153,154,156].

**reproducible:** True

**cause:** fixture/source-version drift

**user_impact:** Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
AssertionError: expected [ 137, 138, 139, 140, 146 ] to deeply equal [ 137, 138, 139, 140 ]
```

## S5-H02 — src/spaceAnalytics/floorSynchronization.test.js

**targeted F6 geometry synchronization assesses the owner replacement without mutating either export or any unrelated floor**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** Test expects combined added IDs 1609–1613; current new combined features use [1610,1611,1612,1614,1615]. The old combined snapshot no longer describes the current export.

**reproducible:** True

**cause:** fixture/source-version drift

**user_impact:** Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
AssertionError: expected [ '6:1610', '6:1611', '6:1612', â€¦(2) ] to deeply equal [ '6:1609', '6:1610', '6:1611', â€¦(2) ]
```

## S5-H03 — src/spaceAnalytics/floorSynchronization.test.js

**targeted F6 geometry synchronization confirms owner-export elevations and flags differing XY without duplicate footprints**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** Best individual-floor overlap IDs are [152,153,154,151,156], not historical [147,148,149,150,146]; later height assertions are not reached.

**reproducible:** True

**cause:** fixture/source-version drift

**user_impact:** Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
AssertionError: expected [ '152', '153', '154', '151', '156' ] to deeply equal [ '147', '148', '149', '150', '146' ]
```

## S5-H04 — src/spaceAnalytics/floorSynchronization.test.js

**targeted F6 geometry synchronization validates all 138 F6 footprints, keeps partitions searchable, and leaves mismatched display links unresolved**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** A hardcoded combined display ID 1609 no longer exists; dereferencing its missing display link throws. This test passes its earlier 138-feature geometry/catalog checks before failing.

**reproducible:** True

**cause:** fixture/source-version drift

**user_impact:** Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
TypeError: Cannot read properties of undefined (reading 'match_status')
```

## S5-H05 — src/spaceAnalytics/floorSynchronization.test.js

**targeted F6 geometry synchronization preserves unrelated owner-approved classifications and all approval payloads during version migration**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The F6-only metadata migration correctly rejects an unrelated F0 source change: old metadata uses 20b36e… while current F0 is a3de5b… .

**reproducible:** True

**cause:** fixture/source-version drift

**user_impact:** Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unrelated floor source changed
```

## S5-H06 — src/spaceAnalytics/floorSynchronization.test.js

**targeted F6 geometry synchronization keeps booth metadata provisional, records zero enclosed rooms, and blocks allocated area without a zone**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** metadata.f6-sync.v1.json carries obsolete F0 and F6 source versions/IDs. Validation returns false before the booth-specific assertions execute.

**reproducible:** True

**cause:** fixture/source-version drift

**user_impact:** Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
AssertionError: expected false to be true // Object.is equality
```

## S5-H07 — src/spaceAnalytics/relationships.test.js

**real Morris Library cases retains the authoritative inventory and reconciles positive intersections with the reviewed F6 update**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The current 791 positive-intersection IDs are compared to 790 historical Stage 2A/F6 audit IDs. Sources now differ at F0/F6; snapshots and IDs are stale. Do not replace expected counts without reviewing identity/topology changes.

**reproducible:** True

**cause:** fixture/source-version drift

**user_impact:** Historical migration/relationship assertions not proven for current geometry; no incorrect Stage 2 measurement demonstrated.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Reconcile historical geometry/membership/source versions with approved expectations; do not auto-update counts, fixtures or snapshots.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
AssertionError: expected [ â€¦(791) ] to deeply equal [ â€¦(790) ]
```

## S5-H08 — src/utils/featureColors.test.js

**featureColors restores missing level-6 room colors from the all-floor dataset**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** F6 OBJECTIDs 143 (Emergency Exit Only) and 144 (Emergency Exit) have no recovered color. The fallback finds neither a colored bounding-box/name match nor an emergency-exit name rule. This is a baseline display-data/fallback gap, not a Stage 1 change.

**reproducible:** True

**cause:** display fallback gap

**user_impact:** F2:266 and F6:143/144 use the existing default display color.

**severity:** LOW

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Confirm intended Emergency Exit display convention; combined export contains no named emergency-exit color reference.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
AssertionError: expected 2 to be +0 // Object.is equality
```

## S5-H09 — src/utils/featureColors.test.js

**featureColors restores missing level-2 display colors from the all-floor dataset**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** F2 OBJECTID 266 (Emergency Exit) has no recovered color. The fallback finds neither a colored bounding-box/name match nor an emergency-exit name rule. This is a baseline display-data/fallback gap, not a Stage 1 change.

**reproducible:** True

**cause:** display fallback gap

**user_impact:** F2:266 and F6:143/144 use the existing default display color.

**severity:** LOW

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Confirm intended Emergency Exit display convention; combined export contains no named emergency-exit color reference.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
AssertionError: expected 1 to be +0 // Object.is equality
```

## S5-H10 — src/utils/routeAnchors.test.js

**room_level_1 routing anchors uses the encoded centerline anchor for University honors**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "University honors" in the requested dataset.
```

## S5-H11 — src/utils/routeAnchors.test.js

**room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "information desk" in the requested dataset.
```

## S5-H12 — src/utils/routeAnchors.test.js

**room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "information desk" in the requested dataset.
```

## S5-H13 — src/utils/routeAnchors.test.js

**room_level_3 routing anchors routes SIU Press to Lerner music studio on the level-3 centerline graph**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "siu press" in the requested dataset.
```

## S5-H14 — src/utils/routeAnchors.test.js

**room_level_4 centerline routing routes from level 1 to F4 geospatial resources through the matching elevator component**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "circulation desk" in the requested dataset.
```

## S5-H15 — src/utils/routeAnchors.test.js

**room_level_5 centerline routing normalizes level-5 room name variants to explicit centerline anchors**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "study group 0580b" in the requested dataset.
```

## S5-H16 — src/utils/routeAnchors.test.js

**inline door anchor on room polygon properties inline anchor takes precedence over an explicit centerline anchor**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "University honors" in the requested dataset.
```

## S5-H17 — src/utils/routeAnchors.test.js

**geometry-derived anchor as universal fallback never returns the old room_centroid source when no anchor index is provided**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "information desk" in the requested dataset.
```

## S5-H18 — src/utils/routeAnchors.test.js

**geometry-derived anchor as universal fallback geometry-derived anchor routes without crossing obstacles**

**first_known:** Original master c7d3b5ca17266527eec266a3b4bb122568b2cc9e, independently rerun during Stage 1 review

**first_evidence:** docs/spatial-analysis-phase1/stage-1-review/test-comparison.json

**prior_analysis:** The test getRoom helper requires exact lowercase source names and throws before routing executes. Current names/labels changed; this failure does not demonstrate that the route algorithm failed, nor does it validate the unexecuted route assertions.

**reproducible:** True

**cause:** obsolete fixture labels; route assertions not reached

**user_impact:** Requested route assertions do not execute; live routing tested separately.

**severity:** MEDIUM

**risk:** Changing source identities, expectations or display conventions without an established contract could conceal a discrepancy.

**recommended_correction:** Establish intended source identity and anchor contract before replacing labels. Old University Honors geometry matches current Center for Teaching Excellence, not current University Honors.

**authorization:** Investigation authorized; ambiguous expected behavior and protected source changes deferred.

**disposition:** OPEN; test retained unchanged

Fresh failure:
```text
Error: Unable to find room "information desk" in the requested dataset.
```

## Proposed scope recorded before changes

Repair S4-AR-02 in `review/spatial-analysis-stage4-browser.cjs` and `review/spatial-analysis-integration.cjs`: await native local English voice discovery and rendered idle status before taking the complete correspondence-panel snapshot. Preserve every existing analytical, camera, routing, overlap and text equality assertion. No audio mocking, source/data/configuration changes or weakened assertions. The real native voice requirement remains explicit; an environment without that capability must report the limitation.

All 18 historical tests remain enabled and unchanged. Unique cross-export geometry matches alone do not establish current semantic room identity: legacy University Honors points to current Center for Teaching Excellence (0110). Blind suffix/name aliasing is unsafe. No approved emergency-exit color was found. F6 migration rejects unrelated F0 drift as designed; historical relationship counts require identity reconciliation, not replacement with current outputs. See `review-evidence/triage-probe.json`.

Any additional Stage 5C/D correction requires fresh evidence and a recorded scope.

## Final Stage 5 outcome

All 18 original tests remain FAIL with identical first messages and identities in final-tests.json. Zero historical failures resolved; zero additional unit failures. No test or fixture was modified, skipped, disabled or excluded. The independent geometry and color findings support deferral rather than invented expectations. S4-AR-02 was corrected in two browser scripts and passed both focused and final integration runs.
