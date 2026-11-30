# Stage 5 routing identity and anchor investigation

**Investigation status: COMPLETE within authenticated repository scope. Stage 5 acceptance remains INCONCLUSIVE.** Completed November 19, 2026 (America/Chicago), continuing the November 16 investigation. Primary owner review: [OWNER-DECISION-WORKSHEET.md](OWNER-DECISION-WORKSHEET.md).

## Executive summary

The three failures stop at obsolete exact-name lookups before any routing assertion executes. The names changed on two unchanged physical footprints. Original individual-floor Honors FID 147 is exactly current CTE OBJECTID 164; original individual-floor CTE FID 87 is exactly current Honors OBJECTID 98. The preliminary combined-export 287→164 and 227→98 correspondences are confirmed as near-exact horizontal matches, not exact coordinate equality. None of these measurements establishes an owner-approved semantic migration.

The historical fixed Honors coordinate is 6.603033 m from current named Honors' resolved target, exceeding the original longitude tolerance. It is 1.690491 m from the resolved target on the historical Honors footprint, within that tolerance. That latter snap also occurred historically: resolved anchors for the same physical footprints have zero displacement. Following the current department names selects a different footprint and a graph endpoint 4.914817 m away.

Seventeen independent probes were retained: 14 PASS, 3 FAIL, 0 INCONCLUSIVE. All 17 route computations succeed and all independently checked route lines avoid the supplied obstacle polygon interiors. Three strict raw-coordinate endpoint checks fail because graph snapping changes the endpoint; those failures remain FAIL. Follow-up checks confirm the endpoints equal the documented snapped targets. No current routing defect is confirmed in these scenarios. This does not certify every graph edge, public access, physical clearance, or surveyed entrances.

## Scope and baseline

Authorized work is read-only investigation plus evidence/documentation in this directory. No remediation or owner decision was performed. Branch: `feature/spatial-analysis-phase1`; HEAD: `6e68f42de4ec8f1ec02316af25d6478d68e309b6`. The original tree was already dirty: package.json, App.jsx, Map3D.jsx, MultiFloorRouteTimeline.jsx and many untracked Phase 1 files existed. Exact original status and 2,445 file hashes are in [investigation-baseline.json](investigation-baseline.json). All those files remain unchanged. Resume status and saved-evidence hashes are in [review-evidence/resume-baseline.json](review-evidence/resume-baseline.json).

Ninety-one stored historical/context snapshot references were reauthenticated against Git objects. `contexts/current` means HEAD snapshots; working App.jsx and roomCatalog.js differ from those HEAD snapshots, as recorded in [resume authentication](review-evidence/resume-authentication.json). Their working bytes match the original investigation baseline. Routing implementation and F1 source/graph bytes used by the probes match the current snapshots. Source-loading conclusions also inspect the actual working files; no HEAD-only assumption is made about the application.

## Sources examined

The four prerequisite independent acceptance reports are [ACCEPTANCE-REPORT](../stage-5-independent-acceptance/ACCEPTANCE-REPORT.md), [18-FAILURE-ACCEPTANCE-MATRIX](../stage-5-independent-acceptance/18-FAILURE-ACCEPTANCE-MATRIX.md), [FINAL-ACCEPTANCE-READINESS](../stage-5-independent-acceptance/FINAL-ACCEPTANCE-READINESS.md), and [UNRESOLVED-ISSUES](../stage-5-independent-acceptance/UNRESOLVED-ISSUES.md). Supporting sources are `historical-failures.json`, `review-evidence/route-investigation.json`, `identity-and-color-investigation.json`, `historical-f0-crosswalk.json`, `routes-review.cjs`, `routes-execution.log`, and `ui/results.json` under that same acceptance directory. The F0 crosswalk supplies background on the pre-existing F0 limitation, not F1 identity proof. UI smoke evidence supports current named routes but does not resolve historical identity.

Inspected full tests and source: `src/utils/routeAnchors.test.js`, `routeAnchors.js`, `roomCatalog.js`, `src/App.jsx`, and routing `router.ts`, `graph.ts`, `geometry.ts`, `astarGraph.ts`, `index.ts`, and historical equivalents. Actual tests load individual F1 rooms and the F1 centerline/walkable/obstacle files. Current search/single-floor source is individual-floor GeoJSON; F-ALL rendering retains the combined export. The original tests do not load the combined export.

Source versions, Git blobs, hashes, original properties, all original polygon coordinates, centroids, bounds, and fingerprints are retained in [crosswalk](historical-current-crosswalk.json), [contexts](review-evidence/contexts.json), and [history index](review-evidence/history-index.json). F1 owner records are quoted structurally in [owner evidence](review-evidence/owner-evidence.json).

## Historical reconstruction

All three tests first occur in reachable history at `12dcc27c78e28215a287d60346dcf737d17c3382`, the May 5, 2026 application snapshot; the parent lacks the test file. This establishes repository introduction, not the original author's creation date or motivation before import. The tests precede the first reachable current-label export, `25357b35b05ffb65603b43cfe7085901d9c70817` (October 26, 2026). Immediately before that revision, individual OBJECTID 164 was University Honors and 98 was CTE. Their coordinate arrays remain identical after the label change. The release commit does not establish whether an actual departmental relocation, a corrected historical label, or another source reconciliation caused the update.

The test code combines named fixture selection with explicit-anchor/endpoint/obstacle behavior. H10 additionally pins a physical coordinate near the western footprint. This is strong technical evidence for retaining physical routing coverage; it is insufficient to decide whether the owner wants the named contract to follow a department.

## Current identity and anchor findings

The western, larger southern footprint (689.174941 m²) is now CTE (0110), individual OBJECTID 164. The eastern, smaller footprint (212.067346 m²) is now University Honors (0181), OBJECTID 98. These are projected horizontal polygon areas used only for comparison, not new analytical area claims. Footprint centroids are 37.822527 m apart; their selected graph approaches are 4.914817 m apart.

The information desk is seven separate Polygon features, historical FIDs 15–21, current individual OBJECTIDs 17–23, combined OBJECTIDs 155–161. The original array `find` chose FID 15, which exactly matches current OBJECTID 17, not the full desk union. All seven resolve to the same graph anchor. F1-083 already establishes staff-only desk workspaces and public approach in surrounding common space; this classification is not reopened. The owner still needs to identify the intended routing start/approach for H11/H12.

Current sources provide encoded graph endpoints, not authenticated surveyed door coordinates. No selected feature has an inline door property. The inline-precedence probe uses an explicitly labelled in-memory synthetic property. Removing the index attempts geometry-derived selection but falls through to centroid fallback for these two destinations. See [anchor reconciliation](ROUTING-ANCHOR-RECONCILIATION.md).

## Confidence and uncertainty

High confidence: source bytes; exact individual-feature geometry; combined near-overlap metrics; lookup failures; original assertion bodies; selected graph anchors; recorded probe results. Owner intent, actual organizational change date, exact physical entrance, and approval to retire a contract remain INCONCLUSIVE/UNDECIDED. No authoritative architectural plan for this reconciliation was established in the examined repository evidence; F1-076 explicitly records lack of a reliable CTE internal-boundary reference. Figures are GeoJSON-derived spatial overlays.

The historical full suite reported by the independent audit remains 474 total / 456 passed / 18 failed. This investigation's saved focused execution was 23 / 14 / 9, including these three lookup failures. No full acceptance rerun or conversion of these failures to PASS occurred. These are distinct counts from the 17 independent probes.

## Recommendation and completion

**Technical recommendation, not an owner decision:** Option C separates physical-routing invariants from current naming, preserves both physical destinations, and requires an explicit owner disposition for each historical named contract. Option A most directly preserves H10's old coordinate. The evidence cannot choose A versus B as an organizational policy. Option D lacks the required retirement authority.

The worksheet, Options A–D, future-only remediation specification, ten reports, eight required machine-readable artifacts, five figures (PNG/SVG), and side-by-side sheet are complete. All twelve investigation completion criteria are covered by this package. Owner decisions are the intended next step, not missing execution work. [SOURCE-INTEGRITY.md](SOURCE-INTEGRITY.md) records protected-file preservation. [FILES.md](FILES.md) lists exact artifact paths. Stop here: any implementation and independent acceptance reverification require separate authorization.
