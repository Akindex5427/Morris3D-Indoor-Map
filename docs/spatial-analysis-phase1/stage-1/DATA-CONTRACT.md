# Owner reconciliation and classification contract

Schema: `morris-floor-area-classification/v1`. Importer: `owner-reconciliation/v1`. Run from the repository root:

```text
node scripts/reconcile-owner-registers.cjs
node scripts/reconcile-owner-registers.cjs --check
npm test -- --run src/spaceAnalytics/classificationSchema.test.js src/spaceAnalytics/ownerReconciliation.test.js
```

Generation is restricted to `feature/spatial-analysis-phase1`. The only tracked writes are the five declared generated artifacts. The wrapper's bundle goes to ignored `.tmp/`. Invalid JSON/schema is quarantined and reported with a failing exit code; unknown owner vocabulary/status is retained for review rather than promoted. Schema validation examines actual field types, required fields, duplicate decisions/IDs, multipart records, per-ID maps and floor provenance; it is not an assumption that every floor shares one flat record shape.

## Evidence and identity

| Field | Meaning |
| --- | --- |
| `sources` | Exact authoritative source and register byte hashes, declared CRS, expected archive checksum if supplied, schema-validation result and original register metadata. |
| `decisions` | One row per owner decision, with original status, normalized evidence/status, original record, source path and JSON pointer. All unknown/granular fields remain in `raw`; absence of a reviewer/date is not filled with invented values. |
| `assertions` | Normalized clauses; F6 parts and F5/F7 per-ID maps produce multiple assertions per decision. Each retains decision identity and JSON provenance. |
| `features` | One row for every current authoritative polygon, including original name, all available source IDs, row index, catalog key, SHA-256 source version and geometry fingerprint. |
| `feature_id` | Floor-scoped catalog key plus full dataset checksum and exact geometry fingerprint. Row suffixes distinguish duplicate export IDs; they are internal provenance, not source IDs. |
| `geometry_fingerprint` | SHA-256 of key-sorted geometry JSON. Includes Polygon/MultiPolygon type, holes, all coordinate dimensions/order and Z. Equivalent geometry with different ring order may have a different fingerprint. No tolerance, repair or rounding is hidden in it. |
| `source_label` | Exact source label retained with `source_derived` status. It is never treated as owner approval or inferred access. |
| `issues` | Unmatched/ambiguous/stale/identifier-only/name-group bindings, partial/historical evidence, subarea limits, conflicts, source limitations, missing supporting evidence and the owner's pending questions. |
| `input_version` / `implementation_sha256` | Reproducible hashes of inputs and importer implementation. No clock-dependent timestamps or performance timings. |

Matching requires floor and dataset identity, source ID and corroborating exact normalized name or supplied exact geometry fingerprint. Name normalization changes case/whitespace only. Semicolon groups with explicit ID annotations are parsed, while room-number suffixes are preserved. Name-only groups, anonymous ID-only references and descriptive labels that differ from the source remain review candidates. A group count alone never proves membership. No automatic fuzzy aliases or same-OBJECTID cross-version joins are used.

`matched` requires corroboration plus a matching archive checksum or supplied reference geometry fingerprint. `matched_unpinned` means the ID and name agree in the current dataset but the owner archive has no checksum; effective dimensions stay `provisional`. A mismatching checksum blocks transfer even if the ID and name agree. None of the actual registers supplies reference geometry fingerprints. The current hashes pin reproducibility from this audit onward; they do not retroactively prove the geometry reviewed by the owner.

Every dimension stores a value, verification status and supporting assertion IDs. Superseded assertion IDs remain traceable. Historical assertions, provisional decisions and invalid/conflicting records are kept in the ledger but cannot populate owner-confirmed current classifications. Conflicting active values yield `unknown` with status `conflicting`, unless a dimension-specific, explicitly documented revision is present. The sole current revision rule records F1-058 replacing F1-011's emergency-only access assumption; it leaves the earlier evidence intact. No general last-record-wins policy exists.

## Independent dimensions

| Dimension | Values / interpretation |
| --- | --- |
| Functional | Study, classroom, laboratory, office, collections, circulation, restroom, elevator, staircase, structure, mechanical, service, food service, exhibition, auditorium, research, wellbeing, other, unknown. |
| Access | Public; scheduled/authorized; staff-restricted; emergency-only; mixed; unknown. Mixed has no implied public/restricted percentage. |
| Physical | Walkable; obstruction; mixed walkable/obstruction; structural component; staircase component; elevator component; unknown. Restriction never implies obstruction. |
| Accessibility | Confirmed wheelchair-accessible; confirmed not wheelchair-accessible; unknown. These are semantic owner claims with independent provenance/status, not independent ADA certification. A step-free entrance alone does not certify a whole interior. |
| Area role | Complete footprint; open/common floor; room or functional zone; nested component; physical fixture; structural component; unknown. A complete-footprint owner interpretation is not geometric validation. |
| Verification | Owner-confirmed, historical interpretation, source-derived, computational, provisional, unresolved, invalid, conflicting. Original register statuses always remain alongside these normalized states. |

`classification_complete` means no dimension has an unknown value; it does not mean verified, additive, measurable or routable. `gross_area_verified` is false for all Stage 1 rows. `geometry_validation_status` is `not_performed_stage_1`. The importer outputs no metric values and makes no `Shape_Area` calculations.

Public destinations are not automatically through-routes. Whole collection polygons do not distinguish shelves from aisles. Staff rooms may contain walkable interiors. Stair component groups include landings and steps, so the importer retains the explicit owner exclusion of stair routes from wheelchair routing in the original `routing_rule` without asserting identical physical accessibility for every component polygon. It does not edit routes.

## Floor-specific interpretation and open issues

| Floor | Preserved interpretation | Remaining limitations |
| --- | --- | --- |
| F0 | 12 reconstructed historical decisions; two separate model rules. F0-P01 is reconfirmed only as a mapped-model uncovered-area convention. | Register checksum `be9de3…` differs from current `a3de5b…`. All historical transfers withheld. Prior audit documents a deleted and reused FID 96. Model-rule applicability, CRS, footprint/union and physical accessibility are unresolved. |
| F1 | Detailed functional, access, accessibility and representation decisions; explicit emergency-only revision; Floor 239 is open/common space. | Not a complete gross footprint. Internal office/reception, cafe customer and stage polygons are not established by parent IDs. Anonymous former-office polygons lack independent identity corroboration. Name-only stair/structure statements remain group candidates. F1-012 has no matching Group Study Space polygon. Eleven candidate holes remain an owner-listed technical question, not a fresh measured finding. |
| F2 | Restricted staff/admin uses, public services/restrooms, scheduled classroom; Floor 1+3 interpreted jointly as a complete footprint. | The two footprint polygons require a union and geometry/PDF validation, never a sum. Most component features lack owner decisions. |
| F3 | Study, service, collections, restricted offices, authorized rooms, routine exit thresholds and an elevator. | Collection decision F3-006 has IDs but no names/reference fingerprints; help desks are unnamed/descriptively labeled. These bindings remain unresolved. No verified gross boundary. |
| F4 | Geospatial resources, offices, studies, conference space, public restrooms, mixed shelf/aisle collections, elevator and routine exits. | Shelf/aisle subdivision and wheelchair clearances are unavailable; no named complete floor polygon. |
| F5 | Public research/study rooms, collections and restroom; emergency-only 170 versus routine exit 172; elevator; 171 is an owner-identified footprint; 100 stair components. | Gross boundary still requires technical validation. Components are not 100 staircases; no shelf/aisle or additive allocation established. |
| F6 | Multipart classroom/study and elevator/exit decisions, public collection access, restrooms; 100 named stair components. | F6-006 is explicitly split into exit 143 emergency-only and 144 routine/public. The 100-component name group is not version-bound. No complete named Floor polygon. |
| F7 | Per-ID testing versus eligible-user support access; public restroom/elevator; exits 70/95 support routine movement despite source names; 48 stair components. | No complete named Floor polygon. Stair connectivity, exit accessibility and geometry remain unvalidated. |

The five supporting filenames requested in the specification are absent from the tracked/local checkout. Existing F0 supersession, inventory-refresh, crosswalk and residual-audit documents are inventoried separately with hashes. The October residual audit and November reconstructed rule are retained as different evidence: the new rule does not approve the old provisional square-metre value or resolve the checksum discrepancy.

The historical F0 provisional `2389.9463041056274 m²` is preserved only inside `sources[].register_metadata.provisional_area_audit`, with its original provisional status and assumed CRS. It is never copied to a current metric, used as a regression target for a new measurement, or reported as newly verified. Supporting audit values are not silently reconciled to that number.

See `RECONCILIATION.md` for current floor counts, `reconciliation-report.json` for per-dimension completeness, and `unresolved-issues.json` plus feature/assertion ledgers for every candidate and limitation. Stage 2 may implement validation and availability-aware results after authorization; it must not convert these provisional bindings into authoritative results without further evidence.
