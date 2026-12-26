// While this is false, no plan or price shows anywhere. While it is true, the Subscribe page closes, because the
// Family Pass is offered with the other plans. Turn it on for the version with the Family Pass.
export const SHOW_PLANS = false;

// Prices parents see. Leave checkoutUrl empty until buying really works from end to end
// (see docs/data.md, "Payments"). While it is empty the button says the plan is not on sale yet.
export type Plan = {
  id: "free" | "story" | "pass-yearly" | "pass-monthly";
  name: string;
  price: string;
  period: string;
  note: string;
  includes: string[];
  checkoutUrl: string;
};

export const PLANS: Record<Plan["id"], Plan> = {
  free: {
    id: "free",
    name: "Chapter 1",
    price: "Free",
    period: "",
    note: "Play as often as you like.",
    includes: ["KanzQuest Chapter 1: Water Gardens", "Your explorer, Noor Gems and rewards", "This dashboard"],
    checkoutUrl: "",
  },
  story: {
    id: "story",
    name: "Full Story",
    price: "$9.99",
    period: "once",
    note: "Pay one time. Yours to keep.",
    includes: ["Everything that is free", "KanzQuest Chapter 2: Sky of Noor", "KanzQuest Chapter 3: Quran Garden"],
    checkoutUrl: "",
  },
  "pass-yearly": {
    id: "pass-yearly",
    name: "Family Pass",
    price: "$29.99",
    period: "a year",
    note: "About $2.50 a month. Renews each year until you cancel.",
    includes: ["Every chapter of KanzQuest", "A new quest every month", "A movement challenge and a printable with each quest"],
    checkoutUrl: "",
  },
  "pass-monthly": {
    id: "pass-monthly",
    name: "Family Pass",
    price: "$4.99",
    period: "a month",
    note: "Renews each month until you cancel.",
    includes: ["Every chapter of KanzQuest", "A new quest every month", "A movement challenge and a printable with each quest"],
    checkoutUrl: "https://buy.stripe.com/eVqaEWgDmfu5adp3re2go02",
  },
};

export const CONTACT_EMAIL = "littlenoorslanterns@gmail.com";
