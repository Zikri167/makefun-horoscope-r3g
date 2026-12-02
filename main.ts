import { mkdirSync, writeFileSync } from "node:fs";

// The joke lands on distance: the fire is real, just not in the tab
// anyone is looking at during standup.
const horoscope =
  "Cancer: the Moon guards your home; you will say 'no blockers' in standup while production smoulders politely two tabs over.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", horoscope + "\n", "utf8");
