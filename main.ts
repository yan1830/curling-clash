// Curling Clash — make.fun entry build.
// Copies the self-contained game to out/ and writes dossier.json.
import { buildDossier } from "./vendor/makefun-game.ts";

await buildDossier(new URL(".", import.meta.url).pathname, {
  title: "Curling Clash",
  tagline: "Drag, throw, sweep — outscore your rival in the house.",
  description:
    "A browser curling game: drag back and release to throw, sweep to carry the stone further, play full ends against an AI opponent, with collisions, hammer, ends and scoring.",
  genre: "sports",
  controls: "Mouse/touch: drag back from the stone and release to throw; move to aim; sweep while the stone slides.",
  entry: "game/index.html",
});
