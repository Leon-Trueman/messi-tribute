// Builds the optimised Visual Log copies from the original photo.
//   input : public/photos/log-01-worldcup-2022.png  (original 3840x2160, git-ignored, not shipped)
//   output: log-01-worldcup-2022.avif / .webp       desktop, full frame 2400x1350 (16:9)
//           log-01-worldcup-2022-m.avif / -m.webp   mobile, 7:8 crop on the face + trophy, 1176x1344
// Each file must stay under 350 KB (quality is lowered step by step until it fits).
// Run: npm run photos:log
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NAME = 'log-01-worldcup-2022';
const SRC = path.join(root, 'public/photos', `${NAME}.png`);
const OUT = path.join(root, 'public/photos');
const BUDGET = 350 * 1024;

// Mobile crop, as fractions of the original: from the trophy cup (left) to the back of the head
// (right), full height. Keeps the kiss, the face and the cup together at 390 px wide.
const MOBILE_CROP = { left: 0.28, width: 0.4922 };
const MOBILE = { w: 1176, h: 1344 };

if (!fs.existsSync(SRC)) {
  console.error(`Missing ${path.relative(root, SRC)}`);
  process.exit(1);
}

const meta = await sharp(SRC).metadata();
const desktop = await sharp(SRC).resize(2400, 1350, { fit: 'cover', position: 'attention' }).toBuffer();
const mobile = await sharp(SRC)
  .extract({
    left: Math.round(meta.width * MOBILE_CROP.left),
    top: 0,
    width: Math.round(meta.width * MOBILE_CROP.width),
    height: meta.height,
  })
  .resize(MOBILE.w, MOBILE.h, { fit: 'cover', position: 'top' })
  .toBuffer();

async function encode(input, file, format, start, min, step) {
  for (let q = start; q >= min; q -= step) {
    const buf =
      format === 'avif'
        ? await sharp(input).avif({ quality: q, effort: 6 }).toBuffer()
        : await sharp(input).webp({ quality: q, effort: 6 }).toBuffer();
    if (buf.length <= BUDGET) {
      fs.writeFileSync(path.join(OUT, file), buf);
      return `${file}: ${Math.round(buf.length / 1024)} KB (quality ${q})`;
    }
  }
  throw new Error(`${file}: could not get under ${BUDGET / 1024} KB`);
}

console.log(`original ${meta.width}x${meta.height}`);
for (const line of [
  await encode(desktop, `${NAME}.avif`, 'avif', 60, 30, 5),
  await encode(desktop, `${NAME}.webp`, 'webp', 82, 45, 4),
  await encode(mobile, `${NAME}-m.avif`, 'avif', 60, 30, 5),
  await encode(mobile, `${NAME}-m.webp`, 'webp', 82, 45, 4),
])
  console.log(line);
