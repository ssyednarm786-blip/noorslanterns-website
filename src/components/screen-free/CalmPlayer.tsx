"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { getTray } from "@/data/trays";
import { addPlayTime, secondsLeft, useExplorer, useReady } from "@/lib/store";
import { Thing } from "./Things";

const TICK = 5;

/** KanzQuest with ?calm=1: the game hides its own rewards (SaveManager.calm in the game project), and this page adds none. */
export function CalmPlayer() {
  const s = useExplorer();
  const ready = useReady();
  const frame = useRef<HTMLIFrameElement>(null);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  // The time a parent chose still holds. The child sees no clock: when it is used up, the screen is simply resting.
  const resting = ready && secondsLeft(s) === 0;

  const send = useCallback((message: object) => frame.current?.contentWindow?.postMessage({ noor: 1, ...message }, location.origin), []);
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.origin !== location.origin || e.data?.noor !== 1) return;
      if (e.data.type === "hello") send({ type: "welcome", name: "", muted: s.muted });
      if (e.data.type === "started") setPlaying(true);
      if (e.data.type === "hands") { setDone(String(e.data.story)); setOpen(false); setPlaying(false); }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [send, s.muted]);
  useEffect(() => {
    if (!playing || resting) return;
    const timer = setInterval(() => document.visibilityState === "visible" && addPlayTime(TICK), TICK * 1000);
    return () => clearInterval(timer);
  }, [playing, resting]);

  const tray = done ? getTray(done) : undefined;
  if (tray) return (
    <div className="quiet-page quiet-end">
      <h1>Now try it with your hands</h1>
      <div className="quiet-still" aria-hidden="true">{tray.things.map((id) => <Thing key={id} id={id} />)}</div>
      <p className="quiet-lead">{tray.goal}</p>
      <div className="quiet-buttons"><Link className="btn btn-blue" href={`/screen-free/tray/${tray.id}/`}>Go to the tray</Link></div>
      <p className="quiet-soft">The screen can rest now.</p>
    </div>
  );
  if (resting) return (
    <div className="quiet-page quiet-end">
      <h1>The screen is resting</h1>
      <p className="quiet-lead">That is all for today. There is plenty to do with your hands.</p>
      <div className="quiet-buttons"><Link className="btn btn-blue" href="/screen-free/">Choose a tray</Link></div>
    </div>
  );
  if (open) return (
    <div className="calm-stage">
      <button type="button" className="btn" onClick={() => { setOpen(false); setPlaying(false); }}>Stop</button>
      <iframe ref={frame} src="/games/kanzquest/index.html?calm=1" title="KanzQuest in Calm Mode" allow="autoplay; fullscreen" sandbox="allow-scripts allow-same-origin" />
    </div>
  );
  return (
    <section className="opening">
      <div>
        <h1>Calm Mode</h1>
        <p>One KanzQuest story, for ages 6 and up. There are no gems, no timers and no pop-ups.</p>
        <ul className="dots">
          <li>Your child chooses one of four stories, and can stop at any time.</li>
          <li>The story remembers its page. The rest of KanzQuest stays just as it was.</li>
          <li>It ends with an activity to do away from the screen.</li>
        </ul>
        <button type="button" className="btn btn-blue" onClick={() => setOpen(true)}>Open Calm Mode</button>
        <p>Is your child younger than 6? The <Link className="link" href="/screen-free/">Screen-Free activities</Link> need no screen at all.</p>
      </div>
      <img src="/images/pages/hands.webp" alt="Things to hold on a linen cloth: a wooden bowl of water, a wooden spoon, three leaves and three smooth stones." width={1248} height={988} />
    </section>
  );
}
