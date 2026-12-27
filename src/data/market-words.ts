// The Shop's jokes, in one place. House rules for them:
// - One joke per screen area. The price and the button are always easier to see than the joke.
// - Prices, refunds, license, privacy, declined cards and payment problems stay plain (see PLAIN).
// - Nothing funny near the prophets, the Quran, Jannah or worship (gentle items in market.ts).
// - Biscuit never asks children to buy, never looks sad when somebody leaves, and never makes anybody feel guilty.

export const WORDS = {
  sign: ["Welcome to the Shop!", "Small prices. Big scissors energy."],
  biscuit: ["I’m not sleeping. I’m managing.", "We accept cards. We do not accept dogs.", "I tested the boxes. They fit me."],
  added: "In it goes! Biscuit moved over. Slightly.",
  removed: "Removed. It took the news well.",
  empty: "Your basket is empty, so Biscuit is sitting in it.",
  loading: ["Looking for the good scissors...", "Finding the other shoe..."],
  soon: "Still being made. Biscuit is supervising with his eyes closed.",
  grownUp: "Are you a grown-up? Being tall doesn’t count.",
  difficulty: { 1: "One cup of tea", 2: "Two cups of tea and some tape", 3: "Hide the good scissors first" },
  lowInk: "Printer out of ink? Of course it is. Print this one.",
  thanks: "You did it! Now go find the tape. It’s never where you left it.",
  expired: "This link went to bed early. Tap here for a fresh one.",
  notFound: "This page is playing hide and seek. It’s winning.",
  booked: "You’re booked! No need to clean your office. The camera only sees half of it.",
} as const;

export const PLAIN = {
  added: "Added to your basket.",
  removed: "Removed from your basket.",
  soon: "Still being made, with care.",
  difficulty: { 1: "Easy", 2: "Medium", 3: "Tricky" },
  lowInk: "A low-ink black-and-white version is included.",
  thanks: "JazakAllah khair. We hope you enjoy reading and making together.",
  declined: "That card didn’t go through and you were not charged. You can try again or use another card.",
  cancelled: "You left the payment page, so nothing was charged. Your basket is still here.",
  closed: "The Shop isn’t open yet. You’re welcome to look around.",
  trouble: "That didn’t go through, and nothing was charged. Please try again in a minute.",
} as const;
