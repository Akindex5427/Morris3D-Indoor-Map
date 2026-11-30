from pathlib import Path
import hashlib,json,re
OUT=Path('docs/spatial-analysis-phase1/stage-4-remediation')
def read(p):return json.loads((OUT/p).read_text(encoding='utf-8-sig'))
def write(p,text):(OUT/p).write_text(text,encoding='utf-8')
integrity=read('source-integrity.json');reg=read('regression-comparison.json');browser=read('browser-validation.json');build=read('build-validation.json')
full=read('full-tests.json');focused=read('focused-tests.json')
assert full['numPassedTests']==456 and full['numFailedTests']==18 and focused['numPassedTests']==9
assert browser['passed']==85 and build['exit_code']==0
buildlog=(OUT/'build.log').read_text(encoding='utf-8');completion=re.findall(r'built in [^\r\n]+',buildlog)
write('REPORT.md',f'''# S4-AR-01 remediation

**S4-AR-01 is resolved in the implementation and the recorded validation. A fresh acceptance decision is still required.** The original Stage 4 acceptance report and FAIL verdict remain unchanged. This work does not start Stage 5 or authorize production use.

Branch: `{integrity['branch']}`. HEAD: `{integrity['head']}`. Scope is the supplied S4-AR-01-only authorization, copied verbatim to AUTHORIZATION.md. No commit, merge, push, deployment, production activation or dependency change was performed.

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
- Production build: **passed**, `npm run build`, exit 0; {completion[-1] if completion else 'see build.log'}. Existing Vite CJS and large-chunk warnings remain. Production launcher/artifact fetch absent and analysis artifact not copied. Bundle hashes changed after the source fix. The main bundle is 1,538,696 bytes (10,699 fewer than the earlier 1,549,395-byte build); Mapbox remains 1,677,627 bytes and the worker remains 273,741 bytes. No new build warning was observed; exact hashes are in build-validation.json.
- Integrity: **{integrity['unchanged_preexisting_files']} of {integrity['preexisting_files']} preexisting files unchanged**; only `src/hooks/useSpatialAnalysis.js` changed. All **{integrity['acceptance_artifacts_unchanged']} original acceptance-review artifacts**, protected geometry, owner registers, Stage 2 engine/artifact, checksums/fingerprints, metric availability and configurations are preserved.
- Stage 2 artifact SHA-256: `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`. Manifest and canonical calculation-version hashes authenticated; all **1,610** feature identities/fingerprints accounted for across eight floors. Original source datasets and owner registers retain their hashes.

`pre-remediation.json` supplies the exact pre-change file and Git hashes. The actual pre-change hook bytes are saved in `evidence/useSpatialAnalysis.before.js`, authenticated against that manifest. `source.diff` is a genuine unified diff of the modified hook plus the new implementation/test/browser files, using empty baselines only for genuinely new files. It does not assume Git HEAD represents the prior uncommitted stage state.

The first focused run had eight passes and one failure in a newly written assertion: it expected even excluded F6 classification records to remain PROVISIONAL. The existing contract correctly marks excluded records UNAVAILABLE. The new test was corrected to require both supported numeric classifications to remain provisional and excluded F6 records to be null/unavailable. Both initial result/log files are retained; no original or historical test assertion was changed.

## Remaining issues and boundary

S4-AR-02 (voice-discovery browser harness race), S4-AR-03 (18 historical automated failures), and S4-AR-04 (spreadsheet import/formula protection boundary) remain unresolved and were not repaired. Routing fallback and disconnected-centerline warnings remain visible in console evidence. Four expected resource/catalog errors occur in the deliberate 503 regression scenario; page exceptions are separately recorded. These known findings retain their prior nonblocking classification; this remediation does not independently grant acceptance or Stage 5 readiness.

The F0 owner-source mismatch is retained; technical verification is not owner approval. Functional/access classifications remain provisional. Gross area, physical obstruction, net usable/walkable area and the historical F0 model remain unavailable. No new scientific assumptions, polygon recalculation, source repair or metric enablement was introduced. Existing engine tests run as part of the required full suite without rewriting the saved analytical artifact.

Verification is triggered by initial activation, floor/catalog changes and retry; it does not continuously poll unselected external sources. Interrupted verification conservatively excludes the affected floor until a new successful check (reselect or retry). The preexisting aggregator may append generic source/version mismatch diagnostics when proof fields are absent; the actual pending/failure/interruption reason remains explicit. No unrelated diagnostic or CSV safety change was made.

No remaining S4-AR-01 implementation blocker was found in the completed validation. The next gate is a fresh acceptance decision under explicit authorization. **Stage 5 has not started. No deployment occurred. Stop here.**
''')
lines=['# Remediation test results\n\n','Commands run from repository root through `run.cjs`; full raw stdout followed by stderr is preserved in focused-tests.log, full-tests.log and build.log. Machine-readable execution records retain exit codes. The full suite exits 1 because the historical failures remain.\n\n',
'| Run | Total | Passed | Failed | Skipped |\n|---|---:|---:|---:|---:|\n| Accepted automated baseline | 465 | 447 | 18 | 0 |\n| New focused suite (final) | 9 | 9 | 0 | 0 |\n| Full remediation suite | 474 | 456 | 18 | 0 |\n| Browser regression and remediation | 85 | 85 | 0 | 0 |\n\n',
'The original audit reproduction is one of the 85 browser scenarios. Its script changes only the output directory; assertions are added, not removed. The seven new scenarios verify actual rendered values and native downloads. The 77 existing scenarios preserve search, routing, camera, highlighting, floor controls, layout, keyboard, loading/error and retry behavior. The two existing voice-discovery waits are retained exactly from the acceptance-audit harness; S4-AR-02 remains unresolved.\n\n',
'All 465 accepted test identities are present with unchanged statuses. Nine new passing tests are added. No newly failing, missing, changed-mechanism or unexpectedly passing historical test was found. `regression-comparison.json` retains full baseline/current failure messages; the table gives exact identities.\n\n',
'| File | Exact failing test | Mechanism comparison |\n|---|---|---|\n']
for row in reg['failures']:lines.append(f"| `{row['file']}` | {row['test']} | Same error and source site |\n")
lines.append('\nThe six F6 synchronization, one relationship, two color and nine routing-anchor failures were not repaired or suppressed. The first focused attempt (8/1) is preserved in evidence/focused-tests-initial.json and .log; the new assertion was corrected to distinguish unavailable excluded records from supported provisional classifications. Original tests remain untouched.\n\nProduction build: exit 0 with existing CJS API deprecation and >500 kB chunk warnings. See build.log and build-validation.json for exact bundle sizes/hashes. No deployment or production activation.\n\nSource-integrity checks authenticate the artifact/manifest and all 1610 source identities and compare all pre-remediation files. Native CSV/JSON samples are cross-compared field-by-field in export-validation.json. FILES.md lists exact paths and evidence hashes.\n')
write('TEST-RESULTS.md',''.join(lines))
write('UNRESOLVED-ISSUES.md','''# Unresolved issues and limitations

- S4-AR-01: addressed by this remediation and validated; fresh independent acceptance is still required. The original FAIL report is preserved.
- S4-AR-02: native voice-discovery race in existing browser scripts is unchanged. Replays use the already documented audit wait; no harness repair is claimed.
- S4-AR-03: all 18 historical automated failures remain, with matching identities and mechanisms. No suppression or repair.
- S4-AR-04: broad spreadsheet import/formula-safety boundary remains unresolved. Export serializers were not changed.
- Existing F0 owner-source mismatch, unresolved owner authority, provisional C/D and unavailable A/E/F/F0 metrics remain. Technical consistency does not establish owner approval or complete building footprint coverage.
- Revalidation runs on activation, floor/catalog changes and retry, not continuous external-source polling. A cancelled pending proof remains excluded until successful revalidation; the UI/export explain the exclusion.
- Existing generic source/version mismatch reasons can accompany missing proof metadata; the specific pending/failure reason is also retained. Unrelated diagnostics were not changed.
- Local build/test/server outputs are generated in ignored dist and node_modules/.vite directories. No dependencies, branches or deployment settings were changed. Git metadata differences, if any, are reported in source-integrity.json.

No additional S4-AR-01 blocker was observed. No Stage 5 work or production deployment was performed. Await explicit authorization for fresh acceptance or subsequent work.
''')
files=sorted({p for p in OUT.rglob('*') if p.is_file()}|{OUT/'FILES.md'})
createdsource=integrity['new_files_outside_remediation_evidence']
rows=['# Exact remediation file inventory\n\n','Modified preexisting implementation file: `src/hooks/useSpatialAnalysis.js`. Its original bytes and genuine source diff are included. No existing test, prior browser script, protected evidence, configuration, routing source or prior acceptance report was changed.\n\n','New implementation/test/browser files:\n\n']
rows+=['- `'+p+'`\n' for p in createdsource]
rows+=['\n',f'Created documentation/evidence files: **{len(files)}**, all under `{OUT.as_posix()}/`. Exact paths and SHA-256 hashes follow. FILES.md omits its own hash to avoid circular self-reference.\n\n','| Created file | SHA-256 |\n|---|---|\n']
for p in files:rows.append(f"| `{p.as_posix()}` | {hashlib.sha256(p.read_bytes()).hexdigest() if p.name!='FILES.md' else 'Self-inventory'} |\n")
rows.append('\n## Implementation file hashes\n\n| File | Current SHA-256 |\n|---|---|\n')
for p in integrity['modified']+createdsource:rows.append(f"| `{p}` | {hashlib.sha256(Path(p).read_bytes()).hexdigest()} |\n")
rows.append('\n## Preservation and generated outputs\n\n'+f"Preexisting files: {integrity['preexisting_files']}; unchanged: {integrity['unchanged_preexisting_files']}; modified: one hook; deleted: zero. All {integrity['acceptance_artifacts_unchanged']} original acceptance artifacts remain unchanged. Git metadata changes: `{json.dumps(integrity['git_metadata_changes'])}`. Branch and HEAD are unchanged. No Git mutation command was executed.\n\nIgnored dist and node_modules/.vite outputs are unavoidable build/test/server outputs and are not committed. No dependency installation, configuration change, Stage 5 implementation or production activation occurred.\n")
write('FILES.md',''.join(rows))
print(f'Reports generated; {len(files)} evidence/documentation files, one modified hook and three new implementation/test/browser files.')
