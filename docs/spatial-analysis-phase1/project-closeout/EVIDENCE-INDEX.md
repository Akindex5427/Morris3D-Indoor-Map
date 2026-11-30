# Spatial Analysis Phase 1 Evidence Index

This index points to existing repository evidence; it does not duplicate it. Stage reports are contemporaneous records and may describe work that had not begun at the time they were written. For final status, use the later stage acceptance record and the Stage 5 final independent acceptance record. The earlier Stage 4 FAIL/readiness review is preserved in the history; the later Stage 4 remediation acceptance records PASS. The current Stage 5 final independent acceptance is the authoritative development-scope acceptance.

## Stage 1 - Repository audit and owner-data reconciliation

- `docs/spatial-analysis-phase1/stage-1/STAGE-1-REPORT.md` - Stage 1 scope, reconciliation outcomes, validation snapshot, and retained source limitations.
- `docs/spatial-analysis-phase1/stage-1/ARCHITECTURE.md` - Existing application and spatial-data architecture reviewed for the phase.
- `docs/spatial-analysis-phase1/stage-1/DATA-CONTRACT.md` - Identity, classification, provenance, and evidence contracts for reconciled owner data.
- `docs/spatial-analysis-phase1/stage-1/RECONCILIATION.md` - Reconciliation methodology and findings.
- `docs/spatial-analysis-phase1/stage-1/reconciliation-report.json` - Machine-readable reconciliation counts and records.
- `docs/spatial-analysis-phase1/stage-1/protected-inputs.json` - Protected source/input inventory and hashes as recorded by Stage 1.
- `docs/spatial-analysis-phase1/stage-1/validation.json` - Stage 1 focused/full test and input-preservation record.
- `docs/spatial-analysis-phase1/stage-1/unresolved-issues.json` - Issues and source/owner evidence limitations retained from the stage.
- `docs/spatial-analysis-phase1/stage-1-review/READINESS.md` - Independent review of Stage 1 evidence readiness and source version questions.
- `docs/spatial-analysis-phase1/stage-1-review/source-review.json` - Machine-readable source lineage and geometry comparison record.
- `docs/spatial-analysis-phase1/stage-1-review/test-comparison.json` - Stage 1 baseline and current test identity comparison.
- `data/space-analytics/phase1/owner-reconciliation.json` - Version-aware owner/source reconciliation artifact consumed by later stages.

## Stage 2 - Spatial geometry and area analysis

- `docs/spatial-analysis-phase1/stage-2/STAGE-2-REPORT.md` - Engine scope, documented measurements, metric availability, and validation summary.
- `docs/spatial-analysis-phase1/stage-2/MEASUREMENT-CONTRACT.md` - Coordinate interpretation, EPSG:32616 measurement method, numerical rules, and geometry evidence gates.
- `docs/spatial-analysis-phase1/stage-2/METRIC-AVAILABILITY.md` - Floor-by-floor metric states and reasons for unavailable or provisional measures.
- `docs/spatial-analysis-phase1/stage-2/geometry-validation.json` - Source geometry and per-floor validation evidence.
- `docs/spatial-analysis-phase1/stage-2/metric-availability.json` - Machine-readable metric states and values.
- `docs/spatial-analysis-phase1/stage-2/source-provenance.json` - Source, register, implementation, and calculation-version provenance.
- `docs/spatial-analysis-phase1/stage-2/validation.json` - Stage 2 focused, full-regression, and artifact validation record.
- `docs/spatial-analysis-phase1/stage-2/unresolved-issues.json` - Open source, completeness, and authority limitations.
- `data/space-analytics/phase1/area-analysis.json` - Accepted Stage 2 analytical artifact for all eight floor sources and 1,610 feature identities.

## Stage 3 - Integrated dashboard

- `docs/spatial-analysis-phase1/stage-3/STAGE-3-REPORT.md` - Dashboard behavior, data gates, map integration, production boundary, and test evidence.
- `docs/spatial-analysis-phase1/stage-3/FILES.json` - Stage 3 implementation/evidence inventory.
- `docs/spatial-analysis-phase1/stage-3/validation.json` - Focused/full regression, build, and protected-source comparison record.
- `docs/spatial-analysis-phase1/stage-3/browser-validation.json` - Existing dashboard browser scenario results.
- `docs/spatial-analysis-phase1/stage-3/integration-validation.json` - Map, search, selection, and navigation integration results.
- `docs/spatial-analysis-phase1/stage-3/build-validation.json` - Production build and production activation boundary evidence.
- `docs/spatial-analysis-phase1/stage-3-remediation/REPORT.md` - Stage 3 implementation remediation summary and audited requirements.
- `docs/spatial-analysis-phase1/stage-3-remediation/TEST-RESULTS.md` - Stage 3 remediation test and regression summary.
- `docs/spatial-analysis-phase1/stage-3-remediation/remediation-browser.json` - Added dashboard/browser cases, responsive, and interaction results.
- `docs/spatial-analysis-phase1/stage-3-remediation/remediation-integration.json` - Thematic layer and application integration scenarios.
- `docs/spatial-analysis-phase1/stage-3-audit/AUDIT.md` - Earlier Stage 3 completion audit and findings history.

## Stage 4 - Building-wide analysis, comparison, and reporting

- `docs/spatial-analysis-phase1/stage-4/MASTER-SPECIFICATION.md` - Stage 4 requirements and design scope.
- `docs/spatial-analysis-phase1/stage-4/ARCHITECTURE.md` - Building analysis and application integration design.
- `docs/spatial-analysis-phase1/stage-4/ANALYTICAL-RESULTS.md` - Building-wide coverage, comparison semantics, availability states, and exports.
- `docs/spatial-analysis-phase1/stage-4/EXPORT-SCHEMA.md` - CSV/JSON field and provenance contract.
- `docs/spatial-analysis-phase1/stage-4/baseline-verification.json` - Stage 4 source/artifact baseline verification record.
- `docs/spatial-analysis-phase1/stage-4/browser-validation.json` - Stage 4 browser validation snapshot.
- `docs/spatial-analysis-phase1/stage-4/focused-tests.json` - Stage 4 focused test result.
- `docs/spatial-analysis-phase1/stage-4/full-tests.json` - Stage 4 full-suite snapshot.
- `docs/spatial-analysis-phase1/stage-4/integrity-and-regression.json` - Stage 4 integrity and regression comparison.
- `docs/spatial-analysis-phase1/stage-4-acceptance-review/ACCEPTANCE-REPORT.md` - Earlier independent review; records the pre-remediation S4-AR-01 failure and Stage 5 not-ready decision.
- `docs/spatial-analysis-phase1/stage-4-acceptance-review/REQUIREMENTS-MATRIX.md` - Earlier Stage 4 acceptance criteria and dispositions.
- `docs/spatial-analysis-phase1/stage-4-acceptance-review/REGRESSION-COMPARISON.md` - Earlier Stage 4 test/baseline comparison.
- `docs/spatial-analysis-phase1/stage-4-remediation/REPORT.md` - S4-AR-01 remediation behavior and implementation evidence.
- `docs/spatial-analysis-phase1/stage-4-remediation/TEST-RESULTS.md` - Remediation focused/full test and browser record.
- `docs/spatial-analysis-phase1/stage-4-remediation/source.diff` - Recorded remediation source change.
- `docs/spatial-analysis-phase1/stage-4-remediation-acceptance/ACCEPTANCE-REPORT.md` - Later independent Stage 4 remediation acceptance; PASS within its documented scope.
- `docs/spatial-analysis-phase1/stage-4-remediation-acceptance/REGRESSION-COMPARISON.md` - Final Stage 4 remediation regression comparison.
- `docs/spatial-analysis-phase1/stage-4-remediation-acceptance/export-comparison.json` - Native export comparison and partial-state evidence.

## Stage 5 - Integration QA and implementation/remediation record

- `docs/spatial-analysis-phase1/stage-5/REPORT.md` - Stage 5 implementation QA, 5A-5E work packages, test/browser/build record, and documented limitations.
- `docs/spatial-analysis-phase1/stage-5/REQUIREMENTS-MATRIX.md` - Original Stage 5 implementation acceptance requirements.
- `docs/spatial-analysis-phase1/stage-5/INDEPENDENT-ACCEPTANCE-READINESS.md` - Readiness record preceding the final independent acceptance.
- `docs/spatial-analysis-phase1/stage-5/REGRESSION-TRIAGE.md` - Individual historical failure dispositions and reasons they were accepted for the bounded development scope.
- `docs/spatial-analysis-phase1/stage-5/TEST-RESULTS.md` - Stage 5 test and browser totals and suite notes.
- `docs/spatial-analysis-phase1/stage-5/SCIENTIFIC-INTEGRITY.md` - Artifact, source/register, identity, calculation-version, and mapped coverage record.
- `docs/spatial-analysis-phase1/stage-5/source-integrity.json` - Stage 5 source inventory and integrity record.
- `docs/spatial-analysis-phase1/stage-5/s4-ar-01-regression.json` - S4-AR-01 complete/partial/unavailable regression evidence.
- `docs/spatial-analysis-phase1/stage-5/final-tests.json` - Stage 5 final implementation test snapshot before Option C.
- `docs/spatial-analysis-phase1/stage-5/focused-tests.json` - Stage 5 focused test snapshot.
- `docs/spatial-analysis-phase1/stage-5/browser-results.json` - Stage 5 browser and route evidence.
- `docs/spatial-analysis-phase1/stage-5/export-validation.json` - Stage 5 serializer/export validation record.
- `docs/spatial-analysis-phase1/stage-5/UNRESOLVED-ISSUES.md` - Limitations and issues retained in the Stage 5 implementation record.

## Final independent acceptance

- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/ACCEPTANCE-REPORT.md` - Authoritative final Stage 5 development-scope technical verdict and limitations.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/REQUIREMENTS-MATRIX.md` - Original Stage 5 criteria plus the current Option C/boundary dispositions.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/REGRESSION-COMPARISON.md` - Baseline/current totals and individual comparison of the 15 remaining test failures, H10-H12, and current-name tests.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/audit-manifest.json` - Environment, branch/HEAD, test/build/browser summary, hashes, and audit evidence inventory.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-full-tests.json` - Raw machine-readable final full-suite result (477/462/15/0).
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-full-tests.log` - Raw full-suite runner output.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-routing-tests.json` - Focused route-anchor test result.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-routing-tests.log` - Raw focused route-anchor runner output.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/browser-results.json` - Current-name browser route results and F-ALL source observation.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/scientific-independent-audit.json` - Independent Stage 2 artifact and metric-state authentication record.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/source-identity-authentication.json` - Historical/current F1 geometry correspondence record.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/workspace-integrity.json` - Branch, HEAD, status reconciliation, file inventory, and Option C scope record.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/build-integrity.json` - Fresh build comparison and production-activation boundary evidence from the acceptance audit.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/browser-evidence-review.json` - Independent route replay, page-error, and F-ALL observation summary.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/current-build.log` - Recorded production build output for the final acceptance audit.
- `docs/spatial-analysis-phase1/stage-5/final-independent-acceptance/s4-ar-01-review.json` - Acceptance evidence summary for the S4-AR-01 regression behavior.

## Remediation and regression records

- `docs/spatial-analysis-phase1/stage-5-option-c-remediation/REMEDIATION-REPORT.md` - Authorized H10-H12 routing remediation scope and results.
- `docs/spatial-analysis-phase1/stage-5-option-c-remediation/ASSERTION-PRESERVATION-MATRIX.md` - Original routing assertions and their preservation mapping.
- `docs/spatial-analysis-phase1/stage-5-option-c-remediation/TEST-RESULTS.md` - Option C focused/full suite and baseline failure comparison.
- `docs/spatial-analysis-phase1/stage-5-option-c-remediation/SCIENTIFIC-INTEGRITY.md` - Option C scientific artifact and protected input status.
- `docs/spatial-analysis-phase1/stage-5-option-c-remediation/source-integrity.json` - Option C source scope and protected-file hashes.
- `docs/spatial-analysis-phase1/stage-5-option-c-remediation/baseline-full-tests.json` - Preserved 474-test baseline result.
- `docs/spatial-analysis-phase1/stage-5-option-c-remediation/full-tests.json` - Option C post-remediation 477-test suite result.
- `docs/spatial-analysis-phase1/stage-5-independent-acceptance/ACCEPTANCE-REPORT.md` - Earlier independent Stage 5 acceptance context, superseded for final status by the later final-independent-acceptance report.
- `docs/spatial-analysis-phase1/stage-5-independent-acceptance/18-FAILURE-ACCEPTANCE-MATRIX.md` - Earlier individual failure disposition record; the final acceptance report carries the post-Option C decision.
- `docs/spatial-analysis-phase1/stage-5-independent-acceptance/REGRESSION-COMPARISON.md` - Previous baseline comparison before the Option C update.
- `docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/ROUTING-ANCHOR-RECONCILIATION.md` - Source-version and historical routing identity analysis.
- `docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/THREE-TEST-ROOT-CAUSE.md` - Root cause record for the three historical F1 routing tests.
- `docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/source-integrity.json` - Routing reconciliation source and evidence integrity record.

## Evidence availability

The requested final independent acceptance, Stage 5 remediation, scientific integrity, assertion preservation, browser, full-test, and focused-test records are present in the paths above. Earlier acceptance/readiness reports are retained as historical records; the later acceptance decisions are identified above. No missing source document prevented this closeout index.
