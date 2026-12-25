// The game catalogue. This is the one file to edit when you add or change a game.
// The homepage, player pages, parent dashboard and database seed all read from it.
//
// Whether a game can be played is NOT set here: it is worked out from whether
// public/games/<slug>/index.html exists. Drop a build in and the game opens.

export type CategoryId = "adventure" | "quran" | "stories" | "puzzles";

export const CATEGORIES: { id: CategoryId; name: string }[] = [
  { id: "adventure", name: "Adventure" },
  { id: "quran", name: "Quran & Duas" },
  { id: "stories", name: "Stories of the Prophets" },
  { id: "puzzles", name: "Puzzles" },
];

export type Quest = {
  /** Sent by the game when the quest is finished. Never rename one that is live. */
  id: string;
  name: string;
  /** Noor Gems paid the first time the quest is finished. The site decides this, never the game. */
  gems: number;
  /** The value or knowledge it teaches, as parents will read it. */
  learns: string;
  /** The thinking skill it practices. */
  skill: string;
};

export type Game = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  ages: string;
  players: string;
  /** 1 = gentle, 2 = medium, 3 = tricky */
  difficulty: 1 | 2 | 3;
  difficultyNote: string;
  categories: CategoryId[];
  /** Shown on the card while there is no build for the game. */
  waiting: string;
  howToPlay: string[];
  /** Learning goals for parents, in plain words. */
  goals: string[];
  quests: Quest[];
  /** Lets the game open an app store link in a new tab (keep it behind the game's own parent check). */
  opensLinks?: boolean;
  /** Made to be played on a phone held upright, so the player gives it more height there. */
  upright?: boolean;
};

export const GAMES: Game[] = [
  {
    slug: "kanzquest",
    title: "KanzQuest",
    tagline: "Solve water puzzles with Noor, the little winged lantern, and light the Golden Path again.",
    description:
      "A sandy wind has put out every lantern along the Golden Path. Explore the courtyard, open the World Map and bring water back to the Water Gardens to light them again. Then open the books in Story Time: the stories of Prophets Adam, Nuh, Hud and Yunus (peace be upon them) are there from start to finish. Kanz is Arabic for treasure, and the greatest treasure is patience and remembrance of Allah.",
    image: "/images/kanzquest.webp",
    imageAlt: "Water running through clay channels towards a thirsty palm tree.",
    ages: "Ages 5+",
    players: "1 player",
    difficulty: 2,
    difficultyNote: "Pick a puzzle age in the game: 5 to 6, 7 to 9, or 10 to 11.",
    categories: ["adventure", "stories", "puzzles"],
    waiting: "Being built",
    howToPlay: [
      "Press Play and wait for the lantern to light. The first visit takes the longest.",
      "Click or tap the ground to walk. The arrow keys work too.",
      "Walk to the World Map in the courtyard and open it.",
      "Choose Water Gardens, then pick a puzzle age.",
      "For a story, walk to Story Time and pick a book.",
      "Stuck? Press Hint. Nobody loses in KanzQuest.",
    ],
    goals: [
      "Five everyday values: kindness to animals, sharing fairly, looking after things, not wasting, and thankfulness (shukr).",
      "What the Quran says about water, and saying Bismillah before eating, in the Lantern Quiz.",
      "Good manners from four prophets' stories: saying sorry to Allah, doing good when others laugh, being thankful, and calling on Allah when you are sad or scared.",
      "Planning, counting, comparing sizes and measuring, at three levels.",
    ],
    quests: [
      { id: "first-trickle", name: "First Trickle", gems: 20, learns: "Kindness to animals", skill: "Planning a path" },
      { id: "share-the-water", name: "Share the Water", gems: 20, learns: "Sharing fairly", skill: "Adding up" },
      { id: "water-wheel", name: "The Water Wheel", gems: 20, learns: "Looking after things", skill: "Comparing sizes" },
      { id: "thirsty-visitors", name: "Thirsty Visitors", gems: 20, learns: "Not wasting water", skill: "Measuring" },
      { id: "garden-of-thanks", name: "Garden of Thanks", gems: 20, learns: "Thankfulness (shukr)", skill: "Solving in steps" },
      { id: "water-quiz", name: "Lantern Quiz", gems: 30, learns: "Water in the Quran, and saying Bismillah", skill: "Remembering" },
      { id: "water-chest", name: "Treasure chest", gems: 50, learns: "Finishing what you start", skill: "Sticking with it" },
      { id: "story-adam", name: "The story of Prophet Adam", gems: 40, learns: "Saying Astaghfirullah and making things right", skill: "Listening and choosing" },
      { id: "story-nuh", name: "The story of Prophet Nuh", gems: 40, learns: "Doing good even when others laugh", skill: "Listening and choosing" },
      { id: "story-hud", name: "The story of Prophet Hud", gems: 40, learns: "Thanking Allah instead of showing off", skill: "Listening and choosing" },
      { id: "story-yunus", name: "The story of Prophet Yunus", gems: 40, learns: "Calling on Allah when you feel sad or scared", skill: "Listening and choosing" },
    ],
    opensLinks: true,
  },
  {
    slug: "lantern-race",
    title: "Lantern Race",
    tagline: "Race a rival to find the hidden answers from the Quran and hadith.",
    description:
      "Every board hides a set of answers, like animals in the Quran or the five pillars of Islam. Each one you find brings more lanterns to your side of the courtyard. Start in the Courtyard, then take on the School, the City, the Country and the World. After every board you can read where each answer comes from, and the ones you missed come back later. Every day there is also a short race with the same three boards for everyone.",
    image: "/images/lantern-race.webp",
    imageAlt: "Two explorers with gold and teal lanterns in a courtyard, with a crowd between them.",
    ages: "Ages 5+",
    players: "1 or 2 players",
    difficulty: 2,
    difficultyNote: "Five levels, from ages 5+ to grown-ups. Answer by tapping or by typing.",
    categories: ["quran", "puzzles"],
    waiting: "Being built",
    upright: true,
    howToPlay: [
      "Choose a place: Courtyard is the easiest and World is the hardest.",
      "Pick tapping or typing, then start the race.",
      "Find the hidden answers before your rival does. Harder answers give more points.",
      "Spelling does not have to be perfect, and names work in Arabic or English.",
      "Beat three rivals to light a place.",
      "Answers you miss come back in a later race. Remember them for extra points.",
      "Two players? Choose Two players and take turns on one screen.",
      "Today's race is the same for everyone, so you can compare your score with your family.",
    ],
    goals: [
      "Facts from the Quran: surahs, prophets, animals, colors, places and the names of the Day of Judgment.",
      "Hadith about everyday life: wudu, eating, kindness, Fridays, and how Muslims treat each other.",
      "Where things come from: every answer shows its verse or hadith number.",
      "Remembering, spelling and quick thinking, and saying well done to the other player.",
    ],
    quests: [
      { id: "first-race", name: "First race", gems: 10, learns: "Good manners when you win and when you lose", skill: "Having a go" },
      { id: "full-board", name: "Light a whole board", gems: 20, learns: "Quran and hadith facts", skill: "Remembering" },
      { id: "play-together", name: "Play together", gems: 10, learns: "Taking turns", skill: "Playing fairly" },
      { id: "first-daily", name: "Today's race", gems: 10, learns: "Learning a little every day", skill: "Quick thinking" },
      { id: "daily-7", name: "Seven days of races", gems: 30, learns: "Coming back to learn, day after day", skill: "Sticking with it" },
      { id: "remember-10", name: "Remember 10 answers", gems: 30, learns: "Going back to what you did not know", skill: "Remembering" },
      { id: "win-courtyard", name: "Light the Courtyard", gems: 20, learns: "The five pillars, wudu and the prophets' names", skill: "Remembering" },
      { id: "win-school", name: "Light the School", gems: 20, learns: "Short surahs, and what Muslims believe", skill: "Remembering" },
      { id: "win-city", name: "Light the City", gems: 30, learns: "Prophets' stories, and good character", skill: "Quick thinking" },
      { id: "win-country", name: "Light the Country", gems: 40, learns: "People and places in the Quran", skill: "Quick thinking" },
      { id: "win-world", name: "Light the World", gems: 50, learns: "Deeper Quran and hadith knowledge", skill: "Sticking with it" },
    ],
  },
  {
    slug: "sky-of-noor",
    title: "Sky of Noor",
    tagline: "Climb through starry realms where patience and gratitude open the way.",
    description:
      "Rise from cloud to cloud, line up great brass rings and wake sleeping stars. Some paths open only when you wait, and some only when you give thanks.",
    image: "/images/sky-of-noor.webp",
    imageAlt: "Three brass rings with colored gems standing under a gold star.",
    ages: "Ages 13+",
    players: "1 player",
    difficulty: 3,
    difficultyNote: "Jumping and logic puzzles that get harder as you climb.",
    categories: ["adventure", "puzzles"],
    waiting: "Being built",
    howToPlay: [],
    goals: ["Patience (sabr): some puzzles reward waiting and trying again.", "Gratitude (shukr): noticing and naming good things.", "Logic, timing and number patterns."],
    quests: [],
  },
  {
    slug: "quran-garden",
    title: "Quran Garden",
    tagline: "Plant trees and help them grow by learning short surahs and daily duas.",
    description:
      "Start with one small bed of soil. Each short surah or daily dua you learn waters a tree, until the whole garden is green and full of lanterns.",
    image: "/images/quran-garden.webp",
    imageAlt: "A green terraced garden at night with a stream, young trees and glowing lanterns.",
    ages: "Ages 10+",
    players: "1 player",
    difficulty: 1,
    difficultyNote: "Cozy and unhurried. There is no timer.",
    categories: ["quran"],
    waiting: "Being built",
    howToPlay: [],
    goals: ["Short surahs, a few words at a time.", "Everyday duas and when to say them.", "Coming back a little each day."],
    quests: [],
  },
  {
    slug: "ramadan-bazaar",
    title: "Ramadan Bazaar",
    tagline: "Build your own night market, block by block, and fill it with lanterns.",
    description:
      "A creative sandbox. Lay the paving, raise the stalls, hang the lanterns and get the bazaar ready for iftar.",
    image: "/images/ramadan-bazaar.webp",
    imageAlt: "A night market with striped stalls, building blocks and strings of small lanterns.",
    ages: "Ages 13+",
    players: "1 player",
    difficulty: 1,
    difficultyNote: "Free building, with no right or wrong.",
    categories: ["adventure"],
    waiting: "Coming soon",
    howToPlay: [],
    goals: ["Generosity: preparing iftar for others.", "Design, planning and spatial thinking."],
    quests: [],
  },
  {
    slug: "jannahcraft",
    title: "JannahCraft",
    tagline: "Do good deeds, earn rewards, and craft your very own palace in Paradise!",
    description:
      "Every good deed earns you something to build with. Add walls, domes, gardens and streams, and craft a palace that is all your own.",
    image: "/images/jannahcraft.webp",
    imageAlt: "A glowing palace built from blocks, with domes, fruit trees and streams in its garden.",
    ages: "Ages 5+",
    players: "1 player",
    difficulty: 1,
    difficultyNote: "Free building, with no right or wrong.",
    categories: ["adventure"],
    waiting: "Coming soon",
    howToPlay: [],
    goals: ["Good deeds: small kind things a child can really do.", "Design, planning and spatial thinking."],
    quests: [],
  },
];

export const FLAGSHIP = GAMES[0];

export function getGame(slug: string): Game | undefined {
  return GAMES.find((g) => g.slug === slug);
}
