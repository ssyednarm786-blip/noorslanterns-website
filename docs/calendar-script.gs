/**
 * Lets the Shop see when you are busy, and puts booked sessions in your Google Calendar with a Google Meet link.
 * It is free and runs in your own Google account. The steps are in docs/shop.md, "Your calendar".
 *
 * Run it from the Google account whose name customers may see, because Meet shows the host's name.
 * It can also look at other calendars of yours, if you share them with this account as "See only free/busy".
 *
 * It can only do four things: say which hours are busy (never what you are doing), and add, move or remove
 * the events it made itself.
 */
const MADE_HERE = "noors-lanterns-shop";
const setting = (name) => PropertiesService.getScriptProperties().getProperty(name) || "";

/** Run this once, by hand. It makes the secret key, checks your calendars, and tries out one event that it removes again. */
function setup() {
  if (setting("KEY").length < 24) PropertiesService.getScriptProperties().setProperty("KEY", (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ""));
  const now = Date.now(), later = now + 40 * 86400000;
  console.log(`1. Calendars checked: ${calendars().join(", ")}. Busy times in the next 40 days: ${busy(now, later).length}.`);
  const made = add({ title: "Test from the Shop (removes itself)", about: "", start: later, end: later + 3600000 });
  Calendar.Events.remove("primary", made.event);
  console.log("2. A test event with a Meet link was made and removed again.");
  console.log(`3. Everything works. In Cloudflare, save this as the secret CALENDAR_KEY, and show it to nobody:\n${setting("KEY")}`);
}

function doPost(e) {
  let ask;
  try { ask = JSON.parse(e.postData.contents); } catch (error) { return say({ ok: false }); }
  if (setting("KEY").length < 24 || ask.key !== setting("KEY")) return say({ ok: false });
  try {
    if (ask.action === "busy") return say({ ok: true, busy: busy(ask.from, ask.to) });
    if (ask.action === "add") return say(Object.assign({ ok: true }, add(ask)));
    if (ask.action === "move") { mine(ask.event); Calendar.Events.patch({ start: at(ask.start), end: at(ask.end) }, "primary", ask.event); return say({ ok: true }); }
    if (ask.action === "remove") { mine(ask.event); Calendar.Events.remove("primary", ask.event); return say({ ok: true }); }
  } catch (error) { console.error(error); }
  return say({ ok: false });
}

/** This account's calendar, and any others listed in the script property ALSO_BUSY, separated by commas. */
const calendars = () => ["primary"].concat(setting("ALSO_BUSY").split(",").map((c) => c.trim()).filter(Boolean));

function busy(from, to) {
  const answer = Calendar.Freebusy.query({ timeMin: new Date(from).toISOString(), timeMax: new Date(to).toISOString(), items: calendars().map((id) => ({ id })) });
  const found = Object.keys(answer.calendars).map((id) => [id, answer.calendars[id]]);
  // If even one calendar doesn't answer, say so. The Shop then offers no times, which is better than a double booking.
  if (found.length < calendars().length) throw new Error("A calendar is missing from the answer");
  for (const [id, calendar] of found) if (calendar.errors && calendar.errors.length) throw new Error(`Can't see the calendar ${id}. Share it with this account as "See only free/busy".`);
  return found.flatMap(([, calendar]) => (calendar.busy || []).map((b) => [Date.parse(b.start), Date.parse(b.end)]));
}

function add(ask) {
  const event = Calendar.Events.insert({
    summary: String(ask.title).slice(0, 200), description: String(ask.about).slice(0, 2000), start: at(ask.start), end: at(ask.end),
    extendedProperties: { private: { by: MADE_HERE } },
    conferenceData: { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
  }, "primary", { conferenceDataVersion: 1 });
  if (!event.hangoutLink) { Calendar.Events.remove("primary", event.id); throw new Error("Google did not make a Meet link"); }
  return { event: event.id, link: event.hangoutLink };
}

/** Never touches an event of your own. */
function mine(id) {
  const event = Calendar.Events.get("primary", id);
  if (!event.extendedProperties || !event.extendedProperties.private || event.extendedProperties.private.by !== MADE_HERE) throw new Error("Not made by the Shop");
}
const at = (time) => ({ dateTime: new Date(time).toISOString() });
const say = (answer) => ContentService.createTextOutput(JSON.stringify(answer)).setMimeType(ContentService.MimeType.JSON);
