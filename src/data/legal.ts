// Used by the privacy policy, the terms and the cookies policy.
// Fill in owner, address and phone when you have them (a PO box and a business number, never your home).
// Empty ones are simply left out of the pages.
export const OPERATOR = {
  name: "NoorKanz",
  owner: "",
  address: "",
  phone: "",
};

// Change this whenever the words of a policy change.
/** The one link in the foot of every page, and the page behind it. */
export const HELP_NAME = "Privacy, terms and help";
export const POLICIES_UPDATED = "January 1, 2027";

/** Everything the site and its games save on a visitor's device. tests/legal.test.mjs checks that nothing is missing. */
export const SAVED: { key: string; where: string; keeps: string }[] = [
  { key: "noors-lanterns", where: "This website", keeps: "The explorer’s two-word name and look, Noor Gems, finished quests, minutes played on the last 14 days, the daily time limit, the sand timer, a scrambled copy of the family PIN, and the switches for dim lights, bigger words and quiet games." },
  { key: "btb-wait", where: "Before the Bridge", keeps: "When the adults-only lock can be tried again. It never holds a birth year or a PIN." },
  { key: "/userfs", where: "KanzQuest", keeps: "Finished puzzles and stories, stickers, settings and play time." },
  { key: "jannahcraft-1", where: "JannahCraft", keeps: "The village, the gardens, finished deeds and settings. Two spare copies end in b and c, and older games may have one called path-of-light-1." },
  { key: "lava-leap.", where: "Lava Leap", keeps: "Which places are open, best scores, friends you have saved, and settings. Every name starts like this." },
  { key: "lantern-race", where: "Lantern Race", keeps: "Levels, scores, settings, and a race you have not finished yet." },
  { key: "btb", where: "Before the Bridge", keeps: "How far you have come, and settings." },
  { key: "noor-ramadan-bazaar", where: "Ramadan Bazaar", keeps: "Which day you have reached, stars, coins, what you have bought, the bazaars you have built, and settings." },
  { key: "noor-sky-of-noor", where: "Sky of Noor", keeps: "Which places you have opened, how far you have come in each, the stars that are awake, and settings." },
  { key: "noor-quran-garden", where: "Quran Garden", keeps: "Which surahs and duas your child has learned, how far each tree and channel has come, and settings." },
  { key: "noors-lanterns-basket", where: "The Shop", keeps: "What is in the basket. It never holds a name, an email or a card." },
  { key: "noors-lanterns-checkout", where: "The Shop", keeps: "Which payment page was opened, so the basket can say why you came back. It is gone when you close the tab." },
  { key: "KanzQuest-qa-login", where: "The invited testers’ page", keeps: "The testers’ username and password, so testers do not have to type them again." },
];
