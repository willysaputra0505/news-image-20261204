// news-image-20261204: deliver the pre-drawn front page to the output dir.
//
// v2 FULL-DAY EDITION. The image (entry.png) is a front-page broadsheet
// summing up Friday 4 December 2026 world news: masthead, lead story with
// a drawn scene, second headline in a LATER TODAY strip (fatal blast at the
// Russian nuclear centre in Sarov), 44 more dated stories across 13 regions,
// UTC strip and date check. The morning v1 grid is refreshed with
// afternoon/evening developments of 4 December, stronger sources included.
// It is drawn offline, deterministically, by generate_poster.py (PIL);
// this entrypoint only copies it to the harness output directory.
//
// The harness runs: MAKEFUN_OUTPUT_DIR=<out> node main.ts
// (Node 22 runs this TypeScript file as it is.)
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");

// PNG files start with these 8 magic bytes; a truncated or wrong file fails.
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const dest = join(outDir, "entry.png");
  mkdirSync(outDir, { recursive: true });
  copyFileSync(SRC, dest);
  // Verify the copy: same size as the source, and a real PNG.
  const want = statSync(SRC).size;
  const got = statSync(dest).size;
  if (got !== want) {
    throw new Error("entry.png copy incomplete: " + got + " of " + want + " bytes");
  }
  // Verify the copy: same size as the source, and a real PNG.
  // (readFileSync ignores start/end, so read the whole file and slice it.)
  const buf = readFileSync(dest);
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (buf[i] !== PNG_MAGIC[i]) {
      throw new Error("entry.png is not a PNG (bad magic bytes)");
    }
  }
  // Verify the IHDR dimensions: the front page must be exactly 1024x1024.
  // PNG layout: 8 magic bytes, 4 length, 4 "IHDR", 4 width, 4 height.
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  if (w !== 1024 || h !== 1024) {
    throw new Error("entry.png must be 1024x1024, got " + w + "x" + h);
  }
  console.log("entry.png -> " + dest + " (" + got + " bytes, PNG ok, " + w + "x" + h + ")");
}

main();
