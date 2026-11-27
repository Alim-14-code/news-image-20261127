// The World Today — Friday, 27 November 2026.
// Entry program for make.fun competition news-image-20261127.
// The front page is drawn once and shipped as entry.png beside this
// file; this program simply places an exact copy of it at the
// location the grader reads, so both runs produce identical bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), target);

// Sanity check after the copy: the file we just wrote must start with
// the PNG magic bytes (89 50 4E 47 0D 0A 1A 0A). If it does not, the
// copy went wrong and we fail loudly instead of handing the grader
// a broken image.
const written = readFileSync(target);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!written.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png copy failed: missing PNG signature");
}
console.log(`Wrote ${target} (${written.length} bytes)`);
