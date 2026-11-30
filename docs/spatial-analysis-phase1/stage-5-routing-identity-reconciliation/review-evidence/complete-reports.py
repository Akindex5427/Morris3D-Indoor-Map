"""Render investigation reports from retained evidence. No application writes."""
from pathlib import Path
import json
R = Path.cwd()
O = R / 'docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation'
def read(p): return json.loads((O/p).read_text(encoding='utf8'))
def write(p, text): (O/p).write_text(text.strip()+'\n', encoding='utf8')
def js(p, x): write(p, json.dumps(x, indent=2, ensure_ascii=False))
def table(headers, rows):
    return '\n'.join(['| '+' | '.join(headers)+' |', '| '+' | '.join(['---']*len(headers))+' |'] + ['| '+' | '.join(str(v).replace('|','\\|').replace('\n',' ') for v in row)+' |' for row in rows])
cross=read('historical-current-crosswalk.json'); geom=read('geometry-comparison.json'); anchors=read('anchor-comparison.json'); probes=read('routing-probes.json'); contexts=read('review-evidence/contexts.json')
intro=contexts['introduction']['revision']; head=contexts['current']['revision']; renamed=contexts['renamed']['revision']
features={f['key']:f for f in cross['features']}
fixed='(-89.22052834598013, 37.71504417328312)'
west='(-89.22050919074745, 37.71504479937819)'
east='(-89.22045346311371, 37.715043956683424)'
desk='(-89.22070127905445, 37.71540458842678)'
reports=['INVESTIGATION-REPORT.md','HISTORICAL-CURRENT-IDENTITY-MATRIX.md','ROUTING-ANCHOR-RECONCILIATION.md','THREE-TEST-ROOT-CAUSE.md','VISUAL-COMPARISON.md','OWNER-DECISION-WORKSHEET.md','OPTIONS-AND-RISKS.md','REMEDIATION-SPECIFICATION.md','SOURCE-INTEGRITY.md','FILES.md']
write('INVESTIGATION-REPORT.md', f'''
# Stage 5 routing identity and anchor investigation

**Investigation status: COMPLETE within authenticated repository scope. Stage 5 acceptance remains INCONCLUSIVE.** Completed November 19, 2026 (America/Chicago), continuing the November 16 investigation. Primary owner review: [OWNER-DECISION-WORKSHEET.md](OWNER-DECISION-WORKSHEET.md).

## Executive summary

The three failures stop at obsolete exact-name lookups before any routing assertion executes. The names changed on two unchanged physical footprints. Original individual-floor Honors FID 147 is exactly current CTE OBJECTID 164; original individual-floor CTE FID 87 is exactly current Honors OBJECTID 98. The preliminary combined-export 287→164 and 227→98 correspondences are confirmed as near-exact horizontal matches, not exact coordinate equality. None of these measurements establishes an owner-approved semantic migration.

The historical fixed Honors coordinate is 6.603033 m from current named Honors' resolved target, exceeding the original longitude tolerance. It is 1.690491 m from the resolved target on the historical Honors footprint, within that tolerance. That latter snap also occurred historically: resolved anchors for the same physical footprints have zero displacement. Following the current department names selects a different footprint and a graph endpoint 4.914817 m away.

Seventeen independent probes were retained: 14 PASS, 3 FAIL, 0 INCONCLUSIVE. All 17 route computations succeed and all independently checked route lines avoid the supplied obstacle polygon interiors. Three strict raw-coordinate endpoint checks fail because graph snapping changes the endpoint; those failures remain FAIL. Follow-up checks confirm the endpoints equal the documented snapped targets. No current routing defect is confirmed in these scenarios. This does not certify every graph edge, public access, physical clearance, or surveyed entrances.

## Scope and baseline

Authorized work is read-only investigation plus evidence/documentation in this directory. No remediation or owner decision was performed. Branch: `feature/spatial-analysis-phase1`; HEAD: `{head}`. The original tree was already dirty: package.json, App.jsx, Map3D.jsx, MultiFloorRouteTimeline.jsx and many untracked Phase 1 files existed. Exact original status and 2,445 file hashes are in [investigation-baseline.json](investigation-baseline.json). All those files remain unchanged. Resume status and saved-evidence hashes are in [review-evidence/resume-baseline.json](review-evidence/resume-baseline.json).

Ninety-one stored historical/context snapshot references were reauthenticated against Git objects. `contexts/current` means HEAD snapshots; working App.jsx and roomCatalog.js differ from those HEAD snapshots, as recorded in [resume authentication](review-evidence/resume-authentication.json). Their working bytes match the original investigation baseline. Routing implementation and F1 source/graph bytes used by the probes match the current snapshots. Source-loading conclusions also inspect the actual working files; no HEAD-only assumption is made about the application.

## Sources examined

The four prerequisite independent acceptance reports are [ACCEPTANCE-REPORT](../stage-5-independent-acceptance/ACCEPTANCE-REPORT.md), [18-FAILURE-ACCEPTANCE-MATRIX](../stage-5-independent-acceptance/18-FAILURE-ACCEPTANCE-MATRIX.md), [FINAL-ACCEPTANCE-READINESS](../stage-5-independent-acceptance/FINAL-ACCEPTANCE-READINESS.md), and [UNRESOLVED-ISSUES](../stage-5-independent-acceptance/UNRESOLVED-ISSUES.md). Supporting sources are `historical-failures.json`, `review-evidence/route-investigation.json`, `identity-and-color-investigation.json`, `historical-f0-crosswalk.json`, `routes-review.cjs`, `routes-execution.log`, and `ui/results.json` under that same acceptance directory. The F0 crosswalk supplies background on the pre-existing F0 limitation, not F1 identity proof. UI smoke evidence supports current named routes but does not resolve historical identity.

Inspected full tests and source: `src/utils/routeAnchors.test.js`, `routeAnchors.js`, `roomCatalog.js`, `src/App.jsx`, and routing `router.ts`, `graph.ts`, `geometry.ts`, `astarGraph.ts`, `index.ts`, and historical equivalents. Actual tests load individual F1 rooms and the F1 centerline/walkable/obstacle files. Current search/single-floor source is individual-floor GeoJSON; F-ALL rendering retains the combined export. The original tests do not load the combined export.

Source versions, Git blobs, hashes, original properties, all original polygon coordinates, centroids, bounds, and fingerprints are retained in [crosswalk](historical-current-crosswalk.json), [contexts](review-evidence/contexts.json), and [history index](review-evidence/history-index.json). F1 owner records are quoted structurally in [owner evidence](review-evidence/owner-evidence.json).

## Historical reconstruction

All three tests first occur in reachable history at `{intro}`, the May 5, 2026 application snapshot; the parent lacks the test file. This establishes repository introduction, not the original author's creation date or motivation before import. The tests precede the first reachable current-label export, `{renamed}` (October 26, 2026). Immediately before that revision, individual OBJECTID 164 was University Honors and 98 was CTE. Their coordinate arrays remain identical after the label change. The release commit does not establish whether an actual departmental relocation, a corrected historical label, or another source reconciliation caused the update.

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
''')

source_rows=[]
for label in ['introduction','before_rename','renamed','current']:
    for p in ['public/rooms-level-01-WGS.geojson','public/rooms-all-WGS-v6.geojson','public/room_level_1_centerlines.geojson','public/room_level_1_walkable.geojson','public/room_level_1_obstacle_buffered.geojson']:
        x=contexts[label]['files'][p];source_rows.append([label,contexts[label]['revision'],p,x.get('sha256','unavailable')])
feature_rows=[[f['key'],f['name'],f['geometry_type'],f"{f['area_m2']:.9f}",', '.join(f'{v:.6f}' for v in f['centroid_utm']),', '.join(f'{v:.6f}' for v in f['bbox_utm'])] for f in cross['features']]
comparison_rows=[[x['a'],x['b'],x['exact_original_geometry'],f"{x['iou']:.12f}",f"{x['symmetric_difference_m2']:.12f}",f"{x['centroid_displacement_m']:.12f}",f"{x['boundary_displacement_discrete_hausdorff_m']:.12f}",f"{x['relative_area_difference']:.12g}"] for x in geom['comparisons']]
write('HISTORICAL-CURRENT-IDENTITY-MATRIX.md', '''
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

'''+table(['Context','Revision','Source filename','SHA-256'],source_rows)+'''

The combined export at current HEAD retains historical names; its own file history is in [history-index.json](review-evidence/history-index.json). It is corroborating spatial evidence, not the original test fixture. Dates denote commits/source snapshots, not proven move-in dates.

## Feature metrics

CRS: original WGS84 longitude/latitude (repository convention; files have no CRS member), projected to WGS84 UTM zone 16N, EPSG:32616. Original coordinates including any Z are preserved in JSON. Distances/areas use XY in metres/metres². Centroids below are projected area centroids; routing's arithmetic exterior-ring vertex mean is different. Bounds are [min E, min N, max E, max N]. Source `Shape_Area` fields are preserved properties and are not used as physical m² values.

'''+table(['Evidence key','Display name','Geometry','Area m²','Centroid E,N','Bounding box E,N'],feature_rows)+'''

## Pairwise geometry comparison

'''+table(['Historical/source key','Compared current key','Exact original geometry','IoU','Symmetric difference m²','Centroid displacement m','Boundary displacement m','Relative area change'],comparison_rows)+'''

Individual test-era Honors→CTE and CTE→Honors, and each desk component, are exact coordinate matches: IoU 1, zero symmetric difference, zero centroid/boundary displacement. Combined 287→164 and 227→98 are only near-exact. Boundary comparison is symmetric discrete Hausdorff with each segment split into 20 pieces, not a claimed exact continuous Hausdorff measurement for differing shapes. Exact-coordinate equality independently establishes zero boundary difference for exact pairs.

Same-name department polygons across versions do not overlap (IoU 0). Their centroids differ by 37.822527 m. Polygon area is mapped coverage, not gross building area, solid obstruction, or public walkable area.

Full source geometry fingerprints, original properties, original polygon coordinates, source checksums, centroid longitude/latitude, and inline-anchor properties for every row are in [historical-current-crosswalk.json](historical-current-crosswalk.json). Anchor candidates and version-specific graph node IDs are in [ROUTING-ANCHOR-RECONCILIATION.md](ROUTING-ANCHOR-RECONCILIATION.md); graph nodes must not be compared by numeric label alone.
''')

anchor_rows=[]
for a in anchors['anchors']:
    t=a['target'];d=t['debug'];s=d['snappedTarget'];cs='; '.join(f"feature {c['featureId']} {c['role']}: ({c['coordinates']['lng']}, {c['coordinates']['lat']})" for c in a['encoded_candidates'])
    anchor_rows.append([a['id'],cs,f"({t['coordinates']['lng']}, {t['coordinates']['lat']})",d['source'],s.get('nodeId',s['kind']),s.get('componentId'),f"{a['distance_to_current_centerlines_m']:.9f}"])
probe_rows=[[p['id'],p['input_start'],p['input_destination'],p['end']['debug']['source'],p['route']['success'],f"{p['endpoint_to_anchor_m']:.6f}",p['obstacle_check']['status'],p['result']] for p in probes['probes']]
write('ROUTING-ANCHOR-RECONCILIATION.md', f'''
# Routing anchors and independent probes

All geographic coordinates below are (longitude, latitude). Full precision is retained in [anchor-comparison.json](anchor-comparison.json); physical comparisons use EPSG:32616, not degree differences interpreted as metres.

## Mechanism and authenticated graph

`buildRoomAnchorIndex` reads centerline `startroom`/`endroom` properties and line endpoints, normalizes names, and collects candidates. `resolveRoomRoutingTarget` tries an inline door/access point first; then an explicit named centerline anchor; then room-boundary geometry candidates. A much better geometry candidate can replace an implausibly distant explicit anchor. Geometry candidates must satisfy snap-distance and obstacle-navigation checks. With no usable anchor and a populated index, destination coordinates are unresolved; without an index, a raw centroid fallback is possible. `computeRoute` snaps its inputs to the graph and searches it. These are separate raw, selected, and final endpoint stages.

The three tests use `maxSnapDistanceMeters=50`, `nodeToleranceMeters=0.05`, `validationSampleStepMeters=0.5`, `simplifyCollinearPoints=false`. Graph construction projects linework, splits intersections, merges nearby nodes, and validates connections against supplied walkable/obstacle geometry. If an entire validated graph is empty, a geometry-free graph fallback exists. Neither historical nor current probe graph used that fallback. The historical graph has 82 nodes/108 edges; current has 155/211. Both load 12 obstacle polygons and 2 walkable polygons. They share component 0 at selected approaches. Graph node labels changed with topology; coordinates identify the retained approach. This is single-floor routing; elevator/stair connectors are not exercised by H10–H12.

Graph versions and SHA-256 are in [contexts](review-evidence/contexts.json); route inputs additionally record source hashes per probe. Current graph and implementation bytes match authenticated HEAD snapshots; unchanged working file hashes are also captured in the investigation baseline.

## Coordinates, source features, and nodes

'''+table(['Room key','Raw encoded candidates (centerline feature namespace)','Resolved coordinate','Mechanism','Graph node','Component','Distance to current source linework m'],anchor_rows)+f'''

The small nonzero distances to raw linework (under 0.000001 m here) reflect numeric projection/interpolation, not survey accuracy. Historical Honors was centerline feature 124/startroom, resolved node n66; current CTE retains feature 124/startroom, node n28. Historical CTE and current Honors use feature 138/startroom, with nodes n77 and n101 respectively. Historical desk uses feature 127/endroom; current desk uses feature 56/startroom; both resolve to n0 at {desk}. Current CTE has a second nearby encoded candidate (feature 184/endroom); selection still chooses 124.

No original/current selected room property establishes an inline door. The graph approaches are not authenticated surveyed entrances. A geometry-derived destination was attempted in the no-index probes but not selected for these rooms; therefore no fabricated geometry-derived point is shown in the figures.

## Displacements and original tolerance

'''+table(['Comparison','Displacement m','Longitude difference degrees','Latitude difference degrees','Within original ±0.00005° per axis'],[[x['label'],f"{x['displacement_m']:.9f}",f"{x['delta_longitude_degrees']:.15g}",f"{x['delta_latitude_degrees']:.15g}",x['within_original_coordinate_tolerance']] for x in anchors['pairs']])+f'''

The fixed H10 coordinate {fixed} is a raw encoded endpoint, not historically the exact resolved endpoint. The western resolved endpoint {west} is unchanged across historical/current graphs. Historical CTE's eastern resolved endpoint {east} is also unchanged. The raw-to-western 1.690491 m displacement therefore is not a newly introduced anchor move. Current named Honors is 6.603033 m from H10's fixed coordinate, longitude delta 0.0000748828664143°, exceeding 0.00005°. The tolerance is neither altered nor recast as an exact door guarantee. The two resolved destination approaches differ by 4.914817 m.

## Probe results

'''+table(['Probe','Start identity','Destination identity','Selected mechanism','Route succeeds','Endpoint to selected target m','Independent obstacle result','Overall'],probe_rows)+'''

Every probe stores exact input identities, source/graph hashes, options, selected anchor debug/source, finalGraphEnd, rendered coordinates, actual assertion list, graph fallback state, and independent obstacle intersection details in [routing-probes.json](routing-probes.json). Counts: 14 PASS / 3 FAIL / 0 INCONCLUSIVE. P01/P02 test current names; P03/P04 independently execute the corresponding current IDs for old physical footprints. Their duplication is deliberate scenario coverage, not additional distinct physical routes. P10/P11 compile the authenticated historical implementation and sources through an in-memory loader.

P07 sets an in-memory alternate `door_anchor` on a cloned current Honors feature to the CTE graph point. It proves precedence because the two explicit destinations differ. This artificial input is not a candidate owner-approved door and never enters source files.

P05, P08, and P09 retain **FAIL** for the assertion that finalGraphEnd must be within 0.01 m of the selected raw target. P05 differs by 1.690491 m; empty-index Honors/CTE probes fall through to `level1_centroid_fallback` and differ by 5.612351/12.737200 m. All route computations and obstacle checks succeed. Separate follow-up assertions show zero distance from the final endpoint to `endSnap.point` in all three. This is documented graph-snapping behavior, not evidence of a new route defect. Those follow-ups do not change the original probe results or original tests. [probe-interpretation.json](review-evidence/probe-interpretation.json) retains both results.

## Obstacle evidence and limits

The original assertion is `(result.debug?.renderedSegments ?? []).every(segment => segment.valid && !segment.intersectsObstacle)`. It can pass vacuously for an empty array. Moreover, current `validatePolyline` disables explicit collision checking when `simplifyCollinearPoints=false`; a false diagnostic flag alone is insufficient proof. The independent probes require nonempty coordinates/segments and use JSTS projected line/polygon intersections and DE-9IM against every supplied obstacle. Positive interior overlap length above 0.000001 m would fail; boundary contacts and geometry errors are retained. All 17 have zero intersection hits and zero overlay errors.

Current Honors' route has only 0.000455901 m minimum geometric distance from the supplied buffered obstacle polygons; current CTE's has 0.157176043 m. These describe mathematical line-to-polygon separation, not a person-width corridor clearance or accessibility certification. The supplied obstacle layer is separate from owner-classified usable/restricted floor polygons; no analytical classification was converted into an obstacle.

**Current defect finding:** none confirmed for these authenticated scenarios. **Separate verification limitation S5RI-L01:** original diagnostic assertions do not independently establish obstacle nonintersection under these options. **S5RI-L02:** no-index fallback does not guarantee raw-target endpoint equality. Preserve both limitations in future coverage; no production fix is inferred or implemented.
''')

findings=[
 {'id':'S5-H10','title':'room_level_1 routing anchors uses the encoded centerline anchor for University honors','line':168,
  'first_failure':'Unable to find room "University honors" in the requested dataset.',
  'historical_location':'Western larger southern footprint, original individual FID 147; later individual OBJECTID 164; combined OBJECTID 287.',
  'current_same_footprint':'Individual OBJECTID 164, Center for Teaching Excellence (0110).',
  'current_same_name':'Individual OBJECTID 98, University Honors (0181), eastern smaller southern footprint.',
  'assertions':['target.debug.source equals level1_centerline_anchor','target coordinate exists; absolute longitude and latitude differences from (-89.22052834598013, 37.71504417328312) each ≤ 0.00005 degrees','target longitude differs exactly from getRoomCentroid(room).lng','target latitude differs exactly from getRoomCentroid(room).lat'],
  'intent':'Select an explicit encoded anchor near the old Honors physical location, avoiding centroid coordinates. The named lookup and fixed physical reference jointly constrain the historical case.',
  'decision':'Choose whether Honors means the old western footprint or the currently named eastern destination; approve the corresponding anchor rule and disposition of the fixed-coordinate assertion.',
  'difference':'Same-footprint resolved anchor is unchanged and 1.690491 m from the fixed reference, within the original per-axis tolerance. Current named Honors is 6.603033 m away and fails the original longitude tolerance.',
  'risk':'A name-only change silently switches physical destination; loosening the tolerance masks that change.'},
 {'id':'S5-H11','title':'room_level_1 routing anchors routes University honors to its centerline anchor without crossing obstacles','line':188,
  'first_failure':'Unable to find room "information desk" in the requested dataset.',
  'historical_location':'First information-desk Polygon FID 15 to western Honors FID 147; no union of the seven desk features.',
  'current_same_footprint':'Start individual OBJECTID 17 (one of 17–23); destination OBJECTID 164, CTE (0110).',
  'current_same_name':'Desk group 17–23 has a longer current name; named Honors is OBJECTID 98, eastern footprint.',
  'assertions':['result.success equals true','every rendered segment is valid and has intersectsObstacle false','finalGraphEnd exists; its longitude and latitude each differ from endTarget.coordinates by at most 0.00005 degrees'],
  'intent':'Route from the first desk feature to the old Honors resolved graph approach; test route success, supplied diagnostics, and endpoint consistency.',
  'decision':'Inherit the H10 destination interpretation; establish the intended start/approach in common space and preserve the route/obstacle/endpoint contract.',
  'difference':'Desk resolved coordinate is unchanged. Keeping the old footprint retains the western destination anchor; following current Honors moves the resolved endpoint 4.914817 m eastward.',
  'risk':'Changing only the desk lookup reveals a second obsolete destination lookup; substituting both by name can validate a different route while leaving H10 inconsistent.'},
 {'id':'S5-H12','title':'room_level_1 routing anchors keeps Center for Teaching Excellence routes on the graph and stops at its anchor','line':218,
  'first_failure':'Unable to find room "information desk" in the requested dataset.',
  'historical_location':'First desk Polygon FID 15 to eastern CTE FID 87; combined CTE OBJECTID 227 is corroborating evidence.',
  'current_same_footprint':'Start OBJECTID 17; destination OBJECTID 98, University Honors (0181).',
  'current_same_name':'Center for Teaching Excellence (0110), OBJECTID 164, western larger footprint.',
  'assertions':['startTarget.coordinates exists','endTarget.debug.source equals level1_centerline_anchor','result.success equals true','every rendered segment is valid and has intersectsObstacle false','finalGraphEnd exists; its longitude and latitude each differ from endTarget.coordinates by at most 0.00005 degrees'],
  'intent':'Select the explicit historical CTE centerline approach and stop on the graph there. The body checks endpoint consistency but contains no separate assertion for a surveyed doorway or graph-edge membership.',
  'decision':'Choose the eastern historical CTE footprint or western current named CTE, identify the allowed service approach, and approve the endpoint rule and historical-test disposition.',
  'difference':'Historical CTE resolved anchor equals current Honors anchor exactly. Following current CTE changes the endpoint by 4.914817 m. No H10-style fixed literal is present in H12.',
  'risk':'A route to current CTE can pass generic assertions while never exercising the old eastern destination; source label authority alone does not settle historical coverage.'}
]
for f in findings:
    f.update(original_assertions_reached=False,acceptance_disposition='INCONCLUSIVE',owner_decision='UNDECIDED')
js('review-evidence/detailed-three-test-findings.json',{'findings':findings,'preserved_original_evidence':'three-test-findings.json'})
root='''# Three-test root cause

All three full bodies and subsequent assertions were inspected in current and authenticated introduction snapshots. Each currently fails during `getRoom`, which uses case-insensitive **whole-string equality**, not the production name normalizer. New department names include room numbers; the desk name is expanded. No assertion below executes in the current original tests. Their saved current failures are in [three-test-findings.json](three-test-findings.json); verbatim stack traces and all 23 focused test results are in [existing-route-tests.json](review-evidence/existing-route-tests.json).

All three are present in the earliest reachable May 5, 2026 test-file snapshot. The parent lacks that file. The fixed reference/explicit-anchor assertions precede October 26 current labels. Original sources were the **individual-floor** export, not combined IDs 287/227. [Historical reconstruction](INVESTIGATION-REPORT.md) and [source versions](HISTORICAL-CURRENT-IDENTITY-MATRIX.md) provide provenance.

'''
for f in findings:
    root+=f"## {f['id']} — {f['title']}\n\nTest definition: `src/utils/routeAnchors.test.js:{f['line']}`. First failure: `{f['first_failure']}`\n\nIntent evidenced by code: {f['intent']}\n\nHistorical source/location: {f['historical_location']} Current physical counterpart: {f['current_same_footprint']} Current semantic name: {f['current_same_name']}\n\nAssertions after the failing lookup (all **NOT REACHED**):\n\n"+'\n'.join('- '+a+'.' for a in f['assertions'])+f"\n\nAnchor evidence: {f['difference']}\n\nUnresolved owner decision: **{f['decision']}**\n\nRisk: {f['risk']} Acceptance disposition remains **INCONCLUSIVE**.\n\n"
root+='''## Common technical interpretation and evidence limits

H11 fails before resolving its start or evaluating the Honors lookup. H12 likewise fails before resolving its start or evaluating the CTE lookup. Fixing the first error alone would not authenticate either destination. Independent current-ID successes are separate evidence and cannot be reported as original-test passes.

The fixed H10 anchor combines destination identity and routing behavior. H11/H12 retain useful success/endpoint/diagnostic invariants independent of obsolete display text, once a physical destination is specified. They have no separate door-swing, interior access, wheelchair-clearance, or exact graph-membership assertion. The original `.every` check admits an empty array and current unsimplified diagnostics suppress explicit collision testing. Independent nonempty-route and polygon-overlay checks address that verification gap without modifying the original assertions.

The source-label change and exact footprints are confirmed. An actual organizational relocation versus corrected legacy naming remains INCONCLUSIVE. Current code behavior does not settle that owner question. One destination decision can cover H10/H11, and one desk-approach decision can cover H11/H12; separate acceptance dispositions must still be recorded for all three. [Worksheet](OWNER-DECISION-WORKSHEET.md) preserves that separation.
'''
write('THREE-TEST-ROOT-CAUSE.md',root)

options=[
 {'option':'A','name':'Preserve historical physical destinations','honors_target':'F1 individual OBJECTID 164, western CTE (0110) footprint','cte_target':'F1 individual OBJECTID 98, eastern Honors (0181) footprint','consequence':'Retain old physical anchor coverage; rename test descriptions to physical historical contracts and use authenticated IDs. Current display names remain unchanged.','authority':'Owner must approve a physical-location interpretation despite changed department labels.','coverage':'Keep H10 old fixed coordinate and tolerance; preserve all route/endpoint/obstacle assertions for the original footprints.','risk':'Historical test titles could mislead users/reviewers if presented as current department guidance.'},
 {'option':'B','name':'Preserve current named destinations','honors_target':'F1 individual OBJECTID 98, eastern Honors (0181) footprint','cte_target':'F1 individual OBJECTID 164, western CTE (0110) footprint','consequence':'Named routes follow the current department source; H10 fixed expected coordinate must explicitly change after owner approval.','authority':'Current names have source/owner classification support, but replacing historical physical coverage requires a separate owner contract decision.','coverage':'Keep explicit-anchor source, centroid distinction, success, obstacle, and endpoint invariants; add physical-anchor regression coverage for both old footprints.','risk':'Name-only fixture substitution silently changes locations; enlarging the old tolerance would conceal the change.'},
 {'option':'C','name':'Separate physical routing invariants from historical naming','honors_target':'Physical western and eastern cases pinned independently; current named Honors remains OBJECTID 98','cte_target':'Physical eastern and western cases pinned independently; current named CTE remains OBJECTID 164','consequence':'Separate versioned physical graph tests from current naming/identity assertions. Keep an explicit unresolved or approved historical-contract record.','authority':'Owner must still approve named-contract disposition and service approaches; technical separation itself supplies no acceptance waiver.','coverage':'Retain both physical endpoints, all meaningful invariants, and explicit current-name mappings; no skipped historical blocker disguised as a pass.','risk':'More test organization; careless splitting could drop the named contract or count independent coverage as its resolution.'},
 {'option':'D','name':'Formally retire the historical named contract','honors_target':'UNDECIDED pending authoritative retirement and replacement specification','cte_target':'UNDECIDED pending authoritative retirement and replacement specification','consequence':'Consider only with evidence that the named contract no longer applies. No such retirement authority is present.','authority':'Explicit approving owner, supporting evidence, approval date/reference, and separately authorized implementation are mandatory.','coverage':'Retirement alone does not delete tests: retain equivalent both-footprint anchor, route, nonempty obstacle, and endpoint checks plus current named destination coverage.','risk':'Unjustified removal reduces coverage and can manufacture acceptance.'}
]
js('owner-decision-options.json',{'options':options,'chosen_option':'UNDECIDED','technical_recommendation':'C; not an owner decision','historical_coordinate_fidelity':'A most directly retains H10 physical reference','approvals':{f['id']:'UNDECIDED' for f in findings}})
criteria=[
 ['Scientific/source integrity','IDs/source bytes unchanged','IDs/source bytes unchanged','IDs/source bytes unchanged','Retirement must not rewrite source history'],
 ['Historical test intent','Strongest fixed-coordinate continuity','Changes physical scenario intentionally','Preserves physical intent and exposes naming ambiguity','Requires proof of obsolete applicability'],
 ['Current routing behavior','Routes 17→164 and 17→98 succeed','Routes 17→98 and 17→164 succeed','Can retain both route pairs','Replacement routes must be demonstrated'],
 ['Physical destination correctness','Old western/eastern targets','Current named eastern/western targets','Both physical targets explicit','Unknown until replacement approved'],
 ['Owner authority','Approve physical interpretation','Approve migration to named services','Approve separate contracts/dispositions','Authoritative retirement evidence absent'],
 ['Risk of misleading users','Outdated names on retained physical cases','Silent physical switch if approval omitted','Unresolved name status could be hidden','Coverage deletion could imply false assurance'],
 ['Meaningful assertions','Original H10 coordinate retained','New H10 coordinate requires explicit approval','Retain old coordinate plus separate named cases','Equivalent coverage required before retirement'],
 ['Minimal implementation change','Exact-ID fixtures and descriptive titles','Exact-ID fixtures plus approved coordinate','More test factoring/coverage, no production change','Depends on replacement; never delete by default'],
 ['Reproducibility','Pin source and graph hashes','Pin source and graph hashes','Pin both contract versions','Archive retired and replacement versions'],
 ['Auditability','Clear footprint mapping','Record physical change and approval','Strongest separation of facts/authority','Requires traceable approval and coverage map']]
write('OPTIONS-AND-RISKS.md','# Owner-decision alternatives\n\nNo option is selected. The current owner classifications remain binding within their existing scope.\n\n'+''.join(f"## Option {x['option']} — {x['name']}\n\nHonors: {x['honors_target']}. CTE: {x['cte_target']}.\n\n{x['consequence']}\n\nAuthority: {x['authority']}\n\nCoverage: {x['coverage']}\n\nRisk: {x['risk']}\n\n" for x in options)+table(['Criterion','A','B','C','D'],criteria)+'''

**Technical recommendation: Option C, not an owner decision.** It preserves physical-routing evidence while making name/version interpretation explicit. A most directly preserves H10's historical coordinate. Current source names and classification decisions support B as a current-service interpretation, but do not authorize revising the old contract. Route successes cannot distinguish A from B as owner policy. D is unavailable without new authoritative evidence.

Every option still requires an intended desk/common-space approach for H11/H12. F1-083's staff-only desk classification is already resolved and must not be reopened. No option authorizes changes to application routing, GeoJSON, feature identity, registers, analytical artifacts, feature flags, or acceptance status under this investigation. Proposed future work is in [REMEDIATION-SPECIFICATION.md](REMEDIATION-SPECIFICATION.md).
''')

approval_fields=['Chosen interpretation','Authoritative current source ID','Authoritative source-version reference','Intended physical destination','Intended routing anchor or anchor-selection rule','Disposition of historical test','Replacement coverage, if applicable','Supporting owner evidence','Approving authority','Approval date','Approval reference']
worksheet=f'''# Owner-decision worksheet — primary review document

**Review status: READY. Every decision/approval field below is UNDECIDED. Stage 5 acceptance remains INCONCLUSIVE.** This worksheet records an owner choice; it does not grant permission to implement it.

## Start with the physical locations

![Historical and current F1 side by side](review-evidence/figures/owner-side-by-side.png)

The **western larger southern footprint** is today's **Center for Teaching Excellence (0110), individual F1 OBJECTID 164**. Historical tests called that same footprint University Honors (FID 147; combined ID 287).

The **eastern smaller southern footprint** is today's **University Honors (0181), individual F1 OBJECTID 98**. Historical tests called that footprint Center for Teaching Excellence (FID 87; combined ID 227).

The information desk lies north of both destinations. Its seven digitized staff-workspace pieces are individual OBJECTIDs 17–23. The original first matching piece corresponds to 17; all seven currently select the same graph approach. **F1-083 already resolves their restricted staff classification.** The outstanding routing decision is which public/common-space approach is intended for these scenarios; do not reapprove public access or wheelchair accessibility of the desk polygons.

The drawings derive from GeoJSON, not an authoritative architectural plan. Colored footprints alone do not prove a departmental move or door approval. Both routes work against the supplied graph/obstacles; neither result decides which historical contract the owner intends.

## Available interpretations

| Option | Plain-language effect |
| --- | --- |
| A | Keep the historical physical locations: old Honors route to today's western CTE; old CTE route to today's eastern Honors. |
| B | Follow today's department names: Honors to the east; CTE to the west. This changes the original physical destinations. |
| C | Keep physical route checks for both locations and record naming/organizational decisions separately. |
| D | Retire the old named contract only with authoritative proof and equivalent replacement coverage. No retirement approval currently exists. |

Technical recommendation is C, with no owner choice implied. Full comparison: [OPTIONS-AND-RISKS.md](OPTIONS-AND-RISKS.md). Current source reference for review is `{head}`, F1 SHA-256 `{contexts['current']['files']['public/rooms-level-01-WGS.geojson']['sha256']}`. This is a candidate evidence reference, not a populated approval field.

Candidate graph approaches (longitude, latitude): west {west}; east {east}; desk/common-space graph point {desk}. West and east endpoints differ by 4.914817 m. They are computed graph points; approval must identify the intended real service approach or a supported selection rule, not merely endorse a technical node number.

'''
for f in findings:
    worksheet+=f"## {f['id']}\n\n**Original purpose:** {f['intent']}\n\n**Current failure:** `{f['first_failure']}` Routing assertions have not executed.\n\n**Historical location:** {f['historical_location']}\n\n**Current feature at that location:** {f['current_same_footprint']}\n\n**Current feature carrying the department name:** {f['current_same_name']}\n\n**Anchor difference:** {f['difference']}\n\n**Interpretations and evidence:** A follows the authenticated historical geometry and graph approach; B follows current source names and current owner service classifications; C keeps these as separately traceable contracts; D requires additional retirement authority. Exact individual-geometry equality supports A, but does not decide semantic identity. Both current named routes succeed, supporting B's technical feasibility without deciding historical intent.\n\n**Risk of choosing incorrectly:** {f['risk']}\n\n**Exact decision required:** {f['decision']}\n\n"+table(['Owner field','Value'],[[x,'UNDECIDED'] for x in approval_fields])+"\n\nSeparate acceptance disposition: **INCONCLUSIVE**, pending owner decision, separately authorized remediation if needed, and independent reverification.\n\n"
worksheet+='''## Shared dependencies and review process

The Honors destination decision may resolve the interpretation shared by H10/H11. The desk/common-space approach decision may serve H11/H12. Record its reference under each affected test; maintain three separate acceptance dispositions. The CTE decision must identify its physical location even if the owner selects the same general option for both departments.

Review the side-by-side sheet and [five figures](VISUAL-COMPARISON.md), record the location/anchor rule and authoritative source reference, attach owner evidence explaining the intended contract, and complete approval identity/date/reference. If no authoritative basis distinguishes A/B, leave the fields UNDECIDED. Any retirement must state equivalent replacement coverage. After an authorized owner decision, seek separate implementation authorization for the [future specification](REMEDIATION-SPECIFICATION.md). No choice, remediation, or acceptance is performed by this worksheet.
'''
write('OWNER-DECISION-WORKSHEET.md',worksheet)

figure_info=[
 ('figure-1-historical-f1','Figure 1 — Historical F1','May 5 test-era FID 147 Honors is western; FID 87 CTE is eastern. Seven desk polygons and their graph approach appear north of both. Room geometry and centerlines come from the authenticated introduction snapshot.'),
 ('figure-2-current-f1','Figure 2 — Current F1','Current individual OBJECTID 164 CTE is western; 98 Honors is eastern. Desk OBJECTIDs 17–23 are shown with the current graph. Current labels are source facts, not a decision about old tests.'),
 ('figure-3-footprint-overlay','Figure 3 — Historical/current overlay','Solid and dashed boundaries coincide exactly for original individual-floor room and desk geometries. Combined-export 287/227 are near-exact; their tiny numeric differences are quantified in geometry-comparison.json and cannot be resolved visually at floor scale. Geometric correspondence does not establish owner-approved semantic identity.'),
 ('figure-4-anchor-comparison','Figure 4 — Anchor comparison','Crosses are raw encoded line endpoints; circles are graph-resolved anchors. Old Honors resolved = current CTE; old CTE resolved = current Honors. Resolved approaches differ by 4.914817 m; old fixed Honors to current named Honors differs by 6.603033 m. Same-footprint resolved anchors have zero change. No surveyed doorway is available and the no-index probes select centroid fallback, not a geometry-derived point.'),
 ('figure-5-candidate-routes','Figure 5 — Candidate routes','Scenario A preserves old physical destinations; Scenario B follows current names. Both show independently computed routes from desk17’s actual graph start, both destinations/anchors, centerlines and supplied obstacles. P03/P04 support A; P01/P02 support B. Every drawn route succeeds and has no intersection with the supplied obstacle polygons. Neither scenario is approved.'),
 ('owner-side-by-side','Owner side-by-side review sheet','The same western/eastern polygons appear under different department labels. Use this sheet with the worksheet to identify physical locations before choosing technical IDs.')]
visual='''# Visual comparison evidence

All six sheets are **GeoJSON-derived spatial overlays**, not architectural floor plans. Data are actual authenticated F1 polygons/centerlines. Each sheet includes F1, source revision/hash, source filename and FID/OBJECTID namespace, legend or marker key, metre axes/scale, and grid-north orientation. EPSG:32616 is used with displayed offset origin E304230/N4176500. PNG exports are 300 dpi; SVG exports retain scalable geometry. No application UI was changed.

The supplied background polygons show spatial context, not inferred permission to walk through every room. The route figure overlays the independently supplied buffered obstacle layer. Owner-classified polygons are not treated as automatically solid obstacles. No authoritative CTE internal-boundary plan was established; F1-076 records that limitation.

'''
for name,title,caption in figure_info:
    visual+=f"## {title}\n\n{caption}\n\n![{title}](review-evidence/figures/{name}.png)\n\n[High-resolution PNG](review-evidence/figures/{name}.png) · [Scalable SVG](review-evidence/figures/{name}.svg)\n\n"
visual+='''Numeric provenance: [crosswalk](historical-current-crosswalk.json), [geometry](geometry-comparison.json), [anchors](anchor-comparison.json), [probes](routing-probes.json). Generator: [figures.py](review-evidence/figures.py); retained [figure data](review-evidence/figure-data.json) and [figure manifest](review-evidence/figure-manifest.json). Original rendering warnings concern unfilled marker edge colors only and are preserved in figures.log. Measured route separation from obstacle polygons is not surveyed body-width clearance; current Honors minimum separation is approximately 0.456 mm in these data.
'''
write('VISUAL-COMPARISON.md',visual)

write('REMEDIATION-SPECIFICATION.md',f'''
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

Retain H10's literal {fixed} and original tolerance; the resolved western target {west} satisfies it. Retain every H11/H12 assertion listed above. Add a separate current-source identity check confirming that current names are CTE164/Honors98, without relabeling source features. If desired current-name routing coverage is added, it must be recorded separately from the historical physical cases.

## Option B outcome

H10/H11 select current Honors98 in the eastern footprint; H12 selects current CTE164 in the western footprint. Update exact test titles and expected current names. H10's historical coordinate cannot remain the expected current named Honors coordinate: an owner-approved graph anchor or anchor-selection rule must explicitly replace it. Candidate evidence is raw encoded Honors feature138 {(-89.22044027069259,37.71504436739452)}, resolving to {east}; the worksheet must approve which form is the expectation. The 0.00005° tolerance must not increase. All anchor-source, centroid-distinction, route, segment and endpoint assertions remain.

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
''')

print(json.dumps({'reports_written':reports[:8], 'additional_evidence':['owner-decision-options.json','review-evidence/detailed-three-test-findings.json']}))
