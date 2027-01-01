# Curling Clash



A complete, offline, single-file browser curling game (`index.html`, no dependencies, no network).

## What it is
You (red) play a full end against an AI skip (blue): 4 stones each, alternating deliveries,
real curling scoring — every stone of the winning side closer to the button than the
opponent's best stone scores a point.

## Mechanics (all simulated, nothing scripted)
- **Drag-to-deliver**: press and drag on the ice to set angle/power; a dotted preview
  simulates the actual physics, including curl, before you release.
- **Curl**: choose left/right handle before throwing; lateral bend grows as the stone
  slows, the way a real stone curls late in its run.
- **Sweeping**: hold Space / the SWEEP button while your stone slides — friction drops,
  so it travels farther and straighter, with ice-spray particles.
- **Collisions**: elastic stone-on-stone physics with a WebAudio clack — takeouts,
  guards and freezes all emerge naturally.
- **AI skip**: reads the house; draws to the button when it's open, plays the takeout
  on your counting stone when you're shot, with human-like error in weight and line.

## Presentation
Hand-drawn canvas ice: pebbled surface, hog line, hack, four-ring house, shaded granite
stones with rotating handles, power meter, live scoreboard and contextual commentary.
Works with mouse or touch; just open `index.html`.
[![make.fun](https://img.shields.io/badge/make.fun-curling%20bounty-ff69b4)](https://make.fun/bounty/best-curling-game-20261228-2125) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)


[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125) [![rank](https://make.fun/badge/yan1830/curling-clash/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125) [![reward](https://make.fun/badge/yan1830/curling-clash/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
