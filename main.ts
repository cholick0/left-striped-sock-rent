import { mkdirSync, writeFileSync } from "node:fs";

// Final: tightened the setup so the punchline lands sooner. The grudge is
// a habit (pockets never emptied), the cycle is named (quick wash), the
// tissue flecks read as snow on black shirts, and the stolen sock's job —
// a tiny mop — is the last image. One line, first person, under 160 chars.
const line =
  "I ate your left sock because you never empty pockets, hit quick wash, " +
  "and make me snow over your black shirts; I needed a tiny mop.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
