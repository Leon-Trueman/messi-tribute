import { photo } from '../data/photos';
import PitchPattern from './PitchPattern';
import Signature from './Signature';
import Sources from './Sources';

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

      <Sources />
    </>
  );
}
