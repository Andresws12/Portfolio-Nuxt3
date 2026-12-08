/** Cloudflare Pages serves every page with a trailing slash; linking to it avoids a 308 redirect. */
export function withTrailingSlash<T extends string | undefined>(url: T): T {
  if (!url) return url
  const [path = '', suffix = ''] = url.split(/(?=[?#])/, 2)
  return (path.endsWith('/') ? url : `${path}/${suffix}`) as T
}
