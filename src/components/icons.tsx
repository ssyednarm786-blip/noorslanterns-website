type P = { className?: string };

/** Noor Gem */
export const Gem = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M7 3h10l5 6-10 12L2 9z" fill="#2fb7a8" />
    <path d="M7 3l-5 6h6zM17 3l5 6h-6z" fill="#6fe0d0" />
    <path d="M7 3h10l-1 6H8z" fill="#b6f5ea" />
    <path d="M8 9h8l-4 12z" fill="#4fd0c0" />
  </svg>
);

const line = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const SoundOn = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" {...line} /></svg>
);
export const SoundOff = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" /><path d="M16 9.5l5 5m0-5l-5 5" {...line} /></svg>
);
export const Expand = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" {...line} /></svg>
);
export const Shrink = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" {...line} /></svg>
);
export const Pause = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M6.5 4.500h4v15h-4zM13.500 4.500h4v15h-4z" fill="currentColor" /></svg>
);
export const Question = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M8.5 9a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3" {...line} /><circle cx="12" cy="18.5" r="1.5" fill="currentColor" /></svg>
);
export const Check = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" {...line} strokeWidth={3} /></svg>
);
export const Close = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" {...line} strokeWidth={2.6} /></svg>
);
export const Chevron = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M9 5l7 7-7 7" {...line} strokeWidth={2.8} /></svg>
);
export const Lock = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true"><path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3" {...line} /><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor" /></svg>
);
