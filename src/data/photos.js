// Optional photo slots. Put the files in public/photos/ with exactly these names.
// vite.config.js checks which files exist at build time (__PHOTOS__), so a missing photo never
// triggers a request or a 404: the slot simply keeps the typography/vector design.
// If a .avif with the same name sits next to a file, it is offered first via <picture>.
// Only use photos you own or have a license for, and fill in the credit (shown under Sources).

export const PHOTO_FILES = {
  // Optimised copy made by `npm run photos:hero` from the original messi-hero.png
  // (trimmed, portrait 1200×1500, transparent; messi-hero.avif is used first when supported).
  hero: 'messi-hero.webp',
  barcelona: 'messi-barcelona.jpg', // landscape 16:9, min 2400×1350
  paris: 'messi-paris.jpg', // landscape 16:9, min 2400×1350
  miami: 'messi-miami.jpg', // landscape 16:9, min 2400×1350
  ballondor: 'messi-ballondor.jpg', // landscape 16:9, min 2400×1350
  closing: 'messi-closing.jpg', // wide landscape 21:9, min 2400×1030
};

// Unoptimised originals: kept locally for the optimiser, git-ignored, removed from dist/ at build.
export const PHOTO_ORIGINALS = ['messi-hero.png'];

export const PHOTO_ALT = {
  hero: 'Lionel Messi in an Argentina shirt with arms crossed',
};

// Credit line per photo, e.g. 'Source: Jane Doe, CC BY-SA 4.0, via Wikimedia Commons'.
export const PHOTO_CREDITS = {
  hero: 'Source: [akan saya isi]',
  barcelona: '',
  paris: '',
  miami: '',
  ballondor: '',
  closing: '',
};

export const PHOTO_NOTE = 'Photos belong to their respective owners. Contact for removal.';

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

/** Credits for the photos that are actually present and have a credit filled in. */
export function photoCredits() {
  return Object.keys(PHOTO_FILES)
    .filter((k) => AVAILABLE[k] && PHOTO_CREDITS[k])
    .map((k) => ({ slot: k, file: PHOTO_FILES[k], credit: PHOTO_CREDITS[k] }));
}
