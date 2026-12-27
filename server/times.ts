// The owner's hours. Change them here, and the page, the emails and the booking rules all follow.
export const HOURS = [10, 11]; // Start times, in the zone below
export const ZONE = "America/Chicago";
export const PER_WEEK = 3;
export const NOTICE = 24 * 3600_000; // The earliest booking, and the last moment to move one
export const LENGTH = 3600_000;
const WEEKS_AHEAD = 8;
const DAY = 86400_000;

const parts = new Intl.DateTimeFormat("en-US", { timeZone: ZONE, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
/** The clock on the owner's wall at this moment, written as if it were UTC. */
function wall(at: number) {
  const p = Object.fromEntries(parts.formatToParts(at).map((x) => [x.type, Number(x.value)]));
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
}
/** The real moment for a time on the owner's wall. Correct on both sides of a clock change. */
export function moment(year: number, month: number, day: number, hour: number) {
  const want = Date.UTC(year, month, day, hour);
  let at = want - (wall(want) - want);
  at += want - wall(at);
  return at;
}
/** The Monday of the owner's week, such as "2027-01-04". */
export function weekOf(at: number) {
  const day = Math.floor(wall(at) / DAY) * DAY;
  return new Date(day - ((new Date(day).getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10);
}
/** Every start time that the owner's hours allow, booked or not. */
export function allTimes(now: number) {
  const monday = Date.parse(weekOf(now)), out: number[] = [];
  for (let d = 0; d < WEEKS_AHEAD * 7; d++) {
    const day = new Date(monday + d * DAY);
    if (day.getUTCDay() === 0 || day.getUTCDay() === 6) continue;
    for (const hour of HOURS) out.push(moment(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), hour));
  }
  return out;
}
export type Busy = [from: number, to: number];
/** The times somebody can really book: far enough ahead, not taken, in a week with room, and free in the calendar. */
export function openTimes(now: number, booked: number[], busy: Busy[] = []) {
  const perWeek = new Map<string, number>();
  for (const b of booked) perWeek.set(weekOf(b), (perWeek.get(weekOf(b)) ?? 0) + 1);
  return allTimes(now).filter((t) => t >= now + NOTICE && !booked.includes(t) && (perWeek.get(weekOf(t)) ?? 0) < PER_WEEK && !busy.some(([from, to]) => from < t + LENGTH && to > t));
}
