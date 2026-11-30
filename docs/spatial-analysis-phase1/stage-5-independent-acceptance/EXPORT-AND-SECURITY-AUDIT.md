# Export integrity and CSV security

**Native data integrity PASS. S4-AR-04 remains a bounded nonblocking LOW limitation.** Ten independent browser-download pairs each contain 558 records and 27 fields. Every CSV field is compared to its native JSON counterpart, including nested provenance, included/excluded membership, nulls, precision, provisional classifications and owner-authoritative=false. Evidence: `export-security.json` and `review-evidence/runtime-final/`.

| State | Records | Fields | Mapped coverage m² | Difference from independent sum m² |
|---|---|---|---|---|
| initial | 558 | 27 | 35106.92340311711 | 0.0 |
| checksum-error | 558 | 27 | 30814.653632913716 | 3.637978807091713e-12 |
| away-F0 | 558 | 27 | 30814.653632913716 | 3.637978807091713e-12 |
| recovered | 558 | 27 | 35106.92340311711 | 0.0 |
| old-success | 558 | 27 | 30814.653632913716 | 3.637978807091713e-12 |
| old-failure | 558 | 27 | 35106.92340311711 | 0.0 |
| network-404 | 558 | 27 | 30814.653632913716 | 3.637978807091713e-12 |
| network-503 | 558 | 27 | 30814.653632913716 | 3.637978807091713e-12 |
| network-abort | 558 | 27 | 30814.653632913716 | 3.637978807091713e-12 |
| none | 558 | 27 | None | None |

The real serializer always quotes fields, doubles embedded quotes, uses CRLF record boundaries and writes null explicitly. Synthetic in-memory metric_name mutations cover =, +, -, @, leading spaces, tab, CR, LF, CRLF, mixed whitespace, quotes, embedded newlines and attempted field boundaries. Existing source/artifact data is untouched. CSV bytes and hashes are saved for all 15 samples; JSON preserves original text. During report assembly Python read_text normalized CR/CRLF and caused a false comparison failure; changing only the audit reader to raw bytes plus newline-preserving CSV input verified exact strings. The unfinished assembler is preserved; no exporter/test assertion was changed.

Excel 16.0 build 20326 imported all 15 samples through **Workbooks.Open** and **OpenText UTF-8 General**, giving 30 nonformula text results, 27 columns and 559 rows including the header. The deliberately unguarded benign =1+1 control evaluated to 2 through both pathways. No native CSV exploit was demonstrated. A formula injection claim would need actual affected bytes, normalization pathway and executing cell; none was observed. Saved D2 Formula/Value/Text/HasFormula data is in `review-evidence/spreadsheet/excel-results.json`.

The regex guards strings beginning with =,+,-,@,TAB,CR; leading LF and spaces are not prefixed. Current native reports consume the authenticated pinned artifact and controlled aggregation labels, not arbitrary user-entered metric/provenance text. This limits the demonstrated exposure. These observations do not certify LibreOffice, Google Sheets, copy/paste, all import normalization settings or future untrusted inputs. Owner/product must define supported import paths before broad safety claims or a changed data-source boundary. No external links, DDE or macros were tested or executed.

Focused export tests cover invalid numeric measurements, schema/field presence and classification-authority constraints. Available evidence supports data correctness and the scoped nonblocking disposition, not universal spreadsheet safety.
