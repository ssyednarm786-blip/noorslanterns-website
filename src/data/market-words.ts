// The Shop's lighter lines, in one place. The voice is calm and kind, with a light touch of humor. House rules:
// - One light line per screen area. The price and the button are always easier to see.
// - Prices, refunds, license, privacy, declined cards and payment problems stay plain (see PLAIN).
// - Nothing funny near the prophets, the Quran, Jannah or worship (gentle items in market.ts).
// - Biscuit never asks children to buy, never looks sad when somebody leaves, and never makes anybody feel guilty.

export const WORDS = {
  sign: ["Welcome to the Shop", "Things to print, read and learn together."],
  biscuit: ["Welcome. Take your time.", "The boxes here are very comfortable.", "Thank you for stopping by."],
  added: "Added to your basket. Biscuit made some room.",
  removed: "Removed from your basket.",
  empty: "Your basket is empty for now. Biscuit is keeping it warm.",
  loading: ["Getting your files ready...", "Almost there..."],
  soon: "Still being made, with care. Biscuit is keeping an eye on it.",
  grownUp: "This part is for grown-ups. Please answer one quick question first.",
  difficulty: { 1: "Good for a first try", 2: "Easier with a helper nearby", 3: "Best done together" },
  lowInk: "Running low on ink? This version is lighter on your printer.",
  thanks: "Thank you. We hope you enjoy making it together.",
  expired: "This link has expired. Tap here for a fresh one.",
  notFound: "This page is playing hide and seek. It’s winning.",
  booked: "You’re booked. Thank you, and I look forward to talking with you.",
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
  waits: "You can’t pay yet, because the Shop isn’t open. Your basket will be here when it is.",
  review: "Coming Soon",
  pdf: "To print, or to read on a screen.",
  hardcover: "A printed book, mailed to you. Shipping is extra, and free on orders over $100.",
  preOrder: "You pay nothing today. When the book is ready, we’ll email you the final price with shipping, and you decide then.",
  trouble: "That didn’t go through, and nothing was charged. Please try again in a minute.",
} as const;
