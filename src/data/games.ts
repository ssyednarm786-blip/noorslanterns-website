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
  /** Lets the game save a file and open the print window (a picture of the garden, a page of cards for parents). */
  savesFiles?: boolean;
  /** The game has a pause menu of its own, so the site does not add a second Pause button. */
  ownPause?: boolean;
  /** Made to be played on a phone held upright, so the player gives it more height there. */
  upright?: boolean;
  /** Not for children. The site marks it "Adults only". The lock itself is inside the game, so it works at every address. */
  adultsOnly?: boolean;
};

export const GAMES: Game[] = [
  {
    slug: "kanzquest",
    title: "KanzQuest",
    tagline: "Solve water puzzles with Noor, the little winged lantern, and light the Golden Path again.",
    description:
      "A sandy wind has put out every lantern along the Golden Path. Explore the courtyard, open the World Map and bring water back to the Water Gardens to light them again. Then open the books in Story Time: the stories of all 25 prophets named in the Quran (peace be upon them) are there from start to finish. Kanz is Arabic for treasure, and the greatest treasure is patience and remembrance of Allah.",
    image: "/images/kanzquest.webp",
    imageAlt: "Noor, the winged lantern, shining over clay channels as water runs to a green palm tree.",
    players: "1 player",
    difficulty: 2,
    difficultyNote: "Pick easy, medium or tricky puzzles in the game.",
    categories: ["adventure", "stories", "puzzles"],
    waiting: "Coming soon",
    howToPlay: [
      "Press Play and wait for the lantern to light. The first visit takes the longest.",
      "Click or tap the ground to walk. The arrow keys work too.",
      "Walk to the World Map in the courtyard and open it.",
      "Choose Water Gardens, then pick easy, medium or tricky.",
      "For a story, walk to Story Time and pick a book.",
      "Stuck? Press Hint. Nobody loses in KanzQuest.",
    ],
    goals: [
      "Five everyday values: kindness to animals, sharing fairly, looking after things, not wasting, and thankfulness (shukr).",
      "What the Quran says about water, and saying Bismillah before eating, in the Lantern Quiz.",
      "Good manners from the prophets' stories: saying sorry to Allah, doing good when others laugh, being thankful, and calling on Allah when you are sad or scared.",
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
      { id: "story-idris", name: "The story of Prophet Idris", gems: 40, learns: "Reading and learning, as gifts from Allah", skill: "Listening and choosing" },
      { id: "story-nuh", name: "The story of Prophet Nuh", gems: 40, learns: "Doing good even when others laugh", skill: "Listening and choosing" },
      { id: "story-hud", name: "The story of Prophet Hud", gems: 40, learns: "Thanking Allah instead of showing off", skill: "Listening and choosing" },
      { id: "story-salih", name: "The story of Prophet Salih", gems: 40, learns: "Being kind to animals and keeping promises", skill: "Listening and choosing" },
      { id: "story-ibrahim", name: "The story of Prophet Ibrahim", gems: 40, learns: "Thinking, looking, and worshipping only Allah", skill: "Listening and choosing" },
      { id: "story-lut", name: "The story of Prophet Lut", gems: 40, learns: "Choosing good friends, and staying good when others do not", skill: "Listening and choosing" },
      { id: "story-ismail", name: "The story of Prophet Ismail", gems: 40, learns: "Keeping promises and trusting Allah", skill: "Listening and choosing" },
      { id: "story-ishaq", name: "The story of Prophet Ishaq", gems: 40, learns: "Thanking Allah for the people we love", skill: "Listening and choosing" },
      { id: "story-yaqub", name: "The story of Prophet Yaqub", gems: 40, learns: "Telling Allah when we are sad, and never losing hope", skill: "Listening and choosing" },
      { id: "story-yusuf", name: "The story of Prophet Yusuf", gems: 40, learns: "Staying honest when it is hard, and forgiving", skill: "Listening and choosing" },
      { id: "story-ayyub", name: "The story of Prophet Ayyub", gems: 40, learns: "Patience, and saying Alhamdulillah on hard days", skill: "Listening and choosing" },
      { id: "story-shuaib", name: "The story of Prophet Shuaib", gems: 40, learns: "Being fair and honest", skill: "Listening and choosing" },
      { id: "story-musa", name: "The story of Prophet Musa", gems: 40, learns: "Asking Allah for help when something feels too hard", skill: "Listening and choosing" },
      { id: "story-harun", name: "The story of Prophet Harun", gems: 40, learns: "Helping each other with kind, clear words", skill: "Listening and choosing" },
      { id: "story-dhul_kifl", name: "The story of Prophet Dhul-Kifl", gems: 40, learns: "Keeping promises, and staying calm when angry", skill: "Listening and choosing" },
      { id: "story-dawud", name: "The story of Prophet Dawud", gems: 40, learns: "Praising Allah, and being fair to everyone", skill: "Listening and choosing" },
      { id: "story-sulaiman", name: "The story of Prophet Sulaiman", gems: 40, learns: "Caring for the smallest creatures, and being thankful", skill: "Listening and choosing" },
      { id: "story-ilyas", name: "The story of Prophet Ilyas", gems: 40, learns: "Remembering Allah even when others forget", skill: "Listening and choosing" },
      { id: "story-al_yasa", name: "The story of Prophet Al-Yasa", gems: 40, learns: "Listening to good teachers and passing on what we learn", skill: "Listening and choosing" },
      { id: "story-yunus", name: "The story of Prophet Yunus", gems: 40, learns: "Calling on Allah when you feel sad or scared", skill: "Listening and choosing" },
      { id: "story-zakariya", name: "The story of Prophet Zakariya", gems: 40, learns: "Asking Allah for anything, even with a whisper", skill: "Listening and choosing" },
      { id: "story-yahya", name: "The story of Prophet Yahya", gems: 40, learns: "Being gentle with parents, animals and everyone around us", skill: "Listening and choosing" },
      { id: "story-isa", name: "The story of Prophet Isa", gems: 40, learns: "Sharing good things, and being gentle with people who are ill or alone", skill: "Listening and choosing" },
      { id: "story-muhammad", name: "The story of Prophet Muhammad ﷺ", gems: 40, learns: "Honesty, gentleness and kindness", skill: "Listening and choosing" },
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
    players: "1 or 2 players",
    difficulty: 2,
    difficultyNote: "Five levels, from easy to very hard. Answer by tapping or by typing.",
    categories: ["quran", "puzzles"],
    waiting: "Coming soon",
    upright: true,
    howToPlay: [
      "Start in the Courtyard, the easiest place. Win a race there to open the next place, all the way to the World.",
      "Pick tapping or typing, then start the race. Need a break? Press Pause.",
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
    slug: "lava-leap",
    title: "Lava Leap: Aksa's Rescue",
    tagline: "The floor is lava! Answer, jump to the safe side, and carry your friends home.",
    description:
      "The floor has turned to lava, and the animals are stuck on the cushions. Listen to a question, jump to the side with the right answer, and run across cushions, boats, flying carpets and clouds to the next island. There are 10 places and 100 questions about the Quran, the prophets (peace be upon them) and everyday Muslim life. Noor the lantern catches Aksa whenever she falls.",
    image: "/images/lava-leap.webp",
    imageAlt: "Aksa cheering on a green block island with a winged lantern, a cat, a camel, an oryx, a tortoise and a sleeping sheep, and lava behind them.",
    players: "1 player",
    difficulty: 2,
    difficultyNote: "Easy has five hearts and more time. Tricky has three hearts, harder questions and big waves.",
    categories: ["adventure", "quran"],
    waiting: "Coming soon",
    ownPause: true,
    upright: true,
    howToPlay: [
      "Choose Easy or Tricky, then start in Lantern Meadow. Finishing a place opens the next one.",
      "Listen to the question and jump left or right: tap a sign, or press the left or right arrow key. The wrong side sinks into the lava.",
      "Between questions, run and jump across the cushions. On a phone, drag the square to move and tap JUMP. On a computer, use the arrow keys or WASD, and Space.",
      "A friend may be waiting on the side. Jump over and carry them home.",
      "If you fall, Noor brings you back, and you can try the question again.",
      "Want to move? Stand up and really jump left or right while somebody else presses the key.",
      "Settings has captions, less motion, and blue lava for anybody who finds red and green hard to tell apart.",
    ],
    goals: [
      "Facts from the Quran: surahs, prophets, animals and places. Many answers show where they come from.",
      "Everyday Muslim life: prayer, fasting, what we say and when, and good manners.",
      "Listening to the whole question before choosing.",
      "Trying again after a mistake, and not leaving a friend behind.",
      "Getting up and moving, for children who play it standing.",
    ],
    quests: [
      { id: "first-rescue", name: "First rescue", gems: 10, learns: "Not leaving a friend behind", skill: "Planning a jump" },
      { id: "lantern-meadow", name: "Lantern Meadow", gems: 10, learns: "First facts about the Quran", skill: "Listening first" },
      { id: "the-bazaar", name: "The Bazaar", gems: 20, learns: "Giving to others, and the Kaaba", skill: "Choosing between two answers" },
      { id: "full-marks", name: "Five out of five", gems: 20, learns: "Facts about the Quran and Muslim life", skill: "Remembering" },
      { id: "all-friends", name: "Every friend is home", gems: 30, learns: "Kindness to animals", skill: "Timing" },
      { id: "great-wave", name: "The Great Lava Wave", gems: 50, learns: "Trying again after a fall", skill: "Sticking with it" },
    ],
  },
  {
    slug: "sky-of-noor",
    title: "Sky of Noor",
    tagline: "Climb through a sky full of stars and wake the ones that are asleep.",
    description:
      "Above the clouds there are five old places, and each has a star that has fallen asleep. Row over a lake that shows its secrets only when it is still. Ride three great brass rings that turn in a pattern. Climb a stair that comes when you wait, cross a bridge that grows from your thank-yous, and use everything you have learned in the Star Well. Each star that wakes brings one of the beautiful Names of Allah to learn, and when all five are awake, the whole sky lights up.",
    image: "/images/sky-of-noor.webp",
    imageAlt: "A girl in an orange headscarf and a small winged lantern cross a stone bridge at night, toward a golden star that is asleep. Another star shines over an old tower in the clouds.",
    players: "1 player",
    difficulty: 2,
    difficultyNote: "Every place has Easy, Medium and Tricky. Nobody can lose, and falling only wakes up a cloud.",
    categories: ["adventure", "puzzles"],
    waiting: "Coming soon",
    howToPlay: [
      "Choose a place on the front page. You can start with any of them, and your place is saved.",
      "Walk with the arrow keys, or tap where you want to go. On a phone, put your thumb on the left side.",
      "Space or the round button jumps. Hold it, and Noor carries you for a while.",
      "Some paths open only when you stand still. When nothing happens, stop and look around.",
      "On the Bridge of Thanks, choose what you are thankful for. Every answer is right.",
      "Press the little lantern when you are stuck, and Noor shows you where to go.",
      "Sit beside a sleeping star and keep still, and it wakes. Then learn one of the Names of Allah.",
    ],
    goals: [
      "Patience (sabr): the way opens for whoever stops, waits and tries again.",
      "Gratitude (shukr): noticing good things, and thanking Allah for them.",
      "Five of the beautiful Names of Allah: how to read them, what they mean, and a small mission for each.",
      "Finding number patterns, and planning with things that move together.",
      "Looking closely, remembering, and choosing between two ways.",
      "Keeping calm when something goes wrong. Nobody loses here.",
    ],
    quests: [
      { id: "mirror-lake", name: "Mirror Lake", gems: 20, learns: "Patience (sabr)", skill: "Looking closely" },
      { id: "ring-house", name: "The Ring House", gems: 30, learns: "Thinking before we act", skill: "Number patterns" },
      { id: "quiet-stair", name: "The Quiet Stair", gems: 30, learns: "Patience (sabr), one calm step at a time", skill: "Choosing between two ways" },
      { id: "bridge-of-thanks", name: "The Bridge of Thanks", gems: 20, learns: "Gratitude (shukr)", skill: "Remembering" },
      { id: "star-well", name: "The Star Well", gems: 40, learns: "Not giving up", skill: "Using what you have learned" },
      { id: "all-the-stars", name: "All Five Stars", gems: 50, learns: "Patience and gratitude together", skill: "Finishing what you start" },
    ],
    savesFiles: true,
    upright: true,
  },
  {
    slug: "quran-garden",
    title: "Quran Garden",
    tagline: "Learn short surahs and daily duas, dig a channel, and watch the water run to your tree.",
    description:
      "Behind a hedge there is an old garden that has been waiting for water. Meet a short surah or a daily dua a few words at a time, put its words in order, and say it out loud. After every step you dig a channel from the spring, around stones, through little gates and over water wheels, until the water reaches your tree. Twelve surahs and eight duas grow twenty trees, and when the garden is whole, a walk with lanterns opens among the treetops.",
    image: "/images/quran-garden.webp",
    imageAlt: "A garden on a hillside at night, with fruit trees, flowers, a green-domed spring house and a rope bridge hung with lanterns.",
    players: "1 player",
    difficulty: 1,
    difficultyNote: "Cozy and unhurried. There is no timer, nobody can lose, and nothing ever wilts.",
    categories: ["quran", "puzzles"],
    waiting: "Coming soon",
    howToPlay: [
      "Tap a bed in the garden and meet its surah or its dua, a little at a time. Stop whenever you like: your place is saved.",
      "Then dig! Drag along the ground to bring the water from the spring to your tree. The little lantern button shows you a way.",
      "Come back to put the words in order, from right to left. A piece in the wrong place simply goes back.",
      "Say it out loud, alone or with a grown-up. You can cover the words and peek.",
      "One grown tree opens the next terrace, with ponds, gates, tunnels and water wheels.",
      "Say a surah or a dua again on another day, and a lantern hangs in its tree.",
      "Settings has three levels for the pieces, and English letters under the Arabic.",
    ],
    goals: [
      "Twelve short surahs, from Al-Fatihah to Al-Asr, a few words at a time.",
      "Eight duas for every day, from waking up to going to sleep, each with its book and number.",
      "What the words mean, told simply.",
      "Reading Arabic from right to left, and saying it from memory.",
      "Coming back a little each day.",
      "Planning ahead: water never climbs, so every channel needs a way down.",
    ],
    quests: [
      { id: "surah-al-fatihah", name: "Al-Fatihah", gems: 20, learns: "Al-Fatihah, the Opening", skill: "Remembering" },
      { id: "surah-an-nas", name: "An-Nas", gems: 20, learns: "Asking Allah to keep us safe from whispers", skill: "Remembering" },
      { id: "surah-al-falaq", name: "Al-Falaq", gems: 20, learns: "Asking Allah to keep us safe from harm", skill: "Remembering" },
      { id: "dua-waking-up", name: "Waking Up", gems: 10, learns: "The dua for waking up", skill: "Remembering" },
      { id: "dua-before-sleeping", name: "Before Sleeping", gems: 10, learns: "The dua before sleeping", skill: "Remembering" },
      { id: "terrace-1", name: "The Morning Terrace", gems: 20, learns: "Taking care of something until it is grown", skill: "Finding a way around" },
      { id: "surah-al-ikhlas", name: "Al-Ikhlas", gems: 20, learns: "Allah is One", skill: "Remembering" },
      { id: "surah-al-masad", name: "Al-Masad", gems: 20, learns: "Money cannot save somebody who does wrong", skill: "Remembering" },
      { id: "surah-an-nasr", name: "An-Nasr", gems: 20, learns: "Thanking Allah when something goes well", skill: "Remembering" },
      { id: "dua-before-eating", name: "Before Eating", gems: 10, learns: "Saying Bismillah before we eat", skill: "Remembering" },
      { id: "dua-after-eating", name: "After Eating", gems: 10, learns: "Thanking Allah for our food", skill: "Remembering" },
      { id: "terrace-2", name: "The Golden Terrace", gems: 20, learns: "Coming back to finish what you started", skill: "Planning with gates and tunnels" },
      { id: "surah-al-kafirun", name: "Al-Kafirun", gems: 20, learns: "Worshipping only Allah, and not forcing anybody", skill: "Remembering" },
      { id: "surah-al-kawthar", name: "Al-Kawthar", gems: 20, learns: "How much Allah gives us", skill: "Remembering" },
      { id: "surah-al-maun", name: "Al-Ma‘un", gems: 20, learns: "Prayer and kindness belong together", skill: "Remembering" },
      { id: "dua-leaving-home", name: "Leaving Home", gems: 10, learns: "Trusting Allah when we go out", skill: "Remembering" },
      { id: "dua-entering-the-masjid", name: "Entering the Masjid", gems: 10, learns: "The dua for entering the masjid", skill: "Remembering" },
      { id: "terrace-3", name: "The Sunset Terrace", gems: 20, learns: "Patience (sabr)", skill: "Planning with water wheels" },
      { id: "surah-quraysh", name: "Quraysh", gems: 20, learns: "Being thankful for food and safety", skill: "Remembering" },
      { id: "surah-al-fil", name: "Al-Fil", gems: 20, learns: "Allah protects His House", skill: "Remembering" },
      { id: "surah-al-asr", name: "Al-Asr", gems: 20, learns: "Using our time well", skill: "Remembering" },
      { id: "dua-when-it-rains", name: "When It Rains", gems: 10, learns: "The dua for rain", skill: "Remembering" },
      { id: "dua-after-a-sneeze", name: "After a Sneeze", gems: 10, learns: "What to say after a sneeze, and what to answer", skill: "Remembering" },
      { id: "terrace-4", name: "The Lantern Terrace", gems: 20, learns: "Sharing water fairly", skill: "Planning for two at once" },
      { id: "whole-garden", name: "The Whole Garden", gems: 50, learns: "Twelve short surahs and eight duas, a little at a time", skill: "Sticking with it" },
    ],
    opensLinks: true,
    savesFiles: true,
    upright: true,
  },
  {
    slug: "ramadan-bazaar",
    title: "Ramadan Bazaar",
    tagline: "Run a food stall in Ramadan. Cook, pour and serve the line before the call to prayer!",
    description:
      "Thirty days of Ramadan at your own stall. Flip parathas for Sehri, fry pakoras before Maghrib, then feed the biggest crowd of the day after iftari. Earn coins for bigger pans and a hotter fire, let the elders go first, and build a bazaar full of lanterns behind you.",
    image: "/images/ramadan-bazaar.webp",
    imageAlt: "A food stall at night, seen by the cook: pots of biryani and haleem, a glowing grill, a kettle, and people waiting with their orders under lanterns.",
    players: "1 player",
    difficulty: 2,
    difficultyNote: "Choose Calm, Busy or Rush. Nobody can lose, and every rush gives at least one star.",
    categories: ["adventure"],
    waiting: "Coming soon",
    howToPlay: [
      "Look at what each person wants, then tap that food on your counter. It goes to the person who has waited longest.",
      "Some food has to cook. Tap it to start, turn it when the sign appears, and lift it when it is golden.",
      "The sky is your clock. Serve everybody before Fajr, Maghrib or Taraweeh.",
      "Before the crowd after iftari, you can cook the biryani by hand: slice, stir, fill the pot, paint the rice with saffron, and wait for the steam. This part has no clock.",
      "Let the elders go first. If somebody has no money, feed them anyway.",
      "Spend your coins in My stall. They come only from cooking.",
      "In My bazaar you build the market behind your stall, with 40 pieces. A nicer bazaar makes people more patient.",
    ],
    goals: [
      "Generosity: feeding people who are fasting, and people who cannot pay.",
      "Good manners: elders first, patience in a line, and not wasting food.",
      "When Sehri, iftar and Taraweeh come in the day, and how the sky shows the time.",
      "Eight short hadith in plain words, each with its source.",
      "Planning, remembering orders, and doing one thing at a time when it gets busy.",
    ],
    quests: [
      { id: "first-sehri", name: "The First Sehri", gems: 10, learns: "Feeding others", skill: "Following steps in order" },
      { id: "first-iftari", name: "The First Iftari", gems: 10, learns: "Giving a fasting person their food", skill: "Planning ahead" },
      { id: "after-iftari-rush", name: "After Iftari", gems: 10, learns: "Serving a big crowd kindly", skill: "Remembering orders" },
      { id: "my-bazaar", name: "My Bazaar", gems: 10, learns: "Making a place nice for everybody", skill: "Design and planning" },
      { id: "quick-hands", name: "Quick Hands", gems: 20, learns: "Not keeping people waiting", skill: "Switching between tasks" },
      { id: "elders-first", name: "Elders First", gems: 20, learns: "Honoring elders", skill: "Noticing who needs help" },
      { id: "a-free-meal", name: "A Free Meal", gems: 20, learns: "Charity (sadaqah)", skill: "Choosing what matters" },
      { id: "ten-days", name: "Ten Days Done", gems: 30, learns: "Keeping going", skill: "Sticking with it" },
      { id: "twenty-days", name: "Twenty Days Done", gems: 40, learns: "Patience (sabr)", skill: "Sticking with it" },
      { id: "eid-morning", name: "Eid Morning", gems: 50, learns: "Sharing joy with everybody", skill: "Finishing what you start" },
    ],
    opensLinks: true,
    savesFiles: true,
    upright: true,
  },
  {
    slug: "jannahcraft",
    title: "JannahCraft",
    tagline: "Do good deeds, earn new pieces, and build a garden inspired by the gardens of Paradise!",
    description:
      "Thirty people in a small village need a hand. Each good deed lights a lantern and gives you two new pieces, so you can add walls, domes, trees and streams to a garden of your own. A grown-up can also open Path of Light: a night journey in ten chapters, with a lantern that grows whenever you help somebody.",
    image: "/images/jannahcraft.webp",
    imageAlt: "A garden built from blocks, with a pearl dome on columns, a stone bridge over a stream, fruit trees and lanterns.",
    players: "1 player",
    difficulty: 1,
    difficultyNote: "Pick easy, medium or tricky puzzles in the game. Nobody can lose.",
    categories: ["adventure", "puzzles"],
    waiting: "Coming soon",
    howToPlay: [
      "Choose The Village, then tap the ground to walk. The arrow keys work too.",
      "Tap anybody with a golden light above them to help. In a puzzle, press Show me a step whenever you like.",
      "Open My Garden. Tap a piece, then tap the grass. Undo is always there.",
      "Stuck for an idea? Ideas has twelve Builder's Cards, and each one gives a new pattern.",
      "A grown-up opens Path of Light, and chooses how much is told.",
      "Want to play in Arabic? Press العربية on the front page. The whole game changes, and Path of Light too.",
    ],
    goals: [
      "Thirty good deeds a child can really do: helping, sharing, fixing, clearing up, and caring for animals and plants.",
      "What the Quran and hadith tell us about Jannah, on 18 cards, and the stories of Khadijah, Fatimah, Maryam and Asiyah.",
      "Counting, measuring, sharing equally, patterns, putting steps in order, and planning a route, at three levels.",
      "In Path of Light: what the Quran and hadith say about the Day of Judgment, told with hope, with every source shown.",
    ],
    quests: [
      { id: "water-for-grandmother", name: "Water for Grandmother", gems: 10, learns: "Helping elders", skill: "Planning a path" },
      { id: "the-lost-kite", name: "The Lost Kite", gems: 10, learns: "Caring about someone else's worry", skill: "Looking carefully" },
      { id: "the-broken-bench", name: "The Broken Bench", gems: 10, learns: "Fixing things everyone uses", skill: "Fitting shapes" },
      { id: "dates-at-the-well", name: "Dates at the Well", gems: 10, learns: "Sharing fairly", skill: "Dividing equally" },
      { id: "a-safe-path", name: "A Safe Path", gems: 10, learns: "Moving harm out of the way", skill: "Sorting" },
      { id: "the-thirsty-cat", name: "The Thirsty Cat", gems: 10, learns: "Kindness to animals", skill: "Pouring and measuring" },
      { id: "well-lane-lit", name: "Well Lane lights up", gems: 20, learns: "Finishing what you start", skill: "Sticking with it" },
      { id: "bread-before-sunset", name: "Bread Before Sunset", gems: 10, learns: "Feeding others", skill: "Planning a route" },
      { id: "the-missing-coin", name: "The Missing Coin", gems: 10, learns: "Honesty", skill: "Following clues" },
      { id: "the-oven-door", name: "The Oven Door", gems: 10, learns: "Helping someone with their work", skill: "Putting steps in order" },
      { id: "soup-for-everyone", name: "Soup for Everyone", gems: 10, learns: "Making sure nobody is left out", skill: "Measuring" },
      { id: "after-the-market", name: "After the Market", gems: 10, learns: "Not wasting", skill: "Sorting" },
      { id: "crumbs-for-the-birds", name: "Crumbs for the Birds", gems: 10, learns: "Small kindnesses count", skill: "Counting" },
      { id: "bakers-square-lit", name: "Baker's Square lights up", gems: 20, learns: "Finishing what you start", skill: "Sticking with it" },
      { id: "the-heavy-basket", name: "The Heavy Basket", gems: 10, learns: "Working together", skill: "Balancing weight" },
      { id: "the-little-lost-goat", name: "The Little Lost Goat", gems: 10, learns: "Looking after what you are trusted with (amanah)", skill: "Following tracks" },
      { id: "mend-the-fence", name: "Mend the Fence", gems: 10, learns: "Looking after shared things", skill: "Patterns" },
      { id: "half-for-the-neighbors", name: "Half for the Neighbors", gems: 10, learns: "Generosity", skill: "Halves and quarters" },
      { id: "let-the-stream-run", name: "Let the Stream Run", gems: 10, learns: "Caring for the earth", skill: "Cause and effect" },
      { id: "plant-a-tree", name: "Plant a Tree", gems: 10, learns: "Planting for people you may never meet", skill: "Putting steps in order" },
      { id: "orchard-lit", name: "The Orchard lights up", gems: 20, learns: "Finishing what you start", skill: "Sticking with it" },
      { id: "bags-for-a-traveler", name: "Bags for a Traveler", gems: 10, learns: "Welcoming travelers", skill: "Comparing weights" },
      { id: "which-way-home", name: "Which Way Home?", gems: 10, learns: "Guiding someone who is lost", skill: "Reading a map" },
      { id: "patch-the-boat", name: "Patch the Boat", gems: 10, learns: "Patience (sabr)", skill: "Matching shapes" },
      { id: "one-boat-two-families", name: "One Boat, Two Families", gems: 10, learns: "Taking turns", skill: "Logic" },
      { id: "clean-the-shore", name: "Clean the Shore", gems: 10, learns: "Cleaning up after others", skill: "Sorting" },
      { id: "the-stuck-turtle", name: "The Stuck Turtle", gems: 10, learns: "Being gentle", skill: "Undoing steps in order" },
      { id: "harbor-lit", name: "The Harbor lights up", gems: 20, learns: "Finishing what you start", skill: "Sticking with it" },
      { id: "books-up-the-hill", name: "Books up the Hill", gems: 10, learns: "Helping your teacher", skill: "Planning trips" },
      { id: "a-friend-on-the-wall", name: "A Friend on the Wall", gems: 10, learns: "Including someone who is alone", skill: "Noticing how others feel" },
      { id: "the-quarrel", name: "The Quarrel", gems: 10, learns: "Making peace", skill: "Choosing words" },
      { id: "enough-pencils", name: "Enough Pencils", gems: 10, learns: "Sharing when there is not much", skill: "Dividing with some left over" },
      { id: "after-the-rain", name: "After the Rain", gems: 10, learns: "Keeping places clean", skill: "Working in order" },
      { id: "the-school-garden", name: "The School Garden", gems: 10, learns: "Looking after living things", skill: "Measuring" },
      { id: "hilltop-school-lit", name: "Hilltop School lights up", gems: 20, learns: "Finishing what you start", skill: "Sticking with it" },
      { id: "before-dawn", name: "Path of Light: Before Dawn", gems: 30, learns: "Saying sorry and goodbye", skill: "Choosing what matters" },
      { id: "white-plain", name: "Path of Light: The White Plain", gems: 30, learns: "Sharing so nobody is left out", skill: "Covering a space" },
      { id: "long-wait", name: "Path of Light: The Long Wait", gems: 30, learns: "Speaking up for others", skill: "Listening and deciding" },
      { id: "blotted-page", name: "Path of Light: The Blotted Page", gems: 30, learns: "Owning a mistake", skill: "Putting things in order" },
      { id: "five-lamps", name: "Path of Light: Five Lamps", gems: 30, learns: "Using time well", skill: "Planning with a limit" },
      { id: "honest-merchant", name: "Path of Light: The Honest Merchant", gems: 30, learns: "Fair dealing", skill: "Weighing and comparing" },
      { id: "thirsty-caravan", name: "Path of Light: The Thirsty Caravan", gems: 30, learns: "Remembering the last person", skill: "Finding a route" },
      { id: "bridge-of-lanterns", name: "Path of Light: The Bridge of Lanterns", gems: 30, learns: "Keeping a trust, and family", skill: "Fitting lengths together" },
      { id: "the-archway", name: "Path of Light: The Archway", gems: 30, learns: "Making peace", skill: "Choosing careful words" },
      { id: "home", name: "Path of Light: Home", gems: 30, learns: "Bringing people together", skill: "Matching clues" },
    ],
    opensLinks: true,
    savesFiles: true,
    upright: true,
  },
  {
    slug: "before-the-bridge",
    title: "Before the Bridge",
    tagline: "Live one day, carry your light across the bridge, and see what waits on both sides.",
    description:
      "A serious 3D story, told from your own eyes. Live one day on a small street, then carry your lantern over the bridge. A fall leads through 14 trials in Jahannam. Each one shows why people are there and what you can still change today. Then comes a way out by Allah's mercy, and Jannah, shown only as a likeness. This game is for adults only, and it is locked each time it is opened.",
    image: "/images/before-the-bridge.webp",
    imageAlt: "A hand holding a golden lantern on a stone path, with a white bridge over blue water and eight shining gates beyond it.",
    adultsOnly: true,
    players: "Adults only, 1 player",
    difficulty: 3,
    difficultyNote: "Trials get easier each time you try again. Pause has a gentle mode and a less movement setting.",
    categories: ["adventure"],
    waiting: "Coming soon",
    upright: true,
    ownPause: true,
    howToPlay: [
      "The game is locked for children. An adult unlocks it each time, with the family PIN or two questions.",
      "On the street, choose what to do. Your choices change how the bridge feels.",
      "On the bridge, move left and right, and hold Shield when the wind comes.",
      "After the bridge, walk with W A S D or the arrow keys, and drag to look. On a phone, drag on the left to walk and on the right to look.",
      "Hold Space, or the round button, when it appears.",
      "The game saves your place. Choose a part goes back to any part you have reached, and one more question opens them all.",
    ],
    goals: [
      "Fourteen reasons the Quran and hadith give for people being in the Fire, and a good deed to do instead of each one.",
      "Hope: the way out is Allah's mercy, and the day ends with a list of good deeds you can still do.",
      "What the Quran and hadith tell us about the bridge, Jahannam and Jannah. Every account links to its source, and what the game adds is listed under Sources.",
    ],
    quests: [
      { id: "live-one-day", name: "Live one day", gems: 10, learns: "Honesty, visiting family, and sharing food", skill: "Choosing" },
      { id: "missed-prayer", name: "The Missed Prayer", gems: 10, learns: "Praying on time", skill: "Listening for direction" },
      { id: "empty-bowl", name: "The Empty Bowl", gems: 10, learns: "Feeding people who are hungry", skill: "Balance and timing" },
      { id: "the-crowd", name: "The Crowd", gems: 10, learns: "Leaving talk that mocks", skill: "Going your own way" },
      { id: "forgotten-day", name: "The Forgotten Day", gems: 10, learns: "Living as if you will be asked", skill: "Slowing down to read" },
      { id: "the-hoard", name: "The Hoard", gems: 10, learns: "Zakat and giving", skill: "Letting go" },
      { id: "orphans-box", name: "The Orphan's Box", gems: 10, learns: "Giving back what is not yours", skill: "Remembering where things belong" },
      { id: "red-river", name: "The Red River", gems: 10, learns: "Staying away from riba, and patience with people who owe you", skill: "Letting go" },
      { id: "copper-nails", name: "The Copper Nails", gems: 10, learns: "Protecting people's honor", skill: "Quick reactions" },
      { id: "flying-lie", name: "The Flying Lie", gems: 10, learns: "Checking before you share", skill: "Planning a route" },
      { id: "the-mill", name: "The Mill", gems: 10, learns: "Doing the good you tell others to do", skill: "Noticing what is not working" },
      { id: "the-spotlight", name: "The Spotlight", gems: 10, learns: "Doing good for Allah, not for praise", skill: "Timing" },
      { id: "low-door", name: "The Low Door", gems: 10, learns: "Being humble", skill: "Thinking of another way" },
      { id: "locked-room", name: "The Locked Room", gems: 10, learns: "Kindness to animals", skill: "Following a sound" },
      { id: "broken-path", name: "The Broken Path", gems: 10, learns: "Keeping family ties", skill: "Aiming" },
      { id: "list-by-your-bed", name: "The list by your bed", gems: 20, learns: "Choosing one good deed to do today", skill: "Making a plan" },
    ],
    opensLinks: true,
  },
];

export const FLAGSHIP = GAMES[0];

export function getGame(slug: string): Game | undefined {
  return GAMES.find((g) => g.slug === slug);
}
