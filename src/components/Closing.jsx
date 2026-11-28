import { SOURCES, STATS_AS_OF, CHECKED_ON } from '../data/messi';
import { photo, photoCredits } from '../data/photos';
import PitchPattern from './PitchPattern';

export default function Closing() {
  const closingPhoto = photo('closing');
  const credits = photoCredits();

  return (
    <>
      <section aria-labelledby="closing-title" className="relative overflow-hidden border-t border-line py-28">
        {closingPhoto ? (
          <>
            <img
              src={closingPhoto}
              alt=""
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 grayscale"
            />
            {/* blaugrana tint + darkening so the text stays readable */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blau/60 via-night/70 to-grana/60" aria-hidden="true" />
          </>
        ) : (
          <PitchPattern className="pointer-events-none absolute inset-0 h-full w-full text-blau-light/10" />
        )}
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="label">Full time</p>
          <h2 id="closing-title" className="display mt-4 text-[22vw] text-chalk sm:text-[12rem]">
            Gracias<span className="text-grana-light">,</span> <span className="text-gold">10</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-chalk">
            For the dribbles, the free kicks, and two decades of making football look easy. A small tribute made by a fan.
          </p>
        </div>
      </section>

      <section id="sources" aria-labelledby="sources-title" className="scroll-mt-16 border-t border-line py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <p className="label">Data</p>
          <h2 id="sources-title" className="display mt-3 text-5xl text-chalk sm:text-7xl">
            Sources
          </h2>
          <p className="mt-4 max-w-2xl text-mute">
            Stats as of {STATS_AS_OF} (latest match covered). Sources checked on {CHECKED_ON}. A number is shown only when at
            least two of these sources agree; the shot map uses illustrative data.
          </p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {SOURCES.map((s) => (
              <li key={s.id} className="border border-line bg-night-2 p-4">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-blau-light underline-offset-4 hover:underline">
                  {s.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="mt-1 text-sm text-mute">{s.note}</p>
              </li>
            ))}
          </ul>
          {credits.length > 0 && (
            <div className="mt-10">
              <h3 className="label">Photo credits</h3>
              <ul className="mt-2 space-y-1 text-sm text-mute">
                {credits.map((c) => (
                  <li key={c.slot}>{c.credit}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
