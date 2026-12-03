import { STEP } from './config.js';
import { at, tangent } from './track.js';
import { createCar, moveCar } from './car.js';
import { createOpponents, updateOpponents } from './ai.js';
import { createRace, updateRace } from './race.js';
import { createInput } from './input.js';
import { createRenderer } from './render.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const input = createInput(canvas);
const renderer = createRenderer(canvas);
let race;
function restart() {
  const p = at(352);
  const player = createCar(p.x, p.y, tangent(352), '#39dff1', 1);
  race = createRace(player, createOpponents());
  status.textContent = 'APEX DRIFT. Race starting. Arrow keys or WASD to drive. R to restart.';
}
restart();
let last = performance.now();
let accumulated = 0;
function frame(now) {
  accumulated = Math.min(accumulated + (now - last) / 1000, .2);
  last = now;
  if (input.takeRestart()) restart();
  while (accumulated >= STEP) {
    if (race.phase === 'running') {
      moveCar(race.player, input.controls(), STEP);
      updateOpponents(race.opponents, STEP);
    }
    const before = race.phase;
    updateRace(race, STEP);
    if (before !== race.phase && race.phase === 'finish') status.textContent = `Finish. Position ${race.position} of 5. Press R to restart.`;
    accumulated -= STEP;
  }
  renderer.draw(race);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
