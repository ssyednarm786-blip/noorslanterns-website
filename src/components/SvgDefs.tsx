/** Shapes shared by the whole site: the pointed arch every game window is cut with, and lantern glows. */
export const ARCH = "M0 1V.4C0 .22 .2 .14 .5 0C.8 .14 1 .22 1 .4V1Z";

export function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <clipPath id="arch" clipPathUnits="objectBoundingBox"><path d={ARCH} /></clipPath>
        <radialGradient id="glowGold"><stop offset="0" stopColor="#ffcf5c" stopOpacity=".6" /><stop offset="1" stopColor="#ffcf5c" stopOpacity="0" /></radialGradient>
        <radialGradient id="glowTeal"><stop offset="0" stopColor="#7fe3d4" stopOpacity=".55" /><stop offset="1" stopColor="#7fe3d4" stopOpacity="0" /></radialGradient>
      </defs>
    </svg>
  );
}

/** A picture seen through a pointed arch with a brass edge. */
export function ArchWindow({ children, className = "", dim = false }: { children: React.ReactNode; className?: string; dim?: boolean }) {
  return (
    <div className={`relative ${className}`}>
      <div className={`arch-clip h-full w-full bg-night ${dim ? "brightness-75 saturate-[.8]" : ""}`}>{children}</div>
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <path d={ARCH} fill="none" stroke="#0a1c33" strokeWidth="9" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <path d={ARCH} fill="none" stroke={dim ? "#7d6a58" : "#d79a55"} strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
