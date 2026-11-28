// Optional photo slots. Put the files in public/photos/ with exactly these names.
// vite.config.js checks which files exist at build time (__PHOTOS__), so a missing photo never
// triggers a request or a 404: the slot simply keeps the typography/vector design.
// If a .avif with the same name sits next to a file, it is offered first via <picture>.
// Only use photos you own or have a license for. No photo credit is shown on the page (owner's decision);
// PHOTO_CREDITS below is kept as a record in the code and README only.

export const PHOTO_FILES = {
  // Optimised copy made by `npm run photos:hero` from the original messi-hero.png
  // (trimmed, portrait 1200×1500, transparent; messi-hero.avif is used first when supported).
  hero: 'messi-hero.webp',
  barcelona: 'messi-barcelona.jpg', // landscape 16:9, min 2400×1350
  paris: 'messi-paris.jpg', // landscape 16:9, min 2400×1350
  miami: 'messi-miami.jpg', // landscape 16:9, min 2400×1350
  ballondor: 'messi-ballondor.jpg', // landscape 16:9, min 2400×1350
  closing: 'messi-closing.jpg', // wide landscape 21:9, min 2400×1030
  // Visual Log, centre photo (made by `npm run photos:log` from log-01-worldcup-2022.png):
  // desktop full frame 2400×1350, mobile 7:8 crop on the face + trophy 1176×1344.
  log01: 'log-01-worldcup-2022.webp',
  log01Mobile: 'log-01-worldcup-2022-m.webp',
};

// Unoptimised originals: kept locally for the optimiser, git-ignored, removed from dist/ at build.
export const PHOTO_ORIGINALS = ['messi-hero.png', 'log-01-worldcup-2022.png'];

export const PHOTO_ALT = {
  hero: 'Lionel Messi in an Argentina shirt with arms crossed',
  log01: 'Lionel Messi kissing the FIFA World Cup trophy, 2022',
};

// Record of where each photo comes from (not rendered on the page).
export const PHOTO_CREDITS = {
  log01: 'Source: [akan saya isi]',
};

/* global __PHOTOS__ */
const AVAILABLE = typeof __PHOTOS__ === 'object' && __PHOTOS__ ? __PHOTOS__ : {};

/** URL of a photo slot, or null when the file is not in public/photos/. */
export function photo(slot) {
  return AVAILABLE[slot]?.src || null;
}

/** URL of the AVIF variant of a slot, or null. */
export function photoAvif(slot) {
  return AVAILABLE[slot]?.avif || null;
}
