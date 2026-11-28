// Optional photo slots. Put the files in public/photos/ with exactly these names.
// vite.config.js checks which files exist at build time (__PHOTOS__), so a missing photo never
// triggers a request or a 404: the slot simply keeps the typography/vector design.
// Only use photos you own or have a license for, and fill in `credit` (shown under Sources).

export const PHOTO_FILES = {
  hero: 'messi-hero.png', // transparent cutout, portrait 4:5, min 1200×1500
  barcelona: 'messi-barcelona.jpg', // landscape 16:9, min 2400×1350
  paris: 'messi-paris.jpg', // landscape 16:9, min 2400×1350
  miami: 'messi-miami.jpg', // landscape 16:9, min 2400×1350
  ballondor: 'messi-ballondor.jpg', // landscape 16:9, min 2400×1350
  closing: 'messi-closing.jpg', // wide landscape 21:9, min 2400×1030
};

// Credit line per photo, e.g. 'Photo: Jane Doe, CC BY-SA 4.0, via Wikimedia Commons'.
export const PHOTO_CREDITS = {
  hero: '',
  barcelona: '',
  paris: '',
  miami: '',
  ballondor: '',
  closing: '',
};

/* global __PHOTOS__ */
const AVAILABLE = typeof __PHOTOS__ === 'object' && __PHOTOS__ ? __PHOTOS__ : {};

/** URL of a photo slot, or null when the file is not in public/photos/. */
export function photo(slot) {
  return AVAILABLE[slot] || null;
}

/** Credits for the photos that are actually present and have a credit filled in. */
export function photoCredits() {
  return Object.keys(PHOTO_FILES)
    .filter((k) => AVAILABLE[k] && PHOTO_CREDITS[k])
    .map((k) => ({ slot: k, file: PHOTO_FILES[k], credit: PHOTO_CREDITS[k] }));
}
