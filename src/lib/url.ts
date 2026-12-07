/**
 * Menambahkan `base` (mis. /portfolio) ke semua path internal.
 * Penting untuk GitHub Pages project page.
 */
const base = import.meta.env.BASE_URL;

export function url(path: string): string {
  if (!path) return base;
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;

  const trimmedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${trimmedBase}/${cleanPath}` : `${trimmedBase}/`;
}
