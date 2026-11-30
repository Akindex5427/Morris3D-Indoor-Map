# Assertion preservation matrix

| Finding | Original assertion | Treatment |
|---|---|---|
| H10 | `level1_centerline_anchor` source | PRESERVED WITH AUTHENTICATED IDENTITY UPDATE |
| H10 | Truthy selected coordinates | PRESERVED UNCHANGED |
| H10 | Fixed longitude/latitude within original 0.00005° tolerance | PRESERVED UNCHANGED |
| H10 | Both coordinates differ from room centroid | PRESERVED UNCHANGED |
| H11 | Route succeeds | PRESERVED UNCHANGED |
| H11 | Every rendered diagnostic segment valid and nonintersecting | PRESERVED UNCHANGED |
| H11 | `finalGraphEnd` matches resolved selected target within original per-axis tolerance | PRESERVED UNCHANGED |
| H12 | Start target coordinates exist | PRESERVED UNCHANGED |
| H12 | Destination uses explicit centerline anchor | PRESERVED UNCHANGED |
| H12 | Route succeeds | PRESERVED UNCHANGED |
| H12 | Every rendered diagnostic segment valid and nonintersecting | PRESERVED UNCHANGED |
| H12 | `finalGraphEnd` matches resolved selected target within original per-axis tolerance | PRESERVED UNCHANGED |
| H11/H12 | Route geometry and diagnostics are nonempty | RESTRUCTURED WITHOUT LOSS OF COVERAGE |
| H11/H12 | Exact resolved endpoint and graph adjacency | RESTRUCTURED WITHOUT LOSS OF COVERAGE |
| H11/H12 | Independent supplied-obstacle intersection check | RESTRUCTURED WITHOUT LOSS OF COVERAGE |
| Current naming | OBJECTID 98 Honors and OBJECTID 164 CTE | RESTRUCTURED WITHOUT LOSS OF COVERAGE |
| Historical semantic naming | Real-world occupancy and meaning of historical department names | REQUIRES OWNER DECISION |

No original routing assertion was deleted, skipped, or weakened. The extra graph and obstacle assertions address vacuous empty-array diagnostics and the router's disabled collision diagnostic under its original `simplifyCollinearPoints: false` test option.
