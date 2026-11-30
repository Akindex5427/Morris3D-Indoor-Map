# Focused Stage 1 readiness review

Review date: 2026-11-08. Branch remains `feature/spatial-analysis-phase1`. This review adds documentation and reproducibility evidence only; it does not begin Stage 2 or change application behavior, GeoJSON, owner registers or production activation.

**Assessment: conditional readiness for Stage 2 implementation and validation, after authorization; insufficient evidence for unrestricted authoritative area reporting. All 18 regression failures reproduce on the original master baseline. Source uncertainty limits particular semantic/area results and does not prevent every calculation.**

## 1. Baseline test comparison

The original master baseline is **`c7d3b5ca17266527eec266a3b4bb122568b2cc9e`**, tagged `v11-05-2026`. The feature branch started at **`6e68f42de4ec8f1ec02316af25d6478d68e309b6`**, whose only changes from master are the eight owner-register additions. Stage 1 introduced new files without modifying existing tracked code, tests or sources.

Master was exported with `git archive` into an ignored temporary directory, without switching/checking out branches. All **967 archived files** were checked against their Git blobs; Windows `core.autocrlf=true` checkout line endings are recorded separately. Source GeoJSON bytes match master exactly. Tests ran in the snapshot's own working directory with its original package script/configuration. Both runs used the same installed Node/dependency versions, recorded in [test-comparison.json](test-comparison.json). This compares the original commit's code/data in a common environment; it does not reconstruct an undocumented historical release-machine environment.

| Run | Test files | Passed tests | Failed tests |
| --- | ---: | ---: | ---: |
| Original master snapshot | 39 | 303 | 18 |
| Current Stage 1 checkout | 41 | 333 | 18 |

All **321 existing test statuses match**, all **18 failure messages match**, and the **30 additional Stage 1 tests pass**. No failure in this comparison was introduced by Stage 1.

| Existing failing file | Failures | Cause and practical implication |
| --- | ---: | --- |
| `src/spaceAnalytics/floorSynchronization.test.js` | 6 | Historical F6 IDs/combined IDs and metadata versions no longer describe the sources already present in master. The F6-only migration also rejects an unrelated F0 source change. Some later assertions never execute. |
| `src/spaceAnalytics/relationships.test.js` | 1 | Current positive-intersection IDs number 791; the historical expected set has 790, with changed F0/F6 identities. Snapshot reconciliation needs review before updating expectations. |
| `src/utils/featureColors.test.js` | 2 | F2 OBJECTID 266 and F6 OBJECTIDs 143/144 retain missing colors after the existing fallback. This is a real baseline display-data/fallback gap. |
| `src/utils/routeAnchors.test.js` | 9 | The test helper requests exact old names absent from the current exports and throws before executing the route assertions. This does not validate those routes or establish a routing-engine defect. |

Every exact test name, baseline/current failure, and individual cause is in [TEST-FAILURES.md](TEST-FAILURES.md) and [test-comparison.json](test-comparison.json). No assertion was changed, skipped or discarded. These existing failures still need repair and regression validation before production approval; they are not a reason to alter routing or geometry during this review.

Reproduce from the repository root with the existing installed dependencies:

```text
python docs/spatial-analysis-phase1/stage-1-review/reproduce.py prepare
python docs/spatial-analysis-phase1/stage-1-review/reproduce.py run-tests
python docs/spatial-analysis-phase1/stage-1-review/reproduce.py report
```

The runner executes `npm test -- --run --silent --reporter=json --outputFile=...` first in the master snapshot, then in the current checkout, saving raw results under `.tmp/stage1-readiness/`. Expected test exit codes are 1 while these baseline failures remain. The initial snapshot location under `node_modules` caused two suite-loading errors; that run was rejected as comparison evidence. The final snapshot is under `.tmp/stage1-readiness/.temp/`, and both final runs have zero suite-loading errors. Sandbox execution required approval because Vitest/esbuild could not load local configuration inside the restricted environment.

## 2. F0 checksum and geometry reconciliation

| Version | SHA-256 | Identification |
| --- | --- | --- |
| Expected by reconstructed register | `be9de3a44bb6e38defad78d02ab5576d4811f026638a613e18cb60d383568c76` | `F0.zip / F0/rooms-basement-WGS.geojson`, reported as 148 features. The same hash occurs in the external `F0_area_audit_summary.json`. The actual archive/GeoJSON bytes were not found. |
| Current source / master | `a3de5bee376bf8cb644bcbef86464f432cdf194ed7b52f6702a55564c193fdc4` | Current `public/rooms-basement-WGS.geojson`, 148 features; byte-identical to the repository's preserved inventory-refresh snapshot and master. |
| Available preceding corrected source | `9be596896c68c09320b932f48dfd42c8880892547847967f1bca268f7b4e9011` | Preserved 149-feature snapshot. This is a different hash/version from the expected `be9de3…` archive. |
| Available Stage 2A historical source | `20b36e5d76af03730889b4fbc6f2d4b779aca17258ebdabd0dee8ce1dca11085` | Preserved older 148-feature baseline. Equal feature count does not mean equal geometry/membership. |

Additional evidence was found in **`C:/Users/ChristDNA/Downloads/Floor Verification files/`**. Four specifically requested F0 supporting files are there, although absent from the repository: the area summary, area reconciliation report, structural/walkability report and verification rulebook. `F0_reconstruction_evidence_report.md` was not found. The external owner-register copy is byte-identical to the repository copy. These findings refine Stage 1's checkout-only evidence inventory; they do not modify the original register.

A read-only comparison of complete geometry fingerprints, independently of IDs/names, establishes:

- **148/148** current features have unique, exact full-geometry matches in the available 149-feature predecessor; retained secondary `FID_` values agree. **52 FIDs changed**.
- The removed predecessor is **FID 96 / FID_ 105**. **Current FID 96 / FID_ 106** comes from predecessor FID 97. A same-number FID join would bind the wrong historical object.
- **146/148** current features also have unique exact geometry matches in the older Stage 2A snapshot. The two later room additions are not thereby linked to an original owner-approved polygon.
- The historical current-source reconciliation records **42 owner-meaning matches**, **104 pending identity/group memberships**, **one elevator representation question** and **one unresolved exit interpretation**. Those historical meanings remain useful evidence. The Stage 1 count of zero version-verified bindings for the *new reconstructed register* must not be interpreted as erasing these earlier geometry-backed records.

The external F0 feature inventory agrees with current IDs and compared stored attributes except **FID 130: `oversized journal a - e` in that inventory versus `oversized journal a - f` currently**. It contains no coordinates/reference geometry fingerprints. Reversing that one name in memory and testing common JSON serialization variants did not reproduce the expected hash. This does not determine whether coordinates differ; it establishes that the available evidence cannot justify dismissing the discrepancy as a simple known formatting change.

**Reconciliation conclusion:** current geometry can be reliably connected to the available repository snapshots and the scope of their existing evidence. It cannot yet be certified identical to the unlocated `be9de3…` source. The 12 reconstructed decisions cannot be blanket-approved. In particular:

- R001's floor candidate has strong independent geometry lineage (current FID 121, predecessor 122, Stage 2A 123), while measurement/architectural validation is still separate.
- R002/R003 and R005 have support for generic structural identities, but their specific Dewey-wall/vertical interpretations need applicability review.
- R004's door interpretation requires explicit reconciliation with the different historical/current FID 96 identities and earlier structural interpretation.
- R006–R008's numbered stair memberships remain unresolved; unchanged component geometry does not prove an owner-numbered group.
- R009 preserves elevator identity/use but not shaft-versus-car representation; R010's exit footprint interpretation remains open. R011/R012 retain room-use testimony while precise owner-to-current-polygon binding remains pending in the historical audit.
- F0-P01 remains a reconfirmed, conditional **mapped-model** convention. The historical `2,389.946 m²` result is not approved for the current source by this review. Its source/version applicability and future footprint/union validation must be documented; it establishes no physical or wheelchair accessibility.

The source search covered reachable Git history, current/preserved snapshots, relevant Downloads files/backups and Codex attachments. The expected source was not recovered in those locations. [source-review.json](source-review.json) records the reachable historical blob hashes, exact geometry crosswalk, inventory discrepancies and supporting-document hashes.

## 3. F1–F7 associations without source checksums

The external copies of all seven registers match the repository copies (F1's latest copy is `F1_owner_verification_register (2).json`). F1–F6 companion CSV inventories contain **355/243/288/199/149/138 rows**, respectively. All source IDs, names and other available stored attributes tested agree with the current files. No F7 companion feature inventory was found. The inventories corroborate source selection but contain neither full coordinates nor reference geometry fingerprints. Matching calculated areas was not used as identity evidence, and no new area calculations were performed.

| Floor | Current features with provisional bindings to confirmed whole-feature decisions | Association finding |
| --- | ---: | --- |
| F1 | 348 / 355 | Most explicit ID/name sets match. Seven unnamed former-office polygons are only ID-linked. Name-only stair/structure groups can be cross-reviewed against explicit earlier ID lists. F1-012 has no polygon. Parent-office, cafe customer and other subarea statements do not identify separate boundaries. F1-083's shortened desk name can be reviewed against F1-003's same IDs/full name rather than treated as a newly missing desk. |
| F2 | 12 / 243 | All nine decisions' explicit target sets match. Floor 1+3 semantics are supported, but complete-footprint geometry/overlap validation remains pending. Unmentioned components retain unknown classifications. |
| F3 | 18 / 288 | Explicit named targets match. F3-006's 12 collection IDs have no source names in the register; F3-011/012 refer to unnamed/descriptively named help desks. The companion inventory corroborates current records, while review-version geometry and desk subarea scope remain unresolved. |
| F4 | 30 / 199 | Explicit target sets match. Old Help Desk 7 evidence calls it a physical counter; F4-002 says not to treat the whole polygon as an obstruction. Resolve representation/scope before physical-obstruction allocation. |
| F5 | 120 / 149 | Explicit per-ID exits, footprint and 100 stair-component targets match. These are components, not 100 staircases; footprint validity and shelf/aisle subdivision remain separate. |
| F6 | 19 / 138 | Explicit parts/targets match, including exit 143 emergency-only versus 144 routine/public. F6-007's named group has 100 current candidates but lacks an archive-bound membership/fingerprint manifest. |
| F7 | 60 / 90 | Explicit per-ID targets match, including routine-use exits despite their source names and 48 stair components. Historical archive geometry is not independently available. |

The **607 candidates** are current-source, auditable associations, not 607 geometrically/architecturally approved areas. Their exact catalog keys and unresolved decision IDs are in [source-review.json](source-review.json); the Stage 1 assertion ledger preserves the detailed owner statements and matches. None of F1–F7 is yet cryptographically connected to its owner's reviewed archive. Existing repository hashes reliably version the current geometry and some earlier repository audits, but cannot retrospectively prove which archive the owner reviewed.

**Recommended evidence:** retrieve the actual F1–F7 review archives and hash/compare them, or obtain a documented owner adoption of a manifest containing the current source hashes and scoped decision-to-feature links. Merely inserting today's hashes into the old registers would conceal the missing historical link. Whole-source or explicit named-group adoption can avoid repeating every room question; it still cannot invent undigitized subarea boundaries.

## 4. What blocks which calculations

**No issue found demonstrates that all calculations must stop.** Counts, provenance, source comparisons and synthetic engine tests are already possible. Current-source measured areas need a validated coordinate interpretation, area method and usable topology. Those are Stage 2's technical tasks. They do not require every room's access classification to be settled first.

The lack of a `crs` member alone is not a GeoJSON defect: RFC 7946 defines WGS84 geographic coordinates and removes alternative CRS support. These legacy exports still need their actual coordinate/source assumptions checked; the standard does not prove their survey accuracy or historical export settings. [RFC 7946, section 4](https://www.rfc-editor.org/rfc/rfc7946#section-4)

| Scope | Blocker / gate | Metrics affected; what remains possible |
| --- | --- | --- |
| All reported measured areas | Validate source coordinate interpretation, method/units, numerical fixtures and topology; preserve unrepairable geometries as excluded/unavailable. | Gate for defensible m² results. Does not block counts, identity work or implementation of validation. Missing a `crs` property alone is insufficient to impose a universal block. |
| Owner-authoritative classification areas | Reviewed-source identity/adoption missing; F0's cited source differs, F1–F7 are unpinned. | Blocks promotion of classification-dependent C/D/E/F results to owner-authoritative status. Clearly labeled provisional or unknown categories and source-only coverage remain possible after technical validation. |
| Gross floor area A and gross-denominator percentages | F0 has strong historical footprint evidence but current measurement/applicability remains pending; F2/F5 have owner-identified candidate boundaries awaiting validation. F1 is open/common floor; F3/F4/F6/F7 lack established complete boundaries. | Verified gross unavailable until each floor's boundary passes. Mapped polygon coverage B can use an explicitly defined polygon set without claiming it is gross area. |
| Additive functional/access areas C/D | Nested components, overlap allocation, mixed-use/access polygons and incomplete classification. | Withhold unsupported splits/additive totals. Report validated non-additive category coverage or partial classified subsets with unknowns and overlap warnings. |
| Obstruction E and net usable/walkable F | Shelving/aisle footprints, room fixtures, service-counter/staff subareas and allocation precedence not sufficiently represented/verified; F4 desk scope unresolved. | Blocks affected feature/category net or obstruction values. It does not block other independently supported obstruction geometries. Restricted/public labels supply no physical occupancy fraction. |
| F0 mapped-model uncovered area | Rebind the scoped F0-P01 rule to an established current source/footprint and validate its union inputs. | Blocks reuse of the historical uncovered number. Future model-specific difference must remain separate from physical/accessibility or room-interior walkability. |
| Building totals and comparisons | Required floor metrics unavailable or definitions noncomparable. | Complete building totals unavailable. Comparable partial totals may identify included floors and exclusions. |
| Production regression acceptance | 18 baseline failures, including unexecuted route assertions and real color gaps. | Blocks a clean regression sign-off, not offline area-engine development. Repair in a separate scoped task while retaining routing/topology assertions and historical source fixtures. |

## Recommendation and stopping point

Authorize Stage 2 only with these gates explicit: first validate coordinate/method/topology contracts and current-source mapped coverage; carry missing gross/classification/net results as unavailable or provisional; adopt source manifests and reconcile specific meanings before promoting owner-authoritative metrics. Recover the missing F0 archive or approve a scoped current-version rebind, preserve the existing 42 historical owner-meaning matches, and resolve the FID 96/numbered-stair/desk-scope questions where their metrics depend on them.

Treat the baseline failures as a separate repair list: pin historical geometry fixtures or explicitly test migrations between versions; update room lookup fixtures while still executing the route assertions; address exit-color fallback deliberately. Do not suppress failures by deleting assertions, replacing expected intersection counts blindly or modifying source geometry.

Review artifacts added: `reproduce.py`, `baseline-manifest.json`, `test-comparison.json`, `TEST-FAILURES.md`, `source-review.json`, and this `READINESS.md`, all under `docs/spatial-analysis-phase1/stage-1-review/`. Original Stage 1 artifacts remain intact. Stage 2 has not started. Stop for owner review.

Final integrity check: all **173 protected-file SHA-256 values** still match the Stage 1 manifest; all eight source GeoJSON files remain byte-identical to master; tracked changes from HEAD remain empty; `production_activation` remains `false`. Both raw test-result hashes match the saved comparison evidence.
