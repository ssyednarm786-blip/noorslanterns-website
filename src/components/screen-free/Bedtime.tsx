"use client";
import { useCallback, useEffect, useRef, useState } from "react";

type Story = { id: string; name: string; lines: string[]; recording?: string };
const SOFT = ["samantha", "karen", "moira", "aria", "jenny", "zira", "female", "google uk english"];
const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** The browser may load its voices late, so ask again each time. */
function softVoice() {
  const all = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
  for (const name of SOFT) { const v = all.find((x) => x.name.toLowerCase().includes(name)); if (v) return v; }
  return all[0];
}

export function Bedtime({ stories }: { stories: Story[] }) {
  const [chosen, setChosen] = useState<string[]>([stories[0].id]);
  const [dark, setDark] = useState(false);
  const [asked, setAsked] = useState(false); // One touch: "touch again to stop" shows for a moment.
  const [problem, setProblem] = useState("");
  const night = useRef<HTMLDivElement>(null);
  const run = useRef(0); // Goes up when the night starts or stops, so an old one knows it is over.
  const audio = useRef<HTMLAudioElement | null>(null);
  const lock = useRef<WakeLockSentinel | null>(null);

  const letSleep = () => { lock.current?.release().catch(() => {}); lock.current = null; };
  const stop = useCallback(() => {
    run.current++;
    audio.current?.pause();
    if (window.speechSynthesis) speechSynthesis.cancel();
    letSleep();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setDark(false); setAsked(false);
  }, []);

  const stayAwake = async (mine: number) => {
    try {
      const got = await navigator.wakeLock?.request("screen");
      if (mine === run.current) lock.current = got ?? null; else got?.release();
    } catch { /* The phone said no, for example on low battery. The story still plays. */ }
  };

  const say = (line: string) => new Promise<boolean>((done) => {
    const words = new SpeechSynthesisUtterance(line);
    words.lang = "en-US"; words.rate = 0.8;
    const voice = softVoice();
    if (voice) words.voice = voice;
    words.onend = () => done(true);
    words.onerror = () => done(false);
    speechSynthesis.speak(words);
  });
  const play = (src: string) => new Promise<boolean>((done) => {
    const a = (audio.current ??= new Audio());
    a.src = src; a.onended = () => done(true); a.onerror = () => done(false);
    a.play().catch(() => done(false));
  });

  async function start() {
    const list = stories.filter((s) => chosen.includes(s.id));
    if (!list.length) return setProblem("Choose at least one story first.");
    if (list.some((s) => !s.recording) && !window.speechSynthesis) return setProblem("This browser has no reading voice. You can read the story aloud yourself instead, which is what your child would choose anyway.");
    setProblem("");
    const mine = ++run.current;
    setDark(true);
    document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
    stayAwake(mine);
    for (const story of list) {
      for (const part of story.recording ? [null] : story.lines) {
        const good = await (part === null ? play(story.recording!) : say(part));
        if (mine !== run.current) return;
        if (!good) { stop(); return setProblem("The story could not be played. Check that the sound is on, or try another browser."); }
        await pause(900);
        if (mine !== run.current) return;
      }
      await pause(2500);
      if (mine !== run.current) return;
    }
    letSleep(); // The screen stays black, and the phone may now sleep.
  }

  useEffect(() => { if (dark) night.current?.focus(); }, [dark]);
  useEffect(() => {
    if (!asked) return;
    const t = setTimeout(() => setAsked(false), 4000);
    return () => clearTimeout(t);
  }, [asked]);
  useEffect(() => stop, [stop]); // Leaving the page ends the story.
  // Escape first closes the browser's full screen, and says nothing to the page. That means stop as well.
  useEffect(() => {
    const left = () => { if (!document.fullscreenElement) stop(); };
    document.addEventListener("fullscreenchange", left);
    return () => document.removeEventListener("fullscreenchange", left);
  }, [stop]);

  return (
    <div className="bedtime-choice">
      <fieldset>
        <legend>Tonight&rsquo;s stories</legend>
        {stories.map((s) => (
          <label key={s.id}><input type="checkbox" checked={chosen.includes(s.id)} onChange={(e) => setChosen(e.target.checked ? [...chosen, s.id] : chosen.filter((c) => c !== s.id))} />{s.name}</label>
        ))}
      </fieldset>
      <button type="button" className="btn btn-blue btn-big" onClick={start}>Start, and go dark</button>
      <p role="alert">{problem}</p>
      {dark && (
        <div ref={night} className="night" tabIndex={-1} role="dialog" aria-modal="true" aria-label="The story is playing. Press Escape, or touch twice, to stop."
          onClick={() => (asked ? stop() : setAsked(true))} onKeyDown={(e) => { if (e.key === "Escape") stop(); else if (e.key === "Enter" || e.key === " ") { if (asked) stop(); else setAsked(true); } }}>
          {asked && <p>Touch again to stop</p>}
        </div>
      )}
    </div>
  );
}
