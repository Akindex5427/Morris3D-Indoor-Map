# Stage 4 analytical results

All area values below are horizontal projected grid m² (EPSG:32616). Coverage is the sum of distinct floor-level dissolved unions, never gross building, usable, walkable or 3D surface area. Two decimals are presentation, not survey accuracy.

**Aggregate mapped horizontal floor-level coverage: 35,106.92 m².** COMPLETE for F0–F7 mapped coverage (8/8 floors), technically VERIFIED, owner_authoritative=false. No floors excluded. Full precision: 35106.92340311711.

| Floor | Mapped coverage B (m²), VERIFIED | Gross A | Function C | Access D | Obstruction E | Net usable F |
| --- | ---: | --- | --- | --- | --- | --- |
| F0 | 5,630.92 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |
| F1 | 5,569.21 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |
| F2 | 4,335.91 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |
| F3 | 2,883.86 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |
| F4 | 2,384.59 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |
| F5 | 5,697.77 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |
| F6 | 4,292.27 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |
| F7 | 4,312.39 | UNAVAILABLE | PROVISIONAL | PROVISIONAL | UNAVAILABLE | UNAVAILABLE |

Gross, obstruction, net usable and the historical F0 uncovered measurement remain null. No owner-authoritative area metric is established.

The controlled F6 checksum-mismatch browser case reports **30,814.65 m²**, PARTIAL, including F0–F5 and F7, with F6 explicitly excluded. Restoring and retrying the source returns the complete coverage result.

## Functional and access comparisons

Category union columns overlap across categories; do not sum them. Exclusive values exclude shared regions. Only the separate exclusive buckets plus the shared/ambiguous bucket conserve the semantic union. Every C/D value remains PROVISIONAL. Unknown and mixed are retained.

### Functional classification

| Category | F0 | F1 | F2 | F3 | F4 | F5 | F6 | F7 | Sum across floors | Exclusive sum |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| auditorium | 0.00 | 254.58 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 254.58 | 254.58 |
| circulation | 0.00 | 252.22 | 0.00 | 55.39 | 104.48 | 95.75 | 109.17 | 33.94 | 650.95 | 628.43 |
| classroom | 0.00 | 106.89 | 110.76 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 217.65 | 217.65 |
| collections | 0.00 | 0.00 | 0.00 | 0.00 | 725.43 | 1,883.36 | 1,261.42 | 0.00 | 3,870.20 | 3,870.20 |
| elevator | 0.00 | 9.81 | 0.00 | 13.98 | 35.30 | 29.35 | 33.67 | 32.38 | 154.50 | 62.87 |
| exhibition | 0.00 | 189.68 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 189.68 | 189.68 |
| food_service | 0.00 | 43.80 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 43.80 | 0.00 |
| laboratory | 0.00 | 92.58 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 92.58 | 92.58 |
| office | 0.00 | 283.27 | 1,541.09 | 227.99 | 588.04 | 0.00 | 0.00 | 0.00 | 2,640.38 | 2,640.38 |
| research | 0.00 | 0.00 | 0.00 | 0.00 | 64.17 | 122.33 | 0.00 | 0.00 | 186.50 | 148.80 |
| restroom | 0.00 | 98.32 | 67.33 | 54.16 | 153.57 | 64.81 | 140.36 | 138.82 | 717.37 | 652.56 |
| service | 0.00 | 939.99 | 85.78 | 0.00 | 0.00 | 0.00 | 0.00 | 704.70 | 1,730.47 | 1,723.88 |
| staircase | 0.00 | 24.82 | 0.00 | 0.00 | 0.00 | 122.47 | 0.00 | 44.11 | 191.41 | 185.90 |
| structure | 0.00 | 720.60 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 720.60 | 686.95 |
| study | 0.00 | 174.22 | 0.00 | 43.08 | 133.35 | 439.67 | 0.00 | 0.00 | 790.32 | 779.37 |
| unknown | 3,240.98 | 2,492.97 | 989.30 | 2,504.18 | 636.01 | 301.11 | 2,765.56 | 3,373.79 | 16,303.90 | 16,015.14 |

Shared/ambiguous allocation: **293.29 m²**. Conserved semantic union: **28,442.25 m²**, PROVISIONAL. These quantities are distinct from gross area.

### Access classification

| Category | F0 | F1 | F2 | F3 | F4 | F5 | F6 | F7 | Sum across floors | Exclusive sum |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| emergency_only | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 51.19 | 64.04 | 0.00 | 115.24 | 115.24 |
| mixed | 0.00 | 689.18 | 0.00 | 0.00 | 37.70 | 0.00 | 0.00 | 0.00 | 726.87 | 689.18 |
| public | 0.00 | 641.75 | 153.11 | 166.61 | 1,216.30 | 2,706.55 | 2,065.26 | 953.95 | 7,903.54 | 7,687.88 |
| scheduled_authorized | 0.00 | 454.05 | 457.09 | 185.49 | 141.42 | 0.00 | 1,357.11 | 1,232.20 | 3,827.35 | 3,826.11 |
| staff_restricted | 0.00 | 327.07 | 1,541.09 | 227.99 | 588.04 | 0.00 | 0.00 | 0.00 | 2,684.18 | 2,640.38 |
| unknown | 3,240.98 | 3,518.54 | 642.97 | 2,319.94 | 456.90 | 301.11 | 823.76 | 2,141.59 | 13,445.78 | 13,222.77 |

Shared/ambiguous allocation: **260.71 m²**. Conserved semantic union: **28,442.25 m²**, PROVISIONAL. These quantities are distinct from gross area.

## Machine-readable values and provenance

The actual native downloads are `browser-export.json` and `browser-export.csv`; `partial-export.json` preserves the missing-source case. All records include source hashes, calculation version, artifact identity, contribution references, statuses and warnings. See `EXPORT-SCHEMA.md`.

The artifact and manifest are unchanged; identity verification is in `baseline-verification.json`. Scientific limitations and baseline dependencies are documented separately.
