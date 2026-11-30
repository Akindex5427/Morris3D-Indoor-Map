# Visual comparison evidence

All six sheets are **GeoJSON-derived spatial overlays**, not architectural floor plans. Data are actual authenticated F1 polygons/centerlines. Each sheet includes F1, source revision/hash, source filename and FID/OBJECTID namespace, legend or marker key, metre axes/scale, and grid-north orientation. EPSG:32616 is used with displayed offset origin E304230/N4176500. PNG exports are 300 dpi; SVG exports retain scalable geometry. No application UI was changed.

The supplied background polygons show spatial context, not inferred permission to walk through every room. The route figure overlays the independently supplied buffered obstacle layer. Owner-classified polygons are not treated as automatically solid obstacles. No authoritative CTE internal-boundary plan was established; F1-076 records that limitation.

## Figure 1 — Historical F1

May 5 test-era FID 147 Honors is western; FID 87 CTE is eastern. Seven desk polygons and their graph approach appear north of both. Room geometry and centerlines come from the authenticated introduction snapshot.

![Figure 1 — Historical F1](review-evidence/figures/figure-1-historical-f1.png)

[High-resolution PNG](review-evidence/figures/figure-1-historical-f1.png) · [Scalable SVG](review-evidence/figures/figure-1-historical-f1.svg)

## Figure 2 — Current F1

Current individual OBJECTID 164 CTE is western; 98 Honors is eastern. Desk OBJECTIDs 17–23 are shown with the current graph. Current labels are source facts, not a decision about old tests.

![Figure 2 — Current F1](review-evidence/figures/figure-2-current-f1.png)

[High-resolution PNG](review-evidence/figures/figure-2-current-f1.png) · [Scalable SVG](review-evidence/figures/figure-2-current-f1.svg)

## Figure 3 — Historical/current overlay

Solid and dashed boundaries coincide exactly for original individual-floor room and desk geometries. Combined-export 287/227 are near-exact; their tiny numeric differences are quantified in geometry-comparison.json and cannot be resolved visually at floor scale. Geometric correspondence does not establish owner-approved semantic identity.

![Figure 3 — Historical/current overlay](review-evidence/figures/figure-3-footprint-overlay.png)

[High-resolution PNG](review-evidence/figures/figure-3-footprint-overlay.png) · [Scalable SVG](review-evidence/figures/figure-3-footprint-overlay.svg)

## Figure 4 — Anchor comparison

Crosses are raw encoded line endpoints; circles are graph-resolved anchors. Old Honors resolved = current CTE; old CTE resolved = current Honors. Resolved approaches differ by 4.914817 m; old fixed Honors to current named Honors differs by 6.603033 m. Same-footprint resolved anchors have zero change. No surveyed doorway is available and the no-index probes select centroid fallback, not a geometry-derived point.

![Figure 4 — Anchor comparison](review-evidence/figures/figure-4-anchor-comparison.png)

[High-resolution PNG](review-evidence/figures/figure-4-anchor-comparison.png) · [Scalable SVG](review-evidence/figures/figure-4-anchor-comparison.svg)

## Figure 5 — Candidate routes

Scenario A preserves old physical destinations; Scenario B follows current names. Both show independently computed routes from desk17’s actual graph start, both destinations/anchors, centerlines and supplied obstacles. P03/P04 support A; P01/P02 support B. Every drawn route succeeds and has no intersection with the supplied obstacle polygons. Neither scenario is approved.

![Figure 5 — Candidate routes](review-evidence/figures/figure-5-candidate-routes.png)

[High-resolution PNG](review-evidence/figures/figure-5-candidate-routes.png) · [Scalable SVG](review-evidence/figures/figure-5-candidate-routes.svg)

## Owner side-by-side review sheet

The same western/eastern polygons appear under different department labels. Use this sheet with the worksheet to identify physical locations before choosing technical IDs.

![Owner side-by-side review sheet](review-evidence/figures/owner-side-by-side.png)

[High-resolution PNG](review-evidence/figures/owner-side-by-side.png) · [Scalable SVG](review-evidence/figures/owner-side-by-side.svg)

Numeric provenance: [crosswalk](historical-current-crosswalk.json), [geometry](geometry-comparison.json), [anchors](anchor-comparison.json), [probes](routing-probes.json). Generator: [figures.py](review-evidence/figures.py); retained [figure data](review-evidence/figure-data.json) and [figure manifest](review-evidence/figure-manifest.json). Original rendering warnings concern unfilled marker edge colors only and are preserved in figures.log. Measured route separation from obstacle polygons is not surveyed body-width clearance; current Honors minimum separation is approximately 0.456 mm in these data.
