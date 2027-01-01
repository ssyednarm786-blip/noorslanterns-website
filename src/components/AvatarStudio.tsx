"use client";
import Link from "next/link";
import { useState } from "react";
import { FIRST_NAME, GREETINGS, NAME_FIRST, NAME_SECOND } from "@/data/explorer";
import { getItem, ITEMS, OUTFIT_COLORS, SKIN_TONES, SLOTS, type Item, type Slot } from "@/data/shop";
import { owns, setLook, setName, unlockItem, useExplorer, useReady, wearItem } from "@/lib/store";
import { Doll } from "./Doll";

const beads = (n: number) => (n === 1 ? "1 bead" : `${n} beads`);

/** The explorer, and everything it can wear. It follows the design that the owner approved. Gems are called beads here, as on the home page. */
export function AvatarStudio() {
  const s = useExplorer();
  const ready = useReady();
  const [slot, setSlot] = useState<Slot>("pet");
  const [picked, setPicked] = useState<Item | null>();
  const [saying, setSaying] = useState(GREETINGS[0]);

  // A new explorer tries on the lamb, to show how it works.
  const trying = picked === undefined ? (!s.name && !s.gems.lifetime && s.look.pet === "pet-none" ? getItem("pet-lamb")! : null) : picked;
  const name = s.name ?? FIRST_NAME;
  const have = s.gems.balance;
  const look = trying ? { ...s.look, [trying.slot]: trying.id } : s.look;

  /** From the first thing a child chooses, the name in the two boxes is the explorer's name. */
  function save(change: () => void) {
    if (!s.name) setName(FIRST_NAME);
    change();
  }
  function choose(item: Item) {
    if (trying?.id === item.id) return setPicked(null);
    if (!owns(s, item.id)) return setPicked(item);
    setPicked(null);
    save(() => wearItem(item.id));
  }
  function keep(item: Item) {
    save(() => { if (unlockItem(item.id)) setSaying("Alhamdulillah!"); });
    setPicked(null);
  }

  return (
    <div className="explorer">
      <div className="explorer-side">
        <div className="explorer-stage">
          <Doll look={ready ? look : null} label={`${name.join(" ")}, your explorer: a wooden peg doll with no face, holding a lantern.`} />
          <p aria-live="polite">{saying}</p>
        </div>
        <div aria-live="polite" className="explorer-bar">
          {ready && (trying ? (
            <>
              <p><strong>{trying.name}</strong><br />
                {have >= trying.price ? `It costs ${trying.price} of your ${beads(have)}.` : <>{have ? `You need ${trying.price - have} more beads` : `You need ${beads(trying.price)}`} to keep this. <Link href="/play/kanzquest/">Earn some in KanzQuest</Link>.</>}</p>
              <div>
                {have >= trying.price && <button type="button" className="btn btn-blue" onClick={() => keep(trying)}>Keep it</button>}
                <button type="button" className="btn" onClick={() => setPicked(null)}>Take it off</button>
              </div>
            </>
          ) : <p><strong>{name.join(" ")}</strong><br />{beads(have)} on your string. Tap anything to try it on.</p>)}
        </div>
      </div>

      <div className="explorer-choices">
        <div>
          <h1>My explorer</h1>
          <p>A little peg doll to dress your way. Golden beads come from finishing quests, and they are never sold.</p>
        </div>
        <div className="explorer-wear">
          <div role="group" aria-label="Things to wear" className="explorer-tabs">
            {SLOTS.map((t) => <button key={t.id} type="button" className="chip" aria-pressed={slot === t.id} onClick={() => { setSlot(t.id); setPicked(null); }}>{t.name}</button>)}
          </div>
          <div className="explorer-things">
            {ITEMS.filter((i) => i.slot === slot).map((i) => (
              <button key={i.id} type="button" className="thing" aria-pressed={ready && look[i.slot] === i.id} onClick={() => choose(i)}>
                <Doll look={ready ? { ...s.look, [i.slot]: i.id } : null} view={i.slot} />
                <strong>{i.name}</strong>
                <span>{s.look[i.slot] === i.id ? "Wearing" : owns(s, i.id) ? "Yours" : beads(i.price)}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="explorer-more">
          <Dots label="Outfit color" now={s.look.outfit} dots={OUTFIT_COLORS} onPick={(outfit) => save(() => setLook({ outfit }))} />
          <Dots label="Skin color" now={s.look.skin} dots={SKIN_TONES.map((hex, i) => ({ id: hex, hex, name: `Skin color ${i + 1}` }))} onPick={(skin) => save(() => setLook({ skin }))} />
          <div>
            <h2>Explorer name</h2>
            <p>Pick two words. We never ask for your real name.</p>
            <div className="explorer-name">
              <select aria-label="First word" className="field" value={name[0]} onChange={(e) => setName([e.target.value, name[1]])}>{NAME_FIRST.map((n) => <option key={n}>{n}</option>)}</select>
              <select aria-label="Second word" className="field" value={name[1]} onChange={(e) => setName([name[0], e.target.value])}>{NAME_SECOND.map((n) => <option key={n}>{n}</option>)}</select>
            </div>
          </div>
          <div>
            <h2>Say something kind</h2>
            <div className="explorer-says">{GREETINGS.map((g) => <button key={g} type="button" className="chip" aria-pressed={saying === g} onClick={() => setSaying(g)}>{g}</button>)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dots({ label, dots, now, onPick }: { label: string; dots: { id: string; hex: string; name: string }[]; now: string; onPick: (id: string) => void }) {
  return (
    <div>
      <h2>{label}</h2>
      <div className="explorer-dots">{dots.map((d) => <button key={d.id} type="button" aria-label={d.name} aria-pressed={now === d.id} style={{ background: d.hex }} onClick={() => onPick(d.id)} />)}</div>
    </div>
  );
}
