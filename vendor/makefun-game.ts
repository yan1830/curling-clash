// Minimal make.fun game build helper: copies the game entry to out/
// and writes out/dossier.json describing the entry.
import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export interface Dossier {
  title: string;
  tagline: string;
  description: string;
  genre: string;
  controls: string;
  entry: string;
}

export async function buildDossier(root: string, dossier: Dossier): Promise<void> {
  const out = join(root, "out");
  await mkdir(out, { recursive: true });
  await copyFile(join(root, dossier.entry), join(out, "index.html"));
  await writeFile(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
  console.log(`Built ${dossier.title} -> out/index.html + out/dossier.json`);
}
