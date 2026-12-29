// Every word in the game. Change them here. Keep jokes away from the star when it wakes, and from the word sabr.

export const OPENING = { lake: ["Above the clouds there is a lake", "so still that the stars look in it."] };
export const WAKING = { lake: ["The star is awake.", "You waited, and the whole lake lit up."], rings: ["The second star is awake.", "The old rings remember how to fly."] };
export const PLACE = { boat: "Mirror Lake", harbor: "The Old Harbor", arches: "The Broken Arches", lookout: "The Lookout", star: "The Sleeping Star",
  sky: "The Long Glide", rings: "The Ring House", outer: "The Outer Ring", middle: "The Middle Ring", inner: "The Inner Ring", heart: "The Heart" };
/** What to do now, under the name of the place. */
export const GOAL = {
  sparks: (n) => (n === 1 ? "One spark is still out there." : `${n} sparks are floating on the lake.`), dock: "Row to the harbor lantern.",
  harbor: "Climb up, and glide across.", arches: "Find the hidden stones.", lookout: "Climb to the top, and fly through the rings.", star: "Sit beside the star, and keep still.",
  sky: "Steer through the rings of light.", door: "Stand on the star, and wait for the door.", bridge: "Wait for a door to come around.", ring: "Stand on a ring star to turn the rings.", nostar: "No star here. Turn this ring from the others.", heart: "Stay while the rings turn three times.",
};
/** Shown once, the first time. touch: for fingers, keys: for a keyboard or a mouse. */
export const HOW = {
  row: { touch: "Drag your thumb to row. Bring the lost sparks home.", keys: "Row with the arrow keys, or tap the water. Bring the lost sparks home." },
  flee: "Too fast! Your waves push it away. Come slowly.", harbor: "All the sparks are home. The harbor lantern is awake!", asleep: "The harbor lantern is still asleep. It is waiting for its sparks.", edge: "Those are clouds. The boat is not that kind of boat.",
  jump: { touch: "Press the big button to jump up the blocks.", keys: "Press Space to jump up the blocks, or tap a block." },
  glide: { touch: "It looks too far. Jump, then keep holding, and Noor carries you.", keys: "It looks too far. Jump, then keep holding Space, and Noor carries you." },
  hidden: "The next stones are hidden. Only still water shows where they are. Stop, and look down.", first: "You found one! Every landing stirs the lake. Wait, and it will show you the next.",
  steer: { touch: "Drag your thumb to steer. Noor does the flying.", keys: "Steer with the arrow keys, or point with the mouse. Noor does the flying." }, mat: "This door is very old, and it does not like to be rushed. Stand on the star and wait.", opening: "Slowly… slowly… there.",
  watch: "Watch: when the outer ring turns 1, the others turn too. The beads on the ring stars say how far.", outer: "Stand on a ring star, and the ring turns with you on it. Stay, and it turns again. Step off when two doors shine.", middle: "One ring closer. This star turns only the middle and the inner ring.", inner: "Nearly there. Turn the inner ring to the last door.", nostar: "This ring has no star. If the last door is closed, go back out and turn it from there.", aligned: "Two doors line up. Walk through!", heart: "You are in the heart of the rings. Stay, and count with me.", shut: "No door lines up there yet.",
  fishy: "Look longer. Stones stay where they are. Fish do not.", rings: "Jump off the top and glide through the rings.", sit: "Shhh. Let the lake go quiet.", moved: "Almost. Stars wake up slowly.", far: "That is too far to jump from here.",
};
export const SPLASH = ["Splash! A cloud caught you.", "Splash! The cloud says you are welcome.", "Splash! That was water. Very convincing water.", "Splash! Wait for the lake, then try again."];
export const FISH = ["That was a fish. He was more surprised than you.", "Another fish. He has told his friends about you."];

export const BOUNCE = ["Boing! The clouds are soft today.", "Boing! That cloud says hello.", "Boing! Noor says he meant to do that."];
export const WAITING = ["One.", "Two.", "Three."];

export const SAY = {
  title: "Sky of Noor", intro: "Climb through a sky full of stars and wake the ones that are asleep. Some paths open only when you wait.", places: { lake: "Mirror Lake", rings: "Ring House" }, choose: "Where to?", awake: "awake",
  start: "Start", goOn: "Carry on", over: "Start from the beginning", settings: "Settings", close: "Close", back: "Back", home: "Front page", photo: "Take a picture", hint: "Noor, show me the way", jump: "Jump. Hold it to glide.", skip: "Tap to skip",
  level: "How tricky?", levels: { easy: "Easy", medium: "Medium", tricky: "Tricky" }, levelText: { lake: { easy: "The lake settles quickly, and the stones are big.", medium: "More stones, and some fish that shine like them.", tricky: "A long way, small stones, and a school of fish." }, rings: { easy: "Many doors, and ring stars nearby.", medium: "Fewer doors. Count the beads and plan ahead.", tricky: "The inner ring has no star. Think before you step in." } },
  settling: "The lake is settling", still: "Still. Look!", wait: "Wait…", lined: "A door lines up!", count: (n) => (n === 1 ? "1 turn" : `${n} turns`),
  done: { lake: "Mirror Lake is awake!", rings: "The Ring House is awake!" }, waited: (n) => `You let the lake go still ${n} times, and it showed you the way every time.`, sabr: "Waiting calmly, and not giving up, is called sabr. It means patience.", next: { lake: "Now the Ring House is waiting for you.", rings: "The Quiet Stair will be the next to open." }, turned: (n) => (n === 1 ? "You turned the old rings once, and found the way in." : `You turned the old rings ${n} times, and found the way in.`),
  pattern: (t) => (t[2] ? "When the outer ring turned 1, the middle one turned 2 and the inner one turned 3. Always. That is a pattern, and you used it." : "When the outer ring turned 1, the middle one turned 2. Always. That is a pattern, and you used it."), go: (n) => `Go to ${n === "Ring House" ? "the " + n : n}`, again: "Play again", other: (l) => `Try ${l}`, look: "Look around",
  sound: "Sounds", voice: "Read aloud", voiceText: "Reads the game’s words with this device’s own voice.", calm: "Less movement", looks: "Picture quality", look2: { auto: "Best for this device", low: "Fast", medium: "Good", high: "Beautiful" }, reload: "The game opens again to change this. Everything is saved.", on: "On", off: "Off",
  helpList: ["Arrow keys or W, A, S and D move. Space jumps, and holding it glides.", "Or tap where you want to go. Aksa walks, jumps and glides there by herself.", "On a phone, drag your left thumb to move, and press the big button to jump.", "H asks Noor to show the way. He flies there and waits for you.", "Falling never hurts. A cloud always brings you back."],
  photoTip: "Turn and zoom to find a good view. Then press the button.", blur: "Make it look tiny", save: "Save the picture", another: "Another one", yours: "Aksa in the Sky of Noor",
  noSave: "This browser is not letting the game save. You can still play, but you will start from the beginning next time.", no3d: "This browser cannot show 3D pictures. Try another browser, or update this one.",
};
