# Unresolved issues and limitations

- S4-AR-01: addressed by this remediation and validated; fresh independent acceptance is still required. The original FAIL report is preserved.
- S4-AR-02: native voice-discovery race in existing browser scripts is unchanged. Replays use the already documented audit wait; no harness repair is claimed.
- S4-AR-03: all 18 historical automated failures remain, with matching identities and mechanisms. No suppression or repair.
- S4-AR-04: broad spreadsheet import/formula-safety boundary remains unresolved. Export serializers were not changed.
- Existing F0 owner-source mismatch, unresolved owner authority, provisional C/D and unavailable A/E/F/F0 metrics remain. Technical consistency does not establish owner approval or complete building footprint coverage.
- Revalidation runs on activation, floor/catalog changes and retry, not continuous external-source polling. A cancelled pending proof remains excluded until successful revalidation; the UI/export explain the exclusion.
- Existing generic source/version mismatch reasons can accompany missing proof metadata; the specific pending/failure reason is also retained. Unrelated diagnostics were not changed.
- Local build/test/server outputs are generated in ignored dist and node_modules/.vite directories. No dependencies, branches or deployment settings were changed. Git metadata differences, if any, are reported in source-integrity.json.

No additional S4-AR-01 blocker was observed. No Stage 5 work or production deployment was performed. Await explicit authorization for fresh acceptance or subsequent work.
