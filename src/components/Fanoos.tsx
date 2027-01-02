"use client";
import { useEffect, useRef, useState } from "react";
import { noteMail, scrub, sendNote, topicOf, type Topic } from "@/lib/notes";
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

/** Fanoos is a brass lantern. Like Noor and the explorers, it has no face. */
export const FanoosLamp = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 38 46" className={className} aria-hidden="true">
    <circle cx="19" cy="4" r="2.6" fill="none" stroke="#a8792a" strokeWidth="1.8" /><path d="M8 15c1-5 6-8 11-8s10 3 11 8z" fill="#b9822f" />
    <path d="M9 15h20c2.600 7 2.600 15 0 22H9c-2.600-7-2.600-15 0-22z" fill="#ffd98a" /><path d="M19 20c3 4 4 6 4 9a4 4 0 0 1-8 0c0-3 1-5 4-9z" fill="#fff6d6" />
    <path d="M9 15c-2.600 7-2.600 15 0 22M19 15v22M29 15c2.600 7 2.600 15 0 22M7.400 15h23.200" fill="none" stroke="#b9822f" strokeWidth="1.8" /><path d="M8 37h22l2.500 7.500h-27z" fill="#a8792a" />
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
      <div className="flex items-center gap-3 bg-sky py-2.5 pl-4 pr-2">
        <FanoosLamp className="h-12 w-10" />
        <div className="flex-1"><h2 className="text-[1.4rem]">Fanoos</h2><p className="text-[.95rem] font-medium">Robot helper, not a person. <a className="underline underline-offset-2" href="/privacy/">Privacy</a></p></div>
        <button type="button" className="grid size-12 place-items-center hover:bg-card" aria-label="Close helper" onClick={() => setPanel(null)}><Close className="size-6" /></button>
      </div>

      <div ref={log} role="log" className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-4 pb-2 pt-4">
        {lines.map((l, i) => <p key={i} className={l.me ? "bubble bubble-me" : "bubble"}>{l.text}</p>)}
        {step === "review" && (
          <div className="flex flex-col gap-1 border-2 border-dashed border-line px-4 py-3.5 [overflow-wrap:anywhere]">
            <p className="font-bold">{draft.kind}</p>
            <p className="text-soft">{draft.place}</p>
            <p>{draft.text}</p>
            <button type="button" className="btn btn-blue mt-2" disabled={sending} onClick={send}>{sending ? "Sending" : problem ? "Try again" : "Send it"}</button>
            <p role="alert" className="font-bold">{problem}</p>
            {problem && <p>Or ask a grown-up to <a className="link" href={noteMail(draft)}>send it by email</a>.</p>}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 px-4 pb-2.5 pt-2">
        {chips[step].map(([label, act]) => <button key={label} type="button" className="chip px-4" onClick={act}>{label}</button>)}
      </div>
      <form onSubmit={hear} className="flex gap-2 px-4 pb-4">
        <input className="field" aria-label="Type to Fanoos" placeholder="Type here" maxLength={600} autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />
        <button type="submit" className="btn btn-blue w-14 shrink-0 px-0" aria-label="Say it">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.8"><path d="M12 20V5M5 12l7-7 7 7" /></svg>
        </button>
      </form>
    </section>
  );
}
