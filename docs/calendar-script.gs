/**
 * Lets the Shop see when you are busy, and puts booked sessions in your Google Calendar with a Google Meet link.
 * It runs in your own Google account, for free. Nothing is connected until you do the steps in docs/shop.md, "Your calendar".
 *
 * It can only do four things: say which hours are busy (never what you are doing), and add, move or remove
 * the events it made itself.
 */
const MADE_HERE = "noors-lanterns-shop";

function doPost(e) {
  let ask;
  try { ask = JSON.parse(e.postData.contents); } catch (error) { return say({ ok: false }); }
  const key = PropertiesService.getScriptProperties().getProperty("KEY");
  if (!key || key.length < 24 || ask.key !== key) return say({ ok: false });
  try {
    if (ask.action === "busy") return say({ ok: true, busy: busy(ask.from, ask.to) });
    if (ask.action === "add") return say(Object.assign({ ok: true }, add(ask)));
    if (ask.action === "move") { mine(ask.event); Calendar.Events.patch({ start: at(ask.start), end: at(ask.end) }, "primary", ask.event); return say({ ok: true }); }
    if (ask.action === "remove") { mine(ask.event); Calendar.Events.remove("primary", ask.event); return say({ ok: true }); }
  } catch (error) { console.error(error); }
  return say({ ok: false });
}

function busy(from, to) {
  const answer = Calendar.Freebusy.query({ timeMin: new Date(from).toISOString(), timeMax: new Date(to).toISOString(), items: [{ id: "primary" }] });
  const calendar = answer.calendars[Object.keys(answer.calendars)[0]];
  if (calendar.errors && calendar.errors.length) throw new Error("The calendar did not answer");
  return (calendar.busy || []).map((b) => [Date.parse(b.start), Date.parse(b.end)]);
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
