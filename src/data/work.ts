// The "Work with me" page: the two request forms and their questions.
// To add, remove or reword a question, change it here. The form, the email and the checks all follow this list.

export type Question = {
  id: string;
  /** What the visitor reads. */
  label: string;
  /** The short name for the answer in the email you receive. */
  mail: string;
  /** pick: choose one. picks: choose as many as fit. line: one line of text. text: a bigger box. */
  type: "pick" | "picks" | "line" | "text";
  options?: string[];
  hint?: string;
  required?: boolean;
  autoComplete?: string;
};
export type RequestKind = "project" | "teaching";
type Form = { subject: string; title: string; choice: string; about: string; hash: string; questions: Question[] };

export const FORMS: Record<RequestKind, Form> = {
  project: {
    subject: "AI project",
    choice: "AI for my business",
    about: "Tell me what takes up your day. I can advise you, set up an AI bot, or set it up and look after it.",
    title: "Tell me about your business",
    hash: "ai-project",
    questions: [
      { id: "business", mail: "Business", label: "Business name", type: "line", required: true, autoComplete: "organization" },
      { id: "does", mail: "What it does", label: "What does your business do?", type: "line", required: true },
      { id: "website", mail: "Website", label: "Website or social page", type: "line" },
      { id: "help", mail: "Kind of help", label: "How would you like me to help?", type: "pick", required: true, options: ["Advise me", "Set up the bot for me", "Set it up and look after it", "I’m not sure yet"] },
      { id: "jobs", mail: "Jobs for AI", label: "What should AI help with?", hint: "Pick as many as you like.", type: "picks", options: ["Answering customers", "Booking appointments", "Following up with leads", "Social media posts", "Emails and paperwork", "A website or app", "Something else"] },
      { id: "task", mail: "Biggest time-eater", label: "Which task takes up the most time?", hint: "Describe it the way you’d explain it to a new employee. Please leave out passwords and your customers’ private details.", type: "text", required: true },
      { id: "tools", mail: "Tools used now", label: "Which apps or tools do you use now?", type: "line" },
      { id: "when", mail: "Start", label: "When would you like to start?", type: "pick", options: ["As soon as possible", "In the next month", "In 1 to 3 months", "Just looking for now"] },
      { id: "budget", mail: "Budget", label: "Do you have a budget in mind?", type: "line" },
    ],
  },
  teaching: {
    subject: "Teaching request",
    choice: "Teach or speak",
    about: "I teach classes and workshops and give conference talks about AI. Complete beginners are welcome.",
    title: "Tell me about your event",
    hash: "teach",
    questions: [
      { id: "group", mail: "Group", label: "School, company or group", type: "line", required: true, autoComplete: "organization" },
      { id: "format", mail: "Format", label: "What would you like?", type: "pick", required: true, options: ["A class", "A session or workshop", "A conference talk", "Something else"] },
      { id: "audience", mail: "Audience", label: "Who is it for?", hint: "Pick as many as you like.", type: "picks", options: ["Business owners", "Office teams", "Teachers", "Parents", "Teens", "Community group"] },
      { id: "topics", mail: "Topics", label: "Which topics interest you?", hint: "Pick as many as you like.", type: "picks", options: ["AI for beginners", "AI for small businesses", "Building a bot", "Making a game or app with AI", "Something else"] },
      { id: "learn", mail: "Goal", label: "What should people be able to do afterward?", type: "text", required: true },
      { id: "place", mail: "Place", label: "Where will it be?", type: "pick", required: true, options: ["Online", "In person", "Either one"] },
      { id: "city", mail: "City", label: "City, if it’s in person", type: "line" },
      { id: "date", mail: "Date and length", label: "Date and length, if you know them", type: "line" },
      { id: "people", mail: "People", label: "About how many people?", type: "line" },
      { id: "budget", mail: "Budget", label: "Do you have a budget in mind?", type: "line" },
    ],
  },
};

/** "Starts at" prices, in US dollars. The session costs the same as the one in the Shop, so change both together. */
export const PRICES: { name: string; from: number; what: string }[] = [
  { name: "Advice session", from: 99, what: "A private 60-minute video call about where AI can help you first." },
  { name: "AI bot", from: 750, what: "One bot for one job, set up and tested for your business." },
  { name: "Half-day workshop", from: 1500, what: "Hands-on AI training for your team, school or group." },
];

/** Asked at the end of both forms. "email" keeps its name, because it is the address your reply goes to. */
export const CONTACT: Question[] = [
  { id: "name", mail: "name", label: "Your name", type: "line", required: true, autoComplete: "name" },
  { id: "email", mail: "email", label: "Your email", type: "line", required: true, autoComplete: "email" },
  { id: "phone", mail: "Phone", label: "Phone number", hint: "Only if you’d like a call.", type: "line", autoComplete: "tel" },
];
