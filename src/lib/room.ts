// Dims the lights and makes the words bigger before the page is first drawn, so a dark page never flashes bright.
// Helpers.tsx keeps the page in step when a switch is pressed. Both read what store.ts saves.
export const ROOM_FIRST = `try{var r=JSON.parse(localStorage.getItem("noors-lanterns"))||{},h=document.documentElement;h.toggleAttribute("data-dim",!!r.dim);h.toggleAttribute("data-big",!!r.big)}catch(e){}`;
