# Stage 2 measurement and evidence contract

This is an offline engine contract, not activation of a dashboard or production analysis. Engine `morris-area-engine/v1` consumes the unchanged Stage 1 reconciliation ledger and exact source bytes. The complete calculation identity is a SHA-256 manifest of implementation, reconciliation, supporting evidence, package declaration and installed geometry dependency versions. See [source-provenance.json](source-provenance.json).

## Coordinates, area method and precision

Each source must be a nonempty GeoJSON FeatureCollection. The engine checks every position for finite values, longitude/latitude order and the configured Morris Library extent `[-89.23, 37.70, -89.21, 37.73]`. Every actual F0–F7 extent fits, and the `WGS` filenames corroborate the interpretation. All eight lack a `crs` member. The accepted interpretation is **WGS84 longitude, latitude in decimal degrees (OGC:CRS84)**, following [RFC 7946 section 4](https://www.rfc-editor.org/rfc/rfc7946#section-4). Absence of `crs` is recorded as a warning, not invalid geometry. An incompatible explicit CRS, swapped axes or an extent outside this deliberately local contract is rejected.

This establishes a computational interpretation for these files, not an independently surveyed datum, positional accuracy, architectural scale or original GIS export history. A plausible but incorrectly declared source datum cannot be detected from coordinate ranges alone. A new or externally replaced source must be reconciled and bound by checksum before use.

Measurements use **WGS84 / UTM zone 16N, EPSG:32616**, with the explicit definition `+proj=utm +zone=16 +datum=WGS84 +units=m +no_defs`. The [PROJ UTM documentation](https://proj.org/en/stable/operations/projections/utm.html) describes the projection and supplies a numerical reference used by the tests. Projection is implemented with pinned `proj4` 2.22.0; geographic input is explicitly longitude first, consistent with [Proj4js axis conventions](https://proj4js.org/).

Reported units are **square metres of horizontal projected grid area**. These are not geographic degree-square areas, 3D surface areas, survey ground areas, volumes, or stored `Shape_Area` values. UTM is conformal rather than equal-area. At the calculation origin `[-89.2205, 37.7153]`, a local WGS84 differential check gives a grid area scale of approximately `1.000144` (about +0.0144% relative to ellipsoidal horizontal area). No hidden ground-area correction is applied. Displaying two decimals describes numerical presentation, not source accuracy.

The UTM coordinates are translated by the projected origin (approximately `[304282.31566973816, 4176548.420212386]` metres) before clipping and compensated shoelace summation. Translation does not change area. Source GeoJSON line segments are interpolated in longitude/latitude, as specified by [RFC 7946 section 3.1.1](https://www.rfc-editor.org/rfc/rfc7946#section-3.1.1), with a maximum coordinate increment of `0.00002` degrees before projection. The all-source tests halve that increment: each feature changes by less than `0.0001 m²`, and the sum of absolute changes per floor is below `0.001 m²`.

Calculations retain IEEE-754 binary64 precision without display rounding or a snap grid. Conservation/containment tolerances are `max(0.000001 m², abs(area) * 1e-9)`. Tolerance identifies numerical dust; it is not a permission to remove source rings, close gaps, repair invalid features or resolve ownership. Positive tiny intersections remain recorded with `numerical_dust: true`. Z and elevation metadata remain in source identities and output records; only XY contributes to area.

## Geometry and overlay contract

Polygon and MultiPolygon shells and holes require finite 2D or 3D positions, consistent dimensions, closed rings, and at least three distinct XY positions. JSTS validates source topology before projection and projected topology before area calculation. Self-crossings, exterior holes, overlapping holes, overlapping MultiPolygon interiors, degeneracy and unsupported/empty source geometry are rejected. Nonstandard winding is a warning, since winding alone need not invalidate a polygon. Holes subtract area regardless of winding. Valid islands within holes and separate components are supported.

All boolean inputs must be validated projected MultiPolygon coordinates. `[]` represents a proven empty set, while `null` means unavailable and is rejected. Invalid input is rejected even if another input would make the operation empty.

Union, intersection and difference use `polyclip-ts` 0.16.8, followed by topology and area-bound checks. A primary operation that throws or returns invalid topology is retried using JSTS 2.7.1 floating `OverlayOp` directly, without its snapping convenience methods. Retry output must be valid, obey area bounds and agree with a primary area, when available, within tolerance. Every retry is audited. Failed retries produce INVALID/null metrics; no implicit buffer, coordinate snapping, ring repair or source mutation is permitted. The current run has two successful F4 category-intersection retries, each with zero area difference; it has no unrecovered operation failures.

Pair relationships report positive intersection area, partial overlap, containment and coincident horizontal footprints. Boundary-only contact has zero area. Distinct source identities and different elevations remain distinct records even where their XY union is identical. Relationship counts are diagnostic, not staircase counts, spatial connectivity or owner membership.

## Metric meanings and availability

| Key | Quantity | Contract |
| --- | --- | --- |
| A | Gross floor area | Requires independently established complete boundary evidence tied to the exact source and candidate membership, valid candidate union, and successful containment checks. Otherwise null. |
| B | Mapped polygon coverage | Union of valid mapped polygons, including footprint candidates. Exclusions are explicit; partial coverage is provisional. This quantity is never relabeled gross area. |
| C | Functional category coverage | Dissolve within each effective category; unknown remains explicit. Candidate footprint polygons are excluded from semantic allocation. |
| D | Access category coverage | Independent public, restricted, scheduled/authorized, emergency, mixed and unknown meanings. Mixed access has no assumed split or percentage. |
| E | Supported physical obstruction coverage | Only source-verified, owner-confirmed obstruction polygons. If available, the result is explicitly a supported subset, not a complete obstruction inventory. Restricted access supplies no obstruction evidence. |
| F | Geometric net usable area | Verified complete footprint minus verified obstruction union, gated by an independently complete source-bound physical inventory with exact feature membership. Ambiguous structure/stair/elevator components, mixed shelf/aisle zones or provisional physical claims make it unavailable. It does not establish reachable or accessible walkability. |
| F0_model | F0-P01 mapped-model uncovered area | Separate conditional difference of verified footprint minus mapped non-footprint union. Requires explicit current-source rule adoption. Always provisional and never evidence of physical or wheelchair-accessible walkability. |
| G / quality | Data-quality diagnostics | Counts of valid/invalid geometry, effective unknown/verified classifications, overlaps, footprint findings, retained historical evidence and unresolved issues. Counts are not area. |
| raw_sum | Diagnostic raw polygon sum | Sum of individual measured areas. Double-counts overlap, nesting and repeated horizontal representations. Never a floor-area substitute. |
| overlap_excess | Raw sum minus union | Multiplicity excess, not the union of overlapping regions; triple overlaps can contribute more than once. |

C/D collections intentionally have `value: null`: their numerical values live in category records. Each category records source feature and assertion IDs, dissolved area and raw sum. Cross-category coverage is non-additive. A separate conservative allocation places each category's exclusive area in its own bucket and the union of all cross-category overlaps in an ambiguous shared bucket. Unknown overlaps participate in this allocation rather than being silently transferred to known classes. Exclusive plus shared area must conserve the total semantic union. No input-order, smallest-polygon, staff-only or presumed-parent precedence is inferred. An optional precedence function requires source-bound reviewed rules and authoritative whole-feature claims; no actual F0–F7 result uses it.

## Status is separate from owner authority

| Status | Meaning |
| --- | --- |
| VERIFIED | Validated for the stated technical quantity and source. It does not imply owner approval. |
| PROVISIONAL | Numeric/category results have unresolved source association, semantic, completeness or model conditions. |
| UNAVAILABLE | Evidence or geometry cannot support the metric. Scalar value is null, never an invented zero. |
| INVALID | Input/provenance/topology or an operation failed. Affected scalar value is null, with a reason. |

Each metric records `calculation_status`, `owner_authoritative`, `verification_state`, source checksum, method and calculation version. C/D arithmetic is technically VERIFIED while the category semantics are PROVISIONAL. There are **no owner-authoritative area metrics** in this delivery. Geometric containment of all mapped objects cannot establish completeness of unmapped floor boundary, obstruction or interior data.

F0 historical owner meanings are a separate geometry-backed evidence field, not a promotion of reconstructed-register dimensions. Current FID 96 is linked to predecessor FID 97 / secondary FID 106, not deleted predecessor FID 96 / secondary FID 105. The missing `be9de3…` archive remains unresolved. F1–F7 retain their current-source provisional associations without invented archive verification.

## API and offline reproduction

`bindAreaSource({ bytes, ledger, floor })` verifies byte checksum, membership, per-feature geometry fingerprints and classification consistency, then freezes the input. `analyzeAreaFloor(input, options)` rejects objects that did not pass this boundary. Evidence options are explicit trusted review inputs; they are not generated from matching names or IDs. The Stage 2 runner supplies no affirmative complete-boundary, physical-inventory, precedence or F0-P01 adoption evidence.

Run `node scripts/analyze-area-engine.cjs` to generate the declared offline artifacts, and append `--check` to require byte-identical reproduction. The runner enforces the feature branch, pre-Stage-2 file integrity and protected-source hashes. It never writes the current production pointer or an application import. No runtime cache, dashboard UI, export UI, building comparison or routing integration is activated.

Inherited Stage 1 issue text remains intact. The offline report annotates the eight missing-CRS findings as technically resolved and the four externally located F0 supporting documents with the binding Stage 1 review disposition. Those document discoveries do not recover the missing archive. All other source, subarea, group-membership and semantic questions remain open.
