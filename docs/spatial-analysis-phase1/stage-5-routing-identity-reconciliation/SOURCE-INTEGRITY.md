# Source preservation

**PASS: all 2445 original baseline files are byte-identical; no new nonignored file outside this investigation directory.** Original working changes are preserved. All eight authenticated floor sources, eight owner-verification registers, and the Stage 2 artifact match their pre-investigation hashes. No application, test, fixture, GeoJSON, register, classification, source identity, graph/anchor data, or feature flag was modified by this investigation. No unexplained protected-file changes exist.

Branch `feature/spatial-analysis-phase1`, HEAD `6e68f42de4ec8f1ec02316af25d6478d68e309b6` unchanged. Before evidence: [investigation-baseline.json](investigation-baseline.json), [protected baseline](review-evidence/protected-baseline.json). Resume evidence: [resume-baseline.json](review-evidence/resume-baseline.json), [resume-authentication.json](review-evidence/resume-authentication.json). Post evidence: [source-integrity.json](source-integrity.json), containing before/after hashes for every original file.

## Protected before/after SHA-256

| File | Before SHA-256 | After SHA-256 |
| --- | --- | --- |
| public/rooms-basement-WGS.geojson | a3de5bee376bf8cb644bcbef86464f432cdf194ed7b52f6702a55564c193fdc4 | a3de5bee376bf8cb644bcbef86464f432cdf194ed7b52f6702a55564c193fdc4 |
| data/owner-verification/F0_owner_verification_register.json | 1b6db4754cdcaa68c07685f809e88fe1d15f208633b2bfe807a0fbeb1d3542a8 | 1b6db4754cdcaa68c07685f809e88fe1d15f208633b2bfe807a0fbeb1d3542a8 |
| public/rooms-level-01-WGS.geojson | cbb34f79d4f84711467517b77ad57ae9c2d23e5c199fc0ff5d8a6e11c7f66daf | cbb34f79d4f84711467517b77ad57ae9c2d23e5c199fc0ff5d8a6e11c7f66daf |
| data/owner-verification/F1_owner_verification_register.json | 0e832a12212940cd62c503aac589609c5eefc7b101a71efc68294cd74ba044e8 | 0e832a12212940cd62c503aac589609c5eefc7b101a71efc68294cd74ba044e8 |
| public/rooms-level-02-WGS.geojson | d2fca1220a08324456495c3a33d644676cac6a3d49ed7b1f3cb808c99f08d981 | d2fca1220a08324456495c3a33d644676cac6a3d49ed7b1f3cb808c99f08d981 |
| data/owner-verification/F2_owner_verification_register.json | c2eb5d5d5c160045185257dea9c1b3064a00a4d19aaa282f7716a6d15011572c | c2eb5d5d5c160045185257dea9c1b3064a00a4d19aaa282f7716a6d15011572c |
| public/rooms-level-03-WGS.geojson | febcb312fad3502d3d1372f8309144fbb95c4676803a96de2fbbdab11d2e5ce6 | febcb312fad3502d3d1372f8309144fbb95c4676803a96de2fbbdab11d2e5ce6 |
| data/owner-verification/F3_owner_verification_register.json | b72fc79be9ef24939e996999acc06ca559ca4719c4ebad28c5c8f8e4c7f69bf4 | b72fc79be9ef24939e996999acc06ca559ca4719c4ebad28c5c8f8e4c7f69bf4 |
| public/rooms-level-04-WGS.geojson | 1d45f85e6c2d5b96ad02f10e220c1e26ef774e54e4f73d5fee87833fd39c3514 | 1d45f85e6c2d5b96ad02f10e220c1e26ef774e54e4f73d5fee87833fd39c3514 |
| data/owner-verification/F4_owner_verification_register.json | c06acaf857cc2d7412390c996e15332729af1f4bbecd08308feaf3cae84126d1 | c06acaf857cc2d7412390c996e15332729af1f4bbecd08308feaf3cae84126d1 |
| public/rooms-level-5-WGS.geojson | d3809f371ef4c37d102ee873678ef5b50586234e32931da033d098006857e22e | d3809f371ef4c37d102ee873678ef5b50586234e32931da033d098006857e22e |
| data/owner-verification/F5_owner_verification_register.json | d50fa92afdac157dc017c6335256a1ada852b8e79099b1569cab02d73ae5a82b | d50fa92afdac157dc017c6335256a1ada852b8e79099b1569cab02d73ae5a82b |
| public/rooms-level-6-WGS.geojson | bd72456b646ad87690dbae7bd1841a9425dd95dc2a262ad661a17bf3e4859b33 | bd72456b646ad87690dbae7bd1841a9425dd95dc2a262ad661a17bf3e4859b33 |
| data/owner-verification/F6_owner_verification_register.json | a0e23928f2ed2ce8e182c5f465e392aa33552d229479a2d63ad5fc2a8662ea1d | a0e23928f2ed2ce8e182c5f465e392aa33552d229479a2d63ad5fc2a8662ea1d |
| public/rooms-level-7-WGS.geojson | 1756772cc6363504d9005222a6f7909b94310ca2296f80a46ca9eeb85597553d | 1756772cc6363504d9005222a6f7909b94310ca2296f80a46ca9eeb85597553d |
| data/owner-verification/F7_owner_verification_register.json | fc5251ddfa00e1e1a674a8dd68d074aeb6844665db7039575d540acfc0729e9e | fc5251ddfa00e1e1a674a8dd68d074aeb6844665db7039575d540acfc0729e9e |
| data/space-analytics/phase1/area-analysis.json | 4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb | 4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb |

All 1,610 source-feature identities are authenticated independently against exact source row, source/floor ID namespace (including F0 FID), original name, geometry fingerprint, source checksum and full artifact feature_id. There are 1,610 unique identities. [resume-identities.json](review-evidence/resume-identities.json) documents this and two investigation-verifier corrections: an initial all-OBJECTID assumption and a name-trimming assumption were rejected by assertions and corrected to the source's actual FID/original-name semantics. Those were verifier errors, not altered source or artifact data. The previous independent identity check is also retained in probe-interpretation.json.

Stage 2 expected and actual SHA-256: `4ed91a9b6d6241d84bbb24a6b1c1138638ea8cbf425c70809da16efdfbe61afb`. The established F0 owner/source mismatch remains **mismatch**. No analytical classifications were promoted and no owner register was reconciled. Mapped polygon coverage remains distinct from gross area, physical obstruction, and public walkable area. Investigation-only geometric measurements do not replace the protected analytical artifact.

## Working tree, history, and generated files

Git metadata differs from the November 16 baseline: 1 changed, 107 added, 3 missing paths. Exact paths are in source-integrity.json. These observations are not attributed to a writer without process evidence. Branch, HEAD, index, branch refs and ordinary branch reflogs remain unchanged; do not claim the entire .git directory is byte-identical.

The original dirty-tree state is recorded verbatim in the initial baseline. Current working App.jsx and roomCatalog.js differ from HEAD context snapshots but match the initial investigation working-file hashes; HEAD alone is not the working baseline. All routing/source snapshot references required for this analysis authenticated against Git objects. Prior test/probe/figure evidence remains unchanged through the continuation.

Generated scripts, reports, JSON, figures and retained logs/cache files live only under `docs/spatial-analysis-phase1/stage-5-routing-identity-reconciliation/`. The earlier focused test execution used `--cache=false`; in-memory probe bundling did not emit application bundles. The figure generator's Matplotlib cache and initial failed loader/dependency logs are retained and listed in FILES.md. This continuation authenticated saved test results; it did not rerun full acceptance or regenerate protected artifacts. No destructive cleanup was used.

No commit, push, merge, reset, clean, deployment, or production activation was performed. Source preservation does not settle owner decisions or grant Stage 5 acceptance.
