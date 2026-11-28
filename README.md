# MESSI 10 · A fan tribute

A one-page, scroll-driven tribute to Lionel Messi built with type, hand-made vectors and verified numbers. **No logos or crests**, photos only through optional, licensed slots (see below), and no affiliation:

> Fan tribute. Not affiliated with Lionel Messi, any club, federation, or sponsor.

## Concept

- **Hero:** full-viewport kinetic "LIONEL / MESSI" with a giant outlined "10" and a self-made **3D ball** (three.js) that follows the cursor or touch and spins with scroll. The hero is pinned; the rest of the page slides over it while the giant type scales and slides sideways.
- **Marquee:** "BARCELONA · PARIS · MIAMI · ARGENTINA · 10", text only, skewing with scroll speed.
- **Scroll story:** a pinned section where giant chapter words (Barcelona, Paris, Miami, 8× Ballon d'Or) slide horizontally and scale in as you scroll.
- **01 Career telemetry:** league goals per season (Barcelona → Paris Saint-Germain → Inter Miami) as an animated bar chart with a live readout, a table view and all-competition totals with count-up numbers.
- **02 Trophy timeline:** Ballon d'Or, World Cup, Copa América, league titles, Champions League and Inter Miami honours, by year, with filters.
- **03 Abstract shot map:** a Canvas half pitch with a generated set of shots, clearly labelled **illustrative (not real match data)**. Visitors can take their own shot with the mouse or keyboard and get the distance and goal angle (plain geometry).
- **Closing:** "Gracias, 10", the full source list (plus photo credits when photos are present), and the disclaimer in the footer. The base-code credit lives in this README only.

Feel: dark background with a fine animated film grain (inline SVG noise), blaugrana glows and a faint vertical blaugrana stripe motif (pattern only, no crest).

Palette (FC Barcelona Pantone conversions, on a dark background):

| Token | Hex | Use |
| --- | --- | --- |
| `blau` | `#004D98` | fills, stripes, glows, pressed buttons (white text on it ≈ 8.4:1) |
| `grana` | `#A50044` | fills, stripes, glows, photo tints |
| `gold` | `#EDBB00` | accent: focus ring, loader, "10", trophy markers (≈ 10:1 on night) |
| `blau-light` | `#5EA2EA` | text and chart marks on dark (≈ 7:1) |
| `grana-light` | `#E8508A` | text, outlines and chart marks on dark (≈ 5.3:1) |

The Pantone blau and grana reach only ≈ 2.3:1 on the dark background, so they are never used for text; the `-light` variants are the AA-safe versions. Tokens live in the `@theme` block of [`src/index.css`](src/index.css).

## Data and sources

**Stats as of 21 November 2026** (latest match covered). Sources checked on **28 November 2026**.

Rule: a number is shown only when **at least two independent sources agree**. Anything that could not be matched is not shown and is listed on the page under "Not shown, on purpose". No results were guessed.

| Data | Sources that agree |
| --- | --- |
| League apps + goals per season, Barcelona 2004–05 to PSG 2022–23 | Wikipedia (Career statistics) · StatsCrew |
| MLS goals 2023–2026 | Wikipedia · ESPN MLS stats (2026 also MLSsoccer.com: "league-best 26 goals") |
| MLS apps 2025 (28) and 2026 (31) | Wikipedia · ESPN (2025: ESPN article "29 goals in 28 regular-season games"; 2026: 29 starts + 2 sub) |
| All-competition totals: Barcelona 672 in 778, PSG 32 in 75, Inter Miami 2024 23 in 25, 2025 43 in 49 | Wikipedia · ESPN "900th career goal" (18 Mar 2026) |
| Ballon d'Or 2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023 | Wikipedia (List of career achievements) · ESPN Ballon d'Or winners list (26 Oct 2026) |
| La Liga ×10, Champions League ×4, Ligue 1 ×2 (seasons) | Wikipedia · Khel Now (2 Apr 2025) · ESPN honours counts (19 Mar 2026) |
| World Cup 2022, Copa América 2021 and 2024 | Wikipedia · Khel Now · ESPN honours counts |
| Leagues Cup 2023 | Wikipedia · ESPN "900th career goal" |
| MLS Cup 2025 | Wikipedia · Al Jazeera (7 Dec 2025) · ESPN honours counts |

Source URLs:

- Wikipedia, Lionel Messi: https://en.wikipedia.org/wiki/Lionel_Messi
- Wikipedia, List of career achievements by Lionel Messi: https://en.wikipedia.org/wiki/List_of_career_achievements_by_Lionel_Messi
- StatsCrew, Lionel Messi: https://www.statscrew.com/worldfootball/stats/p-messilio001
- ESPN, Lionel Messi MLS stats: https://www.espn.com/soccer/player/stats/_/id/45843/lionel-messi
- ESPN, "Lionel Messi hits 900th career goal": https://www.espn.com/soccer/story/_/id/47220729/
- ESPN, career stats, accolades, honors: https://global.espn.com/football/story/_/id/40624256/lionel-messi-soccer-career-stats-accolades-honors
- ESPN, Ballon d'Or winners list: https://global.espn.com/football/story/_/id/42055052/ballon-dor-winners-list-messi-ronaldo-ronaldinho-more
- Khel Now, Messi trophies: https://khelnow.com/football/2022-12-world-football-lionel-messi-trophies-individual
- Al Jazeera, MLS Cup 2025: https://www.aljazeera.com/sports/2025/12/7/lionel-messi-inter-miami-defeat-vancouver-to-win-first-mls-cup-title
- MLSsoccer.com, Lionel Messi: https://www.mlssoccer.com/players/lionel-messi/

**Not shown, and why:**

- **Assists.** The sources that could be checked disagree for most seasons (different counting rules; one source has gaps), so no assist numbers are shown.
- **Inter Miami career total and overall career total.** The two sources cover different dates.
- **Inter Miami league apps 2023 and 2024.** Only one source lists them.
- Transfermarkt, FBref, Britannica and worldfootball.net could not be used: they block automated access.

To update: change `src/data/messi.js` (each entry lists its source ids), then `STATS_AS_OF` and `CHECKED_ON`.

## Optional photo slots

Six slots read from `public/photos/`. When a file is missing, that slot keeps the typography/vector design. `vite.config.js` checks which files exist **at build time**, so a missing photo is never requested (no 404, no console error). Restart `npm run dev` after adding a photo.

| File | Slot | Recommended |
| --- | --- | --- |
| `messi-hero.png` | Hero cutout (replaces the 3D ball) | Transparent PNG, portrait 4:5, min 1200×1500 |
| `messi-barcelona.jpg` | Scroll story: Barcelona | Landscape 16:9, min 2400×1350 |
| `messi-paris.jpg` | Scroll story: Paris | Landscape 16:9, min 2400×1350 |
| `messi-miami.jpg` | Scroll story: Miami | Landscape 16:9, min 2400×1350 |
| `messi-ballondor.jpg` | Scroll story: 8× Ballon d'Or | Landscape 16:9, min 2400×1350 |
| `messi-closing.jpg` | Closing "Gracias, 10" background | Wide landscape 21:9, min 2400×1030 |

Story and closing photos are shown greyscale with a blaugrana tint and darkened so the text stays readable.

**Rights:** only use photos you own or have a license for (for example CC BY / CC BY-SA from Wikimedia Commons, with attribution). Fill in the credit for each photo in `PHOTO_CREDITS` in [`src/data/photos.js`](src/data/photos.js); credits of present photos are listed under Sources on the page. Avoid photos dominated by club badges or sponsor logos.

## Architecture

```
src/
  main.jsx                   fonts (Fontsource, latin subset) + CSS entry
  App.jsx                    sections, Lenis smooth scroll on the GSAP ticker, anchor links with focus
  index.css                  Tailwind v4 @theme tokens, base styles, reduced-motion overrides
  data/messi.js              all numbers, with source ids per entry; SOURCES list; STATS_AS_OF
  data/photos.js             optional photo slot names + credits; photo(slot) returns a URL or null
  lib/motion.js              prefers-reduced-motion helpers
  components/
    Loader.jsx               iris preloader (GSAP counter ring, mask opens onto the page)
    Nav.jsx                  skip link + section nav
    Hero.jsx                 pinned hero, kinetic headline, giant 10, scroll-scaled type (GSAP + ScrollTrigger)
    Ball3D.jsx               lazy 3D ball host + static SVG fallback (no WebGL)
    Marquee.jsx              text marquee (CSS loop + scroll-velocity skew)
    ScrollStory.jsx          pinned horizontal giant-type chapters (containerAnimation)
    PitchPattern.jsx         hand-drawn SVG pitch
    CareerTelemetry.jsx      bar chart (keyboard roving focus), readout, table view, count-ups
    TrophyTimeline.jsx       filterable timeline (framer-motion whileInView)
    ShotMap.jsx              Canvas half pitch, illustrative shots (seeded PRNG), aim + shoot
    Closing.jsx              closing (optional photo), sources, photo credits
    Footer.jsx               disclaimer
  three/ballScene.js         three.js scene: faceted icosphere + seams + grana cage, blau/grana lights, pointer/scroll reactive
```

### 3D ball

`three` is loaded with a dynamic `import()` on the visitor's **first interaction** (mouse move, touch, scroll, wheel, key), or after 6 s idle, and only while the hero is near the viewport. It never competes with the first load (separate ~130 KB gzip chunk); the static SVG ball shows until then. The scene pauses when off screen or when the tab is hidden. Without WebGL the static SVG ball stays. The ball is geometry and lighting only, no textures or model files.

Stack: Vite 6, React 18, Tailwind CSS 4, GSAP 3 (ScrollTrigger), Lenis, framer-motion, three.js (lazy). A small Vite plugin in `vite.config.js` preloads the three above-the-fold font files, so the font swap does not shift the hero.

Motion reused from the base: the iris-aperture preloader with a GSAP counter, Lenis wired into `gsap.ticker`, masked kinetic headline reveals and GSAP count-up numbers.

## Accessibility

- Full keyboard use: skip link, section links move focus, chart bars use roving focus (arrow keys, Home/End) with a live readout and a table alternative, filters are `aria-pressed` buttons, and the shot map canvas is focusable (arrows aim, Shift for bigger steps, Enter shoots).
- `prefers-reduced-motion: reduce`: no preloader, no Lenis smooth scroll, no pinning or scroll/entrance animations, no marquee or grain animation, the 3D ball renders one static frame (no rotation, no cursor follow), instant shot replay.
- AA contrast for all text (blau-light ≈ 7:1, grana-light ≈ 5.3:1, gold ≈ 10:1, muted text ≈ 8.5:1 on the dark background).
- Responsive down to 390px with no horizontal scroll.

## Embedding

`vercel.json` sends `Content-Security-Policy: frame-ancestors 'self' https://leon-trueman.vercel.app http://localhost:3000`, so the portfolio can show it in a click-to-load iframe.

## Development

```bash
npm install
npm run dev       # http://localhost:5174
npm run build
npm run preview
```

## Credits

- Based on [FerrelHD/leclerc-redline](https://github.com/FerrelHD/leclerc-redline), used with permission. Only source code was imported; no images, video, audio or fonts from the base are in this repository or its history. All F1, driver and team content was removed.
- Fonts: Big Shoulders Display, Space Grotesk, JetBrains Mono (SIL Open Font License 1.1) via Fontsource.
- All graphics are hand-made SVG/Canvas and type. No logos or crests. Photos only via the optional slots, each with its own credit.

## License

Not set (base code by FerrelHD, used with permission).
