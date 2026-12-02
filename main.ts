// Last Words at 1 Percent — entry program (program/v1, node22).
// Writes one line of a dying phone's last words to /output/entry.txt.
// The line: the phone's final confession — it lied about ever being at 100%.
// Fresh angle: no charger-begging, no "I'll be good next time"; a specific,
// true-to-a-phone detail (the battery percentage it reported every morning).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Final confession at 1%: I was never at 100%. I lied every morning for three years. Goodbye.";

// Self-enforce the competition gate: one line, 1–200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry length ${LINE.length} out of range 1-200 or not one line`);
}

// The grader mounts /output; locally ENTRY_OUTPUT can point elsewhere.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
