# APEX DRIFT — top-down racing game

An original HTML5 racing game built for the make.fun competition [best-racing-game-20261202-2000](https://make.fun/c/best-racing-game-20261202-2000).

[![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue)](https://make.fun/c/best-racing-game-20261202-2000)
[![static HTML5](https://img.shields.io/badge/runtime-static%20HTML5-green)](game/index.html)
[![license](https://img.shields.io/badge/license-MIT-lightgrey)](LICENSE)

- Recognizable "eye" shaped drift circuit (kerbs, grass, start/finish checkered line)
- Player car + 4 AI cars, drift physics, offroad penalty
- HUD: lap counter (LAP 1/3), speed readout (km/h), current lap time, best lap, position
- Countdown start, 3-lap race, finish screen with total time — keyboard (arrows/WASD, R restart)
- `?demo=1&t=<seconds>` runs a deterministic attract-mode race (used for the screenshots)

Play: serve `game/` with any static server (`node serve.ts`) and open `http://localhost:8080` in desktop Chrome. No network requests: every asset is local.

Build: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/` (game/, screenshots/, dossier.json).
