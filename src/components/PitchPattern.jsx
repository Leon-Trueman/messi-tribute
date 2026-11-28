// Hand-drawn vector pitch: halfway line, centre circle, penalty boxes. Decorative.
export default function PitchPattern({ className = '' }) {
  return (
    <svg viewBox="0 0 1050 680" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="10" y="10" width="1030" height="660" />
        <line x1="525" y1="10" x2="525" y2="670" />
        <circle cx="525" cy="340" r="91.5" />
        <circle cx="525" cy="340" r="3" fill="currentColor" />
        <rect x="10" y="138.5" width="165" height="403" />
        <rect x="10" y="248.5" width="55" height="183" />
        <rect x="875" y="138.5" width="165" height="403" />
        <rect x="985" y="248.5" width="55" height="183" />
        <path d="M175 267 A91.5 91.5 0 0 1 175 413" />
        <path d="M875 267 A91.5 91.5 0 0 0 875 413" />
      </g>
    </svg>
  );
}
