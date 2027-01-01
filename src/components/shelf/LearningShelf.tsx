"use client";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { Game } from "@/data/games";
import { MOVE, MOVES, TRAYS, type Tray } from "@/data/shelf";
import { useExplorer } from "@/lib/store";
import { Beads } from "./Beads";

/** Where a tray stands, for the wide picture (--w...) and for the tall one on phones (--t...). shelf.css picks one. */
const spot = ({ wide, tall }: Tray) => Object.fromEntries([["w", wide], ["t", tall]].flatMap(([name, [l, t, r, b]]) =>
  [["l", l], ["t", t], ["r", 100 - Number(r)], ["b", 100 - Number(b)]].map(([side, n]) => [`--${name}${side}`, `${Number(n).toFixed(2)}%`]))) as CSSProperties;

const Photo = ({ name, ...rest }: { name: "" | "-empty"; alt: string } & React.ComponentProps<"img">) => (
  <picture>
    <source media="(max-width: 720px)" srcSet={`/images/shelf/phone${name}.webp`} />
    <img src={`/images/shelf/desk${name}.webp`} width={2736} height={1710} {...rest} />
  </picture>
);

/** The home page: a wooden shelf where every game is a tray, and a table to play at, on a screen or with real things. */
export function LearningShelf({ games, playable }: { games: Game[]; playable: string[] }) {
  const s = useExplorer();
  // The tray on the table. Its space on the shelf is empty. null is a clear table.
  const [slug, setSlug] = useState<string | null>("sky-of-noor");
  const [moved, setMoved] = useState(false); // The first tray lies still. The ones you take slide onto the table.
  const [hands, setHands] = useState(false);
  const [move, setMove] = useState(0);
  const table = useRef<HTMLElement>(null);

  const game = games.find((g) => g.slug === slug);
  const tray = slug === null ? undefined : TRAYS[slug];
  const ready = playable.includes(slug ?? "");
  const trays = Object.entries(TRAYS).filter(([id]) => id === MOVE || games.some((g) => g.slug === id));

  function take(id: string | null) {
    setSlug(id);
    setMoved(true);
    setHands(false);
    table.current?.focus({ preventScroll: true }); // So the next Tab is on the table, and a screen reader says what is there.
    if (id) table.current?.scrollIntoView({ block: innerWidth > 720 ? "center" : "start" });
  }

  // "Move" in the menu is a link to /#move. It is taken out of the address again, so it works a second time.
  useEffect(() => {
    const listen = () => {
      if (location.hash !== "#move") return;
      history.replaceState(history.state, "", location.pathname);
      take(MOVE);
    };
    listen();
    addEventListener("hashchange", listen);
    return () => removeEventListener("hashchange", listen);
  }, []);

  const loadPictures = () => [...Object.values(TRAYS).map((t) => t.photo), `/images/shelf/${innerWidth > 720 ? "desk" : "phone"}-empty.webp`].forEach((src) => { new Image().src = src; });

  return (
    <>
      <section className="shelf-room">
        <div className="shelf-words">
          <h1>Choose a tray.</h1>
          <p>Free Islamic games for children and families. Every tray can be played two ways: on a screen, or in your hands.</p>
        </div>
        <div id="games" role="group" aria-label="Games" className="shelf-photo" onPointerEnter={loadPictures} onFocus={loadPictures}>
          <Photo name="" alt="A low birch shelf in a bright room. Each of its eight spaces holds a wooden tray with a handmade object on it." fetchPriority="high" />
          {tray && <div className="shelf-gap" style={spot(tray)}><Photo name="-empty" alt="" /></div>}
          {trays.map(([id, t]) => <button key={id} type="button" className="shelf-space" style={spot(t)} aria-pressed={id === slug} onClick={() => take(id)}><span>{t.label}</span></button>)}
        </div>
      </section>

      <section ref={table} tabIndex={-1} aria-labelledby="tray" className="shelf-table">
        {tray && <img key={slug} className={moved ? "shelf-tray shelf-slide" : "shelf-tray"} src={tray.photo} alt={tray.alt} width={1800} height={1000} loading={moved ? "eager" : "lazy"} />}
        <div className="shelf-say">
          {!tray && (
            <>
              <h2 id="tray">The table is clear</h2>
              <p>Choose another tray, or stop here for today. The shelf will wait for you.</p>
              <a href="#games" className="btn btn-blue">Back to the shelf</a>
            </>
          )}
          {tray && !game && (
            <>
              <h2 id="tray">Move break</h2>
              <p aria-live="polite">{MOVES[move]}</p>
              <button type="button" className="btn btn-blue" onClick={() => setMove((move + 1) % MOVES.length)}>Give me another</button>
            </>
          )}
          {tray && game && (
            <>
              <h2 id="tray">{game.title}</h2>
              <p>{game.tagline}</p>
              {game === games[0] && <p className="shelf-small">Kanz means treasure, and the greatest treasure is patience and remembrance of Allah.</p>}
              <div className="shelf-two">
                <div>
                  <Link href={`/play/${game.slug}/`} className="btn btn-blue">{ready ? "Play on screen" : "Take a peek"}</Link>
                  <p className="shelf-small">{ready ? "In your browser. Free." : game.waiting}</p>
                </div>
                {tray.hands && (
                  <div>
                    <button type="button" className="btn btn-red" aria-expanded={hands} aria-controls="hands" onClick={() => setHands(!hands)}>Play off screen</button>
                    <p className="shelf-small">{tray.hands.what}</p>
                  </div>
                )}
              </div>
              <div id="hands" aria-live="polite">
                {hands && (
                  <div className="shelf-how">
                    <p>{tray.hands?.how}</p>
                    <p className="shelf-small">A grown-up stays nearby. <Link href="/screen-free/" className="link">More to do without a screen</Link></p>
                  </div>
                )}
              </div>
            </>
          )}
          {tray && <button type="button" className="btn" onClick={() => take(null)}>Put the tray back</button>}
        </div>
      </section>

      <section className="shelf-pad shelf-gems">
        <div>
          <h2>Noor Gems are golden beads</h2>
          <p>Finish a quest and beads join your string, ten to a bar. They are earned by playing and never sold.</p>
          {s.gems.balance > 0 && <p><strong>{s.gems.balance === 1 ? "You have 1 bead." : `You have ${s.gems.balance} beads.`}</strong></p>}
        </div>
        <Beads />
      </section>

      {/* Three short notes and one button, as in the design. Longer notes for grown-ups are on the Parents page. */}
      <section className="shelf-pad shelf-white shelf-three">
        <div>
          <h2>Less screen, if you like</h2>
          <p>Every game has something to do with real hands. You can set how long they play each day, and the game rests gently when the time runs out. The next game never starts by itself.</p>
        </div>
        <div>
          <h2>Safe to leave open</h2>
          <p>No ads, no tracking and no open chat. The prophets (AS) are never shown, and the people in the games have no faces.</p>
        </div>
        <div>
          <h2>Why the games are free</h2>
          <p>Because sharing knowledge is sadaqah. The only thing we ask you to pay is attention.</p>
          <Link href="/parents/" className="btn btn-blue">For parents</Link>
        </div>
      </section>
    </>
  );
}
