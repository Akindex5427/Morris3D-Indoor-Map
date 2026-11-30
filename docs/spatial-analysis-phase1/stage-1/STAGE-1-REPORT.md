# Stage 1 review report

**Stage completed:** 1 — Repository Audit and Owner-Data Reconciliation. Implementation and Stage 1 validation are complete, with existing regression failures and data issues documented below. Stages 2–5 have not started.

**Branch and deployment protection:** Confirmed `feature/spatial-analysis-phase1` before modifying files; the initial working tree was clean. All work remains on that branch. No branch switching, commits, merges, pushes, hosting registration or deployment actions were performed. Netlify configuration was not changed. `data/space-analytics/current.json` still has `production_activation: false`.

**Files created:** Exact repository-relative paths:

```text
src/spaceAnalytics/classificationSchema.js
src/spaceAnalytics/classificationSchema.test.js
src/spaceAnalytics/ownerClassificationRules.js
src/spaceAnalytics/ownerReconciliation.js
src/spaceAnalytics/ownerReconciliation.test.js
scripts/reconcile-owner-registers.cjs
scripts/reconcileOwnerRegisters.mjs
data/space-analytics/phase1/owner-reconciliation.json
docs/spatial-analysis-phase1/stage-1/ARCHITECTURE.md
docs/spatial-analysis-phase1/stage-1/DATA-CONTRACT.md
docs/spatial-analysis-phase1/stage-1/RECONCILIATION.md
docs/spatial-analysis-phase1/stage-1/reconciliation-report.json
docs/spatial-analysis-phase1/stage-1/unresolved-issues.json
docs/spatial-analysis-phase1/stage-1/protected-inputs.json
docs/spatial-analysis-phase1/stage-1/validation.json
docs/spatial-analysis-phase1/stage-1/STAGE-1-REPORT.md
```

**Files modified:** No pre-existing tracked files. The build refreshed ignored `dist/` output, and offline tooling/test reports were written under ignored `.tmp/`. The 16 files above are additions; original owner registers, source GeoJSON, routing, runtime UI, metadata and configuration remain unchanged.

**Implementation completed:**

- Inspected actual application state, catalog loading, feature identity, selection, camera, rendering, responsive sidebar, routing and Floor Above and Below Analysis. See [architecture assessment](ARCHITECTURE.md).
- Implemented a deterministic importer for all eight actual register schemas. It preserves 152 original decisions, normalizes them into 160 separately traceable assertions, and inventories all 1,610 current source features. F0's two model rules are retained separately from decision counts.
- Defined independent functional, access, physical, accessibility and area-role dimensions with per-dimension verification/provenance. Source labels, historical interpretations, provisional decisions, unresolved evidence and computational identity findings remain distinct.
- Added floor/source/version-aware identities, exact geometry fingerprints, original IDs/names, catalog bridges, owner decision paths and raw evidence. Schema failures are quarantined; ambiguous, stale, unmatched and unsupported bindings are reported without automatic approval.
- Produced machine-readable reconciliation, per-floor status/count summaries, protected input hashes and 240 issue records. Counts are not areas. There is no new area engine, dashboard, routing interpretation, production activation or measured result in this stage.

**Validation:**

| Command / check | Executed result |
| --- | --- |
| `git branch --show-current`, `git status --short --branch` | Required branch; clean tree before edits. |
| `node scripts/reconcile-owner-registers.cjs` | Exit 0; all eight JSON schemas valid; complete deterministic ledger generated. |
| `node scripts/reconcile-owner-registers.cjs --check` | Exit 0; all five generated artifacts reproduce byte-for-byte. |
| `npm test -- --run src/spaceAnalytics/classificationSchema.test.js src/spaceAnalytics/ownerReconciliation.test.js` | 30 passed, 0 failed, two files. |
| `npm test -- --run` | 333 passed, 18 failed; 37 test files passed, four failed. |
| `npm test -- --run --silent --reporter=json --outputFile=.tmp/phase1-tests.json` | Repeated to capture precise failures; same 333/18 outcome. The durable summary is [validation.json](validation.json). |
| `npm run build` | Exit 0; 1,030 modules transformed. Vite reports CJS API deprecation and bundles above 500 kB. |
| `git diff --exit-code HEAD`, `git diff --check` | Exit 0; no changes to existing tracked files. |
| SHA-256 comparison of `protected-inputs.json` | All 173 protected input files unchanged. |

Initial sandbox runs of the importer/tests could not start because esbuild was denied access while resolving parent directories. Approved escalated runs produced the results above. No test result was inferred from the build.

**Data limitations:**

- F0's reconstructed register cites source checksum `be9de3a44bb6e38defad78d02ab5576d4811f026638a613e18cb60d383568c76`; current GeoJSON is `a3de5bee376bf8cb644bcbef86464f432cdf194ed7b52f6702a55564c193fdc4`. All 12 historical decision bindings are withheld. The older audit records a deleted/reused FID 96, demonstrating why a same-ID/name match is insufficient.
- F1–F7 lack archive checksums and all registers lack reference geometry fingerprints. Across floors, 607 distinct features have provisional ID-plus-name bindings to confirmed whole-feature decisions; zero have version-verified owner bindings under this new contract. This does not discard historical evidence or imply the owner never confirmed their functions.
- Every current floor file lacks an explicit CRS member. No new topology, source-CRS, architectural-boundary or area validation was performed. Zero reported geometry mismatches means comparison evidence is absent, not that geometry is verified.
- F1-012 has no matching polygon. Name-only groups, anonymous ID-only features, descriptive label mismatches and undigitized subareas remain explicit review records. No contradictory statement is silently promoted or resolved.
- F0-P01 is retained as owner-reconfirmed only for a conditional mapped-model convention. Its provisional historical area is preserved inside original register metadata, not emitted as a current metric. Physical/wheelchair accessibility and route connectivity remain unverified by that rule.
- F1 Floor is open/common area, while F2's combined floor polygons and F5's Floor are semantic footprint candidates pending technical checks. F3/F4/F6/F7 lack verified complete floor boundaries. Shelf/aisle and mixed-access internal geometry remain insufficient for separate net or access-area measurements.
- The five specifically named F0 supporting files are absent. Available earlier repository audits are hashed and recorded as historical support. The original verification registers were not edited to resolve these discrepancies.

The [data contract](DATA-CONTRACT.md) documents each floor's rules and limitations; [reconciliation results](RECONCILIATION.md) provide counts and definitions; [unresolved issues](unresolved-issues.json) and the full ledger retain the detailed evidence.

**Regression status:** The full suite is not green. Existing failing files are unchanged from the starting commit, as are their application and data inputs:

| File | Failing tests | Observed problem |
| --- | ---: | --- |
| `src/spaceAnalytics/floorSynchronization.test.js` | 6 | Historical F6 IDs, combined-export row IDs, display links and migration/source expectations differ from current data. |
| `src/spaceAnalytics/relationships.test.js` | 1 | Historical positive-intersection set differs from current source results (791 versus 790 entries). |
| `src/utils/featureColors.test.js` | 2 | F6 and F2 still contain two/one features without recovered display colors under the tested fallback. |
| `src/utils/routeAnchors.test.js` | 9 | Tests look up names absent from current sources, including University honors, information desk, siu press, circulation desk and study group 0580b. |

The unchanged multi-floor routing orchestration (7 tests), direction generation (7), room catalog (17), building camera (15), correspondence geometry (15), correspondence panel (5), overlap layers (6) and correspondence worker (1) suites pass. These are automated regression checks, not proof of every live user interaction. Browser map loading, pointer/touch behavior, visual rendering and live search/routing were not manually exercised in this offline stage. No source fixtures, expected geometry or routing logic were altered to make failing historical tests pass.

**Next stage:** Proposed only — Stage 2 geometry validation, CRS/method verification, availability-aware area metrics and non-overlapping allocation. Resolve or explicitly accommodate missing source/version/geometry evidence, preserve unknown results as unavailable, and review the baseline regression failures before later production integration. Do not implement Stage 2 until the owner explicitly authorizes it.

Stage 1 stops here for review.
