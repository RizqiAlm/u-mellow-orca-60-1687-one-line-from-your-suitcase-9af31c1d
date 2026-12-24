// One Line From Your Suitcase After the Trip
// Entry for @rizqiblues. The suitcase speaks once, deadpan, after the trip.
//
// Candidates weighed before choosing (specific grievance, accusatory,
// compact, no winking):
//   - "You sat on me to close me, then acted surprised at the counter
//      when I weighed more than you."
//   - "Three outfits for nine days, you said. I counted eleven, and the
//      just-in-case shoes."
//   - "You packed for a person who exercises on vacation. I have met
//      you. There is no such person."
//   - "I still smell like the hotel shampoo you stole and the wet
//      swimsuit you sealed inside me."
//   - "The souvenirs broke. I told you the snow globe needed the
//      middle. I am the middle."
//   - "You bought a second bag for the things that would not fit in me.
//      I saw the receipt. It was also full."
//   - "I held your dirty laundry in a plastic bag for six days so your
//      clean shirts could pretend."
//   - "You checked me, lost me, found me, and still have not opened me.
//      The trip ended Tuesday."
//   - "Every trip you pack the running shoes. Every trip I bring them
//      home clean."
//   - "You sat on me, stood on me, and called me overweight at the
//      counter. We both know who packed the boots."
//   - "I carried four chargers for one phone and a jacket for weather
//      that never came."
//   - "Unpack me or do not. The wet towel you sealed inside me is
//      deciding for both of us now."
//   - "I carried the gym clothes you never wore and the book you never
//      opened, and now I live by the door."
//
// The winner keeps the veteran's secret every suitcase knows: the thing
// that is always carried and never used. Four countries of evidence,
// zero runs, said flat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have carried your running shoes through four countries. They have never once run.";

function check(line: string): void {
  // The gate takes UTF-8 text of 1 to 160 characters, one line, not only
  // white space. Refuse to write anything outside that rather than ship
  // an invalid entry by accident. Count code points, not UTF-16 units,
  // so the count matches the gate even for characters outside the BMP.
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`line is ${chars} characters, gate allows 1-160`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("line must be a single non-empty line");
  }
}

function main(): void {
  check(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
