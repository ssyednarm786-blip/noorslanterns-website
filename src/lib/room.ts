// Dims the lights, makes the words bigger and looks who has logged in (isIn in store.ts) before the page is first drawn,
// so a dark page never flashes bright, and the Shop never flashes past a visitor. globals.css hides "members-only" and "visitors-only".
// Helpers.tsx keeps the page in step when a switch is pressed. Both read what store.ts saves.
export const ROOM_FIRST = `try{var r=JSON.parse(localStorage.getItem("noors-lanterns"))||{},h=document.documentElement;h.toggleAttribute("data-dim",!!r.dim);h.toggleAttribute("data-big",!!r.big);h.toggleAttribute("data-in",!!(r.name||r.pin||r.grown))}catch(e){}`;
