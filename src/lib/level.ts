// Not shown at the moment: the design of the explorer page has no level.
// Lantern Level comes from every gem ever earned, so spending gems never lowers it.
// Gems needed in total: level 2 = 50, 3 = 120, 4 = 210, 5 = 320 ...
export const gemsForLevel = (level: number) => (level <= 1 ? 0 : 10 * (level - 1) * (level + 3));

export function levelFor(lifetimeGems: number) {
  let level = 1;
  while (lifetimeGems >= gemsForLevel(level + 1)) level++;
  const from = gemsForLevel(level);
  const to = gemsForLevel(level + 1);
  return { level, into: lifetimeGems - from, needed: to - from, progress: (lifetimeGems - from) / (to - from) };
}
