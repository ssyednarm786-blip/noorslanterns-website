/** A string of ten golden beads, for the Noor Gems. */
export const Beads = () => (
  <svg role="img" aria-label="A string of ten golden beads" viewBox="0 0 640 74" className="shelf-beads">
    <radialGradient id="bead" cx=".36" cy=".3" r=".75"><stop offset="0" stopColor="#fff1bf" /><stop offset=".3" stopColor="#f3bc3a" /><stop offset=".75" stopColor="#d08f12" /><stop offset="1" stopColor="#8f5d08" /></radialGradient>
    <path d="M6 37H634" stroke="#8f6a22" strokeWidth="4" strokeLinecap="round" />
    {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={50 + i * 60} cy="37" r="28" fill="url(#bead)" />)}
  </svg>
);
