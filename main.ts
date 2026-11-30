// Cat Hotel Review: One Line, No Mercy — make.fun entry.
//
// Writes one line, in a cat's voice, reviewing its human the way a guest
// would review a hotel stay: food, bed, staff and service, with the joke
// carried inside that one line. Gate: UTF-8 text of 1 to 159 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Room service serves dinner on the floor, housekeeping vacuums during my nap, and the staff sleeps in my bed. One star — new management: me.";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path: string = join(outDir, "entry.txt");
  writeFileSync(path, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${path}`);
}

main();
