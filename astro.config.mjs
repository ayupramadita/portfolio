import { defineConfig } from 'astro/config';

// ---------------------------------------------------------------------------
// SESUAIKAN DI SINI
// ---------------------------------------------------------------------------
// Kalau nanti pakai custom domain (mis. https://ayupramadita.dev), ubah:
//   SITE = 'https://ayupramadita.dev'
//   BASE = '/'
//
// Untuk GitHub Pages tipe "project page" (username.github.io/portfolio),
// BASE harus sama dengan nama repo.
const SITE = process.env.SITE_URL ?? 'https://ayupramadita.github.io';
const BASE = process.env.BASE_PATH ?? '/portfolio';

/**
 * Prefix semua link/gambar root-relative (`/images/...`) dengan BASE.
 * Tanpa ini, gambar di Markdown akan 404 saat di-deploy ke /portfolio.
 */
function rehypeBasePaths() {
  const prefix = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;

  const walk = (node) => {
    if (node.type === 'element') {
      const attr = node.tagName === 'img' ? 'src' : node.tagName === 'a' ? 'href' : null;
      if (attr) {
        const value = node.properties?.[attr];
        if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')) {
          node.properties[attr] = prefix + value;
        }
      }
    }
    for (const child of node.children ?? []) walk(child);
  };

  return (tree) => walk(tree);
}

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  markdown: {
    rehypePlugins: [rehypeBasePaths],
  },
});
