import { useEffect, useRef, useState } from 'react';
import { SOURCES, STATS_AS_OF, CHECKED_ON } from '../data/messi';

const domain = (url) => new URL(url).hostname.replace(/^www\./, '');
// "Publisher: Title (date)" -> the part after the publisher (the domain already names the site)
const title = (name) => {
  const i = name.indexOf(': ');
  return i > 0 ? name.slice(i + 2) : name;
};
const num = (i) => String(i + 1).padStart(2, '0');
const VISIBLE = 8; // cards shown before "Show all sources"

// Photos have no public source list yet (PHOTO_CREDITS in src/data/photos.js is still being filled
// in), so they get one plain card without a link instead of invented sources.
const EXTRA = {
  topic: 'Photos',
  title: 'Photos and signature',
  note: 'Signature reproduced for tribute purposes. Photo sources are recorded per photo in the project; credits are still being added.',
};

/**
 * Sources: every data, quote and caption source, as numbered cards in the shot map's style
 * (square corners, blau top rule, no soft shadow). Each card says what was taken from the source.
 * The first VISIBLE cards are shown; the rest open with a toggle button (aria-expanded). Opening
 * moves focus to the first newly shown card, so keyboard users land on the new content.
 */
export default function Sources() {
  const [open, setOpen] = useState(false);
  const toggled = useRef(false);
  const firstNew = useRef(null);
  const button = useRef(null);
  const total = SOURCES.length + 1; // + the photos and signature card

  useEffect(() => {
    if (!toggled.current) return; // not on first render
    if (open) firstNew.current?.focus();
    else button.current?.scrollIntoView({ block: 'nearest' });
  }, [open]);

  const toggle = () => {
    toggled.current = true;
    setOpen((v) => !v);
  };

  return (
    <section id="sources" aria-labelledby="sources-title" className="scroll-mt-16 bg-surface py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">Data</p>
        <h2 id="sources-title" className="display mt-3 text-[20vw] text-fg sm:text-[9rem]">
          Sources
        </h2>

        <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 border-2 border-ink px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
          <span className="h-2.5 w-2.5 bg-blau" aria-hidden="true" />
          <span>Verified status</span>
          <span aria-hidden="true">·</span>
          <span>Stats as of {STATS_AS_OF}</span>
          <span aria-hidden="true">·</span>
          <span>Checked {CHECKED_ON}</span>
        </p>

        <p className="body-text mt-8 border-l-4 border-grana pl-4">
          A number is shown only when at least two sources agree; the shot map uses illustrative data.
        </p>

        <ol id="sources-list" className="sources-grid mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOURCES.map((s, i) => (
            <li key={s.id} className="min-w-0" hidden={!open && i >= VISIBLE}>
              <a
                ref={i === VISIBLE ? firstNew : undefined}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col border border-line border-t-4 border-t-blau bg-paper p-5 transition-colors duration-150 hover:border-t-cta hover:bg-paper-2 focus-visible:-outline-offset-4"
              >
                <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span className="text-blau">{num(i)}</span>
                  <span className="min-w-0 truncate normal-case tracking-normal">{domain(s.url)}</span>
                  <span className="ml-auto text-base leading-none text-blau group-hover:text-cta" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className="mt-3 block text-[15px] leading-snug text-fg">{title(s.name)}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{s.note}</span>
                <span className="mt-auto pt-4">
                  <span className="inline-block border border-grana-dark px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-grana-dark">
                    {s.topic}
                  </span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li className="min-w-0" hidden={!open}>
            <div className="flex h-full flex-col border border-line border-t-4 border-t-grana bg-paper p-5">
              <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="text-blau">{num(SOURCES.length)}</span>
                <span className="normal-case tracking-normal">this site</span>
              </span>
              <span className="mt-3 block text-[15px] leading-snug text-fg">{EXTRA.title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">{EXTRA.note}</span>
              <span className="mt-auto pt-4">
                <span className="inline-block border border-grana-dark px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-grana-dark">
                  {EXTRA.topic}
                </span>
              </span>
            </div>
          </li>
        </ol>

        <button
          ref={button}
          type="button"
          className="sb-btn mt-8"
          aria-expanded={open}
          aria-controls="sources-list"
          onClick={toggle}
        >
          {open ? 'Show fewer sources' : `Show all sources (${total})`}
        </button>
      </div>
    </section>
  );
}
