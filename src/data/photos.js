// Photo slots. The page uses the optimised .webp files listed here (plus a .avif with the same
// name, offered first via <picture>). They are made from the originals (.png / .jpg, git-ignored,
// never shipped) by `npm run photos:hero`, `npm run photos:log` and `npm run photos`.
// vite.config.js checks which files exist at build time (__PHOTOS__), so a missing photo never
// triggers a request or a 404: the slot simply keeps the typography/vector design.
// Only use photos you own or have a license for. No photo credit is shown on the page (owner's decision);
// PHOTO_CREDITS below is kept as a record in the code and README only.

export const PHOTO_FILES = {
  // Hero cutout, portrait 1200×1500, transparent (the only photo that is not lazy-loaded).
  hero: 'messi-hero.webp',
  // Story chapters (behind the giant words), landscape, about 736 px wide (original size).
  barcelona: 'messi-barcelona.webp',
  paris: 'messi-paris.webp',
  miami: 'messi-miami.webp',
  ballondor: 'messi-ballondor.webp',
  // Closing "Gracias, 10": no photo yet (made from messi-closing.jpg by `npm run photos` when added).
  closing: 'messi-closing.webp',
  // Split section, portrait.
  splitBarca: 'split-barca.webp',
  splitArgentina: 'split-argentina.webp',
  // Visual Log centre: desktop full frame 2400×1350, mobile 7:8 crop on the face + trophy.
  log01: 'log-01-worldcup-2022.webp',
  log01Mobile: 'log-01-worldcup-2022-m.webp',
  // Visual Log tiles, up to 600 px wide (log-08 and log-11 are square: tiles frame them via PHOTO_FOCUS).
  log02: 'log-02-debut-2004.webp',
  log03: 'log-03-91goals-2012.webp',
  log04: 'log-04-copa-2021.webp',
  log05: 'log-05-ballondor-2023.webp',
  log06: 'log-06-msn.webp',
  log07: 'log-07-bebas.webp',
  log08: 'log-08-laureus.webp',
  log09: 'log-09-goldenshoe.webp',
  log10: 'log-10-iffhs.webp',
  log11: 'log-11-goldenball.webp',
  // Messi Eras panels, portrait, up to 736 px wide.
  era01: 'era-01-young.webp',
  era02: 'era-02-false9.webp',
  era03: 'era-03-beardless.webp',
  era04: 'era-04-fat.webp',
  era05: 'era-05-lapulga.webp',
  era06: 'era-06-onemanarmy.webp',
  era07: 'era-07-capitan.webp',
  era08: 'era-08-villain.webp',
  era09: 'era-09-wc2026.webp',
  era10: 'era-10-ankara.webp',
};

export const PHOTO_ALT = {
  hero: 'Lionel Messi in an Argentina shirt with arms crossed',
  barcelona: 'Lionel Messi in a Barcelona shirt kissing his boot as he celebrates',
  paris: 'Lionel Messi in a Paris Saint-Germain kit raising his arm to the crowd',
  miami: 'Lionel Messi in a pink Inter Miami kit celebrating with his arms spread',
  ballondor: "Lionel Messi in a Barcelona shirt posing behind four Ballon d'Or trophies",
  splitBarca: 'Lionel Messi in a Barcelona kit with both arms raised to the crowd',
  splitArgentina: 'Lionel Messi in an Argentina kit cupping his hands behind his ears',
  log01: 'Lionel Messi kissing the FIFA World Cup trophy, 2022',
  log02: 'Ronaldinho carrying a young Lionel Messi on his back, both in Barcelona kits',
  log03: 'Lionel Messi in a Barcelona shirt pointing one finger up after a goal',
  log04: 'Lionel Messi in an Argentina shirt kissing the Copa América trophy',
  log05: "Lionel Messi in a tuxedo holding the Ballon d'Or trophy",
  log06: 'Luis Suárez, Neymar and Lionel Messi celebrating together in Barcelona kits',
  log07: 'Lionel Messi in a Barcelona kit dribbling past Cristiano Ronaldo of Real Madrid',
  log08: 'Lionel Messi in a tuxedo holding two Laureus statuettes',
  log09: 'Lionel Messi in a Barcelona shirt waving and holding up the Golden Shoe',
  log10: "Lionel Messi smiling and holding the IFFHS World's Best Player and Best International Goal Scorer 2022 trophies",
  log11: 'Lionel Messi in an Argentina shirt kissing the World Cup trophy, with the Golden Ball beside him',
  era01: 'A teenage Lionel Messi in a Barcelona kit with the number 30, standing on the pitch',
  era02: 'Lionel Messi in a Barcelona kit heading the ball over a goalkeeper into the net',
  era03: 'Lionel Messi in a Barcelona shirt holding the Champions League trophy',
  era04: 'Lionel Messi in a Barcelona shirt running with a clenched fist after a goal',
  era05: 'Lionel Messi holding up his number 10 Barcelona shirt to the crowd',
  era06: "Lionel Messi in a Barcelona kit with the captain's armband, hands raised to his mouth",
  era07: "Lionel Messi in a shirt that is half Argentina and half Barcelona, wearing a captain's armband",
  era08: 'Lionel Messi in an Argentina shirt holding up the World Cup trophy',
  era09: "Lionel Messi in a dark Argentina kit with the captain's armband, kneeling on the pitch with clenched fists",
  era10: 'A young Lionel Messi in a Barcelona kit dribbling past several players in green',
};

// Focal point per photo (CSS object-position): keeps the face in frame when a slot is cropped
// to a different shape, e.g. narrow tiles and the split halves on a 390 px screen.
export const PHOTO_FOCUS = {
  barcelona: '62% 30%',
  paris: '58% 25%',
  miami: '45% 25%',
  ballondor: '55% 35%',
  splitBarca: '50% 25%',
  splitArgentina: '50% 30%',
  log02: '45% 15%',
  log03: '45% 20%',
  log04: '60% 25%',
  log05: '50% 20%',
  log06: '55% 40%',
  log07: '40% 55%',
  log08: '50% 30%',
  log09: '45% 30%',
  log10: '50% 30%',
  log11: '70% 40%',
  era01: '45% 25%',
  era02: '40% 30%',
  era03: '45% 30%',
  era04: '50% 25%',
  era05: '60% 35%',
  era06: '45% 35%',
  era07: '50% 30%',
  era08: '55% 35%',
  era09: '45% 50%',
  era10: '55% 45%',
};

// Record of where each photo comes from (not rendered on the page).
export const PHOTO_CREDITS = {
  barcelona: 'Source: [akan saya isi]',
  paris: 'Source: [akan saya isi]',
  miami: 'Source: [akan saya isi]',
  // The original carried an agency watermark (bottom-left), cropped out at the owner's request.
  ballondor: 'Source: [akan saya isi] (watermark on the original: © AFP/Getty Images)',
  splitBarca: 'Source: [akan saya isi]',
  splitArgentina: 'Source: [akan saya isi]',
  log01: 'Source: [akan saya isi]',
  log02: 'Source: [akan saya isi]',
  log03: 'Source: [akan saya isi]',
  log04: 'Source: [akan saya isi]',
  log05: 'Source: [akan saya isi]',
  log06: 'Source: [akan saya isi]',
  log07: 'Source: [akan saya isi]',
  log08: 'Source: [akan saya isi]',
  log09: 'Source: [akan saya isi]',
  log10: 'Source: [akan saya isi]',
  log11: 'Source: [akan saya isi]',
  era01: 'Source: [akan saya isi]',
  era02: 'Source: [akan saya isi]',
  era03: 'Source: [akan saya isi]',
  era04: 'Source: [akan saya isi]',
  era05: 'Source: [akan saya isi]',
  era06: 'Source: [akan saya isi]',
  era07: 'Source: [akan saya isi]',
  era08: 'Source: [akan saya isi]',
  era09: 'Source: [akan saya isi]',
  era10: 'Source: [akan saya isi]',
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
