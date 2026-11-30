# Stage 5 final independent acceptance report

## Overall technical verdict: PASS

Stage 5 technical acceptance passes within the original Spatial Analysis Phase 1 development scope. Option C preserved the H10-H12 assertions and added non-vacuous graph and obstacle checks. The two current-name destinations pass in focused tests and independent browser replay. All 15 remaining full-suite failures match test identities and first failure messages/conditions in the original baseline, and the prior individual acceptance matrix classified those failures as nonblocking for this bounded technical gate. The full suite remains red: 477 total, 462 passed, 15 failed, 0 skipped.

This verdict does not approve production routing or verify room occupancy, entrances, or physical accessibility.

## Scope and method

This was a read-only acceptance audit. I inspected the original Stage 5 report, requirements and readiness records, regression triage, prior independent acceptance and failure disposition, Option C authorization and remediation evidence, original routing snapshots, checkpoints 5A-5E, the pre-remediation inventory, source diffs, raw baseline and current test results, source records, scientific manifests, browser results, export and accessibility evidence, and the production build.

I independently reran the full test suite, the routing-anchor test file, a production build, Stage 2 byte and identity checks, the three historical/current geometry correspondences, and both UI routes. All generated audit reports and evidence are under this directory. The audit made no application source, test, fixture, data, owner register, configuration, Git metadata, or previous evidence edits. The fresh build has the same 62 files, production bundle hashes, and static assets as the saved Option C build. Source-map mappings and contents match; relative source paths differ.

## Confirmed results

- **H10-H12:** all three pass. H10 retains the `level1_centerline_anchor` source assertion, truthy selected coordinates, the original fixed coordinate and 0.00005 degree tolerance, and distinctness from the room centroid. H11 and H12 retain route success, checks for every rendered diagnostic segment, and the original per-axis endpoint tolerance for `finalGraphEnd`. The additional tests reject empty route and diagnostic arrays, verify graph node and edge continuity and graph-resolved endpoints, and independently check computed and rendered paths against the supplied obstacle polygons. The test diff shows no original assertion was weakened, bypassed, deleted, or skipped.
- **Current names:** F1 OBJECTID 98 is `University Honors (0181)`, OBJECTID 164 is `Center for Teaching Excellence (0110)`, and OBJECTID 17 is `Danielle C. Baker Research & Information Desk (0161)`. Both destination routes pass with distinct resolved endpoints. Browser replay measured 55.74 m to Honors and 54.30 m to CTE, with 25 and 23 graph nodes, 24 and 22 rendered segments, zero reported obstacle intersections, and no page errors.
- **Historical geometry correspondence:** historical FID 147 maps to current OBJECTID 164, FID 87 maps to OBJECTID 98, and first-desk FID 15 maps to OBJECTID 17. Independent geometry fingerprints match exactly across versioned sources. This establishes technical footprint correspondence only; it does not establish current semantic ownership or room occupancy.
- **Remaining tests:** all 15 current failures match baseline test identities and first failure messages and conditions. The six remaining `routeAnchors.test.js` failures are H13-H18 legacy name lookups that throw before their route assertions. There are no new failures. Vitest reports zero skipped, pending, or todo tests. H10-H12 are now passing; three added current-name tests also pass. The full suite is not passing.
- **Scientific integrity:** the Stage 2 artifact SHA256 remains `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`; the calculation version is unchanged. Independent authentication verified eight floor sources, eight owner registers, all 1,610 feature identities and geometry fingerprints, protected metric states, provenance, and per-floor mapped coverage. Full mapped coverage is 35,106.92340311711 m2; excluding F6 is 30,814.65363291371 m2, a difference of 7.275957614183426e-12 m2 from the reference, within the 1e-9 m2 audit tolerance. F0's source mismatch remains disclosed. B remains technically verified and non-owner-authoritative; A/E/F remain unavailable; C/D remain provisional. These are 2D mapped polygon coverage values, not gross floor area, physical obstruction, usable area, or walkable area.
- **Prior Stage 5 requirements:** dashboard and building-analysis rendering, partial/unavailable states, exports, state transitions, S4-AR-01, S4-AR-02, responsive samples, bounded accessibility/performance checks, and the production build retain their documented passes. S4-AR-01 has 10 controlled scenario groups (12 execution rows, including three R09 transport cases) and eight passing state probes. CSV/JSON evidence covers 17 pairs with 558 records and 27 fields per pair; malformed values and authority/provenance mutations are rejected in both formats. The fresh production build passed; production activation remains false, and the analytical artifact is neither copied nor fetched by the built application.
- **Option C scope:** the saved 2,603-file pre-remediation inventory has no missing files. `routeAnchors.test.js` is the only changed existing file relative to that inventory. Its four other modified tracked files (`package.json`, `src/App.jsx`, `src/components/Map3D.jsx`, and `src/components/MultiFloorRouteTimeline.jsx`) already appeared in the Stage 5 5A checkpoint and have unchanged hashes from the Option C baseline. Option C added only its two authorized test-only fixtures and its report/evidence. Branch and HEAD remain `feature/spatial-analysis-phase1` and `6e68f42de4ec8f1ec02316af25d6478d68e309b6`. The intermediate Option C status snapshot omitted 19 later Option C evidence entries; these were reconciled against the Option C evidence directory and manifest. No application, build-configuration, source-data, owner-register, or analytical-artifact change was introduced by Option C.

## Open findings and limits

- **F-ALL historical labels remain open.** The combined all-floor source still displays historical labels for OBJECTIDs 227 and 287. The separate current F1 source uses current version labels. The browser audit independently observed the mismatch. The original Stage 5 requirement to retain F-ALL behavior and disclose historical naming is met; the labels were not repaired or represented as fixed.
- **The full suite is not passing.** The 15 accepted failures remain visible. Their acceptance is limited to this development-stage technical gate and does not waive unqualified production acceptance.
- **Spreadsheet handling has bounded evidence.** Tested Excel 16 CSV-open samples did not evaluate formulas, and a positive control did. Leading LF and leading space are not apostrophe-prefixed; broader spreadsheet/import-path safety remains unverified. Seven malformed measurement/authority/provenance cases were rejected by both serializers.
- **Accessibility and performance evidence is bounded.** Keyboard, focus, labels, reduced motion, sampled contrast, responsive layouts, and four Firefox/WebKit smoke samples passed. Live screen-reader use, full WCAG conformance, all composited contrast conditions, physical devices, full cross-engine parity, and a multi-hour soak remain unverified. The 25-cycle performance sample is not a leak-free or improvement claim.
- **Physical and semantic verification remains outstanding.** Actual room occupancy, semantic ownership, public entrances and approaches, surveyed door locations, physical obstacle clearance, and wheelchair-accessible routing were not established by this audit.

## Separate release decisions

- **Stage 5 technical acceptance:** PASS.
- **Physical-world room, entrance, and accessibility verification:** outstanding.
- **Production routing authorization:** withheld; this verdict authorizes no production activation or deployment.
- **F-ALL historical-label issue:** open and disclosed.

## Evidence files

- `REQUIREMENTS-MATRIX.md` - all original Stage 5 requirement rows plus Option C and boundary checks.
- `REGRESSION-COMPARISON.md` and `regression-comparison.json` - individual baseline/current failure comparison and H10-H12/current-name outcomes.
- `audit-manifest.json` - audit timestamp, environment, branch/HEAD, test/build/browser results, relevant hashes, and evidence inventory.
- `current-full-tests.json` / `.log`, `current-routing-tests.json` / `.log`, and `current-build.log` - fresh raw runner output.
- `scientific-independent-audit.json`, `source-identity-authentication.json`, `workspace-integrity.json`, `build-integrity.json`, `browser-results.json`, `browser-evidence-review.json`, and `s4-ar-01-review.json` - fresh machine-readable audit results.
