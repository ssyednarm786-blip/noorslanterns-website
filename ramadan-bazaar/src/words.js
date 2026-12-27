// Every word in the game. Change them here.
// Before you change a "keep" line, read REVIEW.md: each one retells a hadith and has its source beside it.

export const TITLE = "Ramadan Bazaar";
export const EVENINGS = [
  {
    quest: "first-stall", name: "First Stall", who: "Auntie Salma", kind: "salma",
    ask: "My palm trees gave so many dates this year! I would love to share them all. Could you build me a stall?",
    start: "Tap a stall, then tap the ground. Food goes on top.",
    show: ["The first stall is open, and nobody has to pay.", "One date for you, and one for the road."],
    keep: "The Prophet Muhammad ﷺ broke his fast with fresh dates before he prayed. If there were none he had dry dates, and if there were none of those, a few sips of water.", from: [["Abu Dawud 2356", "https://sunnah.com/abudawud:2356"]],
    today: "Offer somebody the first date tonight.",
  },
  {
    quest: "lanterns-on-the-lane", name: "Lanterns on the Lane", who: "Tariq", kind: "tariq",
    ask: "The old lane is very dark. Last night I said salam to a flower pot. Can you light the way for everybody?",
    start: "The blue marks are the dark places. Hang and stand lanterns until they are gone.",
    show: ["From the gate to the far arch, the whole lane is shining.", "Nobody will trip tonight, and the flower pot can rest."],
    keep: "The Prophet Muhammad ﷺ taught that clearing something harmful from the road is an act of charity.", from: [["Bukhari 2989", "https://sunnah.com/bukhari:2989"]],
    today: "Pick up one thing somebody could trip over.",
  },
  {
    quest: "soup-for-the-table", name: "Soup for the Table", who: "Karim the baker", kind: "karim",
    ask: "Nine neighbors are coming, and I am a baker, not a counter. Each pot fills four bowls, and each stack of bread feeds four. How many do we need?",
    start: "Put out a table, then set soup and bread on tables, stalls or a cart.",
    show: ["Nine bowls, nine smiles, and a little left for whoever comes late.", "Karim counted them twice. He is very proud."],
    keep: "The Prophet Muhammad ﷺ told his friend Abu Dharr to add water when he made broth, and to give some to his neighbors.", from: [["Muslim 2625", "https://sunnah.com/muslim:2625b"]],
    today: "Help carry something to the table.",
  },
  {
    quest: "a-seat-for-elders", name: "A Seat for Elders", who: "Grandmother Huda", kind: "huda",
    ask: "I have walked this square for seventy years, and my knees remember every stone. A shady place to sit would be a gift, with a smooth path to it.",
    start: "Make shade with a cloth or a tree. Then lay paving from the old lane to the seats.",
    show: ["The path is smooth, the shade is cool and the cushions are very soft.", "Grandmother Huda has begun a story. Nobody wants to leave."],
    keep: "The Prophet Muhammad ﷺ taught that being gentle with the young and honoring our elders is part of who we are.", from: [["Tirmidhi 1920", "https://sunnah.com/tirmidhi:1920"]],
    today: "Ask an older person to tell you a story.",
  },
  {
    quest: "water-for-travelers", name: "Water for Travelers", who: "Grandfather Hamza", kind: "hamza",
    ask: "Travelers reach our gate thirsty, and so do their donkeys. Let us give them clean water, where they can find it even at night.",
    start: "Build the fountain, set out two stands of water jars, and light the water.",
    show: ["Cool water for the travelers, and for the donkey, who went first.", "Even the birds have found it."],
    keep: "The Prophet Muhammad ﷺ told of a man who climbed down a well to bring water to a thirsty dog. Allah thanked him and forgave him. There is a reward for kindness to every living thing.", from: [["Bukhari 2363", "https://sunnah.com/bukhari:2363"]],
    today: "Put out some water for a bird or a cat.",
  },
  {
    quest: "the-long-table", name: "The Long Table", who: "Everybody", kind: "child",
    ask: "Tonight everybody is coming! Can we all sit together, at one long table, with nobody left out?",
    start: "Tables that touch become one table. Cushions, benches and rugs are all good seats.",
    show: ["One table, one market, and room for one more.", "You built all of this. Alhamdulillah."],
    keep: "The Prophet Muhammad ﷺ said that the food of two people is enough for three, and the food of three is enough for four. He also said that whoever feeds a fasting person earns the same reward, and the fasting person loses nothing.", from: [["Bukhari 5392", "https://sunnah.com/bukhari:5392"], ["Tirmidhi 807", "https://sunnah.com/tirmidhi:807"]],
    today: "Invite somebody to eat with you.",
  },
];
export const OPENING = ["Tonight is the first night of Ramadan.", "Dates, bread and fruit are on their way to the old square.", "All they need is a market."];
export const SUNSET = ["The sun has set.", "Bismillah."];

export const SAY = {
  begin: "Begin", go: "Carry on", evenings: "Six evenings", free: "Free building", settings: "Settings", home: "Front page",
  intro: "Build a night market, block by block, and get it ready for iftar. Everything here is given away.",
  ready: "Ready for iftar", readyNo: "Not quite yet. Look at the stars that are still empty.",
  next: "Next evening", stay: "Stay a while", again: "Build more", photo: "Take a picture", keep: "A light to keep", today: "Something to try", source: "Where this comes from",
  done: "All six evenings are finished", doneText: "The whole square is yours now. Free building has every piece open.",
  markets: ["The first market", "The second market", "The third market"], empty: "Empty. Start something new.", pieces: (n) => (n === 1 ? "1 piece" : n + " pieces"), clear: "Clear this market", clearSure: "Clear everything here? Undo can bring it back.", yes: "Yes, clear it", no: "Keep it",
  needsTable: "Food and table lanterns need a stall, a cart or a table to sit on.", full: "There is no room there. Try the next square.", most: "This market is full to the brim! Take something away to add more.",
  moved: "Now tap its new place.", taken: "Put away. Undo brings it back.", undo: "Undo", redo: "Do it again", turn: "Turn", move: "Move", away: "Put away", close: "Close", hint: "Ask Noor", light: "Time of day", hours: ["Afternoon", "Sunset", "Night"],
  sound: "Sounds", voice: "Read aloud", calm: "Less movement", looks: "Picture quality", look: { auto: "Best for this device", low: "Fast", medium: "Good", high: "Beautiful" }, reload: "The game opens again to change this. Your market is saved.",
  photoTip: "Turn and zoom to find a good view. Then press the button.", blur: "Make it look tiny", save: "Save the picture", another: "Another one", skip: "Tap to skip", noSave: "This browser is not letting the game save. You can still play, but your market will be gone when you close it.",
  help: ["Drag to look around. On a phone, drag with one finger to move along the square, and turn it with two.", "Pinch or scroll to come closer.", "Tap a piece, then tap a square to put it down.", "Tap something you have built to turn it, move it or put it away.", "Keyboard: arrow keys move, Enter places, R turns, M moves, Delete puts away, Q and E look around, Ctrl and Z undoes."],
  no3d: "This browser cannot show 3D pictures. Try another browser, or update this one.",
};
export const GOALS = {
  stall: "A stall in the square", dates: "Dates for everybody", dishes: (n) => `${n} kinds of food on stalls`, lane: "The old lane is bright", paper: "Paper lanterns or banners over the lane",
  table: "A table to sit around", soup: (n) => `Soup for ${n}`, bread: (n) => `Bread for ${n}`, shade: (n) => `${n} seats in the shade`, path: "A smooth path from the lane", fountain: "The fountain", jars: (n) => `${n} stands of water jars`, wet: "Light beside the water",
  long: (n) => `${n} tables joined into one`, round: (n) => `Seats beside it for ${n}`, meal: "Dates, water and soup on it", glow: "Light over the table",
};
export const HINTS = {
  stall: "Open Stalls and choose any color you like.", dates: "Open Food, choose Dates, then tap the top of a stall.", dishes: "A stall has room for three dishes. Try something different beside the dates.", lane: "I am over a dark place. A lantern close by will light it.", paper: "Paper lanterns and banners are in Lights. They hang above the lane, so people can walk under them.",
  table: "The long table is in Stalls.", soup: "Count by fours: four bowls, eight bowls, twelve bowls.", bread: "Each stack feeds four. Two stacks feed eight. Is that enough for nine?", shade: "Hang a shade cloth over the seats, or put them next to a date palm or an olive tree.", path: "Lay paving square by square, from the lane until it touches a seat.",
  fountain: "The fountain is in Plants and water. It needs three squares each way.", jars: "Water jars are in Plants and water.", wet: "Put a lantern next to the fountain.", long: "Move tables until their ends touch.", round: "Put seats right next to the long table.", meal: "Dates, water and soup all go on the long table.", glow: "Stand a table lantern on it, or hang a string of lanterns above.",
  all: "Everything is ready. Press Ready for iftar when you like!",
};
export const FREE_HINTS = ["Try a path of star tiles around the fountain.", "Paper lanterns look lovely close together.", "Press Time of day to see your market at night.", "An archway makes a good front door for a market.", "Leave a cushion free. Biscuit the cat will find it."];
