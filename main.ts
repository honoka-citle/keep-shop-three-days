// Keep a Shop Open for Three Days
// The guest book of The Night Counter: three days of Nora at the counter.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const shopLine =
  "The Night Counter — sells hot drinks, spare batteries, and directions nobody has to ask for twice.";

const days = [
  `DAY ONE — Nora: "Thirty years driving the night bus, and this is the first counter that asked where I was going." Shop: "Then sit, Nora. The kettle is already on; tell the blue notebook the route home can wait." She wrote for a long time, then underlined something twice.`,
  `DAY TWO — Nora: "You remembered the notebook. Most places only remember the order." Shop: "Orders change. Notebooks keep the truth. Same tea, less sugar — you winced yesterday." She laughed like a brake releasing.`,
  `DAY THREE — Nora: "Founder back tomorrow, then. Will you still be here?" Shop: "The counter stays, the kettle stays, and your stool is yours whenever the night bus lets you go." She left a page torn from the notebook: her old route map, this shop circled twice, labelled HOME-ish. Underneath, in smaller writing: "Ask for less sugar. They remember."`,
];

// Shop line first, then the three days in order — that is the guest book.
const entry = [shopLine, ...days].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
