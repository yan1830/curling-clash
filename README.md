# Curling Clash

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125) [![rank](https://make.fun/badge/best-curling-game-20261228-2125/yan1830/curling-clash/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125) [![reward](https://make.fun/badge/best-curling-game-20261228-2125/yan1830/curling-clash/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

A complete, offline, single-file browser curling game (`game/index.html`, no dependencies, no network), built for the make.fun curling bounty.

## What it is
You (red) play a full end against an AI skip (blue): 4 stones each, alternating deliveries, real curling scoring — every stone of the winning side closer to the button than the opponent's best stone scores a point.

## Mechanics (all simulated, nothing scripted)
- **Drag-to-deliver**: press and drag on the ice to set angle/power; a dotted preview simulates the actual physics, including curl, before you release.
- **Curl**: choose left/right handle before throwing; lateral bend grows as the stone slows, the way a real stone curls late in its run.
- **Sweeping**: hold Space / the SWEEP button while your stone slides — friction drops, so it travels farther and straighter, with ice-spray particles.
- **Collisions**: elastic stone-on-stone physics with a WebAudio clack — takeouts, raises, freezes and guards all emerge from the sim.
- **AI skip**: reads the house and picks draws, guards or takeouts with human-like error.
- **Rules & flow**: hammer, last-stone advantage, blank ends, scoreboard across ends, win/lose screen, restart.
- **Polish**: ice sheen, house rings, hog line, shadows, stone trails, score popups, sound with mute, touch support, responsive layout.

## How to play
1. Pick a curl handle (left/right).
2. Drag back from the stone to aim — the dotted line previews the shot; release to deliver.
3. While your stone slides, hold Space or SWEEP to sweep it farther.
4. Closest stones to the button score. Most points after the ends wins.

## Run it
Open `game/index.html` in any modern browser, or play the GitHub Pages build. Build the make.fun dossier with `bun main.ts` or `deno run -A main.ts` (writes `out/index.html` + `out/dossier.json`).

## License
MIT — see `LICENSE`.
