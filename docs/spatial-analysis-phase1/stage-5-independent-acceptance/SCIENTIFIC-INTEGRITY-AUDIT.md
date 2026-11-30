# Scientific integrity — PASS

Artifact bytes authenticate to `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`. Calculation version remains `morris-area-engine/v1:sha256:caa1479ccc49a3e3a2483c1841997afb1637729920059ca4623942be77400c3f`. Independent canonical manifest reconstruction, implementation/supporting-evidence hashes, eight source checksums, eight register checksums, package and reconciliation hashes match. The artifact was not regenerated. `authenticate.cjs` and `scientific-integrity.json` are the reproducible checks; original source hashes still match at completion in `source-integrity.json`.

The model remains EPSG:32616 projected **two-dimensional horizontal polygon-union coverage**. It does not measure gross floor area, actual obstruction-free area or walkable space. The building sum combines per-floor union coverage on vertically distinct floors. No category-overlap sum is substituted for mapped coverage.

| Floor | Identities | Expected m² | Artifact m² | Difference m² | Source SHA-256 | Register SHA-256 |
|---|---|---|---|---|---|---|
| F0 | 148 | 5630.92474451664 | 5630.92474451664 | 0 | a3de5bee376bf8cb644bcbef86464f432cdf194ed7b52f6702a55564c193fdc4 | 1b6db4754cdcaa68c07685f809e88fe1d15f208633b2bfe807a0fbeb1d3542a8 |
| F1 | 355 | 5569.212031039911 | 5569.212031039911 | 0 | cbb34f79d4f84711467517b77ad57ae9c2d23e5c199fc0ff5d8a6e11c7f66daf | 0e832a12212940cd62c503aac589609c5eefc7b101a71efc68294cd74ba044e8 |
| F2 | 243 | 4335.906537076231 | 4335.906537076231 | 0 | d2fca1220a08324456495c3a33d644676cac6a3d49ed7b1f3cb808c99f08d981 | c2eb5d5d5c160045185257dea9c1b3064a00a4d19aaa282f7716a6d15011572c |
| F3 | 288 | 2883.862927776302 | 2883.862927776302 | 0 | febcb312fad3502d3d1372f8309144fbb95c4676803a96de2fbbdab11d2e5ce6 | b72fc79be9ef24939e996999acc06ca559ca4719c4ebad28c5c8f8e4c7f69bf4 |
| F4 | 199 | 2384.5888022828735 | 2384.5888022828735 | 0 | 1d45f85e6c2d5b96ad02f10e220c1e26ef774e54e4f73d5fee87833fd39c3514 | c06acaf857cc2d7412390c996e15332729af1f4bbecd08308feaf3cae84126d1 |
| F5 | 149 | 5697.771013230615 | 5697.771013230615 | 0 | d3809f371ef4c37d102ee873678ef5b50586234e32931da033d098006857e22e | d50fa92afdac157dc017c6335256a1ada852b8e79099b1569cab02d73ae5a82b |
| F6 | 138 | 4292.269770203395 | 4292.269770203395 | 0 | bd72456b646ad87690dbae7bd1841a9425dd95dc2a262ad661a17bf3e4859b33 | a0e23928f2ed2ce8e182c5f465e392aa33552d229479a2d63ad5fc2a8662ea1d |
| F7 | 90 | 4312.387576991141 | 4312.387576991141 | 0 | 1756772cc6363504d9005222a6f7909b94310ca2296f80a46ca9eeb85597553d | fc5251ddfa00e1e1a674a8dd68d074aeb6844665db7039575d540acfc0729e9e |

All 1,610 source rows, identities and canonical geometry fingerprints are accounted for. Each feature identity includes its catalog key, source hash and geometry fingerprint; source row/name linkage and uniqueness were checked. Source-to-register associations remain the authenticated manifest associations, not inferred owner approval. Focused owner-reconciliation tests and unchanged reconciliation bytes preserve the existing authority limitations.

Complete: 35106.92340311711 m²; expected 35106.92340311711; difference 0 m². Without F6: 30814.65363291371 m²; expected 30814.653632913716; difference -7.275957614183426e-12 m². Absolute tolerance is **1e-9 m²**. `export-security.json` records actual differences against independent Python math.fsum for each of ten native export pairs; display data attributes and native numbers agree. UI text rounds to 35,106.92 / 30,814.65 while exports preserve full precision.

A gross area, E physical obstruction and F net usable/walkable area remain null/UNAVAILABLE; F0_model is also unavailable. B is technically VERIFIED only for included current authenticated sources. C and D remain PROVISIONAL even when their geometric calculation succeeds. Every native export record was checked for absent owner-authority promotion. F0's current source hash `a3de5bee376bf8cb644bcbef86464f432cdf194ed7b52f6702a55564c193fdc4` differs from the owner register's expected source `be9de3a44bb6e38defad78d02ab5576d4811f026638a613e18cb60d383568c76`; this mismatch remains disclosed.

Shared/ambiguous allocation is separate from overlapping category unions; supporting Stage4 scenarios and focused aggregation tests exercise the distinction. Invalid/pending F6 cannot contribute to verified totals. No valid sources returns null, not zero. The legacy relationship investigation uses a separate overlay on its existing relationship projection: it corroborates 791 positive pairs (maximum area difference 5.684341886080802e-14 m²) and does not replace the protected UTM area methodology.
