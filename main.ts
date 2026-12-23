// The funniest one-line excuse a washing machine gave for eating one sock.
// Brief: first-person machine voice, one concrete petty grudge, punchline
// in the back half, 160 characters or fewer, no title, no quotation marks.
//
// Candidates drafted fresh for this bounty:
// 1. Hostage/filter: took one sock hostage after muddy jeans, three coins,
//    a tissue, and an ignored filter light; clean it and we negotiate.
//    Specific, but the negotiation punchline arrives a little flat.
// 2. Payment/neglect: ate the striped sock as payment for inside-out gym
//    socks, pocket tissues, and three years of lint-filter neglect.
//    Strong grudge, but it ran to the full 160 characters with no air.
// 3. Door-seal/snow: wedged the left sock in the door seal because every
//    load includes one tissue and the owner blames the machine for snow.
//    Vivid image, though the excuse sounds more like hiding than eating.
// 4. Lost-and-found: kept the left sock after Sunday overloads and an
//    ignored filter light, then mocked calling the survivor a pair.
//    Clean, but lost-and-found is a familiar sock-joke landing.
// 5. Rent/second shift: kept one sock as rent because wet laundry is left
//    in the drum overnight and rewashed at dawn. The owner habit is
//    recognisable, the resentment is petty, and the charge lands last.
//
// Revisions to candidate 5:
// - "one sock" became "your left striped sock" so the kept sock is a
//   specific object, not a generic missing sock.
// - "wet clothes" became "wet laundry in me" to keep the machine's body
//   in the sentence and sharpen the first-person voice.
// - "extra shift" became "second shift" because the dawn rewash is
//   literally a second run, which makes the rent charge feel earned.
// - A colon after "rent" sets up the evidence; the final clause is the
//   punchline and nothing explains it afterwards.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I kept your left striped sock as rent: you leave wet laundry in me overnight, rewash it at dawn, then act shocked I charge for the second shift.";

if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 chars, got ${entry.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
