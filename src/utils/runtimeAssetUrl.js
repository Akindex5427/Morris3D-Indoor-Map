// Resolve runtime data files against Vite's configured deployment base while
// keeping source/provenance paths in their canonical root-relative form.
export function runtimeAssetUrl(path, baseUrl = import.meta.env.BASE_URL, documentBaseUrl = globalThis.document?.baseURI) {
  const value = String(path);
  if (/^(?:[a-z]+:)?\/\//i.test(value) || /^(?:data|blob):/i.test(value)) return value;

  const relativePath = value.replace(/^\/+/, '');
  const base = String(baseUrl || './');
  // Vite's dev server serves from `/` even when the preview page itself is
  // mounted below a path. In that case, resolve beside the mounted app page.
  const effectiveBase = base === '/' && documentBaseUrl ? './' : base;
  if (documentBaseUrl) return new URL(relativePath, new URL(effectiveBase, documentBaseUrl)).href;
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath}`;
}
