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

// Optional photos: only files that exist in public/photos/ get a URL. Missing ones stay null,
// so the page never requests them (no 404) and keeps the typography/vector design.
// Restart the dev server after adding a photo.
const PHOTOS = Object.fromEntries(
  Object.entries(PHOTO_FILES).map(([slot, file]) => [
    slot,
    !NO_PHOTOS && fs.existsSync(path.join(root, 'public', 'photos', file)) ? `/photos/${file}` : null,
  ]),
);

// Preload the three woff2 files used above the fold, so the font swap does not shift the hero.
const FONT_RE = /(big-shoulders-display-latin-900|space-grotesk-latin-400|jetbrains-mono-latin-400)-normal-[\w-]+\.woff2$/;

function preloadFonts() {
  return {
    name: 'preload-fonts',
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
        // Optional hero photo: preload only when public/photos/messi-hero.png exists.
        if (PHOTOS.hero) {
          tags.push({
            tag: 'link',
            attrs: { rel: 'preload', as: 'image', href: PHOTOS.hero, fetchpriority: 'high' },
            injectTo: 'head',
          });
        }
        return { html, tags };
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts()],
  define: { __PHOTOS__: JSON.stringify(PHOTOS) },
  server: { port: 5174 },
});
