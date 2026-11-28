import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHOTO_FILES } from './src/data/photos.js';

const root = path.dirname(fileURLToPath(import.meta.url));
// MESSI_NO_PHOTOS=1 builds without the optional photos (e.g. to measure the page without them).
const NO_PHOTOS = process.env.MESSI_NO_PHOTOS === '1';
const photoPath = (file) => path.join(root, 'public', 'photos', file);

// Optional photos: only files that exist in public/photos/ get a URL. Missing ones stay null,
// so the page never requests them (no 404) and keeps the typography/vector design.
// If a .avif with the same name exists next to the file, it is offered first via <picture>.
// Restart the dev server after adding a photo.
const PHOTOS = Object.fromEntries(
  Object.entries(PHOTO_FILES).map(([slot, file]) => {
    if (NO_PHOTOS || !fs.existsSync(photoPath(file))) return [slot, null];
    const avif = file.replace(/\.\w+$/, '.avif');
    return [slot, { src: `/photos/${file}`, avif: avif !== file && fs.existsSync(photoPath(avif)) ? `/photos/${avif}` : null }];
  }),
);

// Preload the three woff2 files used above the fold, so the font swap does not shift the hero.
const FONT_RE = /(big-shoulders-display-latin-900|space-grotesk-latin-400|jetbrains-mono-latin-400)-normal-[\w-]+\.woff2$/;

function preloadAssets() {
  return {
    name: 'preload-assets',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const tags = Object.keys(ctx.bundle)
          .filter((f) => FONT_RE.test(f))
          .map((f) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' },
            injectTo: 'head',
          }));
        // Hero photo (the LCP element when present). Preload the AVIF with its type, so browsers
        // without AVIF skip it and use the WebP from <picture> instead (no double download).
        if (PHOTOS.hero) {
          const href = PHOTOS.hero.avif || PHOTOS.hero.src;
          const type = PHOTOS.hero.avif ? 'image/avif' : `image/${PHOTOS.hero.src.split('.').pop()}`;
          tags.push({ tag: 'link', attrs: { rel: 'preload', as: 'image', href, type, fetchpriority: 'high' }, injectTo: 'head' });
        }
        return { html, tags };
      },
    },
  };
}

// Original, unoptimised photos (.png / .jpg) stay in public/photos/ for the optimiser scripts,
// but are never shipped: the page only uses .avif / .webp, so every original is removed from
// dist/ after the build (they are git-ignored too).
const ORIGINAL_RE = /\.(png|jpe?g)$/i;
function dropPhotoOriginals() {
  return {
    name: 'drop-photo-originals',
    apply: 'build',
    closeBundle() {
      const dir = path.join(root, 'dist', 'photos');
      if (!fs.existsSync(dir)) return;
      for (const file of fs.readdirSync(dir)) if (ORIGINAL_RE.test(file)) fs.rmSync(path.join(dir, file));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadAssets(), dropPhotoOriginals()],
  define: { __PHOTOS__: JSON.stringify(PHOTOS) },
  server: { port: 5174 },
});
