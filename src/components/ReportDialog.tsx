"use client";
import { useState } from "react";
import { noteMail, sendNote } from "@/lib/notes";
import { setPanel, usePanel } from "@/lib/panel";
import { Dialog } from "./Dialog";

const UPSET = "Something upset me";
const KINDS: [string, string][] = [
  ["Something broke", "M8 9h8v10H8zM12 9v10M9 9V6h6v3M8 12H3M8 17H4M16 12h5M16 17h4"],
  ["I'm stuck", "M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17.500v.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"],
  ["Sound or picture", "M4 9h4l5-4v14l-5-4H4zM17 9c1.500 2 1.500 4 0 6"],
  ["Can't log in", "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3M12 15v2"],
  [UPSET, "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 10v.5M15 10v.5M8.500 16.500c2-2.500 5-2.500 7 0"],
  ["I have an idea", "M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"],
];

/** "Report a problem". here is the place in the list for the page it was opened from, or -1. */
export function ReportDialog({ places, here }: { places: string[]; here: number }) {
  const open = usePanel() === "report";
  const [kind, setKind] = useState(KINDS[0][0]);
  const [chosen, setChosen] = useState("");
  const [text, setText] = useState("");
  const [grownUp, setGrownUp] = useState(false);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  const [problem, setProblem] = useState("");
  const [failed, setFailed] = useState(false);
  const place = chosen || places[here] || "The website";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return setProblem("Write a few words first so we can fix it.");
    if (grownUp && !/^\S+@\S+\.\S+$/.test(email.trim())) return setProblem("Check the email address so we can reply.");
    setProblem("");
    setFailed(false);
    setState("sending");
    try {
      await sendNote({ kind, place, text, trap, email: grownUp ? email.trim() : "" });
      setText("");
      setState("sent");
    } catch (error) {
      setProblem((error as Error).message);
      setFailed(true);
      setState("writing");
    }
  }

  return (
    <Dialog open={open} title={state === "sent" ? "Sent. Thank you!" : "Tell us what went wrong"} onClose={() => { setPanel(null); if (state === "sent") setState("writing"); }}>
      {state === "sent" ? (
        <>
          <p role="status" className="mt-3 text-[1.25rem]">Your note is on its way to the people who make the games. You just helped everyone who plays.</p>
          <button type="button" className="btn btn-blue mt-6" onClick={() => setState("writing")}>Tell us something else</button>
        </>
      ) : (
        <form onSubmit={submit} noValidate>
          <h3 id="report-what" className="mb-2.5 mt-4">What happened?</h3>
          <div role="group" aria-labelledby="report-what" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {KINDS.map(([name, icon]) => (
              <button key={name} type="button" aria-pressed={kind === name} onClick={() => setKind(name)} className="chip flex min-h-16 items-center gap-2 px-3 text-left leading-tight max-sm:text-[1rem] sm:gap-2.5 sm:px-4">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0 sm:size-7" fill="none" stroke="currentColor" strokeWidth="2.2"><path d={icon} /></svg>{name}
              </button>
            ))}
          </div>
          <p role="status" className="font-bold">{kind === UPSET && <span className="mt-3 block">We are sorry that happened. Please tell a grown-up you trust right now, too.</span>}</p>

          <h3 id="report-where" className="mb-2.5 mt-6">Where?</h3>
          <div role="group" aria-labelledby="report-where" className="flex flex-wrap gap-2.5">
            {places.map((p) => <button key={p} type="button" aria-pressed={place === p} onClick={() => setChosen(p)} className="chip">{p}</button>)}
          </div>

          <h3 className="mb-1 mt-6"><label htmlFor="report-text">Tell us more</label></h3>
          <p id="report-hint" className="mb-2 text-soft">Please leave out your name, phone number and address. Our <a className="link" href="/privacy/">privacy policy</a> says how we use notes.</p>
          <textarea id="report-text" aria-describedby="report-hint" className="field" rows={3} maxLength={1000} placeholder="I tapped the door and the screen went black." value={text} onChange={(e) => { setText(e.target.value); setProblem(""); }} />

          <label className="mt-2 flex min-h-12 items-center gap-3 font-bold">
            <input type="checkbox" className="size-6 accent-blue" checked={grownUp} onChange={(e) => { setGrownUp(e.target.checked); setProblem(""); }} />I&rsquo;m a grown-up and I&rsquo;d like a reply
          </label>
          {grownUp && (
            <label className="mt-1 block font-bold">Your email
              <input type="email" autoComplete="email" className="field mt-1.5" value={email} onChange={(e) => { setEmail(e.target.value); setProblem(""); }} />
            </label>
          )}
          <input className="absolute -left-[9999px]" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p role="alert" className="flex-[1_1_220px] font-bold">{problem}{problem && failed && <span className="block font-normal">Or ask a grown-up to <a className="link" href={noteMail({ kind, place, text })}>send it by email</a>.</span>}</p>
            <button type="submit" className="btn btn-blue flex-[0_1_220px]" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send"}</button>
          </div>
        </form>
      )}
    </Dialog>
  );
}
