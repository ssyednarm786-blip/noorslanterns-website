"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Game } from "@/data/games";
import { addPlayTime, completeQuest, explorerName, giveExtraTime, secondsLeft, setMuted, useExplorer, useReady } from "@/lib/store";
import { Dialog } from "./Dialog";
import { GrownUpGate } from "./GrownUpGate";
import { Expand, Gem, Question, Shrink, SoundOff, SoundOn } from "./icons";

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
  const [rewards, setRewards] = useState<{ key: number; gems: number; name: string }[]>([]);

  const left = secondsLeft(s);
  const resting = ready && left === 0;
  const muted = s.muted || resting;
  const name = explorerName(s);

  const send = useCallback((message: object) => frame.current?.contentWindow?.postMessage({ noor: 1, ...message }, location.origin), []);

  // After using a control, give the keyboard back to the game.
  const backToGame = () => setTimeout(() => frame.current?.contentWindow?.focus(), 50);

  // Messages from the game. Only this frame, on this site, is listened to.
  useEffect(() => {
    if (!playable) return;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.origin !== location.origin || e.data?.noor !== 1) return;
      if (e.data.type === "hello") send({ type: "welcome", name, muted });
      if (e.data.type === "started") setPlaying(true);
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
  }, [playable, game.slug, name, muted, send]);

  // The game may have loaded before this page was ready, so say hello from this side too.
  useEffect(() => send({ type: "welcome", name, muted }), [name, muted, send]);
  useEffect(() => send({ type: "pause", paused: resting }), [resting, send]);

  // Count play time only while the game is running and this tab is in front.
  useEffect(() => {
    if (!playing || resting) return;
    const timer = setInterval(() => document.visibilityState === "visible" && addPlayTime(TICK), TICK * 1000);
    return () => clearInterval(timer);
  }, [playing, resting]);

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

  const minutes = left === null ? null : Math.ceil(left / 60);

  return (
    <section className="sky pb-8 pt-2 sm:pt-4">
      <div ref={stage} className={`flex flex-col bg-[#050f1d] ${full === "window" ? "fixed inset-0 z-50" : full === "screen" ? "h-full w-full" : "wrap max-w-[1320px] overflow-hidden rounded-[22px] border-[3px] border-copper max-sm:w-full max-sm:rounded-none max-sm:border-x-0"}`}>
        <div className={`relative ${full ? "min-h-0 flex-1" : `aspect-video max-h-[calc(100dvh-150px)] min-h-[min(420px,64dvh)] w-full ${game.upright ? "max-sm:portrait:aspect-auto max-sm:portrait:h-[calc(100dvh-170px)] max-sm:portrait:max-h-none" : ""}`}`}>
          {playable ? (
            // These are our own games. The sandbox is only here to stop surprise pop-ups and page changes.
            <iframe ref={frame} src={`/games/${game.slug}/index.html`} title={game.title} allow="autoplay; fullscreen; gamepad" className="absolute inset-0 h-full w-full border-0" inert={resting}
              sandbox={`allow-scripts allow-same-origin allow-pointer-lock${game.opensLinks ? " allow-popups allow-popups-to-escape-sandbox" : ""}${game.savesFiles ? " allow-downloads allow-modals" : ""}`} />
          ) : (
            <NotBuiltYet game={game} />
          )}

          {resting && playable && (
            <div className="absolute inset-0 z-20 overflow-auto bg-[radial-gradient(circle_at_50%_30%,#17435a,#0a1c33_70%)] p-6 text-center">
              <div className="grid min-h-full place-content-center justify-items-center">
                <img src="/images/lamp.svg" alt="" width={56} height={114} className="opacity-70 grayscale" />
                <h2 className="mt-4 text-[2.2rem]">Time to rest your lantern</h2>
                <p className="mt-2 max-w-[28em]">You have played enough for today, MashaAllah! Your progress is saved. Come back tomorrow, in sha Allah.</p>
                <details className="mt-6 max-w-[30rem] text-left">
                  <summary className="link cursor-pointer text-center">I am a grown-up</summary>
                  <GrownUpGate reason="Give more play time today?">
                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                      <button type="button" className="btn btn-gold" onClick={() => giveExtraTime(15)}>15 more minutes</button>
                      <Link href="/parents/" className="btn">Change the limit</Link>
                    </div>
                  </GrownUpGate>
                </details>
              </div>
            </div>
          )}

          <div aria-live="polite" className="pointer-events-none absolute inset-x-0 top-4 z-10 grid justify-items-center gap-2 px-4">
            {rewards.map((r) => (
              <p key={r.key} className="rise flex items-center gap-3 rounded-2xl border-[3px] border-[#fff0c4] bg-gold px-5 pb-2 pt-3 font-display text-[1.25rem] font-extrabold leading-none text-ink shadow-[0_0_40px_rgba(255,207,92,.5)]">
                <Gem className="-mt-1 size-7" /> {r.gems} Noor Gems for {r.name}!
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t-[3px] border-copper bg-panel px-3 py-2.5 sm:px-5 short:py-1">
          <h1 className="text-[1.4rem] leading-none"><span className="block pt-1.5">{game.title}</span></h1>
          {playable && ready && minutes !== null && !resting && <p className={`text-[1.0625rem] ${minutes <= 5 ? "font-bold text-gold" : "text-mist"}`}>{minutes === 1 ? "1 minute" : `${minutes} minutes`} left today</p>}
          {playable && (
            <div className="ml-auto flex gap-2">
              <button type="button" className="btn !px-3 !pb-2 !pt-2.5 short:!py-1" onClick={() => { setMuted(!s.muted); backToGame(); }} aria-pressed={s.muted}>
                {s.muted ? <SoundOff className="-mt-0.5 size-6" /> : <SoundOn className="-mt-0.5 size-6" />}<span className="max-sm:sr-only short:sr-only">{s.muted ? "Sound is off" : "Sound is on"}</span>
              </button>
              {game.howToPlay.length > 0 && <button type="button" className="btn !px-3 !pb-2 !pt-2.5 short:!py-1" onClick={() => setHelp(true)}><Question className="-mt-0.5 size-6" /><span className="max-sm:sr-only short:sr-only">How to play</span></button>}
              <button type="button" className="btn btn-gold !px-3 !pb-2 !pt-2.5 short:!py-1" onClick={toggleFull}>
                {full ? <Shrink className="-mt-0.5 size-6" /> : <Expand className="-mt-0.5 size-6" />}<span className="max-sm:sr-only short:sr-only">{full ? "Leave full screen" : "Full screen"}</span>
              </button>
            </div>
          )}
        </div>

        {/* Inside the stage, so it also shows in full screen */}
        <Dialog open={help} onClose={() => { setHelp(false); backToGame(); }} title={`How to play ${game.title}`}>
          <ol className="mt-4 grid list-decimal gap-3 pl-7 marker:font-display marker:font-extrabold marker:text-gold">
            {game.howToPlay.map((step) => <li key={step} className="pl-1">{step}</li>)}
          </ol>
          <button type="button" className="btn btn-gold mt-7" onClick={() => setHelp(false)}>Got it</button>
        </Dialog>
      </div>
      {playable && !full && !game.upright && <p className="wrap mt-3 text-center text-mist sm:hidden">Turn your phone sideways and press full screen for a bigger view.</p>}
    </section>
  );
}

function NotBuiltYet({ game }: { game: Game }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <img src={game.image} alt="" className="absolute inset-0 h-full w-full scale-105 object-cover opacity-35 blur-[2px]" />
      <div className="relative max-w-[34rem] p-6 text-center">
        <img src="/images/lamp.svg" alt="" width={56} height={114} className="mx-auto brightness-75 grayscale" />
        <h2 className="mt-4 text-[clamp(1.8rem,4vw,2.6rem)]">This lantern is not lit yet</h2>
        <p className="mt-2">{game.title} is still being made. KanzQuest is ready to play now.</p>
        <Link href="/play/kanzquest/" className="btn btn-gold mt-6">Play KanzQuest</Link>
      </div>
    </div>
  );
}
