# Proposed future remediation — NOT IMPLEMENTED

This is a reviewable specification conditional on an authorized owner decision and a separate implementation authorization. All worksheet approvals remain UNDECIDED. No test, fixture, production source, source identity, GeoJSON, register, artifact or feature flag is changed by this specification.

## Common scope and invariant requirements

The smallest candidate code change is in `src/utils/routeAnchors.test.js`: replace obsolete exact-name fixture selection for the approved scenarios with unambiguous individual-floor F1 identities pinned to authenticated source versions. Preserve production names and routing behavior. Record expected source and graph checksums in a dedicated future test fixture/manifest such as `src/utils/__fixtures__/f1-routing-contracts.json` (proposed, not created). The owner approval reference belongs in future contract documentation such as `docs/spatial-analysis-phase1/stage-5-routing-contract-remediation/OWNER-DECISION.md`, separate from this unchanged investigation package.

Require unique source-ID lookup and checks of source namespace, floor, expected geometry fingerprint, and approved name contract. Do not use generic aliases that can exchange physical rooms, rewrite all legacy lookups without evidence, or assert only that some route exists. H10–H12 are the narrow scope; the other 15 historical failures retain separate dispositions and may not be silently changed.

Preserve these original assertions for any retained equivalent scenario:

- H10: selected source `level1_centerline_anchor`, truthy coordinate, both per-axis coordinate differences ≤ 0.00005°, and both target coordinates distinct from the room centroid coordinates. Never widen the historical tolerance to hide a destination switch.
- H11: route success, every rendered segment valid and nonintersecting in existing diagnostics, finalGraphEnd truthy and within 0.00005° per axis of the approved selected anchor.
- H12: truthy start coordinate, `level1_centerline_anchor` destination source, route success, valid/nonintersecting segment diagnostics, and the same endpoint comparison.

Add nonempty coordinate/segment assertions so `.every` cannot pass vacuously. Retain independent actual-obstacle overlay coverage (or a demonstrably equivalent geometric test) because unsimplified route diagnostics alone suppress explicit collision checks. Assert the rendered endpoint as well as finalGraphEnd equals the documented selected/snapped graph endpoint. Pin graph component/coordinate behavior, not unstable generated node numbers.

## Option A outcome

In `routeAnchors.test.js`, H10/H11 select current individual OBJECTID 164 for the historical western Honors footprint; H12 selects 98 for the historical eastern CTE footprint. H11/H12 use 17 as the old first-desk physical counterpart only if the owner approves that graph approach/start rule. Rename test descriptions to disclose historical physical coverage and current room labels.

Retain H10's literal (-89.22052834598013, 37.71504417328312) and original tolerance; the resolved western target (-89.22050919074745, 37.71504479937819) satisfies it. Retain every H11/H12 assertion listed above. Add a separate current-source identity check confirming that current names are CTE164/Honors98, without relabeling source features. If desired current-name routing coverage is added, it must be recorded separately from the historical physical cases.

## Option B outcome

H10/H11 select current Honors98 in the eastern footprint; H12 selects current CTE164 in the western footprint. Update exact test titles and expected current names. H10's historical coordinate cannot remain the expected current named Honors coordinate: an owner-approved graph anchor or anchor-selection rule must explicitly replace it. Candidate evidence is raw encoded Honors feature138 (-89.22044027069259, 37.71504436739452), resolving to (-89.22045346311371, 37.715043956683424); the worksheet must approve which form is the expectation. The 0.00005° tolerance must not increase. All anchor-source, centroid-distinction, route, segment and endpoint assertions remain.

Add separately named physical regression cases retaining the old western fixed-coordinate assertion and old eastern graph endpoint. This prevents current-name migration from silently deleting old physical route coverage. The changed physical destination and approval reference must be explicit in review documentation.

## Option C outcome

Factor versioned physical fixtures and current name/identity fixtures in `routeAnchors.test.js` and the proposed fixture manifest. Preserve physical cases for western164 and eastern98 with old coordinate history; add independently labelled current Honors98/CTE164 mapping and route cases. Keep the historical named-contract disposition explicit and linked to owner evidence. Do not skip, delete, quarantine, or mark the original blockers passed merely because new generic physical tests pass. An owner must approve whether each original contract becomes a physical case, a current named case, or an authoritatively retired case. Apply the exact A/B assertion rules to that disposition.

## Option D outcome

No implementation is presently supportable: retirement evidence is absent. If subsequently supplied, record owner authority and the precise no-longer-applicable contract before proposing a test change. Equivalent replacement coverage must include both authenticated physical footprints, current-name mapping for both departments, explicit centerline anchoring distinct from centroids, both desk-to-destination routes, nonempty obstacle-valid segments, independent obstacle intersection checks, and graph-consistent endpoints. Keep a traceable archived historical fixture/contract and approval reference. Retirement does not itself authorize deletion or coverage reduction.

## Anchor/route behavior that must remain stable

Inline-door precedence, explicit centerline selection, geometry-derived attempts, documented no-index centroid fallback, configured snap tolerances, endpoint snapping, and graph/walkable/obstacle bytes remain stable under these test-only alternatives. Do not make centroid fallback promise equality to a raw centroid: P08/P09 prove it does not. Test selected raw versus final snapped targets separately. A real owner request for a different doorway, public approach, graph edge, source name, or geometry would require a new bounded data/routing task, its own authorization, and a fresh safety/coverage review; it is outside this specification's fixture correction.

## Regression and independent reverification

After authorization, run the focused original `src/utils/routeAnchors.test.js` suite with all retained assertions enabled, route graph/router/multi-floor suites under `routing/`, and source/search identity tests under `src/utils/`. Run the complete existing Vitest suite to compare exact failures to the recorded 474/456/18 baseline; report intentional test additions/renames and remaining failures individually instead of expecting an unchanged total. Run the existing Phase 1 scientific/source-state checks and production build only as appropriate to the approved change. Isolate generated logs/caches in the future remediation evidence directory.

An independent reviewer must authenticate owner references, check exact ID/geometry/anchor choices against the worksheet, inspect the full assertion diff, reproduce both physical routes against supplied obstacles, distinguish raw from resolved endpoints, confirm no empty-array false positives, and compare all eight floor/register pairs plus all 1,610 feature identities and Stage 2 hash. Preserve the F0 mismatch and all other audit limitations. Require an explicit separate result for each of S5-H10/H11/H12 before reconsidering Stage 5 acceptance. Passing a new probe alone is insufficient. Commit, push, merge, deployment and production activation remain outside this investigation authorization.
