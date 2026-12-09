import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = import.meta.dirname;

/**
 * Expands <img-r src="stock/hero/name" alt="…" sizes="…"> into a <picture>
 * with AVIF and WebP srcsets and a JPG fallback, using the image manifests.
 * src is "stock/<section>/<name>" or "proyectos/<slug>/<name>".
 */
function responsiveImages() {
  const load = (p) => JSON.parse(readFileSync(resolve(root, p), 'utf8'));
  const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

  function picture(tag) {
    const stock = load('assets/img/stock/manifest.json');
    const proyectos = load('assets/img/proyectos/manifest.json');
    const src = attr(tag, 'src');
    const [kind, group, name] = src.split('/');
    let widths, ratio, base;
    if (kind === 'stock') {
      const m = stock[`${group}/${name}`];
      if (!m) throw new Error(`Stock image not found: ${src}`);
      ({ widths, ratio } = m);
      base = `/img/stock/${group}/${name}`;
    } else {
      const m = (proyectos[group] || []).find((x) => x.name === name);
      if (!m) throw new Error(`Project image not found: ${src}`);
      ({ widths, ratio } = m);
      base = `/img/proyectos/${group}/web/${name}`;
    }
    const sizes = attr(tag, 'sizes') || '100vw';
    const set = (ext) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
    const w = Math.max(...widths);
    const h = Math.round(w * ratio);
    const keep = ['alt', 'class', 'loading', 'fetchpriority', 'style', 'data-parallax', 'aria-hidden']
      .map((a) => [a, attr(tag, a)])
      .filter(([, v]) => v !== undefined)
      .map(([a, v]) => `${a}="${v}"`)
      .join(' ');
    const loading = attr(tag, 'loading') ? '' : ' loading="lazy"';
    return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="${base}.jpg" width="${w}" height="${h}" decoding="async"${loading} ${keep}></picture>`;
  }

  return {
    name: 'responsive-images',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(/<img-r\b[^>]*>(\s*<\/img-r>)?/g, (tag) => picture(tag)),
    },
  };
}

// The assets folder is served as-is from the site root: /img, /video, /brand.
export default defineConfig({
  publicDir: 'assets',
  plugins: [tailwindcss(), responsiveImages()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        guia: resolve(root, 'guia/index.html'),
      },
    },
  },
});
