import { photo, photoAvif, PHOTO_ALT, PHOTO_FOCUS } from '../data/photos';

/**
 * Optimised slot photo: AVIF first, WebP fallback, lazy-loaded, framed on the slot's focal point.
 * Renders nothing when the slot has no file (callers keep their typography/vector design).
 * `decorative` gives an empty alt (when the same moment is already described in visible text).
 */
export default function Photo({ slot, className = '', imgClassName = '', decorative = false, width, height }) {
  const src = photo(slot);
  if (!src) return null;
  const avif = photoAvif(slot);
  return (
    <picture className={className}>
      {avif && <source type="image/avif" srcSet={avif} />}
      <img
        src={src}
        alt={decorative ? '' : PHOTO_ALT[slot] || ''}
        loading="lazy"
        decoding="async"
        width={width}
        height={height}
        className={`h-full w-full object-cover ${imgClassName}`}
        style={PHOTO_FOCUS[slot] ? { objectPosition: PHOTO_FOCUS[slot] } : undefined}
      />
    </picture>
  );
}
