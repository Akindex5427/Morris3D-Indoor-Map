# Accessibility, browser and performance observations

Independent real-control automation verifies keyboard tab Arrow/Home/End behavior, native radio selection, visible 3px focus outline, resize separator operation, Escape dismissal and launcher-focus return. Visible mobile buttons/inputs/selects have accessible labeling in the sampled panel. Programmatic checks and manual screenshot inspection are bounded checks, not WCAG certification. Supporting remediation D5 reruns composited selected-tab contrast >4.5:1. Every translucent background contrast combination and live screen-reader behavior are **NOT VERIFIED**. Reduced-motion preference was enabled; source CSS/camera logic respect it in inspected paths, but every animation was not timed.

Chromium 157.0.8103.78 runs cover independent integration and source failures. Firefox140.0.2 and WebKit26.0 each pass desktop1440/mobile390 smoke checks for activation, complete total, F6 and keyboard tab. Full functional parity is **NOT VERIFIED**. Initial WebKit1440 page closure is preserved in ui/engines.json; separate-browser retries pass at both widths and no root cause is asserted. Native voice availability was observed in Chromium, while Firefox/WebKit smoke samples exposed no voices; narration parity is not inferred.

Manual inspection of `review-evidence/resume-webkit-390.png` confirms the Function label wraps to Functio/n and the light panel is translucent over map content. The label is operable and not clipped; S5IA-P01 is LOW/nonblocking. Translucency alone is not a measured contrast failure. Physical touch hardware, all focus paths and complete assistive-technology compatibility remain unverified.

Environment: Windows-11-10.0.26300-SP0; Node22.18.0/npm10.9.3; headless Chrome 157.0.8103.78, SwiftShader, Vite development server, 1440×1000, reduced-motion preference. Absolute single-run wall-clock observations include automation. The completed performance session (2026-11-15T22:38:30.932Z–2026-11-15T22:39:19.856Z) preceded the resumed WebKit session; no matched performance baseline exists and no improvement is claimed.

| Operation | Observed ms |
|---|---|
| document_and_launcher | 5321.11 |
| activation_to_verified_floor | 4948.59 |
| building_disclosure_to_complete | 1323.63 |
| floor_6 | 409.92 |
| floor_0 | 371.57 |
| floor_7 | 257.73 |
| floor_1 | 282.53 |
| mode_functional | 1240.14 |
| mode_access | 735.70 |
| mode_verification | 500.92 |
| mode_physical | 230.54 |
| mode_standard | 234.65 |
| native_export_JSON | 778.58 |
| native_export_CSV | 238.36 |
| refresh_and_reverify | 10706.26 |

Thirty panel reopen cycles: minimum 500.24 ms, median 644.71 ms, maximum 914.50 ms. After explicit GC, JS heap used changed from 46,690,504 to 45,075,240 bytes; nodes1608→1586; listeners358→358. Raw CDP metrics, requests and 60 frame intervals are in `performance.json`. Two heap samples and thirty cycles do not demonstrate absence of memory leaks or multi-hour stability. Activation and refresh take seconds in this environment; no production latency budget or performance acceptance threshold was supplied. Aggregation timing is observed as disclosure-to-complete latency, not isolated CPU time.
