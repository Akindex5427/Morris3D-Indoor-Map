# Test results

The unchanged baseline reproduced 474 tests: 456 passed, 18 failed, 0 skipped. The focused Stage 5 cases H10–H12 pass 3/3. Six focused F1 tests pass, including the two separate current-name routes and identity distinction. The expanded scientific/dashboard focus passes 156/156. The full suite after additions reports 477 total, 462 passed, 15 failed, 0 skipped; the remaining historical failures remain visible. Broader routing-anchor execution still reports six existing unrelated lookup failures.

Independent Stage 2 authentication passes for the expected artifact digest, eight floor sources/registers, 1,610 feature identities, protected metrics, and coverage totals. The unchanged S4-AR-01 browser regression passes all ten controlled state and export scenarios. Chromium UI routing to both current source names succeeds from the information desk start and ends at the authenticated graph-resolved targets; see `browser-results.json`. The UI also confirms that the pre-existing F-ALL combined export still carries historical room labels, recorded as a separate finding without changing the export.

The production build passes. Existing Vite CJS deprecation and large-chunk warnings remain. Raw runner logs and machine reports are under `review-evidence/`; the application and build configuration were not changed for these checks.
