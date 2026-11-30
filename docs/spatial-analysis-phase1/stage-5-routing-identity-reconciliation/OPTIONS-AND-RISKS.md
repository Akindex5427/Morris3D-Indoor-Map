# Owner-decision alternatives

No option is selected. The current owner classifications remain binding within their existing scope.

## Option A — Preserve historical physical destinations

Honors: F1 individual OBJECTID 164, western CTE (0110) footprint. CTE: F1 individual OBJECTID 98, eastern Honors (0181) footprint.

Retain old physical anchor coverage; rename test descriptions to physical historical contracts and use authenticated IDs. Current display names remain unchanged.

Authority: Owner must approve a physical-location interpretation despite changed department labels.

Coverage: Keep H10 old fixed coordinate and tolerance; preserve all route/endpoint/obstacle assertions for the original footprints.

Risk: Historical test titles could mislead users/reviewers if presented as current department guidance.

## Option B — Preserve current named destinations

Honors: F1 individual OBJECTID 98, eastern Honors (0181) footprint. CTE: F1 individual OBJECTID 164, western CTE (0110) footprint.

Named routes follow the current department source; H10 fixed expected coordinate must explicitly change after owner approval.

Authority: Current names have source/owner classification support, but replacing historical physical coverage requires a separate owner contract decision.

Coverage: Keep explicit-anchor source, centroid distinction, success, obstacle, and endpoint invariants; add physical-anchor regression coverage for both old footprints.

Risk: Name-only fixture substitution silently changes locations; enlarging the old tolerance would conceal the change.

## Option C — Separate physical routing invariants from historical naming

Honors: Physical western and eastern cases pinned independently; current named Honors remains OBJECTID 98. CTE: Physical eastern and western cases pinned independently; current named CTE remains OBJECTID 164.

Separate versioned physical graph tests from current naming/identity assertions. Keep an explicit unresolved or approved historical-contract record.

Authority: Owner must still approve named-contract disposition and service approaches; technical separation itself supplies no acceptance waiver.

Coverage: Retain both physical endpoints, all meaningful invariants, and explicit current-name mappings; no skipped historical blocker disguised as a pass.

Risk: More test organization; careless splitting could drop the named contract or count independent coverage as its resolution.

## Option D — Formally retire the historical named contract

Honors: UNDECIDED pending authoritative retirement and replacement specification. CTE: UNDECIDED pending authoritative retirement and replacement specification.

Consider only with evidence that the named contract no longer applies. No such retirement authority is present.

Authority: Explicit approving owner, supporting evidence, approval date/reference, and separately authorized implementation are mandatory.

Coverage: Retirement alone does not delete tests: retain equivalent both-footprint anchor, route, nonempty obstacle, and endpoint checks plus current named destination coverage.

Risk: Unjustified removal reduces coverage and can manufacture acceptance.

| Criterion | A | B | C | D |
| --- | --- | --- | --- | --- |
| Scientific/source integrity | IDs/source bytes unchanged | IDs/source bytes unchanged | IDs/source bytes unchanged | Retirement must not rewrite source history |
| Historical test intent | Strongest fixed-coordinate continuity | Changes physical scenario intentionally | Preserves physical intent and exposes naming ambiguity | Requires proof of obsolete applicability |
| Current routing behavior | Routes 17→164 and 17→98 succeed | Routes 17→98 and 17→164 succeed | Can retain both route pairs | Replacement routes must be demonstrated |
| Physical destination correctness | Old western/eastern targets | Current named eastern/western targets | Both physical targets explicit | Unknown until replacement approved |
| Owner authority | Approve physical interpretation | Approve migration to named services | Approve separate contracts/dispositions | Authoritative retirement evidence absent |
| Risk of misleading users | Outdated names on retained physical cases | Silent physical switch if approval omitted | Unresolved name status could be hidden | Coverage deletion could imply false assurance |
| Meaningful assertions | Original H10 coordinate retained | New H10 coordinate requires explicit approval | Retain old coordinate plus separate named cases | Equivalent coverage required before retirement |
| Minimal implementation change | Exact-ID fixtures and descriptive titles | Exact-ID fixtures plus approved coordinate | More test factoring/coverage, no production change | Depends on replacement; never delete by default |
| Reproducibility | Pin source and graph hashes | Pin source and graph hashes | Pin both contract versions | Archive retired and replacement versions |
| Auditability | Clear footprint mapping | Record physical change and approval | Strongest separation of facts/authority | Requires traceable approval and coverage map |

**Technical recommendation: Option C, not an owner decision.** It preserves physical-routing evidence while making name/version interpretation explicit. A most directly preserves H10's historical coordinate. Current source names and classification decisions support B as a current-service interpretation, but do not authorize revising the old contract. Route successes cannot distinguish A from B as owner policy. D is unavailable without new authoritative evidence.

Every option still requires an intended desk/common-space approach for H11/H12. F1-083's staff-only desk classification is already resolved and must not be reopened. No option authorizes changes to application routing, GeoJSON, feature identity, registers, analytical artifacts, feature flags, or acceptance status under this investigation. Proposed future work is in [REMEDIATION-SPECIFICATION.md](REMEDIATION-SPECIFICATION.md).
