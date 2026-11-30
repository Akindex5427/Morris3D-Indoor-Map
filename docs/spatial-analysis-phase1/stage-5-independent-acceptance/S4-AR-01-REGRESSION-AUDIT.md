# S4-AR-01 — PASS within independently executed scope

The original defect's input condition was reconstructed through a fresh network interception path: warm genuine F6, navigate away, hold a new selected-floor F6 request, then return valid JSON with altered bytes. Source files were never changed. The complete total immediately becomes partial while F6 is pending; checksum failure preserves exclusion through F0 and F-All navigation. Genuine revalidation restores completeness.

| Scenario | Actual assertion | Result | Evidence |
|---|---|---|---|
| R01 | Eight genuine sources produce COMPLETE with correct memberships and full-precision native exports | PASS | review-evidence/runtime-final/results.json |
| R02 | Pending F6 withholds old proof and prevents native downloads | PASS | review-evidence/runtime-final/results.json |
| R03 | Wrong F6 bytes produce PARTIAL; no stale COMPLETE DOM commit observed after floor transition | PASS | review-evidence/runtime-final/results.json |
| R04 | Navigate directly to a different floor; invalid F6 contribution remains excluded | PASS | review-evidence/runtime-final/results.json |
| R05 | All-floor view retains current partial membership | PASS | review-evidence/runtime-final/results.json |
| R06 | Fresh genuine F6 verification restores COMPLETE | PASS | review-evidence/runtime-final/results.json |
| R07 | Older delayed success cannot repair newer failed proof | PASS | review-evidence/runtime-final/results.json |
| R08 | Older delayed failure cannot replace newer success | PASS | review-evidence/runtime-final/results.json |
| R09-404 | Transport failure excludes only failed F6 and preserves current native export state | PASS | review-evidence/runtime-final/results.json |
| R09-503 | Transport failure excludes only failed F6 and preserves current native export state | PASS | review-evidence/runtime-final/results.json |
| R09-abort | Transport failure excludes only failed F6 and preserves current native export state | PASS | review-evidence/runtime-final/results.json |
| R10 | Zero valid sources produce UNAVAILABLE/null in both formats, never zero | PASS | review-evidence/runtime-final/results.json |

The 14 authorization requirements map to: complete total R01; pending exclusion R02; mismatch and partial total R03; membership R01/R03/R04/R05; native JSON/CSV agreement R01/R03/R04/R06–R10 and export-security.json; navigation persistence R04/R05; restored bytes R06; old success/new failure R07; old failure/new success R08; 404/503/abort R09 variants; null with no sources R10; stale transition prevention R02/R03 and transition-trace.json; stale export prevention R02 plus all ten native pairs. Expected totals are 35106.92340311711 and 30814.653632913716 m² with 1e-9 m² tolerance.

`sourceVerificationState.js` replaces prior proof on begin, advances a per-floor generation and accepts only current-token completion. Cancellation invalidates that generation. `useSpatialAnalysis.js` shares the proof store across initial building and selected-floor verification, authenticates source bytes and catalog identity, and masks a selected/retried proof during render before effects execute. The panel and both exporters consume the same aggregate. There is no separate stale export cache.

The independent state model applies 300 deterministic operations against separately maintained floor generations/states and explicitly attempts stale publication into the real store. Browser requests alone may be cancelled before transport delivery; these model probes supply actual callback-publication coverage. No assertion claims every possible scheduler interleaving. MutationObserver evidence covers committed DOM, not every internal React state. Pending downloads are disabled and programmatic button clicks produce no downloads. Expected injected HTTP errors remain in console logs; final runtime has zero page exceptions.

Evidence: `s4-ar-01-regression.json`, `review-evidence/runtime-audit.cjs`, `review-evidence/state-and-export.cjs`, `review-evidence/state-model.json`, `review-evidence/runtime-final/transition-trace.json`, ten CSV/JSON pairs and screenshots. The interrupted initial runtime attempt remains in `review-evidence/runtime/`; it is not counted as a passing complete suite.
