/** Lantern glows for the explorer pictures. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <radialGradient id="glowGold"><stop offset="0" stopColor="#ffcf5c" stopOpacity=".6" /><stop offset="1" stopColor="#ffcf5c" stopOpacity="0" /></radialGradient>
        <radialGradient id="glowTeal"><stop offset="0" stopColor="#7fe3d4" stopOpacity=".55" /><stop offset="1" stopColor="#7fe3d4" stopOpacity="0" /></radialGradient>
      </defs>
    </svg>
  );
}
