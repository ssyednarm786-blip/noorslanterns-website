"use client";
import { useEffect, useRef, useState } from "react";
import { scrub, sendNote, topicOf, type Topic } from "@/lib/notes";
import { setPanel } from "@/lib/panel";
import { Close } from "./icons";

type Step = "start" | "tried" | "login" | "place" | "text" | "review" | "sent";
type Line = { me?: boolean; text: string };
type Draft = { kind: string; place: string; text: string };
type Chat = { lines: Line[]; step: Step; draft: Draft };

const EMPTY: Draft = { kind: "", place: "", text: "" };
const HELLO = "Salaam! I'm Fanoos. I can help you, or carry a note to the people who make the games. What do you need?";
const CHECK = "Here is the note I'll send. Is it right?";

/** What Fanoos says first about each topic. These are set replies. No AI service is used. */
const TOPICS: Record<Topic, { kind: string; reply: string; next: Step }> = {
  broke: { kind: "Something broke", reply: "Oh no, sorry about that. Where did it happen?", next: "place" },
  stuck: { kind: "Stuck in a game", reply: "That can be so annoying. Try closing the game and opening it again. Did that help?", next: "tried" },
  idea: { kind: "New idea", reply: "I love ideas! Which one is it for?", next: "place" },
  login: { kind: "Log in trouble", reply: "Open Log in and pick your two explorer words. Your explorer is saved on this device. Grown-ups can open the parent dashboard there too.", next: "login" },
  hard: { kind: "Something upset me", reply: "That sounds hard. Please tell a grown-up you trust right now. I can carry a note to the team too.", next: "place" },
  other: { kind: "Message", reply: "I can carry that to the people who make the games. Which one is it about?", next: "place" },
};

// Kept while the page is open, so closing the window by accident does not lose a half-written note.
let kept: Chat = { lines: [{ text: HELLO }], step: "start", draft: EMPTY };

/** Fanoos is a lantern. Like Noor and the explorers, it has no face. */
export const FanoosLamp = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 34 42" className={className} aria-hidden="true">
    <path d="M8 13Q17 2 26 13ZM8 14h18l2 21H6Z" fill="#c08b32" /><path d="M10 33V21Q17 13 24 21v12Z" fill="#ffe9a8" />
    <path d="M17 21.500q4 4.500 2.600 7.800a3 3 0 0 1-5.200 0Q13 26 17 21.500Z" fill="#f5c542" /><rect x="4" y="35" width="26" height="5" rx="1.500" fill="#8a5e1c" />
  </svg>
);

export function Fanoos({ places }: { places: string[] }) {
  const [chat, setChat] = useState(kept);
  const [typed, setTyped] = useState("");
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLElement>(null);
  const { lines, step, draft } = chat;

  useEffect(() => { box.current?.focus(); }, []);
  useEffect(() => {
    kept = chat;
    log.current?.scrollTo(0, log.current.scrollHeight);
    // The button that was tapped is gone, so keep people who use a keyboard inside the chat.
    if (document.activeElement === document.body) box.current?.focus();
  }, [chat, problem]);

  function say(mine: string, reply: string, next: Step, change: Partial<Draft> = {}) {
    setProblem("");
    setChat((c) => ({ lines: [...c.lines, ...(mine ? [{ me: true, text: mine }] : []), { text: reply }], step: next, draft: { ...c.draft, ...change } }));
  }
  const begin = (topic: Topic, mine: string, text = "") => say(mine, TOPICS[topic].reply, TOPICS[topic].next, { ...EMPTY, kind: TOPICS[topic].kind, text: topic === "login" ? "" : text });
  const place = (name: string) => say(name, draft.text ? CHECK : "Tell me about it in your own words. Please leave out your name, phone number and address.", draft.text ? "review" : "text", { place: name });
  const words = (text: string) => say(text, CHECK, "review", { text });
  const again = () => say("Something else", "Sure. What do you need?", "start", EMPTY);

  function hear(e: React.FormEvent) {
    e.preventDefault();
    const text = scrub(typed);
    setTyped("");
    if (!text) return;
    if (step === "text") return words(text);
    if (step === "place") return place(text.slice(0, 60));
    begin(topicOf(text), text, text);
  }

  async function send() {
    setSending(true);
    setProblem("");
    try {
      await sendNote(draft);
      say("", "Sent! Thank you for helping make the games better.", "sent");
    } catch (e) {
      setProblem((e as Error).message);
    }
    setSending(false);
  }

  const chips: Record<Step, [string, () => void][]> = {
    start: [["Something broke", () => begin("broke", "Something broke")], ["I'm stuck", () => begin("stuck", "I'm stuck")], ["I have an idea", () => begin("idea", "I have an idea")], ["Help me log in", () => begin("login", "Help me log in")]],
    tried: [["Yes, fixed!", () => say("Yes, fixed!", "Yay! Have fun. I'm here if you need me.", "start", EMPTY)], ["Still stuck", () => say("Still stuck", "Okay, let's tell the team. Where are you stuck?", "place")]],
    login: [
      ["Open log in", () => setPanel("login")],
      ["My explorer is gone", () => say("My explorer is gone", "Explorers stay on the device and browser they were made on, so try that one first. Still missing? Tell me what happened.", "text", { place: "Log in" })],
      ["Something else", again],
    ],
    place: places.map((p) => [p, () => place(p)]),
    text: draft.kind === "Something broke" ? ["It froze", "There is no sound", "It looks wrong"].map((t) => [t, () => words(t)]) : [],
    review: [["Change it", () => say("Change it", "No problem. Tell me again.", "text", { text: "" })]],
    sent: [["Something else", again]],
  };

  return (
    <section ref={box} tabIndex={-1} className="chat" aria-label="Fanoos the helper" onKeyDown={(e) => e.key === "Escape" && setPanel(null)}>
      <div className="flex items-center gap-3 bg-tint py-3 pl-5 pr-3">
        <FanoosLamp className="h-12 w-10" />
        <div className="flex-1"><h2 className="text-[1.4rem]">Fanoos</h2><p className="text-[.95rem] font-semibold text-soft">Robot helper, not a person</p></div>
        <button type="button" className="grid size-12 place-items-center rounded-full hover:bg-card" aria-label="Close helper" onClick={() => setPanel(null)}><Close className="size-6" /></button>
      </div>

      <div ref={log} role="log" className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-4 pb-2 pt-4">
        {lines.map((l, i) => <p key={i} className={l.me ? "bubble bubble-me" : "bubble"}>{l.text}</p>)}
        {step === "review" && (
          <div className="flex flex-col gap-1 rounded-[22px] border-2 border-dashed border-line px-4 py-3.5 [overflow-wrap:anywhere]">
            <p className="font-extrabold">{draft.kind}</p>
            <p className="text-soft">{draft.place}</p>
            <p>{draft.text}</p>
            <button type="button" className="btn btn-main mt-2" disabled={sending} onClick={send}>{sending ? "Sending" : problem ? "Try again" : "Send it"}</button>
            <p role="alert" className="font-bold">{problem}</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 px-4 pb-2.5 pt-2">
        {chips[step].map(([label, act]) => <button key={label} type="button" className="chip px-4" onClick={act}>{label}</button>)}
      </div>
      <form onSubmit={hear} className="flex gap-2 px-4 pb-4">
        <input className="field" aria-label="Type to Fanoos" placeholder="Type here" maxLength={600} autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />
        <button type="submit" className="btn btn-main w-14 shrink-0 px-0" aria-label="Say it">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.8"><path d="M12 20V5M5 12l7-7 7 7" /></svg>
        </button>
      </form>
    </section>
  );
}
