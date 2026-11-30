# STAGE 4 REMEDIATION AUTHORIZATION — Runtime Source Verification and Building-Wide Result Integrity

## Morris3D-IndoorMap — Spatial Analysis Phase 1

I have reviewed the Stage 4 independent acceptance report and Stage 5 readiness assessment.

The independent review returned:

- Stage 4 acceptance: FAIL
- Stage 5 readiness: NOT READY
- Blocking finding: S4-AR-01 (HIGH)

I authorize **remediation of S4-AR-01 ONLY**, subject to the following restrictions.

This authorization does not permit Stage 5 implementation, deployment, unrelated refactoring, or modification of protected analytical evidence.

## 1. Required investigation

Inspect:

- `docs/spatial-analysis-phase1/stage-4-acceptance-review/ACCEPTANCE-REPORT.md`
- `docs/spatial-analysis-phase1/stage-4-acceptance-review/STAGE-5-READINESS.md`
- `docs/spatial-analysis-phase1/stage-4-acceptance-review/review-evidence/stale-source-result.json`
- `docs/spatial-analysis-phase1/stage-4-acceptance-review/review-evidence/stale-source.cjs`
- `src/hooks/useSpatialAnalysis.js`
- `src/components/BuildingAnalysisPanel.jsx`
- `src/spaceAnalytics/buildingAnalysis.js`
- `src/spaceAnalytics/buildingSource.js`

Determine why a subsequently failed selected-floor source verification does not invalidate the previously cached building-wide verification state.

Identify all affected data flows, including dashboard presentation and CSV/JSON exports.

## 2. Mandatory correction

Implement a narrowly scoped fix ensuring that:

1. A known current-source checksum mismatch invalidates the affected building-wide floor contribution.
2. Pending, failed, and unavailable verification states cannot silently retain an earlier successful proof as currently valid.
3. Building-wide results are recomputed or withheld according to explicit verification-state rules.
4. Invalid floor contributions cannot remain in a result labeled COMPLETE and VERIFIED.
5. Partial results correctly identify included and excluded floors and exclusion reasons.
6. CSV and JSON exports use the same current verification state as the displayed building analysis.
7. Restoring COMPLETE status requires successful revalidation of the affected source.
8. Asynchronous verification responses cannot restore stale or superseded evidence.
9. Other successfully verified floors retain their valid measurements.
10. Source-version and provenance restrictions remain enforced.

Do not merely hide the warning, change labels without correcting underlying state, or patch the export independently of the aggregation model.

The correction must address the underlying state-consistency defect.

## 3. Required regression tests

Add focused tests for:

- Initial successful F0–F7 verification.
- Subsequent F6 checksum mismatch.
- Partial aggregate of approximately 30,814.65 m² when F6 is excluded, where supported by the existing aggregation contract.
- Explicit unavailable state if the result must instead be withheld.
- Accurate included/excluded floor reporting.
- CSV and JSON exports after invalidation.
- Recovery after successful source revalidation.
- Pending and failed verification transitions.
- Rapid floor changes and stale asynchronous responses.
- Preservation of existing dashboard, routing, and floor-selection behavior.

Use the independent audit's late-source-invalidation scenario as a mandatory regression test.

Do not weaken the original assertion.

## 4. Protected scientific evidence

Do not modify:

- Original F0–F7 GeoJSON.
- Stage 1 owner-verification registers.
- Stage 2 analytical artifact or calculation engine.
- Existing source checksums or geometry fingerprints.
- The approved metric availability matrix.

Preserve:

- Technically verified mapped polygon coverage.
- Provisional functional/access classifications.
- Unavailable gross, obstruction, and net usable/walkable metrics.
- Historical F0 owner-source mismatch.
- All 1,610 source-feature identities.

Do not introduce new analytical assumptions.

## 5. Regression and preservation safeguards

Remain on `feature/spatial-analysis-phase1`.

Preserve the existing Stage 3 and Stage 4 dashboard capabilities.

Do not modify the existing routing engine, Netlify configuration, production feature flags, or deployment configuration.

The current automated baseline is:

- 447 passed.
- 18 historical failures.
- 0 skipped.

Do not suppress or rewrite the historical failures.

Do not repair S4-AR-02, S4-AR-03, or S4-AR-04 under this authorization. Record their status without expanding the implementation scope.

## 6. Mandatory validation

After implementing the correction:

1. Run focused tests for source invalidation and recovery.
2. Reproduce the independent audit's S4-AR-01 browser scenario.
3. Verify that the dashboard and both export formats reflect the same invalidation.
4. Verify that successful revalidation restores correct complete results.
5. Run the full automated test suite.
6. Run relevant Stage 3 and Stage 4 browser regressions.
7. Run the production build.
8. Compare results against the established baseline.
9. Verify protected source and analytical evidence remain unchanged.

Do not report success solely because the original 35,106.92 m² value remains arithmetically correct.

## 7. Deliverables

Create:

`docs/spatial-analysis-phase1/stage-4-remediation/`

Provide:

- `REPORT.md` — root cause, correction, and verification results.
- `FILES.md` — exact created and modified file paths.
- `TEST-RESULTS.md` — focused and full regression comparison.
- Machine-readable focused test results.
- Browser evidence reproducing invalidation and recovery.
- CSV and JSON samples before and after invalidation.
- Production build results.
- Source-integrity verification.
- Unresolved issues and limitations.

Do not modify the original Stage 4 acceptance report or retrospectively change its FAIL verdict.

The remediation requires a fresh acceptance decision.

## 8. Completion boundary

When remediation and validation are complete:

**STOP.**

Report whether S4-AR-01 is resolved, provide all evidence, and identify any remaining blockers.

Do not begin Stage 5.

Do not merge, commit, push, or deploy.

Do not activate production spatial analysis.

Await my explicit authorization for the next stage.