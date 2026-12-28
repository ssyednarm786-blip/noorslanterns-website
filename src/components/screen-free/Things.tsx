// Quiet drawings of everyday things. Objects only: no people, no animals with faces, nobody from a story.

const G = ({ id, a, b, c, x2 = "1", y2 = "1" }: { id: string; a: string; b: string; c?: string; x2?: string; y2?: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}><stop offset="0" stopColor={a} /><stop offset={c ? ".55" : "1"} stopColor={b} />{c && <stop offset="1" stopColor={c} />}</linearGradient>
);

/** The colours the drawings share. It is on the page once (layout.tsx), so a drawing can be used many times. */
export const ThingDefs = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <defs>
      <G id="sfWood" a="#d9ab72" b="#c08a4e" c="#94632f" />
      <G id="sfWoodIn" a="#8f5f2d" b="#c89459" />
      <G id="sfClay" a="#f1ece2" b="#dcd2c1" c="#a99b85" x2="1" y2=".2" />
      <G id="sfClayIn" a="#9c8f7a" b="#d6cbb9" />
      <G id="sfLeaf" a="#7fa65a" b="#5d8a3f" c="#3f672b" />
      <G id="sfComb" a="#b98a55" b="#8a5a2c" />
      <G id="sfCardA" a="#dcb98c" b="#c79f6d" />
      <G id="sfCardB" a="#b98f5c" b="#a17846" />
      <G id="sfBlue" a="#8fb0c4" b="#5d86a0" c="#456b84" />
      <G id="sfCream" a="#f4ead6" b="#e0d0b1" c="#c6b38f" />
      <radialGradient id="sfStone" cx=".36" cy=".28" r=".85"><stop offset="0" stopColor="#d4d2cc" /><stop offset=".55" stopColor="#a5a29b" /><stop offset="1" stopColor="#6e6b65" /></radialGradient>
      <radialGradient id="sfOrange" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#ffc266" /><stop offset=".5" stopColor="#f0932b" /><stop offset="1" stopColor="#b9610f" /></radialGradient>
      <radialGradient id="sfShade"><stop offset="0" stopColor="#000" stopOpacity=".26" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
    </defs>
  </svg>
);

const Shade = ({ x = 100, y, w, h = 9 }: { x?: number; y: number; w: number; h?: number }) => <ellipse cx={x} cy={y} rx={w} ry={h} fill="url(#sfShade)" />;

const DRAWINGS: Record<string, React.ReactNode> = {
  spoon: <>
    <Shade x={104} y={164} w={72} />
    <g transform="rotate(38 100 100)">
      <path d="M95 84h10l3 88a8 8 0 0 1-16 0z" fill="url(#sfWood)" />
      <ellipse cx="100" cy="54" rx="26" ry="37" fill="url(#sfWood)" />
      <ellipse cx="100" cy="52" rx="19" ry="28" fill="url(#sfWoodIn)" />
      <path d="M99 92l-1 74" stroke="#a87642" strokeWidth="1.4" fill="none" />
    </g>
  </>,
  cup: <>
    <Shade y={166} w={70} />
    <path d="M136 82c34-6 38 48-6 50" fill="none" stroke="#b3a58f" strokeWidth="11" strokeLinecap="round" />
    <path d="M50 62h92l-9 88c-1 9-8 14-17 14H76c-9 0-16-5-17-14z" fill="url(#sfClay)" />
    <ellipse cx="96" cy="62" rx="46" ry="13" fill="#ece5d8" />
    <ellipse cx="96" cy="63" rx="40" ry="10" fill="url(#sfClayIn)" />
    <path d="M54 96c26 9 58 9 84 0" fill="none" stroke="#7e97a3" strokeWidth="5" />
  </>,
  comb: <>
    <Shade y={150} w={80} />
    <path d="M26 66c40-16 108-16 148 0v24H26z" fill="url(#sfComb)" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${29 + i * 9.1} 88h5.4l-.8 ${i === 0 || i === 15 ? 52 : 47}q-1.900 4-3.800 0z`} fill="url(#sfComb)" />)}
    <path d="M40 72c36-10 84-10 120 0" fill="none" stroke="#d7ab74" strokeWidth="2" opacity=".7" />
  </>,
  leaf: <>
    <Shade x={104} y={168} w={62} />
    <path d="M58 172c6-14 10-22 16-31" fill="none" stroke="#6b5a2c" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 146C34 100 70 38 158 28c4 74-28 132-88 118z" fill="url(#sfLeaf)" />
    <path d="M71 145C92 106 118 70 154 33" fill="none" stroke="#b9d199" strokeWidth="2.6" />
    <path d="M84 122l-25-10M97 102L66 86M113 82L86 60M130 61l-20-20M84 124l32 9M98 103l38 5M114 82l35-3M131 60l25-10" fill="none" stroke="#a9c587" strokeWidth="1.5" />
  </>,
  stone: <>
    <Shade y={150} w={82} h={11} />
    <path d="M30 118c-4-34 28-58 66-60 42-2 78 22 76 58-1 24-34 36-74 36-38 0-65-10-68-34z" fill="url(#sfStone)" />
    <path d="M52 96c22-20 60-26 92-10M44 124c28 12 74 14 106 0" fill="none" stroke="#e4e2dc" strokeWidth="2" opacity=".55" />
  </>,
  orange: <>
    <Shade y={164} w={62} />
    <circle cx="100" cy="102" r="60" fill="url(#sfOrange)" />
    {[[70, 92], [84, 124], [112, 132], [128, 104], [104, 88], [122, 76], [80, 70], [92, 146], [136, 124], [62, 116]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.500" fill="#a9560d" opacity=".55" />)}
    <path d="M94 46l6-4 6 4 1 6-7 3-7-3z" fill="#5c7a35" />
  </>,
  bowl: <>
    <Shade y={160} w={78} />
    <path d="M20 78h160c-4 48-34 80-80 80s-76-32-80-80z" fill="url(#sfBlue)" />
    <ellipse cx="100" cy="78" rx="80" ry="19" fill="#a9c4d3" />
    <ellipse cx="100" cy="80" rx="72" ry="15" fill="#dfeef3" />
    <path d="M52 78c14 5 26-3 40 0s28 4 46-1" fill="none" stroke="#a8c9d6" strokeWidth="2" />
  </>,
  boxes: <>
    <Shade y={166} w={88} />
    {[[14, 66, 84], [94, 96, 58], [150, 122, 34]].map(([x, y, s]) => (
      <g key={x}>
        <path d={`M${x} ${y + s * .16}l${s * .16}-${s * .16}h${s}l-${s * .16} ${s * .16}z`} fill="#7d5a31" />
        <path d={`M${x} ${y + s * .16}h${s}v${s}H${x}z`} fill="url(#sfCardA)" />
        <path d={`M${x + s} ${y + s * .16}l${s * .16}-${s * .16}v${s}l-${s * .16} ${s * .16}z`} fill="url(#sfCardB)" />
      </g>
    ))}
  </>,
  cloth: <>
    <Shade y={164} w={80} />
    <path d="M30 122l140-6 6 34c-46 10-98 12-148 6z" fill="url(#sfBlue)" />
    <path d="M34 92l132-6 6 32c-44 8-92 10-140 6z" fill="url(#sfCream)" />
    <path d="M40 62l122-6 6 32c-42 8-88 10-132 6z" fill="#b7705a" />
    <path d="M44 84c40 3 82 1 120-6M38 114c44 3 88 1 130-6M34 146c46 4 92 2 138-6" fill="none" stroke="#fff" strokeWidth="1.600" strokeDasharray="4 4" opacity=".6" />
  </>,
};

/** One drawing. name is what a screen reader says; leave it out when the word is next to it. */
export const Thing = ({ id, name, className }: { id: string; name?: string; className?: string }) => (
  <svg viewBox="0 0 200 190" className={className} role={name ? "img" : undefined} aria-label={name} aria-hidden={name ? undefined : true}>{DRAWINGS[id]}</svg>
);
