// Builds the optimised AVIF + WebP copies of the slot photos (Visual Log tiles, split, story).
// The originals (.png / .jpg in public/photos/) are git-ignored and removed from dist/ at build.
// The sources are small (about 460-736 px wide), so nothing is upscaled: each copy is at most
// `maxW` wide. Mobile framing is done with object-position per slot (see src/data/photos.js).
// Run: npm run photos   (the hero and Visual Log centre have their own scripts)
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(root, 'public/photos');
const BUDGET = 350 * 1024;

// src -> out base name; maxW = slot size; trimBottom = px cut from the bottom of the original
const JOBS = [
  // Visual Log tiles (shown at most ~300 css px wide)
  { src: 'log-02-debut-2004.png', maxW: 600 },
  { src: 'log-03-91goals-2012.png', maxW: 600 },
  { src: 'log-04-copa-2021.png', maxW: 600 },
  { src: 'log-05-ballondor-2023.png', maxW: 600 },
  { src: 'log-06-msn.png', maxW: 600 },
  { src: 'log-07-bebas.png', maxW: 600 },
  { src: 'log-08-laureus.jpg', maxW: 600 },
  { src: 'log-09-goldenshoe.jpg', maxW: 600 },
  { src: 'log-10-iffhs.jpg', maxW: 600 },
  { src: 'log-11-goldenball.jpg', maxW: 600 },
  // Split (half the width on desktop, full width on mobile)
  { src: 'split-barca.jpg', maxW: 736 },
  { src: 'split-argentina.jpg', maxW: 736 },
  // Story chapters (shown behind the giant words)
  { src: 'messi-barcelona.jpg', maxW: 736 },
  { src: 'messi-paris.jpg', maxW: 736 },
  { src: 'messi-miami.jpg', maxW: 736 },
  // The original has a small agency watermark in the bottom-left corner, over the black pedestal:
  // the bottom 14 px are cut so it is gone (the composition is unchanged).
  { src: 'messi-ballondor.jpg', maxW: 736, trimBottom: 14 },
  // Messi Eras panels (portrait; shown at most ~40 % of a panel)
  { src: 'era-01-young.jpg', maxW: 736 },
  { src: 'era-02-false9.jpg', maxW: 736 },
  { src: 'era-03-beardless.jpg', maxW: 736 },
  { src: 'era-04-fat.jpg', maxW: 736 },
  { src: 'era-05-lapulga.jpg', maxW: 736 },
  { src: 'era-06-onemanarmy.jpg', maxW: 736 },
  { src: 'era-07-capitan.jpg', maxW: 736 },
  { src: 'era-08-villain.jpg', maxW: 736 },
  { src: 'era-09-wc2026.jpg', maxW: 736 },
  { src: 'era-10-ankara.jpg', maxW: 736 },
  // Closing photo, only if it exists
  { src: 'messi-closing.jpg', maxW: 2400, optional: true },
];

async function encode(input, file, format) {
  for (let q = format === 'avif' ? 62 : 82; q >= 40; q -= 4) {
    const buf =
      format === 'avif'
        ? await sharp(input).avif({ quality: q, effort: 6 }).toBuffer()
        : await sharp(input).webp({ quality: q, effort: 6 }).toBuffer();
    if (buf.length <= BUDGET) {
      fs.writeFileSync(path.join(DIR, file), buf);
      return `${file} ${Math.round(buf.length / 1024)} KB`;
    }
  }
  throw new Error(`${file}: over ${BUDGET / 1024} KB`);
}

for (const job of JOBS) {
  const src = path.join(DIR, job.src);
  if (!fs.existsSync(src)) {
    if (job.optional) continue;
    console.error(`missing ${job.src}`);
    process.exit(1);
  }
  const meta = await sharp(src).metadata();
  let img = sharp(src);
  if (job.trimBottom) img = img.extract({ left: 0, top: 0, width: meta.width, height: meta.height - job.trimBottom });
  const buf = await img.resize({ width: job.maxW, withoutEnlargement: true }).toBuffer();
  const out = await sharp(buf).metadata();
  const base = job.src.replace(/\.\w+$/, '');
  console.log(`${job.src} ${meta.width}x${meta.height} -> ${out.width}x${out.height}: ${await encode(buf, `${base}.avif`, 'avif')}, ${await encode(buf, `${base}.webp`, 'webp')}`);
}
