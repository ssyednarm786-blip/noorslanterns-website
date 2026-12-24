import type { Look } from "@/lib/store";
import { OUTFIT_COLORS } from "@/data/shop";

// The explorer, drawn from blocks like the characters in KanzQuest.
// House rule: characters and animals never have a face.

function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount);
  return `rgb(${mix(n >> 16)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
}

/** A block seen slightly from above and from the right. */
function Block({ x, y, w, h, d = 16, c }: { x: number; y: number; w: number; h: number; d?: number; c: string }) {
  const dx = d * 0.62;
  const dy = d * 0.42;
  return (
    <g>
      <path d={`M${x} ${y}l${dx} ${-dy}h${w}l${-dx} ${dy}z`} fill={shade(c, 0.24)} />
      <path d={`M${x + w} ${y}l${dx} ${-dy}v${h}l${-dx} ${dy}z`} fill={shade(c, -0.3)} />
      <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill={c} />
    </g>
  );
}

const star = (cx: number, cy: number, r: number) => {
  const points = Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8 - Math.PI / 2;
    const q = i % 2 ? r * 0.72 : r;
    return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`;
  });
  return points.join(" ");
};

const GOLD = "#ffcf5c";

function Mount({ id }: { id: string }) {
  if (id === "mount-camel") {
    const c = "#d3a165";
    return (
      <g>
        <Block x={30} y={262} w={15} h={70} d={12} c={c} />
        <Block x={62} y={262} w={15} h={70} d={12} c={c} />
        <Block x={232} y={262} w={15} h={70} d={12} c={c} />
        <Block x={262} y={262} w={15} h={70} d={12} c={c} />
        <Block x={30} y={196} w={250} h={70} d={34} c={c} />
        <Block x={200} y={160} w={54} h={36} d={26} c="#c69459" />
        <Block x={12} y={120} w={28} h={104} d={20} c={c} />
        <Block x={-8} y={98} w={56} h={34} d={22} c={c} />
        <Block x={30} y={84} w={9} h={13} d={7} c={c} />
        <Block x={76} y={192} w={106} h={48} d={35} c="#b23a2e" />
        <path d="M76 231h106v6H76zM76 201h106v6H76z" fill={GOLD} />
      </g>
    );
  }
  if (id === "mount-horse") {
    const c = "#8a5532";
    return (
      <g>
        <Block x={36} y={258} w={16} h={74} d={12} c={c} />
        <Block x={66} y={258} w={16} h={74} d={12} c={c} />
        <Block x={232} y={258} w={16} h={74} d={12} c={c} />
        <Block x={262} y={258} w={16} h={74} d={12} c={c} />
        <Block x={278} y={196} w={12} h={72} d={10} c="#3b2417" />
        <Block x={34} y={194} w={246} h={68} d={32} c={c} />
        <Block x={26} y={116} w={36} h={104} d={22} c={c} />
        <Block x={-14} y={106} w={70} h={36} d={22} c={c} />
        <Block x={40} y={90} w={10} h={16} d={7} c={c} />
        <Block x={62} y={104} w={10} h={96} d={24} c="#3b2417" />
        <Block x={80} y={190} w={102} h={44} d={33} c="#1f6f86" />
        <path d="M80 225h102v6H80zM80 198h102v6H80z" fill={GOLD} />
      </g>
    );
  }
  return null;
}

function Pet({ id }: { id: string }) {
  if (id === "pet-cat") {
    const c = "#d9893d";
    return (
      <g>
        <Block x={92} y={296} w={8} h={34} d={7} c="#c4772e" />
        <Block x={52} y={312} w={9} h={22} d={8} c={c} />
        <Block x={80} y={312} w={9} h={22} d={8} c={c} />
        <Block x={50} y={294} w={42} h={22} d={16} c={c} />
        <Block x={34} y={272} w={34} h={28} d={16} c={c} />
        <Block x={36} y={262} w={8} h={10} d={5} c={c} />
        <Block x={56} y={262} w={8} h={10} d={5} c={c} />
        <path d="M62 294h6v22h-6zM76 294h6v22h-6z" fill="#b5692a" />
      </g>
    );
  }
  if (id === "pet-lamb") {
    return (
      <g>
        <Block x={50} y={314} w={9} h={20} d={8} c="#5b4636" />
        <Block x={82} y={314} w={9} h={20} d={8} c="#5b4636" />
        <Block x={44} y={284} w={54} h={34} d={22} c="#f3ead8" />
        <Block x={26} y={274} w={28} h={28} d={16} c="#5b4636" />
        <Block x={26} y={264} w={28} h={12} d={17} c="#f3ead8" />
      </g>
    );
  }
  if (id === "pet-hoopoe") {
    return (
      <g>
        <Block x={60} y={326} w={5} h={9} d={4} c="#4d3a2b" />
        <Block x={72} y={326} w={5} h={9} d={4} c="#4d3a2b" />
        <Block x={84} y={302} w={26} h={10} d={10} c="#2a2a30" />
        <Block x={52} y={298} w={36} h={30} d={16} c="#e2a06a" />
        <path d="M66 298h7v30h-7zM80 298h7v30h-7z" fill="#2a2a30" />
        <Block x={44} y={276} w={24} h={24} d={14} c="#e2a06a" />
        <Block x={26} y={288} w={18} h={5} d={5} c="#4d3a2b" />
        <Block x={50} y={262} w={7} h={14} d={6} c="#e2a06a" />
        <Block x={60} y={258} w={7} h={18} d={6} c="#e2a06a" />
        <path d="M50 262h7v5h-7zM60 258h7v5h-7z" fill="#2a2a30" />
      </g>
    );
  }
  return null;
}

const CLOAKS: Record<string, string> = { "cloak-sand": "#b98d57", "cloak-garden": "#2f7d4f", "cloak-night": "#1c3f7a" };

function Head({ id, skin }: { id: string; skin: string }) {
  if (id.startsWith("hijab")) {
    const c = id === "hijab-gold" ? "#2f8f86" : id === "hijab-star" ? "#1c3f7a" : "#e9dcc0";
    const trim = id === "hijab-plain" ? shade(c, -0.12) : GOLD;
    return (
      <g>
        <Block x={132} y={62} w={84} h={82} d={34} c={c} />
        <path d="M145 84h58v44h-58z" fill={trim} />
        <path d="M149 88h50v36h-50z" fill={skin} />
        <Block x={128} y={138} w={92} h={28} d={34} c={c} />
        {id !== "hijab-plain" && <path d="M128 160h92v6h-92z" fill={GOLD} />}
        {id === "hijab-star" &&
          [[142, 74, 5], [206, 72, 4], [174, 73, 4], [140, 150, 4], [174, 149, 5], [208, 150, 4]].map(([x, y, r]) => (
            <polygon key={x + "-" + y} points={star(x, y, r)} fill={GOLD} />
          ))}
      </g>
    );
  }
  const head = (
    <>
      <Block x={140} y={74} w={68} h={62} d={30} c={skin} />
    </>
  );
  if (id === "turban")
    return (
      <g>
        {head}
        <Block x={134} y={66} w={80} h={18} d={34} c="#efe3c8" />
        <Block x={138} y={50} w={72} h={18} d={31} c="#e3d3b0" />
        <Block x={148} y={38} w={52} h={14} d={25} c="#efe3c8" />
        <path d="M134 78l80-9v6l-80 9zM138 63l72-9v5l-72 9z" fill="#cdb98f" />
      </g>
    );
  const c = id === "kufi-star" ? "#1c3f7a" : id === "kufi-embroidered" ? "#1f7a72" : "#f1ebdc";
  return (
    <g>
      {head}
      <Block x={138} y={56} w={72} h={24} d={32} c={c} />
      {id === "kufi-embroidered" && (
        <>
          <path d="M138 75h72v5h-72z" fill={GOLD} />
          <path d={Array.from({ length: 6 }, (_, i) => `M${144 + i * 12} 60l5 6-5 6-5-6z`).join("")} fill={GOLD} />
        </>
      )}
      {id === "kufi-star" && (
        <>
          <path d="M138 76h72v4h-72z" fill={GOLD} />
          {[150, 174, 198].map((x) => (
            <polygon key={x} points={star(x, 66, 6.5)} fill={GOLD} />
          ))}
        </>
      )}
      {id === "kufi-plain" && <path d="M138 75h72v5h-72z" fill="#d8cfba" />}
    </g>
  );
}

function Lantern({ id }: { id: string }) {
  const metal = id === "lantern-star" ? "#d9a441" : "#a86f1c";
  const glass = id === "lantern-teal" ? "#7fe3d4" : "#ffe48a";
  return (
    <g>
      <circle cx={259} cy={252} r={58} fill={id === "lantern-teal" ? "url(#glowTeal)" : "url(#glowGold)"} />
      <path d="M259 212v10" stroke={metal} strokeWidth={4} />
      <Block x={247} y={222} w={24} h={7} d={10} c={metal} />
      <Block x={244} y={229} w={30} h={36} d={13} c={glass} />
      <path d="M244 229h4v36h-4zM270 229h4v36h-4z" fill={metal} />
      {id === "lantern-star" ? (
        <polygon points={star(259, 247, 11)} fill="#fff6d2" stroke={metal} strokeWidth={2} />
      ) : (
        <path d="M259 236c6 8 7 14 4 18-2 3-6 3-8 0-3-4-2-10 4-18z" fill="#fffdf0" />
      )}
      <Block x={241} y={265} w={36} h={7} d={14} c={metal} />
    </g>
  );
}

export function Avatar({ look, view = "full", className, label }: { look: Look; view?: "full" | "head" | "body" | "lantern" | "pet"; className?: string; label?: string }) {
  const outfit = OUTFIT_COLORS.find((c) => c.id === look.outfit)?.hex ?? OUTFIT_COLORS[0].hex;
  const cloak = CLOAKS[look.cloak];
  const box = { full: "-20 10 340 340", head: "112 18 136 136", body: "92 110 190 190", lantern: "196 180 126 126", pet: "10 238 116 116" }[view];
  return (
    <svg viewBox={box} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {view === "full" && <ellipse cx={178} cy={334} rx={look.mount === "mount-none" ? 92 : 168} ry={12} fill="#04101f" opacity={0.45} />}
      {view === "full" && <Mount id={look.mount} />}
      {cloak && <Block x={124} y={142} w={100} h={150} d={26} c={cloak} />}
      {/* legs and shoes */}
      <Block x={146} y={250} w={27} h={62} d={22} c="#34466b" />
      <Block x={176} y={250} w={27} h={62} d={22} c="#34466b" />
      <Block x={143} y={312} w={30} h={20} d={26} c="#4a2f1f" />
      <Block x={176} y={312} w={30} h={20} d={26} c="#4a2f1f" />
      {/* left arm, body, right arm */}
      <Block x={114} y={150} w={22} h={58} d={20} c={outfit} />
      <Block x={114} y={208} w={22} h={16} d={20} c={look.skin} />
      <Block x={136} y={140} w={76} h={122} d={26} c={outfit} />
      <path d="M136 200h76v9h-76z" fill="#efdca6" />
      <path d="M136 254h76v8h-76z" fill={shade(outfit, -0.22)} />
      <path d="M150 140l62 60v-13l-48-47z" fill="#7a4a2c" />
      {cloak && (
        <>
          <path d="M136 140h15v122h-15zM197 140h15v122h-15z" fill={cloak} />
          <path d="M151 140h3v122h-3zM194 140h3v122h-3z" fill={GOLD} />
          {look.cloak === "cloak-night" &&
            [[143, 160], [205, 178], [143, 204], [205, 226], [143, 246]].map(([x, y]) => <polygon key={y} points={star(x, y, 4.5)} fill={GOLD} />)}
          {look.cloak === "cloak-garden" &&
            [[143, 162], [205, 182], [143, 206], [205, 230]].map(([x, y]) => <path key={y} d={`M${x} ${y - 7}q7 7 0 14q-7-7 0-14z`} fill="#a9db8a" />)}
        </>
      )}
      <Block x={212} y={150} w={22} h={44} d={20} c={cloak ?? outfit} />
      <Block x={226} y={192} w={26} h={20} d={18} c={outfit} />
      <Block x={250} y={194} w={14} h={17} d={16} c={look.skin} />
      <Lantern id={look.lantern} />
      <Head id={look.head} skin={look.skin} />
      <Pet id={look.pet} />
    </svg>
  );
}
