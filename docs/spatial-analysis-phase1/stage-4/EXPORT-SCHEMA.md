# CSV and JSON analytical export contract

Both exports use `morris-building-analysis/v1` and the exact report objects used by building comparisons. The native download controls export all floor and building records behind the available views. They do not export mock values or trigger new geometry calculations. Export remains disabled while source checks are pending; completed failures permit an explicitly partial report.

JSON is UTF-8 with a final newline. Its top level contains schema_version, production_activation (false), required_floors, artifact_sha256, calculation_version and records. It has no nondeterministic export timestamp. CSV is UTF-8 with a header, CRLF records and quoted/escaped RFC 4180 cells. The following fields appear in the same deterministic order:

| Fields | Contract |
| --- | --- |
| scope, floor | `floor` with an integer floor, or `building` with null floor. Scope is never inferred from a missing name. |
| metric_id, metric_name, component, category | A/B/C/D/E/F/F0_model/G; component distinguishes scalar, collection, category_union, exclusive, shared, semantic_union and quality_count. Category may be null. `@shared` identifies the ambiguous shared bucket. |
| value, units | Unrounded finite nonnegative number or null. Area is m2 of horizontal projected grid area; quality records use count. |
| calculation_status, verification_status, owner_authoritative | Arithmetic status is separate from interpretation. C/D stay PROVISIONAL and all records remain non-owner-authoritative. |
| completeness, required_floors, included_floors, excluded_floors | COMPLETE, PARTIAL or UNAVAILABLE describes participation for the stated quantity. Each excluded floor has reasons. Complete mapped coverage does not imply a complete building footprint. |
| additive_across_floors, additive_across_categories | Separate accounting flags. Category unions cannot be added across categories. Only the exclusive/shared partition is additive across its buckets. |
| methodology | Original coordinate, quantity, precision and method contract plus aggregation/accounting descriptions. |
| calculation_version, artifact_schema_version, artifact_sha256, aggregation_version | Exact saved calculation/artifact identity and the separate Stage 4 arithmetic version. |
| sources | Floor-scoped dataset identities/checksums and retained owner-source status. Entries for excluded floors remain evidence expectations, not included contributions. |
| contributions | Only actual contributors: floor, numeric value, source identity/checksum, calculation version, component and provenance references. |
| provenance_references | Paths into the immutable Stage 2 artifact and owner assertion references, with source/manifest hashes in adjoining fields. |
| warnings, data_quality_limitations | Missing evidence, exclusions, overlap rules, uncertain classifications and unavailable interpretations remain explicit. |

Nested objects/arrays are JSON strings inside CSV cells. JSON null is CSV's explicit literal `null`, never zero or a silently empty field. CSV numeric values round-trip to the same binary64 values as JSON; two-decimal UI formatting is presentation only.

For spreadsheet safety, CSV text beginning with `=`, `+`, `-`, `@`, tab or CR is prefixed with an apostrophe. Thus the CSV category token for `@shared` is `'@shared`; JSON retains `@shared`. Consumers should remove that protective prefix only when decoding these typed textual cells. This does not alter numeric values, verification statuses or nested provenance. Embedded commas, quotes and newlines are preserved by CSV quoting.

An absent category can produce a documented proven zero only after the entire source-bound allocation passes identity, membership and conservation checks. An unavailable floor or metric remains null. Collection scalar records for C/D are null by design; their category and exclusive/shared records carry the values. Never sum all records indiscriminately: floor/building scopes and alternative accounting representations deliberately coexist.

The serializers reject non-finite/negative values, unverified numeric exports, missing schema fields and attempts to export verified C/D classifications. Automated fixtures independently establish arithmetic totals, null handling, partial membership, CSV quoting, spreadsheet escaping and cross-format parity. Browser evidence also exercises the actual download controls and compares their results with displayed source values.
