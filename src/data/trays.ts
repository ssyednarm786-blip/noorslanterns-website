// The Lantern Trays: hands-on activities for families who want no screen. Pages: src/app/screen-free/
//
// Rules for these words. No prophet, angel or person is ever drawn, modelled or acted. (AS) follows every prophet's
// name. Every line of a story has its source. Say "Montessori-inspired", never "certified Montessori".
// No points, prizes or timers. NOTHING HERE HAS BEEN REVIEWED BY A SCHOLAR YET: see "review" in each tray.

export type Source = { label: string; href: string };
export type Line = { say: string; from?: Source[] };
export type Tray = {
  id: "adam" | "nuh" | "hud" | "yunus";
  prophet: string;
  title: string;
  /** The one skill, in a few words, for lists. */
  skill: string;
  goal: string;
  /** Which drawings stand for this tray (src/components/screen-free/Things.tsx). */
  things: string[];
  story: Line[];
  materials: string[];
  setup: string[];
  steps: string[];
  tidy: string;
  corrects: string;
  question: string;
  questionNote: string;
  deed: string;
  safety: { what: string; how: string }[];
  /** Points a scholar should look at. */
  review: string[];
  /** For the grown-up only, never part of the story. */
  forParents?: string;
};

const quran = (verses: string, path: string): Source => ({ label: `Quran ${verses}`, href: `https://quran.com/${path}` });

export const AGE = "3 to 6, with a grown-up nearby";
export const CHOKING = "Any object that fits inside a cardboard toilet-roll tube is too small. Keep this tray away from children under 3, and from any child who still puts things in their mouth.";

export const TRAYS: Tray[] = [
  {
    id: "adam",
    prophet: "Adam (AS)",
    title: "The names of things",
    skill: "Matching objects to outlines",
    goal: "The child matches a real object to its outline.",
    things: ["spoon", "cup", "leaf"],
    story: [
      { say: "Long ago, Allah created Adam (AS). Allah made him from the earth.", from: [quran("3:59", "3/59"), quran("15:26–28", "15/26-28")] },
      { say: "Then Allah taught Adam (AS) the names of all things.", from: [quran("2:31", "2/31")] },
      { say: "Allah asked the angels, “Can you tell Me these names?” The angels said, “We only know what You have taught us.”", from: [quran("2:31–32", "2/31-32")] },
      { say: "So Allah asked Adam (AS) to tell them the names. And he did.", from: [quran("2:33", "2/33")] },
      { say: "Everything we know is a gift. Today we will look closely at a few things that have names." },
    ],
    materials: [
      "A tray, and a small basket or bowl",
      "One large sheet of plain paper (A3), or two smaller sheets taped together",
      "A dark pencil or pen",
      "Six everyday objects with clearly different shapes: a short wooden spoon, a sturdy cup that will not shatter, a comb, a small empty box, a smooth stone about the size of an adult’s palm, and a large, firm leaf",
    ],
    setup: [
      "Wash the stone and the leaf, and dry them.",
      "Lay the six objects on the paper with a hand’s width between them.",
      "Trace around each one with a single clear line. Do not write the names or colour the shapes in.",
      "Put the objects in the basket. Place the basket and the paper on the tray.",
      "Put the tray on a low shelf the child can reach. Trace a new leaf when the old one curls.",
    ],
    steps: [
      "Read the story, then invite the child: “Would you like to see this tray?” No is a perfectly good answer.",
      "The child carries the tray to a mat or table and unrolls the paper.",
      "Take out one object. Hold it, look at it, and say its name once: “Spoon.”",
      "Slowly place it on its outline. Run a finger around the edge to see that it fits.",
      "Do one more, then sit back and let the child do the rest. Try not to help. This is the hardest step, and it is yours.",
      "The child may repeat it, or stop, whenever they like.",
    ],
    tidy: "The child returns all six objects to the basket and checks that every outline is empty. The tray goes back on the shelf, ready for next time. Do count the objects, as spoons like to wander.",
    corrects: "There are six objects and six outlines, and each shape is different. On the wrong outline, the object spills over the line or leaves a gap. If one object is swapped, the last one will not fit either, so the child can see that something needs to move. There is no need to say “wrong”, or even “well done”.",
    question: "What would you like to learn the name of?",
    questionNote: "There is no right answer. If you do not know the name either, find out together.",
    deed: "Learn the name of someone you often see, such as a neighbour or a shopkeeper. With your grown-up beside you, greet them with it: “Assalamu alaikum, Maryam”, or “Hello, Mr Brown”. A hadith tells us that Allah taught Adam (AS) to greet the angels with peace (Sahih al-Bukhari 3326).",
    safety: [
      { what: "Choking", how: CHOKING },
      { what: "Supervision", how: "Stay within arm’s reach the whole time." },
      { what: "Stone", how: "Choose one with no sharp or crumbling edges. Use the tray low down, so it cannot fall on toes." },
      { what: "Leaf", how: "Use only a plant you know is not poisonous, and avoid any the child is allergic to. If unsure, use a large envelope instead." },
      { what: "Cup, comb and box", how: "Check for cracks, broken teeth and staples." },
    ],
    review: [
      "Is “from the earth” a fair child’s wording for both dust (3:59) and clay (15:26)?",
      "May household objects stand for “the names”? Ibn Kathir’s commentary on 2:31 reports Ibn Abbas saying they included a plate and a pot.",
      "The spoken lines are paraphrases, not translations.",
      "Is it right to offer “Hello” as another greeting for families who are not Muslim?",
    ],
  },
  {
    id: "nuh",
    prophet: "Nuh (AS)",
    title: "What floats, what sinks",
    skill: "Sorting what floats and what sinks",
    goal: "The child sorts objects by testing each one in water.",
    things: ["orange", "bowl", "stone"],
    story: [
      { say: "Long ago, Allah sent Nuh (AS) to his people. He asked them to worship Allah alone.", from: [quran("11:25–26", "11/25-26")] },
      { say: "Nuh (AS) kept asking for a very long time. Only a few people listened.", from: [quran("29:14", "29/14"), quran("11:40", "11/40")] },
      { say: "Allah told Nuh (AS) to build a ship. People walked past and laughed. Nuh (AS) kept on working.", from: [quran("11:37–38", "11/37-38")] },
      { say: "When the water came, Allah told Nuh (AS) to take two of every kind of animal, and the people who believed. They went aboard in the name of Allah.", from: [quran("11:40–41", "11/40-41")] },
      { say: "The waves were as high as mountains. The ship sailed on, and Allah kept everyone aboard safe.", from: [quran("11:42", "11/42"), quran("29:15", "29/15")] },
      { say: "Then the water went down, and the ship came to rest.", from: [quran("11:44", "11/44")] },
      { say: "Some things stay on top of the water, and some go down. Today we will find out which." },
    ],
    materials: [
      "A tray with a raised edge, and a towel to go under it",
      "A wide, clear bowl",
      "A small jug of water, enough to fill the bowl about 5 cm (2 inches) deep",
      "Two small cloths in different colours, one for “floats” and one for “sinks”",
      "Three objects that float: a wooden spoon, an orange, and an empty plastic food tub with its lid on",
      "Three objects that sink: a metal spoon, a smooth stone about the size of an adult’s palm, and a potato",
    ],
    setup: [
      "Test all six objects in water yourself first. Swap any that cannot make up its mind.",
      "Wash the stone, the orange and the potato.",
      "Put the towel down, then the tray, then the empty bowl.",
      "Lay one cloth on each side of the bowl. Put the six objects in a basket.",
      "Fill the jug, and keep it with you until you begin.",
    ],
    steps: [
      "Read the story, then invite the child: “Would you like to see this tray?”",
      "Let the child pour the water into the bowl, slowly.",
      "Choose one object together. Lower it into the water with both hands and let go gently.",
      "Wait, and watch. If it stays on top, say “floats”. If it goes down, say “sinks”.",
      "Lift it out, dry it, and lay it on its cloth. Then hand the work to the child.",
      "The child tests the rest, one at a time, and may repeat it or stop whenever they like. The orange usually gets a second turn.",
    ],
    tidy: "The child dries each object and returns it to the basket. You pour the water away together, straight away, perhaps onto a thirsty plant. The child wipes the tray and hangs up the cloths.",
    corrects: "The water gives the answer. If the child is unsure about an object on a cloth, they can put it back in the bowl and look again. At the end there are three objects on each cloth, so an uneven pair of cloths is a quiet hint to test once more.",
    question: "Which one surprised you?",
    questionNote: "Let the child explain it in their own way. The reasons can wait for another year.",
    deed: "Do one small job well from start to finish, such as watering a plant or folding the cloths, even if someone laughs. Nuh (AS) kept working when people laughed at him.",
    safety: [
      { what: "Water", how: "A child can drown in very shallow water. Never leave a child alone with the bowl, not even for a moment, and empty it as soon as you finish." },
      { what: "Choking", how: CHOKING },
      { what: "Slipping", how: "Wipe up spills straight away, and work on a floor that is not slippery when wet." },
      { what: "Stone", how: "Lower it in, never drop it. It can chip the bowl or land on fingers, so choose a bowl that does not shatter." },
      { what: "Orange", how: "Put it away before the child peels it, if there is an allergy at home." },
    ],
    review: [
      "Is it right to leave out the son of Nuh (AS) and the people who drowned (11:42–43) for this age? The parents’ note mentions them.",
      "“Two of every kind of animal” simplifies 11:40.",
      "Does floating and sinking suit a story about people who drowned? The tray is about the ship, and the words stay with those kept safe.",
    ],
    forParents: "The Quran also tells of those who did not board, including a son of Nuh (AS), in 11:42–43. This telling leaves that out for young children. If your child asks what happened to the others, you know best how much to say.",
  },
  {
    id: "hud",
    prophet: "Hud (AS)",
    title: "Large to small",
    skill: "Nesting boxes from large to small",
    goal: "The child puts boxes in order by size, one inside the next.",
    things: ["boxes"],
    story: [
      { say: "After the time of Nuh (AS), there lived a strong people called ‘Ad.", from: [quran("7:69", "7/69")] },
      { say: "They built tall buildings on the high places.", from: [quran("26:128–129", "26/128-129")] },
      { say: "Allah had given them children and animals, gardens and springs of water.", from: [quran("26:133–134", "26/133-134")] },
      { say: "Allah sent them Hud (AS), who was one of their own people. He asked them to worship Allah alone, and to remember who gave them so much.", from: [quran("7:65", "7/65"), quran("7:69", "7/69")] },
      { say: "Many of them were proud. They said, “Who is stronger than we are?” They forgot that Allah, who made them, is stronger.", from: [quran("41:15", "41/15")] },
      { say: "Hud (AS) trusted Allah, and Allah kept him and the believers safe.", from: [quran("11:56", "11/56"), quran("11:58", "11/58")] },
      { say: "Big or small, everything we have is a gift. Today we will put big and small in order." },
    ],
    materials: [
      "A tray or a small mat",
      "Five empty boxes that fit inside each other. Kitchen bowls, plastic cups or food tubs work just as well",
      "Choose sizes that are easy to tell apart, and leave the lids in the cupboard",
    ],
    setup: [
      "Check that each one slides easily into the next, and lifts out again without a tug.",
      "Remove staples, loose tape and labels that peel.",
      "Nest all five together and place them on the tray, so the child sees them finished first.",
      "Put the tray on a low shelf the child can reach.",
    ],
    steps: [
      "Read the story, then invite the child: “Would you like to see this tray?”",
      "Lift out each box and stand them on the mat in no special order.",
      "Look slowly along them. Point to the largest and move it to the front.",
      "Look again for the largest one left, and place it gently inside.",
      "Take them all out, mix them up, and let the child begin. Keep your hands in your lap, where they will want to escape.",
      "The child may repeat it, or stop, whenever they like. A row from large to small is a fine way to do it too.",
    ],
    tidy: "The child nests all five one last time and carries the tray back to the shelf. The activity tidies itself up, which we wish were true of more things.",
    corrects: "If a box is missed out, it will not fit at the end: there is one left in the child’s hand and no room for it. The child can take a few out and look again. Nobody needs to point.",
    question: "What is something small that you are thankful for?",
    questionNote: "Tell the child yours as well. Small answers are the point.",
    deed: "Choose one thing you love, say thank you to Allah for it, and let someone else enjoy it today, instead of showing it off. Families of other faiths can simply say thank you for it.",
    safety: [
      { what: "Choking", how: CHOKING },
      { what: "Edges", how: "Check cardboard for sharp corners and tins for cut rims. Leave tins out if you are unsure." },
      { what: "Size", how: "Use nothing large enough for a child to climb into or get their head stuck in, and no plastic bags." },
      { what: "Supervision", how: "Stay nearby, and move the tray away from stairs and doorways." },
    ],
    review: [
      "Is it right to leave out the wind that destroyed ‘Ad (46:24–25, 69:6–7) for this age? The parents’ note mentions it.",
      "“They forgot that Allah is stronger” softens 41:15.",
      "Does nesting by size suit the lesson of humility, without suggesting that tall buildings are wrong in themselves?",
    ],
    forParents: "The Quran tells how the people of ‘Ad were destroyed by a fierce wind (46:24–25 and 69:6–7). We leave it out here because it can frighten young children, and because it should not become a game.",
  },
  {
    id: "yunus",
    prophet: "Yunus (AS)",
    title: "Matching in the dark",
    skill: "Matching fabrics by touch",
    goal: "The child finds pairs of fabric using only their fingers.",
    things: ["cloth"],
    story: [
      { say: "Yunus (AS) was one of the messengers of Allah.", from: [quran("37:139", "37/139")] },
      { say: "One day he was upset, and he left his people. He went aboard a ship that was full.", from: [quran("21:87", "21/87"), quran("37:140", "37/140")] },
      { say: "Yunus (AS) had to leave the ship, and a great fish swallowed him.", from: [quran("37:141–142", "37/141-142")] },
      { say: "It was very dark. In the dark, Yunus (AS) called out to Allah. He said that there is no god but Allah, and that he had done wrong.", from: [quran("21:87", "21/87")] },
      { say: "Allah heard him, and saved him from his sadness.", from: [quran("21:88", "21/88")] },
      { say: "Allah brought him to the shore, and made a leafy plant grow over him. Later his people believed.", from: [quran("37:145–148", "37/145-148")] },
      { say: "Allah hears us in the light and in the dark. Today we will close our eyes and let our fingers look." },
    ],
    materials: [
      "A tray, and a small basket",
      "Four kinds of fabric that feel very different, such as a cotton shirt, a towel, denim and a woolly jumper",
      "Two squares of each fabric, about 10 cm (4 inches) wide: eight squares in all",
      "Old clothes are perfect. Please check whose they are first",
    ],
    setup: [
      "Cut the squares and pull off any loose threads.",
      "Feel each pair with your own eyes closed. If two kinds feel alike, swap one.",
      "Make two piles, with one of each fabric in both. Put them in the basket, on the tray.",
      "Put the tray on a low shelf the child can reach. For a first try, use only two pairs.",
    ],
    steps: [
      "Read the story, then invite the child: “Would you like to see this tray?”",
      "Lay one pile out in a row. Keep the other pile in the basket.",
      "Take one square from the basket, close your eyes, and rub it slowly between your fingers.",
      "With your eyes still closed, feel along the row until you find the one that is the same. Lay the two together.",
      "Open your eyes and look. Then offer the basket to the child.",
      "The child may peep, repeat it, or stop, whenever they like. If closing their eyes is no fun, looking away works just as well.",
    ],
    tidy: "The child stacks the pairs, puts them back in the basket, and returns the tray to the shelf.",
    corrects: "The child opens their eyes and looks. The two squares in a pair are the same colour and cloth, so a mix-up is easy to see and easy to put right.",
    question: "What helps you when it is dark, or when you feel sad?",
    questionNote: "Listen more than you speak. This one sometimes gets a long answer at bedtime.",
    deed: "Say sorry for something, or ask for help, in a quiet voice. Yunus (AS) did both in the dark, and Allah heard him.",
    safety: [
      { what: "Choking", how: CHOKING + " Cut the squares no smaller than 10 cm, with no buttons or beads." },
      { what: "Threads", how: "Trim long threads, which can wind around small fingers." },
      { what: "No blindfold", how: "Ask the child to close their eyes. Never tie or lay fabric over a child’s face." },
      { what: "Skin", how: "Leave out wool, or anything else that makes your child itch." },
      { what: "Scissors", how: "Cut the fabric before the child joins you, then put the scissors away." },
    ],
    review: [
      "“Had to leave the ship” softens the drawing of lots in 37:141. Is that acceptable?",
      "His words in 21:87 are described here, not quoted. Should the dua itself be added, copied from a checked text?",
      "“He was upset” and “saved him from his sadness” simplify 21:87–88.",
      "Does closing the eyes come too close to acting out the story? The tray is meant to be about touch, and nobody plays Yunus (AS).",
    ],
  },
];

export const getTray = (id: string) => TRAYS.find((t) => t.id === id);

/** Things to do by age, on the Screen-Free page. */
export const BY_AGE: { age: string; screen: string; ideas: { name: string; how: string; href?: string }[] }[] = [
  {
    age: "3 to 6", screen: "No screen for the child",
    ideas: [
      { name: "Lantern Trays", how: "Four quiet activities with things you already own. One skill each.", href: "#trays" },
      { name: "Matching cards", how: "Lay a real spoon on the picture of a spoon, or match picture to picture.", href: "/screen-free/print/matching/" },
      { name: "Bedtime listening", how: "The room is dark, the screen is black, and a story plays.", href: "/screen-free/bedtime/" },
    ],
  },
  {
    age: "6 to 9", screen: "Hands first, a short calm screen if you wish",
    ideas: [
      { name: "Prophets timeline", how: "Peg 25 cards along a string, then check them against the control strip.", href: "/screen-free/print/timeline/" },
      { name: "Make a tray for someone younger", how: "Trace the outlines, gather the objects, and show a brother, sister or friend without helping too much." },
      { name: "Calm Mode", how: "One KanzQuest story with no gems, timers or pop-ups. It ends at the tray.", href: "/calm/" },
    ],
  },
  {
    age: "9 to 12", screen: "Hands first, a short calm screen if you wish",
    ideas: [
      { name: "99 Names bead chain", how: "Thread 99 beads in three groups of 33, and hang a card for each Name you have learned.", href: "/screen-free/print/names/" },
      { name: "Find the source", how: "Pick a line from a tray story and look up its verse together, in a printed Quran with a translation." },
      { name: "Ask a grandparent", how: "Ask how they first heard these stories, and write down the answer by hand." },
    ],
  },
];

/** The same things, twice: with a name and without. Drawings are in Things.tsx. */
export const CARDS = [
  { id: "spoon", name: "spoon" }, { id: "cup", name: "cup" }, { id: "comb", name: "comb" },
  { id: "leaf", name: "leaf" }, { id: "stone", name: "stone" }, { id: "orange", name: "orange" },
  { id: "bowl", name: "bowl" }, { id: "boxes", name: "boxes" }, { id: "cloth", name: "cloth" },
];

/** A voice reads "(AS)" as two letters, so it says the words instead. */
export const aloud = (say: string) => say.replaceAll(" (AS)", ", peace be upon him,").replace(/,([.,!?])/g, "$1").replaceAll("‘Ad", "Aad");
