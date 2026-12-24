import { existsSync } from "node:fs";
import { join } from "node:path";

/** A game is playable when its build has been added. Checked while the site is being built. */
export const isPlayable = (slug: string) => existsSync(join(process.cwd(), "public", "games", slug, "index.html"));
