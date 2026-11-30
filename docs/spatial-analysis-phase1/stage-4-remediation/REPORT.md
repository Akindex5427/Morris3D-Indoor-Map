# S4-AR-01 remediation

**S4-AR-01 is resolved in the implementation and the recorded validation. A fresh acceptance decision is still required.** The original Stage 4 acceptance report and FAIL verdict remain unchanged. This work does not start Stage 5 or authorize production use.

Branch: `feature/spatial-analysis-phase1`. HEAD: `6e68f42de4ec8f1ec02316af25d6478d68e309b6`. Scope is the supplied S4-AR-01-only authorization, copied verbatim to AUTHORIZATION.md. No commit, merge, push, deployment, production activation or dependency change was performed.

## Root cause and affected flows

The hook originally maintained independent building-wide source checks and selected-floor binding state. A selected-floor checksum failure updated only the latter. The memoized building aggregate, comparison rows and the report object passed to both exporters retained an earlier successful floor proof. Therefore the panel could simultaneously show a checksum failure and an eight-floor COMPLETE/VERIFIED total.

`src/hooks/useSpatialAnalysis.js` now routes both verification paths through `src/spaceAnalytics/sourceVerificationState.js`. Each floor has a monotonically increasing request version. Starting verification replaces its old proof with an explicit pending row. Only the current request may publish a success or failure. Cancellation closes the request and marks a still-pending floor interrupted/unavailable until revalidation. Completed unrelated proofs are retained.

Selected-floor success now authenticates source bytes and geometry fingerprints with the existing `verifyBuildingSource`, then binds the same bytes to the map catalog before publishing a successful building proof. A failure from either check publishes an error into that same store. Background requests that started earlier cannot overwrite a newer selected-floor failure. Retry invalidates all prior request versions and artifact state. Immediate render-time withholding covers the interval before effects start on floor/catalog/retry transitions, so displayed records and exports cannot briefly reuse a superseded selected-floor success.

The existing aggregation model still determines COMPLETE, PARTIAL and UNAVAILABLE. The existing panel and both export serializers consume the same recomputed report and shared comparison states; no exporter-only patch, relabeling workaround, metric algorithm or component refactor was needed. Pending checks keep the existing download controls disabled; failed checks allow explicitly partial exports. With no usable contributions, the existing contract returns null/UNAVAILABLE, never a fabricated zero.

## Demonstrated behavior

| State | Included floors | Building coverage | Result / exports |
|---|---|---:|---|
| Initial authenticated sources | F0-F7 | 35106.92340311711 m² | COMPLETE; both native formats agree |
| F6 revalidation pending | F0-F5, F7 | 30814.653632913716 m² | PARTIAL; old proof excluded immediately; downloads disabled |
| Subsequent F6 checksum mismatch | F0-F5, F7 | 30814.653632913716 m² | PARTIAL; explicit F6 reason; both native formats agree |
| Navigate to F7 after F6 failure | F0-F5, F7 | 30814.653632913716 m² | F6 remains excluded; seven valid measurements preserved |
| Successful fresh F6 verification | F0-F7 | 35106.92340311711 m² | COMPLETE restored only after successful validation |
| Cancel pending F6 and deliver old success | F0-F5, F7 | 30814.653632913716 m² | Old response ignored; interruption reason retained |
| All proofs pending/failed (focused test) | None | null | UNAVAILABLE |

The mandatory independent-audit scenario was executed directly from its original script with only the output directory redirected. Its original flow still loads all eight floors, mutates a later F6 HTTP response by appending whitespace, selects F6 and downloads JSON. Strict added assertions require `stale_complete_result=false`, PARTIAL status, the exact seven included floors and the expected partial value. See `evidence/audit-reproduction/validation.json`, its screenshot and actual JSON download. The original audit script and evidence were not changed.

Seven additional browser scenarios exercise pending state, native CSV and JSON downloads, exclusion persistence, recovery, rapid floor changes, delayed responses and F-All behavior. Each before/invalidated/other-floor/recovered/interrupted export pair contains 558 records; every field was compared across CSV and JSON, including precision, explicit nulls, statuses, source identifiers and provenance. Excluded F6 records are unavailable rather than provisional numeric values; supported C/D quantities remain provisional. The partial total is technically verified for its included floors and explicitly labeled PARTIAL, never COMPLETE.

## Validation and preservation

- Focused tests: **9 passed, 0 failed, 0 skipped**.
- Full suite: **474 total; 456 passed, 18 historical failures, 0 skipped**. All 465 baseline identities retain their statuses; the nine added tests pass. Each of the 18 failing identities, error messages and source failure sites matches the accepted baseline. No new failures or unexpected historical passes.
- Browser: **85 passed, 0 failed, 0 skipped**: 77 existing Stage 3/4 scenarios, seven new remediation scenarios and the mandatory audit reproduction. Existing acceptance-audit voice-discovery waits were reused for the two affected suites; this is qualified regression evidence and does not repair S4-AR-02. Original assertions/scripts remain unchanged.
- Production build: **passed**, `npm run build`, exit 0; built in 21.03s. Existing Vite CJS and large-chunk warnings remain. Production launcher/artifact fetch absent and analysis artifact not copied. Bundle hashes changed after the source fix. The main bundle is 1,538,696 bytes (10,699 fewer than the earlier 1,549,395-byte build); Mapbox remains 1,677,627 bytes and the worker remains 273,741 bytes. No new build warning was observed; exact hashes are in build-validation.json.
- Integrity: **1281 of 1282 preexisting files unchanged**; only `src/hooks/useSpatialAnalysis.js` changed. All **97 original acceptance-review artifacts**, protected geometry, owner registers, Stage 2 engine/artifact, checksums/fingerprints, metric availability and configurations are preserved.
- Stage 2 artifact SHA-256: `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`. Manifest and canonical calculation-version hashes authenticated; all **1,610** feature identities/fingerprints accounted for across eight floors. Original source datasets and owner registers retain their hashes.

`pre-remediation.json` supplies the exact pre-change file and Git hashes. The actual pre-change hook bytes are saved in `evidence/useSpatialAnalysis.before.js`, authenticated against that manifest. `source.diff` is a genuine unified diff of the modified hook plus the new implementation/test/browser files, using empty baselines only for genuinely new files. It does not assume Git HEAD represents the prior uncommitted stage state.

The first focused run had eight passes and one failure in a newly written assertion: it expected even excluded F6 classification records to remain PROVISIONAL. The existing contract correctly marks excluded records UNAVAILABLE. The new test was corrected to require both supported numeric classifications to remain provisional and excluded F6 records to be null/unavailable. Both initial result/log files are retained; no original or historical test assertion was changed.

## Remaining issues and boundary

S4-AR-02 (voice-discovery browser harness race), S4-AR-03 (18 historical automated failures), and S4-AR-04 (spreadsheet import/formula protection boundary) remain unresolved and were not repaired. Routing fallback and disconnected-centerline warnings remain visible in console evidence. Four expected resource/catalog errors occur in the deliberate 503 regression scenario; page exceptions are separately recorded. These known findings retain their prior nonblocking classification; this remediation does not independently grant acceptance or Stage 5 readiness.

The F0 owner-source mismatch is retained; technical verification is not owner approval. Functional/access classifications remain provisional. Gross area, physical obstruction, net usable/walkable area and the historical F0 model remain unavailable. No new scientific assumptions, polygon recalculation, source repair or metric enablement was introduced. Existing engine tests run as part of the required full suite without rewriting the saved analytical artifact.

Verification is triggered by initial activation, floor/catalog changes and retry; it does not continuously poll unselected external sources. Interrupted verification conservatively excludes the affected floor until a new successful check (reselect or retry). The preexisting aggregator may append generic source/version mismatch diagnostics when proof fields are absent; the actual pending/failure/interruption reason remains explicit. No unrelated diagnostic or CSV safety change was made.

No remaining S4-AR-01 implementation blocker was found in the completed validation. The next gate is a fresh acceptance decision under explicit authorization. **Stage 5 has not started. No deployment occurred. Stop here.**
