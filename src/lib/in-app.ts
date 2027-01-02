// The Shop is for the website only, because the app stores have their own rules for selling digital things.
//
// Today's iPhone and Android games are made in Godot and never open this website, so the Shop can't appear in them.
// If you ever put this website inside an app, do one of these, and the Shop's button and pages disappear:
// - build it with NEXT_PUBLIC_APP_BUILD=1, or
// - have the app add "NoorsLanternsApp" to its browser's user agent.
export const APP_BUILD = process.env.NEXT_PUBLIC_APP_BUILD === "1";
/** Runs before the page is drawn, so the button never flashes. globals.css hides everything marked "not-in-app". */
export const APP_FIRST = `;if(/NoorsLanternsApp/.test(navigator.userAgent))document.documentElement.setAttribute("data-app","")`;
