# Routing anchors and independent probes

All geographic coordinates below are (longitude, latitude). Full precision is retained in [anchor-comparison.json](anchor-comparison.json); physical comparisons use EPSG:32616, not degree differences interpreted as metres.

## Mechanism and authenticated graph

`buildRoomAnchorIndex` reads centerline `startroom`/`endroom` properties and line endpoints, normalizes names, and collects candidates. `resolveRoomRoutingTarget` tries an inline door/access point first; then an explicit named centerline anchor; then room-boundary geometry candidates. A much better geometry candidate can replace an implausibly distant explicit anchor. Geometry candidates must satisfy snap-distance and obstacle-navigation checks. With no usable anchor and a populated index, destination coordinates are unresolved; without an index, a raw centroid fallback is possible. `computeRoute` snaps its inputs to the graph and searches it. These are separate raw, selected, and final endpoint stages.

The three tests use `maxSnapDistanceMeters=50`, `nodeToleranceMeters=0.05`, `validationSampleStepMeters=0.5`, `simplifyCollinearPoints=false`. Graph construction projects linework, splits intersections, merges nearby nodes, and validates connections against supplied walkable/obstacle geometry. If an entire validated graph is empty, a geometry-free graph fallback exists. Neither historical nor current probe graph used that fallback. The historical graph has 82 nodes/108 edges; current has 155/211. Both load 12 obstacle polygons and 2 walkable polygons. They share component 0 at selected approaches. Graph node labels changed with topology; coordinates identify the retained approach. This is single-floor routing; elevator/stair connectors are not exercised by H10–H12.

Graph versions and SHA-256 are in [contexts](review-evidence/contexts.json); route inputs additionally record source hashes per probe. Current graph and implementation bytes match authenticated HEAD snapshots; unchanged working file hashes are also captured in the investigation baseline.

## Coordinates, source features, and nodes

| Room key | Raw encoded candidates (centerline feature namespace) | Resolved coordinate | Mechanism | Graph node | Component | Distance to current source linework m |
| --- | --- | --- | --- | --- | --- | --- |
| introduction:rooms:FID:15 | feature 127 endroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| introduction:rooms:FID:16 | feature 127 endroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| introduction:rooms:FID:17 | feature 127 endroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| introduction:rooms:FID:18 | feature 127 endroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| introduction:rooms:FID:19 | feature 127 endroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| introduction:rooms:FID:20 | feature 127 endroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| introduction:rooms:FID:21 | feature 127 endroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| introduction:rooms:FID:87 | feature 138 startroom: (-89.22044027069259, 37.71504436739452) | (-89.22045346311371, 37.715043956683424) | level1_centerline_anchor | n77 | 0 | 0.000000156 |
| introduction:rooms:FID:147 | feature 124 startroom: (-89.22052834598013, 37.71504417328312) | (-89.22050919074745, 37.71504479937819) | level1_centerline_anchor | n66 | 0 | 0.000000125 |
| current:rooms:OBJECTID:17 | feature 56 startroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| current:rooms:OBJECTID:18 | feature 56 startroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| current:rooms:OBJECTID:19 | feature 56 startroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| current:rooms:OBJECTID:20 | feature 56 startroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| current:rooms:OBJECTID:21 | feature 56 startroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| current:rooms:OBJECTID:22 | feature 56 startroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| current:rooms:OBJECTID:23 | feature 56 startroom: (-89.22070872005993, 37.715404350157826) | (-89.22070127905445, 37.71540458842678) | level1_centerline_anchor | n0 | 0 | 0.000000916 |
| current:rooms:OBJECTID:98 | feature 138 startroom: (-89.22044027069259, 37.71504436739452) | (-89.22045346311371, 37.715043956683424) | level1_centerline_anchor | n101 | 0 | 0.000000156 |
| current:rooms:OBJECTID:164 | feature 124 startroom: (-89.22052834598013, 37.71504417328312); feature 184 endroom: (-89.2205283451783, 37.715044147147815) | (-89.22050919074745, 37.71504479937819) | level1_centerline_anchor | n28 | 0 | 0.000000125 |

The small nonzero distances to raw linework (under 0.000001 m here) reflect numeric projection/interpolation, not survey accuracy. Historical Honors was centerline feature 124/startroom, resolved node n66; current CTE retains feature 124/startroom, node n28. Historical CTE and current Honors use feature 138/startroom, with nodes n77 and n101 respectively. Historical desk uses feature 127/endroom; current desk uses feature 56/startroom; both resolve to n0 at (-89.22070127905445, 37.71540458842678). Current CTE has a second nearby encoded candidate (feature 184/endroom); selection still chooses 124.

No original/current selected room property establishes an inline door. The graph approaches are not authenticated surveyed entrances. A geometry-derived destination was attempted in the no-index probes but not selected for these rooms; therefore no fabricated geometry-derived point is shown in the figures.

## Displacements and original tolerance

| Comparison | Displacement m | Longitude difference degrees | Latitude difference degrees | Within original ±0.00005° per axis |
| --- | --- | --- | --- | --- |
| fixed historical Honors versus current named Honors98 | 6.603032814 | 7.48828664143275e-05 | -2.1659969462462e-07 | False |
| fixed historical Honors versus current same-footprint CTE164 | 1.690490933 | 1.91552326782585e-05 | 6.26095072675525e-07 | True |
| historical CTE resolved target versus current same-footprint Honors98 | 0.000000000 | 0 | 0 | True |
| historical CTE resolved target versus current named CTE164 | 4.914817359 | -5.5727633736069e-05 | 8.42694767300145e-07 | False |
| historical desk first match versus current desk17 | 0.000000000 | 0 | 0 | True |

The fixed H10 coordinate (-89.22052834598013, 37.71504417328312) is a raw encoded endpoint, not historically the exact resolved endpoint. The western resolved endpoint (-89.22050919074745, 37.71504479937819) is unchanged across historical/current graphs. Historical CTE's eastern resolved endpoint (-89.22045346311371, 37.715043956683424) is also unchanged. The raw-to-western 1.690491 m displacement therefore is not a newly introduced anchor move. Current named Honors is 6.603033 m from H10's fixed coordinate, longitude delta 0.0000748828664143°, exceeding 0.00005°. The tolerance is neither altered nor recast as an exact door guarantee. The two resolved destination approaches differ by 4.914817 m.

## Probe results

| Probe | Start identity | Destination identity | Selected mechanism | Route succeeds | Endpoint to selected target m | Independent obstacle result | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P01-current-desk-to-Honors98 | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P02-current-desk-to-CTE164 | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:164 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P03-historical-Honors-footprint-current-graph | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:164 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P04-historical-CTE-footprint-current-graph | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P05-historical-fixed-Honors-anchor-current-graph | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:164 | historical_fixed_coordinate_probe | True | 1.690491 | PASS | FAIL |
| P06-historical-resolved-CTE-anchor-current-graph | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:98 | historical_fixed_coordinate_probe | True | 0.000000 | PASS | PASS |
| P07-inline-overrides-explicit | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:98 | level1_inline_door_anchor | True | 0.000000 | PASS | PASS |
| P08-geometry-fallback-Honors | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:98 | level1_centroid_fallback | True | 5.612351 | PASS | FAIL |
| P09-geometry-fallback-CTE | current:rooms:OBJECTID:17 | current:rooms:OBJECTID:164 | level1_centroid_fallback | True | 12.737200 | PASS | FAIL |
| P10-authenticated-historical-Honors-route | introduction:rooms:FID:15 | introduction:rooms:FID:147 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P11-authenticated-historical-CTE-route | introduction:rooms:FID:15 | introduction:rooms:FID:87 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P-desk-18-to-Honors | current:rooms:OBJECTID:18 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P-desk-19-to-Honors | current:rooms:OBJECTID:19 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P-desk-20-to-Honors | current:rooms:OBJECTID:20 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P-desk-21-to-Honors | current:rooms:OBJECTID:21 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P-desk-22-to-Honors | current:rooms:OBJECTID:22 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |
| P-desk-23-to-Honors | current:rooms:OBJECTID:23 | current:rooms:OBJECTID:98 | level1_centerline_anchor | True | 0.000000 | PASS | PASS |

Every probe stores exact input identities, source/graph hashes, options, selected anchor debug/source, finalGraphEnd, rendered coordinates, actual assertion list, graph fallback state, and independent obstacle intersection details in [routing-probes.json](routing-probes.json). Counts: 14 PASS / 3 FAIL / 0 INCONCLUSIVE. P01/P02 test current names; P03/P04 independently execute the corresponding current IDs for old physical footprints. Their duplication is deliberate scenario coverage, not additional distinct physical routes. P10/P11 compile the authenticated historical implementation and sources through an in-memory loader.

P07 sets an in-memory alternate `door_anchor` on a cloned current Honors feature to the CTE graph point. It proves precedence because the two explicit destinations differ. This artificial input is not a candidate owner-approved door and never enters source files.

P05, P08, and P09 retain **FAIL** for the assertion that finalGraphEnd must be within 0.01 m of the selected raw target. P05 differs by 1.690491 m; empty-index Honors/CTE probes fall through to `level1_centroid_fallback` and differ by 5.612351/12.737200 m. All route computations and obstacle checks succeed. Separate follow-up assertions show zero distance from the final endpoint to `endSnap.point` in all three. This is documented graph-snapping behavior, not evidence of a new route defect. Those follow-ups do not change the original probe results or original tests. [probe-interpretation.json](review-evidence/probe-interpretation.json) retains both results.

## Obstacle evidence and limits

The original assertion is `(result.debug?.renderedSegments ?? []).every(segment => segment.valid && !segment.intersectsObstacle)`. It can pass vacuously for an empty array. Moreover, current `validatePolyline` disables explicit collision checking when `simplifyCollinearPoints=false`; a false diagnostic flag alone is insufficient proof. The independent probes require nonempty coordinates/segments and use JSTS projected line/polygon intersections and DE-9IM against every supplied obstacle. Positive interior overlap length above 0.000001 m would fail; boundary contacts and geometry errors are retained. All 17 have zero intersection hits and zero overlay errors.

Current Honors' route has only 0.000455901 m minimum geometric distance from the supplied buffered obstacle polygons; current CTE's has 0.157176043 m. These describe mathematical line-to-polygon separation, not a person-width corridor clearance or accessibility certification. The supplied obstacle layer is separate from owner-classified usable/restricted floor polygons; no analytical classification was converted into an obstacle.

**Current defect finding:** none confirmed for these authenticated scenarios. **Separate verification limitation S5RI-L01:** original diagnostic assertions do not independently establish obstacle nonintersection under these options. **S5RI-L02:** no-index fallback does not guarantee raw-target endpoint equality. Preserve both limitations in future coverage; no production fix is inferred or implemented.
