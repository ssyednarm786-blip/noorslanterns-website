// Every word in the game. Change them here. Keep jokes away from the star when it wakes, and from the word sabr.

export const OPENING = ["Above the clouds there is a lake", "so still that the stars look in it."];
export const WAKING = ["The star is awake.", "You waited, and the whole lake lit up."];
export const PLACE = { boat: "Mirror Lake", harbor: "The Old Harbor", arches: "The Broken Arches", lookout: "The Lookout", star: "The Sleeping Star" };
/** What to do now, under the name of the place. */
export const GOAL = {
  sparks: (n) => (n === 1 ? "One spark is still out there." : `${n} sparks are floating on the lake.`), dock: "Row to the harbor lantern.",
  harbor: "Climb up, and glide across.", arches: "Find the hidden stones.", lookout: "Climb to the top, and fly through the rings.", star: "Sit beside the star, and keep still.",
};
/** Shown once, the first time. touch: for fingers, keys: for a keyboard or a mouse. */
export const HOW = {
  row: { touch: "Drag your thumb to row. Bring the lost sparks home.", keys: "Row with the arrow keys, or tap the water. Bring the lost sparks home." },
  flee: "Too fast! Your waves push it away. Come slowly.", harbor: "All the sparks are home. The harbor lantern is awake!", asleep: "The harbor lantern is still asleep. It is waiting for its sparks.", edge: "Those are clouds. The boat is not that kind of boat.",
  jump: { touch: "Press the big button to jump up the blocks.", keys: "Press Space to jump up the blocks, or tap a block." },
  glide: { touch: "It looks too far. Jump, then keep holding, and Noor carries you.", keys: "It looks too far. Jump, then keep holding Space, and Noor carries you." },
  hidden: "The next stones are hidden. Only still water shows where they are. Stop, and look down.", first: "You found one! Every landing stirs the lake. Wait, and it will show you the next.",
  fishy: "Look longer. Stones stay where they are. Fish do not.", rings: "Jump off the top and glide through the rings.", sit: "Shhh. Let the lake go quiet.", moved: "Almost. Stars wake up slowly.", far: "That is too far to jump from here.",
};
export const SPLASH = ["Splash! A cloud caught you.", "Splash! The cloud says you are welcome.", "Splash! That was water. Very convincing water.", "Splash! Wait for the lake, then try again."];
export const FISH = ["That was a fish. He was more surprised than you.", "Another fish. He has told his friends about you."];

export const SAY = {
  title: "Sky of Noor", intro: "Climb through a sky full of stars and wake the ones that are asleep. Some paths open only when you wait.", realm: "First place: Mirror Lake",
  start: "Start", goOn: "Carry on", over: "Start from the beginning", settings: "Settings", close: "Close", back: "Back", home: "Front page", photo: "Take a picture", hint: "Noor, show me the way", jump: "Jump. Hold it to glide.", skip: "Tap to skip",
  level: "How tricky?", levels: { easy: "Easy", medium: "Medium", tricky: "Tricky" }, levelText: { easy: "The lake settles quickly, and the stones are big.", medium: "More stones, and some fish that shine like them.", tricky: "A long way, small stones, and a school of fish." },
  settling: "The lake is settling", still: "Still. Look!", 
  done: "Mirror Lake is awake!", waited: (n) => `You let the lake go still ${n} times, and it showed you the way every time.`, sabr: "Waiting calmly, and not giving up, is called sabr. It means patience.", next: "The door of the Ring House will be the next to open.", again: "Play again", other: (l) => `Try ${l}`, look: "Look around",
  sound: "Sounds", voice: "Read aloud", voiceText: "Reads the game’s words with this device’s own voice.", calm: "Less movement", looks: "Picture quality", look2: { auto: "Best for this device", low: "Fast", medium: "Good", high: "Beautiful" }, reload: "The game opens again to change this. Everything is saved.", on: "On", off: "Off",
  helpList: ["Arrow keys or W, A, S and D move. Space jumps, and holding it glides.", "Or tap where you want to go. Aksa walks, jumps and glides there by herself.", "On a phone, drag your left thumb to move, and press the big button to jump.", "H asks Noor to show the way. He flies there and waits for you.", "Falling never hurts. A cloud always brings you back."],
  photoTip: "Turn and zoom to find a good view. Then press the button.", blur: "Make it look tiny", save: "Save the picture", another: "Another one", yours: "Aksa in the Sky of Noor",
  noSave: "This browser is not letting the game save. You can still play, but you will start from the beginning next time.", no3d: "This browser cannot show 3D pictures. Try another browser, or update this one.",
};
