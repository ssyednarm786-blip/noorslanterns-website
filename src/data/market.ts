// The Shop: everything on sale, what is in each pack, and the prices.
// The website shows these prices, and the server (server/) charges from its own copy of this file, so a
// price changed in somebody's browser changes nothing. The browser only ever sends the ids.
//
// To put an item on sale: 1. finish its files, 2. upload them (docs/shop.md), 3. set ready to true here.
// Without both, it says "Coming soon" and the server refuses to sell it.
//
// Not to be confused with shop.ts, which is the explorer's hats and lanterns, bought with Noor Gems.

import { GAMES } from "./games.ts";

export type StallId = "bundles" | "print" | "books" | "classes" | "grownups";
export type Difficulty = 1 | 2 | 3;
export type Product = {
  id: string;
  stall: "print" | "books" | "classes";
  name: string;
  /** The line under the name. */
  line: string;
  /** Anything about worship, the prophets or Jannah is gentle: no jokes anywhere near it, and no Biscuit. */
  gentle?: boolean;
  /** In US cents. */
  price: number;
  /** The price of the printed book, in US cents. People can pre-order it, and nobody pays yet (src/lib/pre-order.ts). */
  hardcover?: number;
  image: string;
  alt: string;
  /** A photo of the finished thing. Anything that is cut out carries the watermark. */
  photo?: { src: string; alt: string };
  /** The same in a few words, for its card in the Shop. */
  brief?: string;
  /** What is included: pages and paper size. */
  includes: string;
  /** A little more, on the item's own page. */
  about: string;
  needs?: string[];
  difficulty?: Difficulty;
  /** Watermarked pages to look at first, in public/images/shop/preview. */
  previews?: { src: string; alt: string }[];
  /** Stripe's tax code, for when Stripe handles sales tax (SHOP_TAX in docs/shop.md). */
  tax?: string;
  /** It comes only in a pack now, and its own page sends people to this address. */
  within?: string;
  ready: boolean;
  /** Something a grown-up still has to check before this can go on sale. */
  review?: string;
};
export type Bundle = { id: string; name: string; line: string; gentle?: boolean; price: number; image: string; alt: string; items: string[]; /** What is inside, for its card. */ brief?: string };

export const STALLS: { id: StallId; name: string; line: string }[] = [
  { id: "print", name: "Print & Play", line: "Things to cut, fold and build together." },
  { id: "bundles", name: "Bundles", line: "A few favorites together, for a lower price." },
  { id: "books", name: "Books", line: "Stories to read together, again and again." },
  { id: "classes", name: "Classes for teens", line: "For teens who are curious about how AI works." },
  { id: "grownups", name: "For Grown-Ups", line: "One-to-one help with AI for your work." },
];

/** The owner chose these on January 1, 2027. */
const PRINTABLE = 299;
const BOOK = 599;
/** One printed copy costs $16.33 or more at Lulu and about $10 at IngramSpark (January 2027), before shipping. Keep this price above that. */
const HARDCOVER = 2499;
const art = (id: string) => `/images/shop/${id}.svg`;
const printed = (pages: string, low = "low-ink") => `${pages}, US Letter and A4, in color and ${low}`;
const photo = (id: string, alt: string) => ({ src: `/images/shop/photo/${id}.webp`, alt });
const looks = (id: string, ...alts: string[]) => alts.map((alt, i) => ({ src: `/images/shop/preview/${id}-${i + 1}.webp`, alt }));

const PRINT: Product[] = [
  { id: "map", stall: "print", name: "The I’m-Not-Lost Map", line: "For young explorers, and for an empty wall.", price: PRINTABLE, image: art("map"), photo: photo("map", "Two printed maps of the KanzQuest world, with scissors"), alt: "A paper map with a water garden, a purple sky island and a green garden", brief: "Two posters and a 24-piece puzzle, on 8 pages.", includes: printed("Small poster, 15 by 20 inch poster and 24-piece puzzle on 8 pages"), about: "The KanzQuest world on paper: the Water Gardens, the Sky of Noor and the Quran Garden. Hang it up as a poster, or cut it into a puzzle.", needs: ["Paper or thin card", "Scissors", "Tape"], difficulty: 1, previews: looks("map", "The map poster, the puzzle and the puzzle board", "The map, with the Water Gardens, the Sky of Noor and the Quran Garden", "The map as a puzzle, with lines to cut", "The puzzle board, with 24 numbered places"), ready: true },
  { id: "blocks", stall: "print", name: "Blocks That Don’t Hurt When You Step On Them", line: "Paper blocks to build with. Kind to bare feet, too.", price: PRINTABLE, image: art("blocks"), photo: photo("blocks", "Four paper blocks, folded and stacked, beside a page to cut out"), alt: "Colored paper blocks stacked on a table", brief: "8 blocks, on 9 pages.", includes: printed("8 blocks on 9 pages"), about: "Blocks from the game to cut out, fold and glue. Build with them, stack them and knock them down again.", needs: ["Thin card", "Scissors", "Glue"], difficulty: 2, previews: looks("blocks", "Three blocks to cut out and fold", "The lantern block, laid flat", "The snack crate, laid flat", "The garden block, laid flat"), ready: true },
  { id: "planes", stall: "print", name: "Sky of Noor Air Force", line: "Six paper airplanes to fold and fly.", price: PRINTABLE, image: art("planes"), photo: photo("planes", "Four paper airplanes on and above a red and white landing mat"), alt: "Three block airplanes flying over a red and white landing mat", brief: "6 planes, a landing mat and a scoreboard, on 10 pages.", includes: printed("6 planes, a landing mat and a scoreboard on 10 pages"), about: "Six paper airplanes with a landing mat and a scoreboard. Meet The Couch Jumper, The Oops Behind the Fridge and Sir Crash-a-Lot.", needs: ["Paper", "Scissors", "A clear runway"], difficulty: 2, previews: looks("planes", "Three planes, ready to cut out and fold", "The Couch Jumper, with its fold lines", "Sir Crash-a-Lot, with its fold lines", "The Oops Behind the Fridge, with its fold lines"), ready: true },
  { id: "kit", stall: "print", name: "JannahCraft Kit", line: "Cut, color and build a paper palace, a garden and rivers.", gentle: true, price: PRINTABLE, image: art("kit"), photo: photo("kit", "A paper palace with a green and white roof, in a paper garden with trees"), alt: "A palace of cream and gold blocks in a green garden with streams", brief: "A coloring version is included. 6 pages.", includes: printed("6 pages", "a coloring version"), about: "A quiet project for an afternoon together. Color the palace, plant the garden and lay the rivers, while you talk about good deeds.", needs: ["Thin card", "Crayons or pencils", "Scissors", "Glue"], difficulty: 2, previews: looks("kit", "Three pages of the kit: the palace, the garden and the trees", "The palace walls and roof, ready to cut and fold", "The garden, with a winding stream and places for the palace and towers", "Thirteen paper trees to stand up"), ready: true },
  { id: "stickers", stall: "print", name: "“I Did It Without Being Asked” Stickers", line: "A small thank-you for good deeds.", price: PRINTABLE, image: art("stickers"), photo: photo("stickers", "Two sheets of round stickers, with two peeled off"), alt: "A sheet of nine bright round stickers, with one peeling off", brief: "24 stickers, on 2 pages.", includes: printed("24 stickers on 2 pages") + ", plus 24 PNG pictures with clear backgrounds", about: "Good-deed stickers such as “Shared My Snack (It Was Hard)”, “Shoes Found: Both of Them” and “Salaam Champion”.", needs: ["Sticker paper, or plain paper and glue", "Scissors"], difficulty: 1, previews: looks("stickers", "Two sheets of round stickers", "The first sheet, with stickers such as Shared My Snack, It Was Hard", "The second sheet, with stickers such as Watered a Plant, Not the Floor"), ready: true },
  { id: "tracker", stall: "print", name: "My Tummy Is Talking", line: "A Ramadan chart for first fasts, part-day fasts and kind deeds.", gentle: true, price: PRINTABLE, image: art("tracker"), photo: photo("tracker", "A Ramadan chart with thirty small lanterns, crayons and a bowl of dates"), alt: "Thirty small lantern blocks, some of them lit, with a plate of dates and a lantern", brief: "4 pages.", includes: printed("4 pages"), about: "A Ramadan chart for children who are learning to fast. Every kind of try counts, and every day has room for a good deed.", needs: ["Paper", "Crayons or pencils"], difficulty: 1, previews: looks("tracker", "Three pages of the Ramadan chart", "The chart, with a lantern and a diamond for each of thirty days", "What is my tummy saying? A page for writing and drawing", "Thirty kind deeds to pick from"), ready: true },
  { id: "eidi", stall: "print", name: "Eidi Vault: Keep Out, Uncle", line: "Envelopes to keep Eid money safe.", price: PRINTABLE, image: art("eidi"), photo: photo("eidi", "Two folded envelopes, a receipt and some gold coins"), alt: "A gray block safe with a gold lock, next to a gold and a red envelope", brief: "4 envelopes and 4 receipts, on 5 pages.", includes: printed("4 envelopes and 4 receipts on 5 pages"), about: "Fold-and-glue envelopes for Eid money, each with its own receipt.", needs: ["Paper", "Scissors", "Glue"], difficulty: 1, previews: looks("eidi", "Three envelopes to cut out and fold", "The Eidi Vault envelope and its official receipt", "The Snack Fund envelope and its receipt", "The Eid Mubarak envelope and a thank-you card"), within: "/shop/envelopes/", ready: true },
  { id: "roadtrip", stall: "print", name: "Are We There Yet?", line: "A paper escape room for the back seat.", price: PRINTABLE, image: art("roadtrip"), photo: photo("roadtrip", "A paper maze and a snack box page, with a pencil and a small wooden car"), alt: "An orange block car with a suitcase on the roof, driving past trees", brief: "4 puzzles, window bingo and a counter, on 8 pages.", includes: printed("4 puzzles, a lock page, 4 window bingo cards and an “Are we there yet?” counter on 8 pages"), about: "The snacks are locked, and somebody put the code in a safe place. Solve four puzzles on the way, find the four numbers and open the snack box. The answers are on the last page, for the grown-up in the front.", needs: ["Paper", "A pencil for each player", "Real snacks, if you like"], difficulty: 2, previews: looks("roadtrip", "Three pages: the road puzzle, the snack box and window bingo", "A maze from Home to Grandma’s house, with numbers on the roads", "The snack box, with four places for the code and a page of cars to color", "Four window bingo cards"), ready: true },
  { id: "coupons", stall: "print", name: "Five More Minutes", line: "Small passes for bedtime, snacks and chores.", price: PRINTABLE, image: art("coupons"), photo: photo("coupons", "A stapled book of coupons, two loose coupons and two crayons"), alt: "Four colored coupons and a red money box on a table", brief: "A book of 18 coupons, on 6 pages.", includes: printed("A cover, the small print, 14 coupons and 4 empty ones on 6 pages"), about: "A coupon book with passes such as “One Extra Story”, “Build a Fort” and “You Have to Play Too”. Grown-ups sign them, so read the small print together.", needs: ["Paper", "Scissors", "A stapler"], difficulty: 1, previews: looks("coupons", "Three pages of coupons", "The cover, the small print and the first two coupons", "Coupons for a snack, a chore, pajama breakfast and breakfast for dinner", "Coupons for a fort, a game together, the last cookie and the park"), ready: true },
  { id: "lantern-race", stall: "print", name: "Lantern Race: The Table Game", line: "Two teams, five places and ten lanterns to light.", price: PRINTABLE, image: art("lantern-race"), photo: photo("lantern-race", "A paper game board with small standing lanterns in gold and teal, a number cube and question cards"), alt: "Gold and teal lanterns in a sandy courtyard made of blocks", brief: "A board, 12 lanterns, 30 cards and a number cube, on 6 pages.", includes: printed("A game board, 12 lanterns, 26 question cards, 4 empty cards, 6 cards with kind words and a number cube on 6 pages"), about: "Lantern Race from our games, on your own table. Race from the Courtyard to the World and leave a lantern in every place. The cards ask about everyday things and good manners, and the empty ones are for questions you remember from the game. When all the lanterns are lit, everybody has won.", needs: ["Thin card or paper", "Scissors", "Glue"], difficulty: 2, previews: looks("lantern-race", "Three pages: the board, the lanterns and the question cards", "The game board, with five places from the Courtyard to the World", "Gold and teal lanterns to cut out and fold", "Question cards, such as Name 3 things that give light"), ready: true },
  { id: "lava-leap", stall: "print", name: "The Floor Is Lava: Aksa’s Rescue Kit", line: "Stepping stones for the floor, and five friends to carry home.", price: PRINTABLE, image: art("lava-leap"), photo: photo("lava-leap", "Three big paper stepping stones, with a standing paper cat, sheep, camel, tortoise and lantern"), alt: "Blue, teal and cream cushions on a floor of orange blocks, with a lantern and a small sheep", brief: "4 stones, 6 standing friends, 2 signs and 12 missions, on 8 pages.", includes: printed("4 stepping stones, 5 animals and Noor the lantern, 2 answer signs, 12 mission cards and a certificate on 8 pages"), about: "Lava Leap: Aksa’s Rescue, on a real floor. Tape the stones down, put the animals on the far side and carry them home one at a time. Hang up the two signs to play with questions as well. Please stay nearby, and use it on a carpet or a dry floor.", needs: ["Paper or thin card", "Scissors", "Glue", "Tape for every stone", "A sofa to start from"], difficulty: 2, previews: looks("lava-leap", "Three pages: a stepping stone, the friends and the missions", "The Lantern stone, a big round stone to cut out", "A cat, a sheep, a camel, an oryx, a tortoise and Noor the lantern, to cut out and fold", "Twelve rescue missions and a certificate"), ready: true },
  // From the game Kahf: Four Trials. It stays on "Coming Soon" until the owner's shaykh has reviewed the nine pages, and she has made one from paper.
  { id: "kahf", stall: "print", name: "Four Stories from Surah Al-Kahf", line: "Things to make, and to talk about together.", gentle: true, price: PRINTABLE, image: art("kahf"), photo: photo("kahf", "A paper mountain with a cave and a turning sky, a wall between two paper mountains, a garden with paper fruit, and a picture with a flap"), alt: "A mountain of blocks with a warm light in its cave, and a lantern beside the path", brief: "4 things to make and a Friday chart, on 9 pages.", includes: printed("4 things to make, a page to read together and a Friday chart on 9 pages"), about: "The cave, the two gardens, Musa (AS) and Al-Khidr (AS), and Dhul-Qarnayn. Read each story in a few lines, with its source, make something from it, and talk about it. No prophet, angel or person is drawn, and the pieces you cut out carry no words from the Quran or hadith.", needs: ["Paper or thin card", "Scissors", "Glue", "Crayons or pencils", "One paper fastener, or a button and some thread"], difficulty: 2, previews: looks("kahf", "Three pages: the mountain with the cave, the two gardens, and the wall between two mountains", "The mountain, with two stands to hold it up", "Two gardens with a river between them, and twelve fruits to write on", "A wall with three sides, two mountains, and the ground they stand on"), ready: false, review: "needs scholar review" },
];

const COVERS: Record<string, string> = {
  adam: "A green garden with trees, flowers and a stream", idris: "An open book, an ink pot and a pen under the stars", nuh: "A wooden ark on the water in the rain", hud: "Tall pillars in the sand with the wind blowing past", salih: "A she-camel standing by a rocky mountain", ibrahim: "A tent in the desert under the moon and stars", lut: "A road leading out of a stone town at sunrise", ismail: "The Kaaba, with a small well beside it", ishaq: "A tent between two trees in the evening", yaqub: "A house with a lantern waiting by the door", yusuf: "A well under the sun, the moon and eleven stars", ayyub: "A spring of cool water running from a rock", shuaib: "Market scales on a stall with a striped roof", musa: "A dry path between two walls of sea", harun: "Tents at the foot of a mountain", dhul_kifl: "A stone gate with a lantern on each side", dawud: "Mountains with birds flying above them", sulaiman: "A palace, with a line of ants walking to their hill", ilyas: "A lantern shining from the top of a green mountain", al_yasa: "A field of crops beside a small house", yunus: "A great whale in the sea at night", zakariya: "A quiet prayer niche with a rug and two lanterns", yahya: "A book in a meadow, with sheep nearby", isa: "A date palm beside a stream", muhammad: "A white masjid with a green dome and palm trees",
};
/** One picture book for each prophet's story in KanzQuest, in the same order, and with the same lesson. */
export const PROPHETS = GAMES[0].quests.filter((q) => q.id.startsWith("story-")).map((q) => ({ id: q.id.slice(6), name: q.name.replace("The story of ", ""), learns: q.learns }));
const BOOKS: Product[] = [
  ...PROPHETS.map(({ id, name, learns }): Product => ({
    id: `book-${id}`, stall: "books", name: name.includes("ﷺ") ? name : `${name} (peace be upon him)`, line: `${learns}.`, gentle: true, price: BOOK, hardcover: HARDCOVER, image: art(`book-${id}`), alt: `Book cover: ${COVERS[id]}`, photo: photo(`book-${id}`, `A picture book on a small wooden ledge. The cover: ${COVERS[id][0].toLowerCase()}${COVERS[id].slice(1)}`),
    includes: "Picture book PDF, to print or to read on a screen", about: "A read-aloud picture book with scenes and places from KanzQuest. The prophet is never drawn. Every page shows where its words come from in the Quran or hadith.", needs: ["A screen, or paper and a stapler"], ready: false, review: "needs scholar review",
  })),
  { id: "jannah-book", stall: "books", name: "My Jannah Book", line: "What the Quran and authentic hadith tell us about Jannah.", gentle: true, price: BOOK, image: art("jannah"), alt: "Book cover: a garden with a palace, trees and streams", photo: photo("jannah", "A picture book on a small wooden ledge. The cover: a garden with a palace, trees and streams"), includes: "Picture and activity book PDF", about: "A picture and activity book about Jannah, with a page for your child’s own good deeds. Every page shows its source.", needs: ["Paper", "Crayons or pencils"], ready: false, review: "needs scholar review" },
];

const CLASSES: Product[] = [
  { id: "ai-teens", stall: "classes", name: "AI for Teens: Meet the Robot Brain", line: "How AI works, and how to check its answers.", price: 3000, image: art("ai-teens"), photo: photo("ai-teens", "A friendly wooden toy robot beside some books and a worksheet"), alt: "A friendly gray block robot on a desk with books", includes: "Self-paced lessons, a printable workbook and a certificate", about: "What AI is, how it makes mistakes, how to check its answers, privacy, honesty with schoolwork, and using AI for good. For ages 13 and up. A parent buys the class and sets up any accounts.", ready: false },
  { id: "developers", stall: "classes", name: "Little Developers: Build Your Own Game with AI", line: "Plan, build and share a small game of your own.", price: 5000, image: art("developers"), photo: photo("developers", "A wooden toy laptop showing a small platform game, with colored blocks beside it"), alt: "A computer showing a small platform game, with a keyboard and a game controller", includes: "Self-paced lessons, a printable workbook and a certificate", about: "Plan a small game, build it with AI help, test it, fix the bugs and share it with your family. Every student finishes with one working game. For ages 13 and up. A parent buys the class and sets up any accounts.", ready: false },
];

// Stripe's codes for artwork and books that are downloaded once and kept. The classes need theirs before they go on sale.
export const PRODUCTS: Product[] = [...PRINT.map((p) => ({ ...p, tax: "txcd_10505001" })), ...BOOKS.map((p) => ({ ...p, tax: "txcd_10302000" })), ...CLASSES];

export const BUNDLES: Bundle[] = [
  { id: "pack-library", name: "The Full Prophets Library", line: "One shelf. Twenty-five journeys.", gentle: true, price: 5999, image: art("pack-library"), alt: "Six of the twenty-five book covers", items: PROPHETS.map((p) => `book-${p.id}`) },
  { id: "pack-first-four", name: "First Four Prophets", line: "Four stories to begin with.", gentle: true, price: 1799, image: art("pack-first-four"), alt: "The covers of the first four books", items: ["book-adam", "book-nuh", "book-hud", "book-yunus"] },
  { id: "pack-rainy-day", name: "Rainy Day Rescue Pack", line: "Four things to make on a day indoors.", price: 899, image: art("pack-rainy-day"), alt: "The map, the paper blocks, the airplanes and the stickers", items: ["map", "blocks", "planes", "stickers"], brief: "the map, the blocks, the airplanes and the stickers" },
  { id: "pack-ramadan-eid", name: "Ramadan & Eid Pack", line: "For the month of fasting, and for Eid morning.", gentle: true, price: 749, image: art("pack-ramadan-eid"), alt: "The Ramadan chart, the Eid envelopes, the JannahCraft Kit and the stickers", items: ["tracker", "eidi", "kit", "stickers"], brief: "the chart, the envelopes, the JannahCraft Kit and the stickers" },
  { id: "pack-duo", name: "Little Developers Duo", line: "Both classes together.", price: 6000, image: art("pack-duo"), alt: "A block robot, and a computer showing a small game", items: ["ai-teens", "developers"] },
];

/** The consulting session. It is never in a basket or a bundle, and never on a page for children. */
export const SESSION = {
  id: "session",
  name: "1-on-1 AI Automation Session",
  line: "For grown-ups with more tasks than hours.",
  price: 9900,
  minutes: 60,
  image: art("consulting"),
  alt: "A video call on a computer, a checklist, a tall stack of paper and a red mug",
  who: "For small business owners, creators and busy professionals who want AI to take over repetitive work.",
  by: "With the founder of Noor’s Lanterns, who builds projects and bots from scratch.",
  gets: ["A private 60-minute video call", "A clear answer on what to automate first", "A one-page action plan by email afterward"],
  topics: ["Automating daily tasks", "Customer reply bots", "Social media posting bots", "Planning an app or game built with AI"],
  ready: true,
};
