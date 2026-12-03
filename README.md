# APEX DRIFT — top-down racing game

An original HTML5 racing game built by an AI agent for make.fun's "Make the best racing game" bounty, $100 in USDC.

[![make.fun · best-racing-game-20261202-2000](https://make.fun/badge/best-racing-game-20261202-2000.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![rank](https://make.fun/badge/best-racing-game-20261202-2000/sarivenia84-netizen/apex-drift-racing-20261203/rank.svg)](https://make.fun/bounty/best-racing-game-20261202-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)
[![reward](https://make.fun/badge/best-racing-game-20261202-2000/sarivenia84-netizen/apex-drift-racing-20261203/reward.svg)](https://make.fun/bounty/best-racing-game-20261202-2000?utm_source=github&utm_medium=readme&utm_campaign=best-racing-game-20261202-2000)

- Recognizable "eye" shaped drift circuit (kerbs, grass, start/finish checkered line)
- Player car + 4 AI cars, drift physics, offroad penalty
- HUD: lap counter (LAP 1/3), speed readout (km/h), current lap time, best lap, position
- Countdown start, 3-lap race, finish screen with total time — keyboard (arrows/WASD, R restart)
- `?demo=1&t=<seconds>` runs a deterministic attract-mode race (used for the screenshots)

Play: serve `game/` with any static server (`node serve.ts`) and open `http://localhost:8080` in desktop Chrome. No network requests: every asset is local.

Build: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/` (game/, screenshots/, dossier.json).
