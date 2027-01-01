// Every word in the game, except the surahs, the duas and their meanings, which are in learn.js. Change them here.
// Keep jokes away from the Quran page: they belong to the digging, the ducks and Jaldi.

export const OPENING = ["Behind this hedge there is an old garden.", "It has been waiting for water, and for you."];
export const SEASONS = ["First the blossom,", "then the leaves,", "and then the fruit."];
export const TREETOPS = ["Every tree is grown.", "Now there is a way through the treetops."];
export const TERRACE = ["The Morning Terrace", "The Golden Terrace", "The Sunset Terrace", "The Lantern Terrace"];

/** Shown once, the first time something appears in a digging place. */
export const HOW = {
  dig: "Drag along the ground to dig. Bring the water from the spring to the tree.",
  flower: "The closed flowers are thirsty too. They open when water runs close by.",
  rocks: "Stones are too heavy to dig. Go around them.",
  old: "Somebody left an old stone channel here. Use it!",
  hills: "Water never climbs. Find a way around the hill.",
  pond: "Fill the pond, and see who moves in.",
  gates: "Tap the little gate to open it.",
  tunnel: "Water that goes in here comes out on the other side of the wall.",
  wheel: "The ground is higher over there. Bring water to the wheel, and it lifts it up.",
  share: "Two are thirsty here. Share the water with both.",
  rain: "It is raining! Every hollow you dig catches a little water.",
};
export const CHEER = ["The roots are drinking!", "Look at it go!", "That is what I call a river.", "The worms are clapping. Quietly."];
export const POND = ["The ducks have moved in.", "The ducks approve.", "Splash! The pond is taken."];
export const JALDI = ["This is Jaldi. His name means “quickly”. Nobody has told him.", "Jaldi says he is nearly there.", "Jaldi is in a hurry. You can tell by his left foot."];
/** After each watering. */
export const GROWN = [
  { title: "It is growing!", text: "The seed drank, and a sprout came up." },
  { title: "Look how tall!", text: "A young tree, with real leaves." },
  { title: "In full blossom!", text: "Your tree is grown." },
];

export const SAY = {
  title: "Quran Garden", intro: "Learn short surahs and daily duas, a few words at a time. After every step you dig a channel, and the water runs to your tree.",
  first: "Open the garden", again: "Go to the garden", play: "Play with water", settings: "Settings", close: "Close", back: "Back", home: "Front page", photo: "Take a picture", up: "Next terrace up", down: "Next terrace down", tops: "Up to the treetops", ground: "Back down to the garden", skip: "Tap to skip",
  steps: ["Meet it", "Put it together", "Say it"], stepText: ["Read it a little at a time, with what it means.", "Put the words in order, from right to left.", "Say it out loud, alone or with a grown-up."],
  bed: (name, n) => `${name}. ${n === 3 ? "Grown" : `${n} of 3 waterings`}`, locked: "Grow one tree on the terrace below, and this one opens.",
  next: "Next", before: "Before", toWater: "The water is ready", start: "Start", goOn: "Carry on", saved: "Your place is saved.",
  bismillah: "We begin with Bismillah.", meaning: "What it means", order: { surah: "Now put the ayahs in order, from the first to the last.", dua: "Now put the lines in order, from the first to the last." }, build: "Put the words in order. Start on the right.", listen: "Listen", from: "From",
  sayIt: { surah: "Say the whole surah out loud. Take your time, and look whenever you like.", dua: "Say the dua out loud. Take your time, and look whenever you like." }, said: "I said it", show: "Show the words", some: "Cover some words", all: "Cover all the words", peek: { surah: "Tap an ayah to look.", dua: "Tap a line to look." },
  dig: "Dig", fill: "Put soil back", hint: "Show me a way", over: "Start again", overSure: "Fill in everything you dug here?", yes: "Yes, fill it in", no: "Keep it", leave: "Back to the garden", stay: "Keep digging", more: (n) => (n === 1 ? "One flower is still thirsty." : `${n} flowers are still thirsty.`), all3: "All three flowers are open.",
  water: (n) => `${["First", "Second", "Third"][n]} watering`, playTitle: "Play with water", playText: "No tree to finish here. Dig, fill, float the ducks.",
  grownCard: "This tree is grown.", read: "Read it", sayAgain: "Say it again", digAgain: "Dig again", lamp: "A lantern for your tree!", lampText: "You said it again on a new day, so a lantern hangs in the tree.", lampDone: "Today’s lantern is already in this tree. Come back another day for the next one. Nothing wilts while you are away.", lampFull: "Seven lanterns! This tree lights up the whole terrace.", lampSay: (n) => (n === 0 ? "Say it again on another day, and a lantern will hang in this tree." : `Lanterns in this tree: ${n} of 7`),
  opened: (t) => `${t} is open!`, full: (t) => `${t} is full of fruit!`, fullText: "Three surahs, two duas, five trees. Well done, gardener.", whole: "The whole garden is grown!", wholeText: "Twelve surahs, eight duas, twenty trees, and a walk among the treetops. Nothing here ever wilts, so come back whenever you like.", topsText: "Sit down, look out over your garden, and read.",
  help: "Pieces", helps: { seed: "A few", sprout: "Some", tree: "All" }, helpText: { seed: "A few pieces, with the words showing faintly underneath.", sprout: "Every word, a few at a time.", tree: "Every word, and then the lines in order." },
  letters: "English letters", sound: "Sounds", voice: "Read aloud", voiceText: "Reads the game’s own words. It never reads the Quran or a dua.", calm: "Less movement", looks: "Picture quality", look: { auto: "Best for this device", low: "Fast", medium: "Good", high: "Beautiful" }, reload: "The game opens again to change this. Everything is saved.", on: "On", off: "Off",
  helpList: ["Drag to dig. Tap a gate to open it. The little lantern button shows you a way.", "On a keyboard: the arrow keys move the trowel, hold Space to dig, G opens a gate, B puts soil back, and H asks for a hint.", "In the garden, the up and down arrows go from terrace to terrace."],
  photoTip: "Turn and zoom to find a good view. Then press the button.", blur: "Make it look tiny", save: "Save the picture", another: "Another one", hours: ["Morning", "Afternoon", "Sunset", "Night"], yours: "Your garden",
  noSave: "This browser is not letting the game save. You can still play, but the garden will be bare again when you close it.", no3d: "This browser cannot show 3D pictures. Try another browser, or update this one.",
  quranText: "The Quran text comes from the Tanzil Project:", duaText: "Every dua shows its book and number.",
};
