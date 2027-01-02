// The Learning Shelf on the home page: one wooden tray for each game, and a basket for the move break.
// The name and the line of each game come from games.ts. A game without a tray here is still linked at the foot of the page.

/** Where a space is in the picture of the shelf: left, top, right and bottom, in percent. */
type Space = [number, number, number, number];

export type Tray = {
  /** The short name on the shelf. */
  label: string;
  photo: string;
  alt: string;
  /** In the wide picture, and in the tall one for phones. */
  wide: Space;
  tall: Space;
  /** What a game teaches, in one short line for the Parents page. */
  learns?: string;
  /** What to do with real hands: a short line, and how. Left out for the move break, which is already one. */
  hands?: { what: string; how: string };
};

export const MOVE = "move";

export const MOVES = [
  "Stand up tall like a palm tree for 20 seconds.",
  "Carry a pretend bucket of water across the room. Do not spill it!",
  "Sit down and row a boat for 10 big strokes.",
  "Reach up high and hang 5 pretend lanterns.",
];

/** In the order of the picture. The key is the game's slug in games.ts. */
export const TRAYS: Record<string, Tray> = {
  kanzquest: {
    label: "KanzQuest",
    photo: "/images/shelf/tray-kanzquest.webp",
    alt: "Three wooden channels carry blue water down to a bowl, between two small palm trees.",
    wide: [11.37, 48.53, 30.05, 66.82], tall: [4.92, 35.09, 49.32, 47.39],
    learns: "kindness to animals, sharing fairly, not wasting, and good manners from the prophets’ stories (AS).",
    hands: { what: "Build a water channel with blocks.", how: "Build a channel on a tray with blocks or cardboard, one end higher than the other. Pour a small cup of water at the top. Does it reach the bowl? Move one block and try again." },
  },
  "lantern-race": {
    label: "Lantern Race",
    photo: "/images/shelf/tray-lantern-race.webp",
    alt: "A row of five small lanterns with colored glass, and a stack of cards.",
    wide: [30.83, 48.53, 49.71, 66.82], tall: [50.68, 35.09, 95.54, 47.39],
    learns: "facts from the Quran and hadith. Every answer shows its source.",
    hands: { what: "Light five lanterns together.", how: "Line up five cups. These are your lanterns. Take turns asking a question you remember from the game. Each right answer lights one, so put a block in the cup. Can you light all five together?" },
  },
  "sky-of-noor": {
    label: "Sky of Noor",
    photo: "/images/shelf/tray-sky-of-noor.webp",
    alt: "A felt night sky with gold stars joined by red thread.",
    wide: [50.29, 48.53, 69.36, 66.82], tall: [5.5, 50.83, 49.32, 62.79],
    learns: "patience, gratitude, and five of the beautiful Names of Allah.",
    hands: { what: "Lace the stars on a card.", how: "Draw a few stars on cardboard. A grown-up makes a small hole in each one. Then join the stars with a shoelace, one at a time, in any order you like." },
  },
  "quran-garden": {
    label: "Quran Garden",
    photo: "/images/shelf/tray-quran-garden.webp",
    alt: "A wooden seed tray with sprouts, and a brass watering can.",
    wide: [69.75, 48.53, 89.02, 66.82], tall: [50.67, 50.83, 94.95, 62.79],
    learns: "twelve short surahs and eight daily duas, with what the words mean.",
    hands: { what: "Plant a real seed and water it.", how: "Press a bean into a cup of soil and give it a little water. Put it near a window. Visit it every day, and say Alhamdulillah when the first leaf comes." },
  },
  "ramadan-bazaar": {
    label: "Ramadan Bazaar",
    photo: "/images/shelf/tray-ramadan-bazaar.webp",
    alt: "A tiny food stall with a striped roof and bowls of felt fruit.",
    wide: [11.84, 70.62, 30.3, 88.46], tall: [6.05, 66.15, 49.33, 77.83],
    learns: "feeding people who are fasting, elders first, and patience in a line.",
    hands: { what: "Cook one dish with a grown-up.", how: "Choose something small, like fruit salad or flatbread. Wash, stir and set the table yourself. Then serve the oldest person first, just like at the stall." },
  },
  "lava-leap": {
    label: "Lava Leap",
    photo: "/images/shelf/tray-lava-leap.webp",
    alt: "Round felt stepping stones over red and orange felt lava, with a wooden lamb.",
    wide: [31.06, 70.62, 49.71, 88.46], tall: [50.66, 66.15, 94.38, 77.83],
    learns: "prayer, fasting and good manners, and not leaving a friend behind.",
    hands: { what: "Jump across cushions on the floor.", how: "Put cushions on the floor, away from tables and corners. Somebody asks a question with two answers, one on the left and one on the right. Jump to the one you choose. If you miss, climb back up and try again." },
  },
  jannahcraft: {
    label: "JannahCraft",
    photo: "/images/shelf/tray-jannahcraft.webp",
    alt: "A small gate built from red, white and blue paper bricks, with a gold paper dome.",
    wide: [50.28, 70.62, 69.13, 88.46], tall: [6.6, 81.1, 49.34, 92.48],
    learns: "thirty good deeds a child can really do, counting and patterns.",
    hands: { what: "Write a good deed on each paper brick.", how: "Cut paper into bricks. Each time you do something kind, write it or draw it on a brick, and stick the brick on a wall. Watch your garden gate grow." },
  },
  [MOVE]: {
    label: "Move",
    photo: "/images/shelf/tray-move.webp",
    alt: "A woven basket of rolled mats, and two round cushions.",
    wide: [69.51, 70.62, 88.55, 88.46], tall: [50.65, 81.1, 93.82, 92.48],
  },
};
