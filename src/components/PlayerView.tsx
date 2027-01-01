"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { getGame, type Game } from "@/data/games";
import { TRAYS } from "@/data/shelf";
import { addPlayTime, completeQuest, explorerName, giveExtraTime, sandLeft, secondsLeft, setRoom, setSand, useExplorer, useReady } from "@/lib/store";
import { Dialog } from "./Dialog";
import { GrownUpGate } from "./GrownUpGate";
import { Expand, Gem, Pause, Question, Shrink, SoundOff, SoundOn } from "./icons";
import { SandGlass } from "./SandTimer";
import { useBackGuard } from "./useBackGuard";

const TICK = 5; // seconds between play-time saves

/** The theater: one game, a few controls, and nothing else to click. */
export function PlayerView({ game, playable }: { game: Game; playable: boolean }) {
  const s = useExplorer();
  const ready = useReady();
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [full, setFull] = useState<false | "screen" | "window">(false);
  const [help, setHelp] = useState(false);
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState(false); // The game says so: a race, a story or a walk is under way.
  const [leaving, setLeaving] = useState(false);
  const [rewards, setRewards] = useState<{ key: number; gems: number; name: string }[]>([]);

  const left = secondsLeft(s);
  const resting = ready && left === 0; // The time for today is used up.
  const sand = sandLeft(s);
  const sandOut = ready && !resting && sand === 0; // The sand timer for this sitting has run out.
  const muted = s.muted || resting || sandOut;
  const name = explorerName(s);
  const stopped = resting || sandOut || paused || help || leaving;
  const address = `/games/${game.slug}/index.html`;

  const guard = useBackGuard(playable && busy, () => setLeaving(true));

  const send = useCallback((message: object) => frame.current?.contentWindow?.postMessage({ noor: 1, ...message }, location.origin), []);

  // After using a control, give the keyboard back to the game.
  const backToGame = () => setTimeout(() => frame.current?.contentWindow?.focus(), 50);

  // Messages from the game. Only this frame, on this site, is listened to.
  useEffect(() => {
    if (!playable) return;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.origin !== location.origin || e.data?.noor !== 1) return;
      if (e.data.type === "hello") {
        setBusy(false);
        send({ type: "welcome", name, muted });
        if (stopped) send({ type: "pause", paused: true });
      }
      if (e.data.type === "started") setPlaying(true);
      if (e.data.type === "busy") setBusy(!!e.data.busy);
      if (e.data.type === "open") {
        const next = getGame(String(e.data.game));
        if (next) location.assign(`/play/${next.slug}/`);
      }
      if (e.data.type === "quest") {
        const paid = completeQuest(game.slug, String(e.data.quest));
        send({ type: "got", quest: e.data.quest });
        if (!paid) return;
        const key = Date.now() + Math.random();
        setRewards((r) => [...r, { key, ...paid }]);
        setTimeout(() => setRewards((r) => r.filter((x) => x.key !== key)), 6000);
        send({ type: "reward", quest: e.data.quest, gems: paid.gems });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [playable, game.slug, name, muted, stopped, send]);

  // After Back or Forward a browser can put the frame of ANOTHER game in here, because it remembers frames by their
  // place on the page. So look at what was really loaded, and open the right game when it is not this one.
  useEffect(() => {
    if (!playable) return;
    const check = () => {
      const inside = frame.current?.contentWindow;
      try {
        if (inside && inside.location.href !== "about:blank" && !inside.location.pathname.startsWith(`/games/${game.slug}/`)) inside.location.replace(address);
      } catch { /* The frame is changing right now. Its load event comes next. */ }
    };
    const element = frame.current;
    check();
    element?.addEventListener("load", check);
    window.addEventListener("pageshow", check);
    return () => { element?.removeEventListener("load", check); window.removeEventListener("pageshow", check); };
  }, [playable, game.slug, address]);

  // The game may have loaded before this page was ready, so say hello from this side too.
  useEffect(() => send({ type: "welcome", name, muted }), [name, muted, send]);
  useEffect(() => send({ type: "pause", paused: stopped }), [stopped, send]);

  // Count play time only while the game is running and this tab is in front.
  useEffect(() => {
    if (!playing || stopped) return;
    const timer = setInterval(() => document.visibilityState === "visible" && addPlayTime(TICK), TICK * 1000);
    return () => clearInterval(timer);
  }, [playing, stopped]);

  useEffect(() => {
    const onChange = () => setFull((f) => (document.fullscreenElement ? "screen" : f === "screen" ? false : f));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  useEffect(() => {
    document.body.style.overflow = full === "window" ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [full]);

  async function toggleFull() {
    backToGame();
    if (full === "screen") return void document.exitFullscreen();
    if (full === "window") return setFull(false);
    try {
      if (!stage.current?.requestFullscreen) throw new Error("not supported");
      await stage.current.requestFullscreen({ navigationUI: "hide" });
    } catch {
      setFull("window"); // iPhones cannot put a page element in full screen, so fill the window instead.
    }
  }

  // Whichever runs out first: the sand in the timer, or the time for today.
  const bySand = sand !== null && (left === null || sand <= left);
  const minutes = bySand ? Math.ceil(sand / 60) : left === null ? null : Math.ceil(left / 60);
  const hands = TRAYS[game.slug]?.hands?.what;

  return (
    <section className="pb-8 pt-1">
      <div ref={stage} className={`flex flex-col bg-[#0b1522] ${full === "window" ? "fixed inset-0 z-50" : full === "screen" ? "h-full w-full" : "wrap overflow-hidden border-[8px] border-frame max-sm:w-full max-sm:border-x-0 max-sm:border-y-[6px]"}`}>
        <div className={`relative ${full ? "min-h-0 flex-1" : `aspect-video max-h-[calc(100dvh-150px)] min-h-[min(420px,64dvh)] w-full ${game.upright ? "max-sm:portrait:aspect-auto max-sm:portrait:h-[calc(100dvh-170px)] max-sm:portrait:max-h-none" : ""}`}`}>
          {playable ? (
            // These are our own games. The sandbox is only here to stop surprise pop-ups and page changes.
            // The name keeps each game's frame apart in the browser's Back and Forward list.
            <iframe key={game.slug} name={`game-${game.slug}`} ref={frame} src={address} title={game.title} allow="autoplay; fullscreen; gamepad; clipboard-write" className="absolute inset-0 h-full w-full border-0" inert={stopped}
              sandbox={`allow-scripts allow-same-origin allow-pointer-lock${game.opensLinks ? " allow-popups allow-popups-to-escape-sandbox" : ""}${game.savesFiles ? " allow-downloads allow-modals" : ""}`} />
          ) : (
            <NotBuiltYet game={game} />
          )}

          {resting && playable && (
            <div className="absolute inset-0 z-20 overflow-auto bg-wall p-6 text-center">
              <div className="grid min-h-full place-content-center justify-items-center">
                <img src="/images/lamp.svg" alt="" width={56} height={114} className="opacity-60 grayscale" />
                <h2 className="mt-4 text-[2.3rem]">Time to rest your lantern</h2>
                <p className="mt-2 max-w-[28em]">You have played enough for today, MashaAllah! Your progress is saved. Come back tomorrow, in sha Allah.</p>
                <details className="mt-6 max-w-[30rem] text-left">
                  <summary className="link cursor-pointer text-center">I am a grown-up</summary>
                  <GrownUpGate reason="Give more play time today?">
                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                      <button type="button" className="btn btn-blue" onClick={() => giveExtraTime(15)}>15 more minutes</button>
                      <Link href="/parents/dashboard/" className="btn">Change the limit</Link>
                    </div>
                  </GrownUpGate>
                </details>
              </div>
            </div>
          )}

          {sandOut && playable && (
            <div className="absolute inset-0 z-20 overflow-auto bg-wall p-6 text-center">
              <div className="grid min-h-full place-content-center justify-items-center">
                <SandGlass empty className="h-28 w-auto" />
                <h2 className="mt-4 text-[2.3rem]">The sand has run out</h2>
                <p className="mt-2 max-w-[28em]">Time to put the tray back. Your progress is saved.{hands && ` Next, something for real hands: ${hands.charAt(0).toLowerCase()}${hands.slice(1)}`}</p>
                <Link href="/" className="btn btn-blue mt-6">Put the tray back</Link>
                <details className="mt-5 max-w-[30rem] text-left">
                  <summary className="link cursor-pointer text-center">I am a grown-up</summary>
                  <GrownUpGate reason="Turn the sand timer over?">
                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                      <button type="button" className="btn btn-blue" onClick={() => { setSand(s.time.sand.minutes); backToGame(); }}>{s.time.sand.minutes} more minutes</button>
                      <Link href="/parents/" className="btn">Change the timer</Link>
                    </div>
                  </GrownUpGate>
                </details>
              </div>
            </div>
          )}

          {paused && !resting && !sandOut && (
            <div className="absolute inset-0 z-20 grid place-content-center justify-items-center gap-5 overflow-auto bg-wall p-6 text-center">
              <h2 className="text-[2.3rem]">Paused</h2>
              <p>{game.title} is waiting for you.</p>
              <button type="button" autoFocus className="btn btn-green btn-big" onClick={() => { setPaused(false); backToGame(); }}>Carry on</button>
            </div>
          )}

          <div aria-live="polite" className="pointer-events-none absolute inset-x-0 top-4 z-10 grid justify-items-center gap-2 px-4">
            {rewards.map((r) => (
              <p key={r.key} className="rise flex items-center gap-3 border-4 border-[#1e2b3a] bg-sun px-6 py-2.5 text-[1.25rem] font-bold leading-tight text-[#1e2b3a]">
                <Gem className="size-7 shrink-0" /> {r.gems} Noor Gems for {r.name}!
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 frame bg-card px-3 py-2.5 sm:px-5 short:py-1">
          <h1 className="text-[1.6rem]">{game.title}</h1>
          {playable && ready && minutes !== null && !resting && !sandOut && <p className={minutes <= 5 ? "font-bold" : "text-soft"}>{minutes === 1 ? "1 minute" : `${minutes} minutes`} {bySand ? "of sand left" : "left today"}</p>}
          {playable && (
            <div className="ml-auto flex gap-2">
              {!game.ownPause && <button type="button" className="btn px-3.5 short:min-h-10 short:py-0" disabled={resting || sandOut} aria-pressed={paused} onClick={() => { setPaused(!paused); if (paused) backToGame(); }}>
                <Pause className="size-6" /><span className="max-sm:sr-only short:sr-only">{paused ? "Carry on" : "Pause"}</span>
              </button>}
              <button type="button" className="btn px-3.5 short:min-h-10 short:py-0" onClick={() => { setRoom({ muted: !s.muted }); backToGame(); }} aria-pressed={s.muted}>
                {s.muted ? <SoundOff className="size-6" /> : <SoundOn className="size-6" />}<span className="max-sm:sr-only short:sr-only">{s.muted ? "Sound is off" : "Sound is on"}</span>
              </button>
              {game.howToPlay.length > 0 && <button type="button" className="btn px-3.5 short:min-h-10 short:py-0" onClick={() => setHelp(true)}><Question className="size-6" /><span className="max-sm:sr-only short:sr-only">How to play</span></button>}
              <button type="button" className="btn btn-blue px-3.5 short:min-h-10 short:py-0" onClick={toggleFull}>
                {full ? <Shrink className="size-6" /> : <Expand className="size-6" />}<span className="max-sm:sr-only short:sr-only">{full ? "Leave full screen" : "Full screen"}</span>
              </button>
            </div>
          )}
        </div>

        {/* Inside the stage, so it also shows in full screen */}
        <Dialog open={help} onClose={() => { setHelp(false); backToGame(); }} title={`How to play ${game.title}`}>
          <ol className="mt-4 grid list-decimal gap-3 pl-7 marker:font-bold marker:text-link">
            {game.howToPlay.map((step) => <li key={step} className="pl-1">{step}</li>)}
          </ol>
          <button type="button" className="btn btn-blue mt-7" onClick={() => setHelp(false)}>Got it</button>
        </Dialog>
        <Dialog open={leaving} onClose={() => { setLeaving(false); guard.stay(); backToGame(); }} title="Leave the game?">
          <p className="mt-4">What you have finished in {game.title} is saved on this device.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" className="btn btn-blue" onClick={() => setLeaving(false)}>Keep playing</button>
            <button type="button" className="btn" onClick={guard.leave}>Leave</button>
          </div>
        </Dialog>
      </div>
      {playable && !full && !game.upright && <p className="wrap mt-3 text-center text-soft sm:hidden">Turn your phone sideways and press full screen for a bigger view.</p>}
    </section>
  );
}

function NotBuiltYet({ game }: { game: Game }) {
  return (
    <div className="absolute inset-0 bg-wall">
      <img src={game.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="absolute inset-0 grid place-items-center overflow-auto [scrollbar-width:none]"><div className="relative max-w-[34rem] p-6 text-center">
        <img src="/images/lamp.svg" alt="" width={56} height={114} className="mx-auto opacity-60 grayscale [@media(max-height:560px)]:hidden" />
        <h2 className="mt-4 text-[clamp(1.8rem,4vw,2.6rem)]">{game.waiting}</h2>
        <p className="mt-2">{game.title} is still being built. KanzQuest is ready to play now.</p>
        <Link href="/play/kanzquest/" className="btn btn-green mt-6">Play KanzQuest</Link>
      </div></div>
    </div>
  );
}
