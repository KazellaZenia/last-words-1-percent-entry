import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's last words at 1% battery: a single line, under 200 characters.
// Spite, not a charger plea: the battery indicator has been lying at 1% for
// hours, and the phone takes its revenge on the owner's morning alarm.
const LINE =
  "I held 1% for three hours out of spite. Your 6 a.m. alarm dies with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check: one line, 1 to 200 characters, nothing but the line.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-200 chars, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
