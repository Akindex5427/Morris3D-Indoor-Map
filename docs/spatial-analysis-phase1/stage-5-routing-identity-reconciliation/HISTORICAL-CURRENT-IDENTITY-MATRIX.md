# Historical/current identity matrix

All rows concern F1. `rooms` keys mean `public/rooms-level-01-WGS.geojson`; `combined` keys mean `public/rooms-all-WGS-v6.geojson`. FID and OBJECTID belong to different, source-version-specific namespaces. A matching numeric ID without source/floor/version is not an identity.

| Historical physical location | Original test namespace | Later individual namespace before rename | Legacy combined namespace | Current individual identity/name |
| --- | --- | --- | --- | --- |
| Western larger southern footprint | FID 147, university honors | OBJECTID 164, University Honors | OBJECTID 287 | OBJECTID 164, Center for Teaching Excellence (0110) |
| Eastern smaller southern footprint | FID 87, center for teaching excellence | OBJECTID 98, Center For Teaching Excellence | OBJECTID 227 | OBJECTID 98, University Honors (0181) |
| Seven desk components north of destinations | FIDs 15–21, information desk | OBJECTIDs 17–23, Information Desk | OBJECTIDs 155–161 | OBJECTIDs 17–23, Danielle C. Baker Research & Information Desk (0161) |

Original FID 15 is the first matching array feature; its current counterpart is OBJECTID 17. Seven separate Polygon records share a name; this is not a single MultiPolygon feature or a union used by the tests. Current desk component probes all select the same approach.

## Identity meanings and authority

Geometric correspondence is measured below. Semantic identity is the source's named organizational destination. Routing identity is the graph approach/anchor, evaluated separately. Owner-approved identity requires explicit authoritative evidence connecting the intended location, name, and approach. None is inferred from overlap.

F1-016 through F1-023 address current Honors service/mixed-access interpretation; F1-024 and F1-072 through F1-076 address current CTE access and internal-boundary limitations. F1-083 supersedes a public interpretation of the desk polygons with restricted staff service workspace. These records do not approve historical-test migration, a graph node as a physical door, or contract retirement. Full original properties and owner records are in [crosswalk](historical-current-crosswalk.json) and [owner evidence](review-evidence/owner-evidence.json).

## Source versions and SHA-256

| Context | Revision | Source filename | SHA-256 |
| --- | --- | --- | --- |
| introduction | 12dcc27c78e28215a287d60346dcf737d17c3382 | public/rooms-level-01-WGS.geojson | 6c000b3ddb0827f29f058c583a46717a15d38ed1b719d57c488fd1c5021927dc |
| introduction | 12dcc27c78e28215a287d60346dcf737d17c3382 | public/rooms-all-WGS-v6.geojson | f2fe6b7641bbae7db1bf413f560e6067cf5b13b82b50b404a517d9694a1e64b9 |
| introduction | 12dcc27c78e28215a287d60346dcf737d17c3382 | public/room_level_1_centerlines.geojson | 890c964737bba4e7df3bfb1011e5b851d20b598be60d587f4790371cd6f73b7a |
| introduction | 12dcc27c78e28215a287d60346dcf737d17c3382 | public/room_level_1_walkable.geojson | 13ad945b7a5412b5edfcc176ed5caab3b23eb6f162a8eb75ea01c269e00a19ff |
| introduction | 12dcc27c78e28215a287d60346dcf737d17c3382 | public/room_level_1_obstacle_buffered.geojson | 82c973ec10d335019cb661edeed3662d9dc4ae34aa97bf4fe6e7bb84ccdf1c99 |
| before_rename | b2b12bde8983e85df07facc7de4b14d2250cf7a5 | public/rooms-level-01-WGS.geojson | 5b3e2fe2d2d5ff1435168ff2ba51e230c0e365be823096a56beba219de1c2046 |
| before_rename | b2b12bde8983e85df07facc7de4b14d2250cf7a5 | public/rooms-all-WGS-v6.geojson | 52a6c9767615f44ec937a28e45d3fc74f1a69d2d8151af0ef5a0400676aaac79 |
| before_rename | b2b12bde8983e85df07facc7de4b14d2250cf7a5 | public/room_level_1_centerlines.geojson | 907ce12d26e6d8fc7fa89589eb99b4373afda6194eff0b9e0f9aef9d72a7a191 |
| before_rename | b2b12bde8983e85df07facc7de4b14d2250cf7a5 | public/room_level_1_walkable.geojson | 13ad945b7a5412b5edfcc176ed5caab3b23eb6f162a8eb75ea01c269e00a19ff |
| before_rename | b2b12bde8983e85df07facc7de4b14d2250cf7a5 | public/room_level_1_obstacle_buffered.geojson | 82c973ec10d335019cb661edeed3662d9dc4ae34aa97bf4fe6e7bb84ccdf1c99 |
| renamed | 25357b35b05ffb65603b43cfe7085901d9c70817 | public/rooms-level-01-WGS.geojson | cbb34f79d4f84711467517b77ad57ae9c2d23e5c199fc0ff5d8a6e11c7f66daf |
| renamed | 25357b35b05ffb65603b43cfe7085901d9c70817 | public/rooms-all-WGS-v6.geojson | 52a6c9767615f44ec937a28e45d3fc74f1a69d2d8151af0ef5a0400676aaac79 |
| renamed | 25357b35b05ffb65603b43cfe7085901d9c70817 | public/room_level_1_centerlines.geojson | 16eb48facae7dc9be464eecbe132e594d7a582181cef089e9a4e03fa1572d5bf |
| renamed | 25357b35b05ffb65603b43cfe7085901d9c70817 | public/room_level_1_walkable.geojson | 13ad945b7a5412b5edfcc176ed5caab3b23eb6f162a8eb75ea01c269e00a19ff |
| renamed | 25357b35b05ffb65603b43cfe7085901d9c70817 | public/room_level_1_obstacle_buffered.geojson | 82c973ec10d335019cb661edeed3662d9dc4ae34aa97bf4fe6e7bb84ccdf1c99 |
| current | 6e68f42de4ec8f1ec02316af25d6478d68e309b6 | public/rooms-level-01-WGS.geojson | cbb34f79d4f84711467517b77ad57ae9c2d23e5c199fc0ff5d8a6e11c7f66daf |
| current | 6e68f42de4ec8f1ec02316af25d6478d68e309b6 | public/rooms-all-WGS-v6.geojson | 31309b325db7b8e378d909ae8facfbbe0005a290021f10cc262f08fc5d2945be |
| current | 6e68f42de4ec8f1ec02316af25d6478d68e309b6 | public/room_level_1_centerlines.geojson | 16eb48facae7dc9be464eecbe132e594d7a582181cef089e9a4e03fa1572d5bf |
| current | 6e68f42de4ec8f1ec02316af25d6478d68e309b6 | public/room_level_1_walkable.geojson | 13ad945b7a5412b5edfcc176ed5caab3b23eb6f162a8eb75ea01c269e00a19ff |
| current | 6e68f42de4ec8f1ec02316af25d6478d68e309b6 | public/room_level_1_obstacle_buffered.geojson | 82c973ec10d335019cb661edeed3662d9dc4ae34aa97bf4fe6e7bb84ccdf1c99 |

The combined export at current HEAD retains historical names; its own file history is in [history-index.json](review-evidence/history-index.json). It is corroborating spatial evidence, not the original test fixture. Dates denote commits/source snapshots, not proven move-in dates.

## Feature metrics

CRS: original WGS84 longitude/latitude (repository convention; files have no CRS member), projected to WGS84 UTM zone 16N, EPSG:32616. Original coordinates including any Z are preserved in JSON. Distances/areas use XY in metres/metres². Centroids below are projected area centroids; routing's arithmetic exterior-ring vertex mean is different. Bounds are [min E, min N, max E, max N]. Source `Shape_Area` fields are preserved properties and are not used as physical m² values.

| Evidence key | Display name | Geometry | Area m² | Centroid E,N | Bounding box E,N |
| --- | --- | --- | --- | --- | --- |
| introduction:rooms:FID:15 | information desk | Polygon | 0.372249982 | 304259.875774, 4176563.981449 | 304259.619993, 4176563.600666, 304260.130609, 4176564.358662 |
| introduction:rooms:FID:16 | information desk | Polygon | 0.303779586 | 304259.537664, 4176556.837201 | 304259.156521, 4176556.626361, 304259.916080, 4176557.043429 |
| introduction:rooms:FID:17 | information desk | Polygon | 23.314594775 | 304261.003096, 4176560.478612 | 304258.340137, 4176556.247305, 304263.363473, 4176564.731469 |
| introduction:rooms:FID:18 | information desk | Polygon | 8.165513935 | 304262.777600, 4176560.392112 | 304260.820981, 4176556.527160, 304264.191198, 4176564.397188 |
| introduction:rooms:FID:19 | information desk | Polygon | 1.496549906 | 304262.249217, 4176563.407350 | 304261.193229, 4176562.450634, 304263.399425, 4176564.261094 |
| introduction:rooms:FID:20 | information desk | Polygon | 2.634507065 | 304263.577015, 4176560.447486 | 304262.861627, 4176558.197824, 304264.085288, 4176562.673784 |
| introduction:rooms:FID:21 | information desk | Polygon | 1.366578902 | 304262.087593, 4176557.475330 | 304261.051685, 4176556.686312, 304263.212477, 4176558.369794 |
| introduction:rooms:FID:87 | center for teaching excellence | Polygon | 212.067346247 | 304294.930866, 4176520.245376 | 304285.910042, 4176514.122498, 304307.480831, 4176531.810372 |
| introduction:rooms:FID:147 | university honors | Polygon | 689.174941110 | 304257.313065, 4176524.175343 | 304237.721194, 4176514.779201, 304280.239406, 4176540.402343 |
| before_rename:rooms:OBJECTID:17 | Information Desk | Polygon | 0.372249982 | 304259.875774, 4176563.981449 | 304259.619993, 4176563.600666, 304260.130609, 4176564.358662 |
| before_rename:rooms:OBJECTID:18 | Information Desk | Polygon | 0.303779586 | 304259.537664, 4176556.837201 | 304259.156521, 4176556.626361, 304259.916080, 4176557.043429 |
| before_rename:rooms:OBJECTID:19 | Information Desk | Polygon | 23.314594775 | 304261.003096, 4176560.478612 | 304258.340137, 4176556.247305, 304263.363473, 4176564.731469 |
| before_rename:rooms:OBJECTID:20 | Information Desk | Polygon | 8.165513935 | 304262.777600, 4176560.392112 | 304260.820981, 4176556.527160, 304264.191198, 4176564.397188 |
| before_rename:rooms:OBJECTID:21 | Information Desk | Polygon | 1.496549906 | 304262.249217, 4176563.407350 | 304261.193229, 4176562.450634, 304263.399425, 4176564.261094 |
| before_rename:rooms:OBJECTID:22 | Information Desk | Polygon | 2.634507065 | 304263.577015, 4176560.447486 | 304262.861627, 4176558.197824, 304264.085288, 4176562.673784 |
| before_rename:rooms:OBJECTID:23 | Information Desk | Polygon | 1.366578902 | 304262.087593, 4176557.475330 | 304261.051685, 4176556.686312, 304263.212477, 4176558.369794 |
| before_rename:rooms:OBJECTID:98 | Center For Teaching Excellence | Polygon | 212.067346247 | 304294.930866, 4176520.245376 | 304285.910042, 4176514.122498, 304307.480831, 4176531.810372 |
| before_rename:rooms:OBJECTID:164 | University Honors | Polygon | 689.174941110 | 304257.313065, 4176524.175343 | 304237.721194, 4176514.779201, 304280.239406, 4176540.402343 |
| current:rooms:OBJECTID:17 | Danielle C. Baker Research & Information Desk (0161) | Polygon | 0.372249982 | 304259.875774, 4176563.981449 | 304259.619993, 4176563.600666, 304260.130609, 4176564.358662 |
| current:rooms:OBJECTID:18 | Danielle C. Baker Research & Information Desk (0161) | Polygon | 0.303779586 | 304259.537664, 4176556.837201 | 304259.156521, 4176556.626361, 304259.916080, 4176557.043429 |
| current:rooms:OBJECTID:19 | Danielle C. Baker Research & Information Desk (0161) | Polygon | 23.314594775 | 304261.003096, 4176560.478612 | 304258.340137, 4176556.247305, 304263.363473, 4176564.731469 |
| current:rooms:OBJECTID:20 | Danielle C. Baker Research & Information Desk (0161) | Polygon | 8.165513935 | 304262.777600, 4176560.392112 | 304260.820981, 4176556.527160, 304264.191198, 4176564.397188 |
| current:rooms:OBJECTID:21 | Danielle C. Baker Research & Information Desk (0161) | Polygon | 1.496549906 | 304262.249217, 4176563.407350 | 304261.193229, 4176562.450634, 304263.399425, 4176564.261094 |
| current:rooms:OBJECTID:22 | Danielle C. Baker Research & Information Desk (0161) | Polygon | 2.634507065 | 304263.577015, 4176560.447486 | 304262.861627, 4176558.197824, 304264.085288, 4176562.673784 |
| current:rooms:OBJECTID:23 | Danielle C. Baker Research & Information Desk (0161) | Polygon | 1.366578902 | 304262.087593, 4176557.475330 | 304261.051685, 4176556.686312, 304263.212477, 4176558.369794 |
| current:rooms:OBJECTID:98 | University Honors (0181) | Polygon | 212.067346247 | 304294.930866, 4176520.245376 | 304285.910042, 4176514.122498, 304307.480831, 4176531.810372 |
| current:rooms:OBJECTID:164 | Center for Teaching Excellence (0110) | Polygon | 689.174941110 | 304257.313065, 4176524.175343 | 304237.721194, 4176514.779201, 304280.239406, 4176540.402343 |
| current:combined:OBJECTID:155 | Information Desk | Polygon | 0.372284567 | 304259.875770, 4176563.981466 | 304259.619964, 4176563.600645, 304260.130624, 4176564.358698 |
| current:combined:OBJECTID:156 | Information Desk | Polygon | 0.303729069 | 304259.537653, 4176556.837208 | 304259.156516, 4176556.626412, 304259.916061, 4176557.043383 |
| current:combined:OBJECTID:157 | Information Desk | Polygon | 23.314707082 | 304261.003083, 4176560.478609 | 304258.340121, 4176556.247323, 304263.363461, 4176564.731492 |
| current:combined:OBJECTID:158 | Information Desk | Polygon | 8.165431559 | 304262.777605, 4176560.392131 | 304260.820942, 4176556.527173, 304264.191179, 4176564.397169 |
| current:combined:OBJECTID:159 | Information Desk | Polygon | 1.496548850 | 304262.249209, 4176563.407359 | 304261.193194, 4176562.450674, 304263.399431, 4176564.261075 |
| current:combined:OBJECTID:160 | Information Desk | Polygon | 2.634512876 | 304263.577021, 4176560.447483 | 304262.861668, 4176558.197822, 304264.085291, 4176562.673738 |
| current:combined:OBJECTID:161 | Information Desk | Polygon | 1.366560082 | 304262.087596, 4176557.475337 | 304261.051668, 4176556.686305, 304263.212519, 4176558.369748 |
| current:combined:OBJECTID:227 | Center For Teaching Excellence | Polygon | 212.067179758 | 304294.930881, 4176520.245389 | 304285.910081, 4176514.122490, 304307.480865, 4176531.810428 |
| current:combined:OBJECTID:287 | University Honors | Polygon | 689.175018442 | 304257.313078, 4176524.175349 | 304237.721173, 4176514.779183, 304280.239375, 4176540.402359 |

## Pairwise geometry comparison

| Historical/source key | Compared current key | Exact original geometry | IoU | Symmetric difference m² | Centroid displacement m | Boundary displacement m | Relative area change |
| --- | --- | --- | --- | --- | --- | --- | --- |
| introduction:rooms:FID:147 | current:rooms:OBJECTID:164 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000466 | 0 |
| introduction:rooms:FID:87 | current:rooms:OBJECTID:98 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000466 | 0 |
| introduction:rooms:FID:147 | current:rooms:OBJECTID:98 | False | 0.000000000000 | 901.242287357476 | 37.822527488756 | 48.271449853477 | -0.69228807724 |
| introduction:rooms:FID:87 | current:rooms:OBJECTID:164 | False | 0.000000000000 | 901.242287357476 | 37.822527488756 | 48.271449853477 | 2.24979282905 |
| current:combined:OBJECTID:287 | current:rooms:OBJECTID:164 | False | 0.999996003195 | 0.002754503265 | 0.000013655498 | 0.000065236057 | -1.12208827472e-07 |
| current:combined:OBJECTID:227 | current:rooms:OBJECTID:98 | False | 0.999991530173 | 0.001796180736 | 0.000019084548 | 0.000066408008 | 7.85077736367e-07 |
| introduction:rooms:FID:15 | current:rooms:OBJECTID:17 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000466 | 0 |
| current:combined:OBJECTID:155 | current:rooms:OBJECTID:17 | False | 0.999893413079 | 0.000039680937 | 0.000017820086 | 0.000049741122 | -9.28977198641e-05 |
| introduction:rooms:FID:16 | current:rooms:OBJECTID:18 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000000 | 0 |
| current:combined:OBJECTID:156 | current:rooms:OBJECTID:18 | False | 0.999826309690 | 0.000052763765 | 0.000013772042 | 0.000061837079 | 0.000166322807905 |
| introduction:rooms:FID:17 | current:rooms:OBJECTID:19 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000466 | 0 |
| current:combined:OBJECTID:157 | current:rooms:OBJECTID:19 | False | 0.999980012928 | 0.000465996253 | 0.000013761379 | 0.000066530165 | -4.81698577593e-06 |
| introduction:rooms:FID:18 | current:rooms:OBJECTID:20 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000116 | 0 |
| current:combined:OBJECTID:158 | current:rooms:OBJECTID:20 | False | 0.999948744634 | 0.000418535020 | 0.000020162757 | 0.000063539350 | 1.00883367059e-05 |
| introduction:rooms:FID:19 | current:rooms:OBJECTID:21 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000466 | 0 |
| current:combined:OBJECTID:159 | current:rooms:OBJECTID:21 | False | 0.999915061467 | 0.000127120108 | 0.000012303828 | 0.000064272177 | 7.05467561447e-07 |
| introduction:rooms:FID:20 | current:rooms:OBJECTID:22 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000116 | 0 |
| current:combined:OBJECTID:160 | current:rooms:OBJECTID:22 | False | 0.999931256915 | 0.000181110567 | 0.000007328779 | 0.000057034425 | -2.20538346298e-06 |
| introduction:rooms:FID:21 | current:rooms:OBJECTID:23 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000116 | 0 |
| current:combined:OBJECTID:161 | current:rooms:OBJECTID:23 | False | 0.999921307402 | 0.000107543135 | 0.000007698968 | 0.000061510293 | 1.3772250695e-05 |
| before_rename:rooms:OBJECTID:164 | current:rooms:OBJECTID:164 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000466 | 0 |
| before_rename:rooms:OBJECTID:98 | current:rooms:OBJECTID:98 | True | 1.000000000000 | 0.000000000000 | 0.000000000000 | 0.000000000466 | 0 |

Individual test-era Honors→CTE and CTE→Honors, and each desk component, are exact coordinate matches: IoU 1, zero symmetric difference, zero centroid/boundary displacement. Combined 287→164 and 227→98 are only near-exact. Boundary comparison is symmetric discrete Hausdorff with each segment split into 20 pieces, not a claimed exact continuous Hausdorff measurement for differing shapes. Exact-coordinate equality independently establishes zero boundary difference for exact pairs.

Same-name department polygons across versions do not overlap (IoU 0). Their centroids differ by 37.822527 m. Polygon area is mapped coverage, not gross building area, solid obstruction, or public walkable area.

Full source geometry fingerprints, original properties, original polygon coordinates, source checksums, centroid longitude/latitude, and inline-anchor properties for every row are in [historical-current-crosswalk.json](historical-current-crosswalk.json). Anchor candidates and version-specific graph node IDs are in [ROUTING-ANCHOR-RECONCILIATION.md](ROUTING-ANCHOR-RECONCILIATION.md); graph nodes must not be compared by numeric label alone.
