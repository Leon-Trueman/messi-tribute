import { SOURCES, STATS_AS_OF, CHECKED_ON } from '../data/messi';
import { photo } from '../data/photos';
import PitchPattern from './PitchPattern';
import Signature from './Signature';

export default function Closing() {
  const closingPhoto = photo('closing');

  return (
    <>
      <section aria-labelledby="closing-title" className="surface-grana relative overflow-hidden py-28">
        {closingPhoto ? (
          <>
            <img
              src={closingPhoto}
              alt=""
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover grayscale"
            />
            {/* strong grana/blau tint so white text stays readable on any photo */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-grana/90 via-grana/85 to-blau/90" aria-hidden="true" />
          </>
        ) : (
          <PitchPattern className="pointer-events-none absolute inset-0 h-full w-full text-paper/15" />
        )}
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="label">Full time</p>
          <h2 id="closing-title" className="display mt-4 text-[22vw] text-fg sm:text-[12rem]">
            Gracias<span className="text-gold">,</span> <span className="text-gold">10</span>
          </h2>
          <p className="body-text mx-auto mt-6">
            For the dribbles, the free kicks, and two decades of making football look easy. A small tribute made by a fan.
          </p>
          <Signature className="mx-auto mt-10 block h-auto w-[min(26rem,78vw)] text-paper" />
        </div>
      </section>

      <section id="sources" aria-labelledby="sources-title" className="scroll-mt-16 bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <p className="label">Data</p>
          <h2 id="sources-title" className="display mt-3 text-5xl text-fg sm:text-7xl">
            Sources
          </h2>
          <p className="body-text mt-4">
            Stats as of {STATS_AS_OF} (latest match covered). Sources checked on {CHECKED_ON}. A number is shown only when at
            least two of these sources agree; the shot map uses illustrative data.
          </p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {SOURCES.map((s) => (
              <li key={s.id} className="border border-line bg-card p-4">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-accent underline-offset-4 hover:underline">
                  {s.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="mt-1 text-sm text-muted">{s.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
