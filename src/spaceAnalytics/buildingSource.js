import { canonicalGeometry, digestBytes, verifiedComparisonRow } from './dashboardData';

// No geometry calculations: authenticate the saved result against current source bytes.
export async function verifyBuildingSource(result, bytes) {
  const comparison = await verifiedComparisonRow(result, bytes);
  const source = JSON.parse(new TextDecoder().decode(bytes).replace(/^\uFEFF/, ''));
  const rows = result.features;
  if (!Array.isArray(rows) || rows.length !== source.features?.length
    || new Set(rows.map(row => row.feature_id)).size !== rows.length
    || new Set(rows.map(row => row.catalog_key)).size !== rows.length) throw new Error('Analytical source membership mismatch.');
  await Promise.all(rows.map(async (row, index) => {
    if (row.source_row !== index || row.source_sha256 !== result.provenance.source_sha256
      || await digestBytes(canonicalGeometry(source.features[index].geometry)) !== row.geometry_fingerprint) {
      throw new Error(`F${result.floor} geometry fingerprint mismatch.`);
    }
  }));
  return { ...comparison, sourceDataset: result.provenance.source_dataset, geometryVerified: true };
}
