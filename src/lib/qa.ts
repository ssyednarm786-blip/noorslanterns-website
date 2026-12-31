// The QA site is a copy of this website for testing, at kanzquestqa.pages.dev. Its address is the only difference,
// so the same build shows the banner there and never on noorslanterns.com.
const NAME = "kanzquestqa";
export const isQa = (host: string | undefined) => Boolean(host?.includes(NAME));

/** Runs before the page is drawn, so the banner never makes the page jump. globals.css shows .qa-bar only with data-qa. */
export const QA_FIRST = `if(location.hostname.includes("${NAME}"))document.documentElement.setAttribute("data-qa","")`;
