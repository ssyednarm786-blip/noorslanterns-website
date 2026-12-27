// The owner's own calendar, through docs/calendar-script.gs. It says when the owner is busy and makes the video link.
import { isTest, nowFor, Refusal, type Env } from "./env.ts";
import { LENGTH, type Busy } from "./times.ts";

export const hasCalendar = (env: Env) => !!(env.CALENDAR_URL && env.CALENDAR_KEY);
const away = () => new Refusal("We can’t reach the calendar right now. Please try again in a few minutes.", 503, "calendar");

async function ask<T>(env: Env, body: object): Promise<T> {
  let answer: T & { ok?: boolean };
  try {
    const response = await fetch(env.CALENDAR_URL!, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: env.CALENDAR_KEY, ...body }) });
    answer = await response.json();
  } catch { throw away(); }
  if (!answer.ok) throw away();
  return answer;
}
/** Never guess: if the calendar can't answer, no times are shown, so nobody books over a dentist appointment. */
export async function busyTimes(env: Env): Promise<Busy[]> {
  if (!hasCalendar(env)) return [];
  const now = nowFor(env);
  return (await ask<{ busy: Busy[] }>(env, { action: "busy", from: now, to: now + 70 * 86400_000 })).busy;
}
export async function addEvent(env: Env, start: number, title: string, about: string) {
  if (!hasCalendar(env)) {
    if (!isTest(env)) throw away();
    return { event: null, link: null };
  }
  return ask<{ event: string; link: string }>(env, { action: "add", start, end: start + LENGTH, title, about });
}
export const moveEvent = async (env: Env, event: string | null, start: number) => { if (event && hasCalendar(env)) await ask(env, { action: "move", event, start, end: start + LENGTH }); };
export const removeEvent = async (env: Env, event: string | null) => { if (event && hasCalendar(env)) await ask(env, { action: "remove", event }); };
