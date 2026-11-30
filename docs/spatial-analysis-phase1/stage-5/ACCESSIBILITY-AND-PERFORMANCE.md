# Accessibility and performance

Playwright real-control checks passed for tab arrow/Home/End behavior, resize keyboard operation, labels, Escape dismissal and launcher-focus return. Native labels, semantic statuses and reduced-motion media state were recorded. Existing final-remediation D5 checks actual composited selected-tab contrast >4.5:1. Mobile light/dark screenshots and CSS/control dimensions were captured; they do not establish all-background contrast or full WCAG conformance. Axe was not installed; no dependency was installed. No live screen-reader test was performed.

## Absolute performance observations

Node v22.18.0 / npm 10.9.3; Vite development server on localhost; Chrome headless with SwiftShader. Timings include automation and are single representative observations, not production benchmarks. The performance session ran before the following regression suites. No defensible prior performance baseline exists, so no improvement is claimed.

| Operation | Observed ms |
|---|---:|
| initial_dom_and_launcher | 3466.04 |
| analysis_activation | 6681.70 |
| building_visible_and_complete | 674.67 |
| floor_0 | 332.01 |
| floor_2 | 748.11 |
| floor_3 | 1799.82 |
| floor_4 | 448.74 |
| floor_5 | 446.68 |
| floor_6 | 378.55 |
| floor_7 | 672.52 |
| floor_1 | 372.73 |
| mode_functional | 770.22 |
| mode_access | 1096.28 |
| mode_physical | 220.68 |
| mode_verification | 834.31 |
| mode_standard | 214.67 |
| native_export_JSON | 579.04 |
| native_export_CSV | 312.30 |
| refresh_to_reverified_analysis | 12491.67 |

25 close/reopen cycles: median 696.88 ms, minimum 646.75 ms, maximum 909.71 ms. Chrome Performance metrics and garbage-collected heap samples before/after are preserved in performance-results.json, along with source request trace and 60 frame intervals. This bounded sample does not prove absence of leaks or long-session stability.

Before collected metrics: JSHeapUsedSize 52837464 bytes, Nodes 1605, JSEventListeners 358.

After collected metrics: JSHeapUsedSize 48888112 bytes, Nodes 1650, JSEventListeners 358.

## Export/input safety

Excel 16.0 opened all 9 exported samples with 27 columns; none of the tested D2 text cells evaluated as formulas. An unguarded =1+1 positive control evaluated to 2, confirming active formula detection. This covers the installed CSV-open path only. Serializer guards =, +, -, @, TAB and CR; leading LF/space are not prefixed. Embedded quotes/newlines round-trip; seven invalid measurement/authority/provenance mutations are rejected by both serializers. Large-export size, hashes and observed serialization timings are in export-validation.json. This is not broad spreadsheet safety certification.

## Not verified

Live assistive technology; full WCAG; every composited contrast combination; physical mobile devices; complete Firefox/WebKit parity; multi-hour soak; all spreadsheet import modes. No new accessibility or security application defect was confirmed by the executed samples.
