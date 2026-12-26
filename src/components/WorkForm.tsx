"use client";
import { useEffect, useRef, useState } from "react";
import { CONTACT, FORMS, type Question, type RequestKind } from "@/data/work";
import { mailLink, problems, sendRequest, type Answers } from "@/lib/requests";
import { GrownUpGate } from "./GrownUpGate";

const KINDS = Object.keys(FORMS) as RequestKind[];

/** Pick a request, answer the grown-up question, then fill in the form. What was typed stays when you switch. */
export function WorkForm() {
  const [kind, setKind] = useState<RequestKind>("project");
  const [answers, setAnswers] = useState<Answers>({});

  // noorslanterns.com/work-with-me/#teach opens the teaching form, so either one can be shared.
  useEffect(() => {
    const follow = () => {
      const asked = KINDS.find((k) => `#${FORMS[k].hash}` === location.hash);
      if (asked) setKind(asked);
    };
    follow();
    addEventListener("hashchange", follow);
    return () => removeEventListener("hashchange", follow);
  }, []);

  return (
    <>
      <div role="group" aria-label="What do you need?" className="grid gap-3 sm:grid-cols-2">
        {KINDS.map((k) => (
          <button key={k} id={FORMS[k].hash} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className="chip scroll-mt-4 self-stretch !px-5 !py-4 text-left">
            <span className="block text-[1.35rem] font-bold">{FORMS[k].choice}</span>
            <span className="mt-1.5 block font-medium leading-snug">{FORMS[k].about}</span>
          </button>
        ))}
      </div>
      <section aria-label={FORMS[kind].choice} className="card mt-5">
        <h2>{FORMS[kind].title}</h2>
        <GrownUpGate reason="This website is made for children, so grown-ups answer one quick question first. Yes, you may use your fingers.">
          <Questions key={kind} kind={kind} answers={answers} onChange={(change) => setAnswers((a) => ({ ...a, ...change }))} />
        </GrownUpGate>
      </section>
    </>
  );
}

function Questions({ kind, answers, onChange }: { kind: RequestKind; answers: Answers; onChange: (change: Answers) => void }) {
  const [wrong, setWrong] = useState<Record<string, string>>({});
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"writing" | "sending" | "sent">("writing");
  const [problem, setProblem] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);

  useEffect(() => { if (state === "sent") thanks.current?.focus(); }, [state]);

  function change(id: string, value: string | string[]) {
    onChange({ [id]: value });
    setProblem("");
    if (wrong[id]) setWrong(({ [id]: _, ...rest }) => rest);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const found = problems(kind, answers);
    setWrong(found);
    const first = Object.keys(found).length > 0 && [...FORMS[kind].questions, ...CONTACT].find((q) => found[q.id]);
    if (first) {
      setProblem("");
      const box = form.current?.querySelector<HTMLElement>(`#work-${first.id}`);
      box?.focus({ preventScroll: true });
      box?.scrollIntoView({ block: "center" });
      return;
    }
    setProblem("");
    setState("sending");
    try {
      await sendRequest(kind, answers, trap);
      setState("sent");
    } catch (error) {
      setProblem((error as Error).message);
      setState("writing");
    }
  }

  if (state === "sent") {
    return (
      <div ref={thanks} tabIndex={-1} role="status" className="mt-4 outline-none">
        <p className="text-[1.25rem] font-bold">Your request is on its way. Thank you!</p>
        <p className="mt-2 text-pretty">I&rsquo;ll read it myself and reply to <strong className="break-all">{String(answers.email).trim()}</strong>. If you don&rsquo;t see my reply, please check your spam folder. It could be hiding with the lottery you never entered.</p>
      </div>
    );
  }

  const ask = (q: Question) => <Ask key={q.id} q={q} answer={answers[q.id]} wrong={wrong[q.id]} onChange={(value) => change(q.id, value)} />;
  return (
    <form ref={form} onSubmit={submit} noValidate className="relative mt-5">
      <div className="grid gap-6">{FORMS[kind].questions.map(ask)}</div>
      <h3 className="mt-9 border-t-2 border-tint pt-6 text-[1.4rem]">How can I reach you?</h3>
      <div className="mt-4 grid gap-6">{CONTACT.map(ask)}</div>
      <input className="absolute -left-[9999px]" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />

      <p className="mt-7 text-pretty text-soft">I use your answers only to reply to you and plan the work. The <a className="link" href="/privacy/">privacy policy</a> says how long they are kept.</p>
      <div role="alert">
        {problem && (
          <div className="mt-4 border-2 border-line bg-field p-4">
            <p className="font-bold">{problem}</p>
            <p className="mt-1">Your answers are still here. You can also <a className="link" href={mailLink(kind, answers)}>send them from your own email</a>.</p>
          </div>
        )}
        {Object.keys(wrong).length > 0 && <p className="mt-4 font-bold">Something above still needs an answer.</p>}
      </div>
      <button type="submit" className="btn btn-green btn-big mt-5 max-sm:w-full" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send my request"}</button>
    </form>
  );
}

/** One question: buttons to pick from, a line or a bigger box. */
function Ask({ q, answer, wrong, onChange }: { q: Question; answer?: string | string[]; wrong?: string; onChange: (value: string | string[]) => void }) {
  const id = `work-${q.id}`;
  const notes = [q.hint && `${id}-hint`, wrong && `${id}-wrong`].filter(Boolean).join(" ") || undefined;
  const label = <>{q.label}{!q.required && <span className="font-medium text-soft"> (optional)</span>}</>;
  const under = (
    <>
      {q.hint && <p id={`${id}-hint`} className="mt-1 text-pretty leading-snug text-soft">{q.hint}</p>}
      {wrong && <p id={`${id}-wrong`} className="mt-1.5 flex items-center gap-2 font-bold"><span aria-hidden="true" className="grid size-6 shrink-0 place-items-center bg-ink text-card">!</span>{wrong}</p>}
    </>
  );

  if (q.type === "pick" || q.type === "picks") {
    const chosen = Array.isArray(answer) ? answer : answer ? [answer] : [];
    const press = (option: string) => {
      const on = chosen.includes(option);
      onChange(q.type === "pick" ? (on ? "" : option) : on ? chosen.filter((o) => o !== option) : [...chosen, option]);
    };
    return (
      <div id={id} role="group" tabIndex={-1} aria-labelledby={`${id}-label`} aria-describedby={notes} className="scroll-mt-6 outline-none">
        <h3 id={`${id}-label`}>{label}</h3>
        {under}
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {q.options!.map((o) => <button key={o} type="button" aria-pressed={chosen.includes(o)} onClick={() => press(o)} className="chip">{o}</button>)}
        </div>
      </div>
    );
  }

  const box = {
    id, className: "field mt-2", required: q.required, autoComplete: q.autoComplete ?? "off", value: (answer as string) ?? "",
    "aria-describedby": notes, "aria-invalid": wrong ? true : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  };
  return (
    <div>
      <label htmlFor={id} className="block text-[1.2rem] font-bold leading-tight">{label}</label>
      {under}
      {q.type === "text"
        ? <textarea {...box} rows={4} maxLength={3000} />
        : <input {...box} maxLength={300} type={q.id === "email" ? "email" : q.id === "phone" ? "tel" : "text"} />}
    </div>
  );
}
