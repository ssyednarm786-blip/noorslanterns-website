// Everything an explorer can wear, and what it costs in Noor Gems.
// Each thing has its picture in public/images/explorer and its folder small, named after its id (see src/components/Doll.tsx).
// Gems are only ever earned by finishing quests. There is no way to buy them.

export type Slot = "head" | "cloak" | "lantern" | "pet" | "mount";

export const SLOTS: { id: Slot; name: string }[] = [
  { id: "head", name: "Head" },
  { id: "cloak", name: "Cloak" },
  { id: "lantern", name: "Lantern" },
  { id: "pet", name: "Companion" },
  { id: "mount", name: "Mount" },
];

export type Item = { id: string; slot: Slot; name: string; price: number };

export const ITEMS: Item[] = [
  { id: "kufi-plain", slot: "head", name: "Plain kufi", price: 0 },
  { id: "hijab-plain", slot: "head", name: "Plain hijab", price: 0 },
  { id: "kufi-embroidered", slot: "head", name: "Embroidered kufi", price: 40 },
  { id: "hijab-gold", slot: "head", name: "Gold-trimmed hijab", price: 40 },
  { id: "turban", slot: "head", name: "Traveler’s turban", price: 60 },
  { id: "kufi-star", slot: "head", name: "Starry kufi", price: 80 },
  { id: "hijab-star", slot: "head", name: "Starry hijab", price: 80 },

  { id: "cloak-none", slot: "cloak", name: "No cloak", price: 0 },
  { id: "cloak-sand", slot: "cloak", name: "Desert cloak", price: 50 },
  { id: "cloak-garden", slot: "cloak", name: "Garden cloak", price: 80 },
  { id: "cloak-night", slot: "cloak", name: "Night sky cloak", price: 120 },

  { id: "lantern-brass", slot: "lantern", name: "Brass lantern", price: 0 },
  { id: "lantern-teal", slot: "lantern", name: "Sea glass lantern", price: 60 },
  { id: "lantern-star", slot: "lantern", name: "Star lantern", price: 120 },

  { id: "pet-none", slot: "pet", name: "No companion", price: 0 },
  { id: "pet-cat", slot: "pet", name: "Courtyard cat", price: 70 },
  { id: "pet-lamb", slot: "pet", name: "Little lamb", price: 70 },
  { id: "pet-hoopoe", slot: "pet", name: "Hoopoe", price: 100 },

  { id: "mount-none", slot: "mount", name: "On foot", price: 0 },
  { id: "mount-camel", slot: "mount", name: "Desert camel", price: 150 },
  { id: "mount-horse", slot: "mount", name: "Swift horse", price: 150 },
];

export const getItem = (id: string) => ITEMS.find((i) => i.id === id);

// Free for everyone.
export const SKIN_TONES = ["#f2cfa8", "#e0b083", "#c98f5f", "#a56c42", "#7d4d2d", "#573420"];
export const OUTFIT_COLORS = [
  { id: "teal", name: "Teal", hex: "#1f9e94" },
  { id: "sky", name: "Sky blue", hex: "#3f8fcf" },
  { id: "leaf", name: "Leaf green", hex: "#4f9a45" },
  { id: "sun", name: "Sun yellow", hex: "#e8b430" },
  { id: "clay", name: "Clay red", hex: "#c8553d" },
  { id: "sand", name: "Sand", hex: "#cdb287" },
];
