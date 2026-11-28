import { SOURCES, STATS_AS_OF, CHECKED_ON } from '../data/messi';
import PitchPattern from './PitchPattern';

export default function Closing() {
  return (
    <>
      <section aria-labelledby="closing-title" className="relative overflow-hidden border-t border-line py-28">
        <PitchPattern className="pointer-events-none absolute inset-0 h-full w-full text-sky/10" />
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="label">Full time</p>
          <h2 id="closing-title" className="display mt-4 text-[22vw] text-chalk sm:text-[12rem]">
            Gracias<span className="text-sky">,</span> 10
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sky-pale">
            For the dribbles, the free kicks, and two decades of making football look easy. A small tribute made by a fan.
          </p>
        </div>
      </section>

      <section id="sources" aria-labelledby="sources-title" className="scroll-mt-16 border-t border-line py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <p className="label">Data & credits</p>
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
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-sky underline-offset-4 hover:underline">
                  {s.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="mt-1 text-sm text-mute">{s.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-2 text-sm text-mute">
            <p>
              Based on{' '}
              <a href="https://github.com/FerrelHD/leclerc-redline" target="_blank" rel="noopener noreferrer" className="text-chalk underline underline-offset-4 hover:text-sky">
                FerrelHD/leclerc-redline
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              , used with permission. Typography: Big Shoulders Display, Space Grotesk, JetBrains Mono (SIL Open Font License).
            </p>
            <p>No photos, logos or crests are used. All graphics are hand-made vectors and type.</p>
          </div>
        </div>
      </section>
    </>
  );
}
