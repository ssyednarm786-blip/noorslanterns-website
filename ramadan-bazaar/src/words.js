// Every word in the game. Change them here.
// Before you change a line in KEEP, read REVIEW.md: each one retells a hadith and has its source beside it.

export const TITLE = "Ramadan Bazaar";
export const OPENING = ["Tonight is the first night of Ramadan.", "Your stall opens before the sun does."];
export const RUSH = {
  sehri: { name: "Sehri", prayer: "Fajr", start: "Serve everybody before Fajr!", end: "It is time for Fajr. Everybody goes to pray.", early: "All served, with time to spare before Fajr!", line: "The stars are still out, and people are hungry." },
  iftari: { name: "Iftari", prayer: "Maghrib", start: "Every plate has to be ready before Maghrib!", end: "The sun has set. Bismillah.", line: "Nobody eats yet. They take their plates to the mats and wait together." },
  after: { name: "After iftari", prayer: "Taraweeh", start: "Maghrib is over and everybody is hungry!", end: "It is time for Taraweeh. The pots can rest.", early: "All served, with time to walk to Taraweeh!", line: "This is the biggest crowd of the day." },
  eid: { name: "Eid morning", prayer: "", start: "Eid Mubarak! Sheer khurma for everybody!", end: "The whole bazaar has eaten. Eid Mubarak!", line: "No clock today, and nothing to pay." },
};
/** Short things people say when they get their food. */
export const THANKS = ["Shukran!", "JazakAllah khair!", "Still hot!", "Just like my mother's!", "MashaAllah!", "You are quick!", "Smells wonderful!", "For my whole family!"];
export const LINES = {
  gift: "I have no money today.", giftThanks: "They paid with a smile, and the whole line feels lighter.", muezzin: "Quickly please, I call the adhan!", elder: "Elders first", elderThanks: "May Allah reward you, child.", miss: "Auntie Salma gave them dates.", late: "Everybody left gets dates to take along.",
  burn: ["Too crispy! Chutney the goat says yes please.", "Chutney calls it extra crunchy.", "The goat has never eaten so well."], cousin: "Zaid saved it!", full: "Every pan is full.", no: "Nobody is asking for that right now.", tasting: ["No tasting! You are fasting too.", "It smells good. That is allowed."],
  quick: (n) => `Quick hands! ${n} in a row`, almost: (p) => `${p} is close!`, empty: "Empty! Tap it to fill it again.",
};
export const TEACH = { paratha: "Somebody wants a paratha. Tap the dough!", flip: "Flip it!", ready: "It's golden. Tap it to serve!", chai: "Tap the kettle to pour chai.", scoop: "Tap it, and it goes to whoever is waiting.", pot: "Tap the pot to serve a plate.", pan: "Tap it to start cooking.", chop: "Tap three times to chop!", elder: "Let the elder go first. Tap them!" };
export const NEW = {
  egg: "Eggs share the tawa with the parathas, so watch the space.", yogurt: "Yogurt is ready at once.", lassi: "Lassi takes a little longer to pour.", water: "Water is ready at once.", samosa: "Samosas and pakoras share one karahi. Take turns!", sharbat: "Rose sharbat is cold, sweet and very pink.", chaat: "Tap the fruit three times to chop it.", jalebi: "Jalebis fry fast, and burn fast too.", kebab: "Kebabs go on the grill. Turn them once.", haleem: "Haleem cooks all day. The pot holds five plates.",
  shorba: "Hot lentil soup, with lemon. One pot fills six bowls.", halwa: "Sweet halwa keeps people going until sunset.", kunafa: "One tray of kunafa makes six slices. Then tap for a new tray.", ful: "Ful is slow-cooked beans with warm bread.", mint: "Mint lemonade is what everybody wants after a hot day.", dolma: "Vine leaf rolls are ready at once.", gulab: "Gulab jamun is ready at once, and very hard to stop eating.",
};
/** Special days: [day + rush]. The rules are in rush.js. */
export const TODAY = {
  "7after": "A caravan has arrived, and every traveler wants chai.", "11iftari": "The whole school is here, and children love rose sharbat!", "16sehri": "It is a cold morning. Everybody wants hot parathas.", "18after": "Many elders are out tonight. Let them go first!", "20iftari": "Tonight many people have no money. Everybody eats at your stall!",
  "22sehri": "The hens have been busy. Eggs for everybody!", "24after": "People smelled your grill from the next village.", "27after": "This is the biggest crowd you have ever seen!", "29sehri": "Everybody is up early today!", "30after": "Eid is tomorrow, and the whole town is out!",
};
/** Retellings, shown now and then after a rush: [day, rush]. */
export const KEEP = [
  { at: [1, "sehri"], text: "The Prophet Muhammad ﷺ told people to eat sehri, because there is blessing in it.", from: ["Bukhari 1923", "https://sunnah.com/bukhari/30/32"] },
  { at: [1, "iftari"], text: "The Prophet Muhammad ﷺ broke his fast with fresh dates before he prayed. If there were none he had dry dates, and if there were none of those, a few sips of water.", from: ["Abu Dawud 2356", "https://sunnah.com/abudawud:2356"] },
  { at: [2, "iftari"], text: "The Prophet Muhammad ﷺ said that whoever feeds a fasting person earns the same reward, and the fasting person loses nothing.", from: ["Tirmidhi 807", "https://sunnah.com/tirmidhi:807"] },
  { at: [3, "after"], text: "The Prophet Muhammad ﷺ said that the food of two people is enough for three, and the food of three is enough for four.", from: ["Bukhari 5392", "https://sunnah.com/bukhari:5392"] },
  { at: [5, "sehri"], text: "The Prophet Muhammad ﷺ taught that being gentle with the young and honoring our elders is part of who we are.", from: ["Tirmidhi 1920", "https://sunnah.com/tirmidhi:1920"] },
  { at: [7, "after"], text: "The Prophet Muhammad ﷺ told his friend Abu Dharr (may Allah be pleased with him) to add water when he made broth, and to give some to his neighbors.", from: ["Muslim 2625", "https://sunnah.com/muslim:2625b"] },
  { at: [10, "iftari"], text: "The Prophet Muhammad ﷺ told of a man who climbed down a well to bring water to a thirsty dog. Allah thanked him and forgave him. There is a reward for kindness to every living thing.", from: ["Bukhari 2363", "https://sunnah.com/bukhari:2363"] },
  { at: [14, "sehri"], text: "The Prophet Muhammad ﷺ taught that clearing something harmful from the road is an act of charity.", from: ["Bukhari 2989", "https://sunnah.com/bukhari:2989"] },
];

export const SAY = {
  intro: "Cook, pour and serve the line before the call to prayer. Then get ready for the crowd after iftari!",
  open: (d, r) => (d > 30 ? "Eid morning" : `Day ${d}: ${r}`), first: "Open the stall", days: "All days", stall: "My stall", bazaar: "My bazaar", settings: "Settings", home: "Front page", close: "Close", back: "Back",
  next: (r) => `Next: ${r}`, again: "Play again", nextDay: (d) => `Day ${d}`, eidNext: "Eid morning!", go: "Start cooking", newFood: "New on the menu", special: "Today is special", keep: "A light to keep", source: "Where this comes from",
  served: (a, b) => `${a} of ${b} people served`, coins: "Coins", quickBest: (n) => `Best streak: ${n} in a row`, crispy: (n) => (n === 1 ? "1 treat for Chutney the goat" : `${n} treats for Chutney the goat`), stars: ["Auntie Salma fed everybody you could not reach. Next time will go faster!", "The line is very happy with you.", "Nobody left hungry. What a cook!"],
  buy: "Buy", have: "You have this", shopText: "Coins come only from cooking. Nothing here costs real money.", shop: { pans: "Bigger pans", kettle: "A better kettle", fire: "A hotter fire", counter: "A longer counter", cousin: "Cousin Zaid", cloth: "New roof cloth" },
  speed: "Speed", speeds: { calm: "Calm", busy: "Busy", rush: "Rush" }, speedText: { calm: "People wait a long time, and the food they want lights up.", busy: "A proper bazaar.", rush: "Very fast hands only." }, day: (d) => `Day ${d}`, eid: "Eid", locked: "Not yet", pause: "The stall is paused", carry: "Carry on", stop: "Close the stall", stopText: "This rush will start again from the beginning.",
  comfort: (n) => `Your bazaar makes people ${n}% more patient.`, eidDone: "Thirty days and ninety rushes, and the whole bazaar is fed. Eid Mubarak!", tilSky: (p) => `Until ${p}`,
  markets: ["The first bazaar", "The second bazaar", "The third bazaar"], marketText: "The first bazaar is the one behind your stall. Lanterns, plants, water, seats and shade make people more patient.", empty: "Empty. Start something new.", pieces: (n) => (n === 1 ? "1 piece" : n + " pieces"), clear: "Clear this bazaar", clearSure: "Clear everything here? Undo can bring it back.", yes: "Yes, clear it", no: "Keep it",
  needsTable: "Food and table lanterns need a stall, a cart or a table to sit on.", full: "There is no room there. Try the next square.", most: "This bazaar is full to the brim! Take something away to add more.",
  moved: "Now tap its new place.", taken: "Put away. Undo brings it back.", undo: "Undo", redo: "Do it again", turn: "Turn", move: "Move", away: "Put away", photo: "Take a picture", hours: ["Afternoon", "Sunset", "Night"],
  sound: "Sounds", voice: "Read aloud", calm: "Less movement", looks: "Picture quality", look: { auto: "Best for this device", low: "Fast", medium: "Good", high: "Beautiful" }, reload: "The game opens again to change this. Everything is saved.",
  photoTip: "Turn and zoom to find a good view. Then press the button.", blur: "Make it look tiny", save: "Save the picture", another: "Another one", skip: "Tap to skip", noSave: "This browser is not letting the game save. You can still play, but your stall will be gone when you close it.",
  help: ["Tap the food on your counter to cook it, pour it or serve it. It goes to the person who has waited longest.", "On a keyboard, the number keys tap the food, and Space turns or lifts whatever is ready.", "In My bazaar, drag to look around. On a phone, one finger moves along the square and two turn it."],
  no3d: "This browser cannot show 3D pictures. Try another browser, or update this one.",
};
/** Cooking biryani by hand. The steps are in cook.js. */
export const COOK = {
  name: "Tonight’s biryani", ask: "Who cooks tonight’s biryani?", askText: "A pot you cook yourself feeds more people after iftari.", me: "I will cook it", salma: "Auntie Salma cooks it", door: "Cook biryani", help: "Help me", of: (a, b) => `Step ${a} of ${b}`,
  chop: { title: "Slice the onion", text: "Swipe down through it. Even slices fry evenly." }, half: "Lovely. A few more!",
  fry: { title: "Fry it golden", text: "Stir around the pot, slow and steady." }, fast: "Gently! The oil splashes when you hurry.", golden: "Golden",
  fill: { title: "Fill the pot", text: "Chicken, yogurt and spices go in first. Rice goes on top." }, left: (n) => (n ? `${n === 1 ? "One more" : "Two more"}, and then the rice.` : "Now the rice, on top of everything."), early: "The rice goes in last, so it can steam on top.",
  saffron: { title: "Paint it with saffron", text: "Move the cup around. A little everywhere is best." }, cup: "Saffron milk",
  lid: { title: "Close the lid", text: "Tap the lid, or drag it onto the pot." },
  wait: { title: "Now wait", text: "Good rice needs patience. Leave the lid closed until steam pushes out.", tap: "Not yet. Watch the edge of the lid." }, peek: ["Not yet! The steam is what cooks the rice.", "Still cooking. Patience is an ingredient too.", "The children are waiting nicely. So can we!"], ready: "Here comes the steam. Swipe up to lift the lid!",
  done: { title: "Biryani!", text: "MashaAllah, smell that!" },
  end: ["A warm, filling pot. The next one will be even better!", "The children are already asking for more.", "Every grain is golden. What a cook!"], feeds: (n) => `Enough for ${n} plates tonight`, marks: { even: "Even slices", steady: "A steady spoon", golden: "Golden rice", patient: "Patience" }, best: "Beautiful", good: "Good", next: "Try again", again: "Cook it again", pause: "The kitchen is paused", stop: "Stop cooking", stopText: "The pot will start again from the beginning.",
};
export const FREE_HINTS = ["Try a path of star tiles around the fountain.", "Paper lanterns look lovely close together.", "Press Night to see your bazaar with the lanterns lit.", "An archway makes a good front door for a bazaar.", "Leave a cushion free. Biscuit the cat will find it."];
