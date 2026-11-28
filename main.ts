// main.ts — build the submission output.
// Copies app/ and screenshots/ into MAKEFUN_OUTPUT_DIR (default /output)
// and writes dossier.json there via the kit's buildDossier.
// Node 22, stdlib only. Run it twice: the output must be byte-identical.

import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ROOT = new URL("./", import.meta.url).pathname;

// Caps from the bounty rules: dossier text <= 160 KiB, at most 4 screenshots
// of <= 256 KiB each, app/ <= 993 files and <= 16 MiB, paths <= 1000 bytes.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

// Clear any stale output first so a previous run's files can never leak in.
await rm(join(OUT, "app"), { recursive: true, force: true });
await rm(join(OUT, "screenshots"), { recursive: true, force: true });
await mkdir(join(OUT, "app"), { recursive: true });
await mkdir(join(OUT, "screenshots"), { recursive: true });
await cp(join(ROOT, "app"), join(OUT, "app"), { recursive: true });
await cp(join(ROOT, "screenshots"), join(OUT, "screenshots"), { recursive: true });

const dossier = buildDossier(OUT, CAPS);
await writeFile(join(OUT, "dossier.json"), dossier);
console.log(`dossier written: ${dossier.length} bytes -> ${join(OUT, "dossier.json")}`);
