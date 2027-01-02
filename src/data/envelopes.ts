// Every Eid envelope in the Shop. People choose the ones they like at /shop/envelopes/ and pay once for all of them.
// The printed files are made in the private game project, in shop/items/envelopes.mjs, with these same ids and names. The pictures here are watermarked.
// No envelope has a prophet's name on it. The names are only on the page, so a grown-up knows which story it is.

export type Envelope = { id: string; group: "games" | "stories" | "first"; name: string; line: string };

/** What they cost, in US cents. The owner chose these on January 1, 2027. The server works out the price from here, never the browser. */
export const PICK = {
  least: 4,
  first: 299,
  more: 50,
  /** Never more than this, which is the price of all of them. */
  most: 1299,
  name: "Eid Envelopes: Pick Your Own",
  line: "For Eid money, notes and small surprises.",
  photo: { src: "/images/shop/photo/envelopes.webp", alt: "Eight Eid envelopes on a wooden table, with brass coins and a crayon" },
  /** Stripe's code for artwork that is downloaded once and kept. */
  tax: "txcd_10505001",
  /** Coming Soon until the owner has printed and folded some, and her shaykh has seen the 25 story pictures. Then set this to true. */
  ready: false,
};

const list = (group: Envelope["group"], ...all: [string, string, string][]): Envelope[] => all.map(([id, name, line]) => ({ id: `envelope-${id}`, group, name, line }));

// For Next Eid, from Kahf, waits until the owner's shaykh has reviewed that game.
export const ENVELOPES: Envelope[] = [
  ...list("games",
    ["sky", "Sky of Noor", "Color a star at each place"],
    ["kanzquest", "Treasure Inside", "From KanzQuest, with a maze"],
    ["sky-of-noor", "Worth the Wait", "From Sky of Noor, one star a day"],
    ["quran-garden", "Seeds for Later", "From Quran Garden, for saving"],
    ["jannahcraft", "To Give Away", "From JannahCraft, for a good deed"],
    ["ramadan-bazaar", "Biryani Money", "From Ramadan Bazaar, for treats"],
    ["lantern-race", "Answer First", "From Lantern Race, with questions"],
    ["lava-leap", "Do Not Drop", "From Lava Leap, for jumpers"]),
  ...list("stories",
    ["adam", "The garden", "Prophet Adam (AS)"],
    ["idris", "The high place", "Prophet Idris (AS)"],
    ["nuh", "The ark", "Prophet Nuh (AS)"],
    ["hud", "The tall pillars", "Prophet Hud (AS)"],
    ["salih", "The she-camel", "Prophet Salih (AS)"],
    ["ibrahim", "The desert tent", "Prophet Ibrahim (AS)"],
    ["lut", "The road out", "Prophet Lut (AS)"],
    ["ismail", "The water of Zamzam", "Prophet Ismail (AS)"],
    ["ishaq", "The evening tent", "Prophet Ishaq (AS)"],
    ["yaqub", "The waiting lantern", "Prophet Yaqub (AS)"],
    ["yusuf", "The eleven stars", "Prophet Yusuf (AS)"],
    ["ayyub", "The cool spring", "Prophet Ayyub (AS)"],
    ["shuaib", "The market scales", "Prophet Shuaib (AS)"],
    ["musa", "The sea path", "Prophet Musa (AS)"],
    ["harun", "The mountain tents", "Prophet Harun (AS)"],
    ["dhul_kifl", "The stone gate", "Prophet Dhul-Kifl (AS)"],
    ["dawud", "The birds", "Prophet Dawud (AS)"],
    ["sulaiman", "The ants", "Prophet Sulaiman (AS)"],
    ["ilyas", "The mountain light", "Prophet Ilyas (AS)"],
    ["al_yasa", "The green field", "Prophet Al-Yasa (AS)"],
    ["yunus", "The great whale", "Prophet Yunus (AS)"],
    ["zakariya", "The food", "Prophet Zakariya (AS)"],
    ["yahya", "The quiet meadow", "Prophet Yahya (AS)"],
    ["isa", "The date palm", "Prophet Isa (AS)"],
    ["muhammad", "The Mountain of Light", "Prophet Muhammad ﷺ"]),
  ...list("first",
    ["vault", "Eidi Vault", "Keep out, Uncle"],
    ["secret", "Top Secret", "Definitely not money"],
    ["snack", "Snack Fund", "World Headquarters"],
    ["eid", "Eid Mubarak", "With a thank-you card"]),
];
