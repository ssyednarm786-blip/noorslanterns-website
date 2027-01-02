// The words visitors read in the game and on the workbenches. Every other word is in body.html.
// The voice: professional and humble, in plain language, with a light touch of humor now and then. No jokes at anybody's expense.

/** How often a problem happens. Tapping a card moves one step along. */
export const LEVELS = ["No problem", "Now and then", "Most days", "Every day"];

/** The problems visitors can build, in the same order as the pieces in scene.js. The last one is in the visitor's own words. */
export const ISSUES = [
  { n: "Missed calls", i: "phone", one: "missed call", miss: ["A call went unanswered.", "They did not leave a message.", "They may try somebody else."], fix: "A bot that replies to missed calls by text, asks what the caller needs, and leaves you a short note." },
  { n: "Appointments", i: "cal", one: "appointment", miss: ["Two bookings, one time slot.", "The reminder never went out.", "The date was written down wrong."], fix: "Online booking that keeps your calendar in order, sends reminders, and offers the time again when somebody cancels." },
  { n: "New clients", i: "man", one: "new client", miss: ["A new client is still waiting.", "A question went unanswered.", "They moved on before the reply."], fix: "A follow-up bot that greets new clients, answers common questions, and tells you who needs a personal reply." },
  { n: "Extra help", i: "box", one: "job", miss: ["That will have to wait until tonight.", "It was due yesterday.", "One more thing for the weekend."], fix: "An assistant for the repeat jobs, such as paperwork, emails and posts. You approve the work before it goes out." },
  { n: "Need help building a game", i: "pad", one: "game idea", levels: ["Not right now", "Just an idea", "I have a plan", "Ready to start"], miss: ["The idea went back in the drawer.", "There was no time for it this week.", "Level one is still a sketch on a napkin."], fix: "I design and direct the game, AI helps write the code, and you see it at every stage." },
  { n: "", i: "tag", one: "one", miss: ["That one slipped past.", "It will have to wait.", "Tomorrow, then."], fix: "We would look at this one together. Please bring it to the session in your own words." },
];

/** What each workbench does, with an example of before and after. */
export const BENCHES = [
  ["AI workflows", "Repeated tasks that run on their own.", "Website requests are copied into a spreadsheet by hand, often at the end of a long day.", "Each request is logged and sorted as it arrives, and you get a short summary."],
  ["Custom bots", "Bots that answer, remind and follow up.", "Customers ask the same few questions, and every one needs a reply.", "A bot answers the common ones and passes the rest to you."],
  ["Social media with AI", "Ideas, drafts and a steady schedule.", "Posting is the first thing to slip when the week gets busy.", "The month is drafted in advance, and nothing goes out until you approve it."],
  ["Game development", "Learning games and small branded games.", "Visitors read one page and leave.", "They have something to play, and a reason to look around."],
];

/** The ten techniques, as "How it's made" shows them. */
export const HOW = ["Bare model", "Procedural noise: every tile gets its own shade", "Softbox key light: real shadows", "Bump mapping: stone that looks like stone", "Instance scattering: 32,600 clumps of moss", "Roughness variation: oily here, dull there", "Water refraction: light bends on the way in", "Practical lights: the windows light the scene", "Volumetric steam: steam with real depth", "Depth of field: blur makes it look tiny", "Bloom + colour grade: the lamp glows"];

const lines = {
  phone: "M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3Z",
  cal: "M3 5h18v16H3zM3 10h18M8 2v5M16 2v5M8 15h3",
  man: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-5 3.5-7.5 8-7.5s8 2.5 8 7.5z",
  box: "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  tag: "M3 12V3h9l9 9-9 9zM7.5 7.5h.01",
  pad: "M7 7h10a5 5 0 0 1 4.9 6l-.8 4a2.5 2.5 0 0 1-4.300 1.200L14.500 16h-5l-2.300 2.200A2.500 2.500 0 0 1 2.900 17l-.8-4A5 5 0 0 1 7 7ZM7 11v3M5.500 12.500h3M16 11.500h.01M18 13.500h.01",
};
export const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${lines[k]}"/></svg>`;
/** One problem card. The first problem starts at "Now and then", so the shop is never empty. */
export const card = (x, i, level) => `<button type="button" class="card" id="p${i}" data-l="${level}"${x.n ? "" : " hidden"}>${icon(x.i)}<b>${x.n}</b><span>${(x.levels ?? LEVELS)[level]}</span><i aria-hidden="true"><u></u><u></u><u></u></i></button>`;
