// Builds the optimised hero copies from the original cutout.
//   input : public/photos/messi-hero.png   (original, git-ignored, not shipped)
//   output: public/photos/messi-hero.avif + messi-hero.webp (portrait 1200x1500, transparent, < 400 KB)
// Steps: trim the transparent border -> keep the top of the figure down to just below the
// crossed arms -> pad the sides with transparency to 4:5 -> resize -> encode (quality lowered
// step by step until the file is under the size budget). Run: npm run photos:hero
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'public/photos/messi-hero.png');
const OUT = path.join(root, 'public/photos');
const W = 1200;
const H = 1500;
const KEEP_HEIGHT = 0.84; // fraction of the trimmed figure kept from the top (head to below the arms)
const BUDGET = 400 * 1024;

if (!fs.existsSync(SRC)) {
  console.error(`Missing ${path.relative(root, SRC)}`);
  process.exit(1);
}

// 1. trim the transparent border
const { data: trimmed, info } = await sharp(SRC).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });

// 2. keep head -> below the crossed arms
const cropH = Math.round(info.height * KEEP_HEIGHT);
const cropped = await sharp(trimmed).extract({ left: 0, top: 0, width: info.width, height: cropH }).toBuffer();

// 3. pad (or trim) the sides to exactly 4:5, transparent
const targetW = Math.round((cropH * W) / H);
const pad = Math.max(0, Math.round((targetW - info.width) / 2));
// (two pipelines: sharp always applies resize before extend inside one pipeline)
const padded = await sharp(cropped)
  .extend({ left: pad, right: pad, top: 0, bottom: 0, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toBuffer();
const framed = await sharp(padded).resize(W, H, { fit: 'cover', position: 'top' }).toBuffer();

// 4. encode under budget
async function encode(format, start, min, step) {
  for (let q = start; q >= min; q -= step) {
    const buf =
      format === 'avif'
        ? await sharp(framed).avif({ quality: q, effort: 6 }).toBuffer()
        : await sharp(framed).webp({ quality: q, alphaQuality: 90, effort: 6 }).toBuffer();
    if (buf.length <= BUDGET) {
      fs.writeFileSync(path.join(OUT, `messi-hero.${format}`), buf);
      return { format, quality: q, kb: Math.round(buf.length / 1024) };
    }
  }
  throw new Error(`${format}: could not get under ${BUDGET / 1024} KB`);
}

const results = [await encode('avif', 60, 30, 5), await encode('webp', 85, 50, 5)];
console.log(`trimmed ${info.width}x${info.height} -> kept ${info.width}x${cropH} -> padded ${info.width + pad * 2}x${cropH} -> ${W}x${H}`);
for (const r of results) console.log(`messi-hero.${r.format}: ${r.kb} KB (quality ${r.quality})`);
