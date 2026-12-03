import { TOTAL_LAPS } from './config.js';
import { nearest } from './track.js';

export function createRace(player, opponents) {
  const cars = [player, ...opponents];
  const state = { cars, player, opponents, phase: 'countdown', countdown: 3, elapsed: 0, lapStarted: 0, lapTime: 0, best: Infinity, finishTime: 0, position: 1, lap: 1 };
  for (const car of cars) {
    car.progress = nearest(car.x, car.y).index;
    car.gate = 0;
    car.laps = 0;
  }
  return state;
}
export function updateRace(state, dt) {
  if (state.phase === 'countdown') {
    state.countdown -= dt;
    if (state.countdown <= -.55) { state.phase = 'running'; state.countdown = 0; }
    return;
  }
  if (state.phase !== 'running') return;
  state.elapsed += dt;
  state.lapTime = state.elapsed - state.lapStarted;
  for (const car of state.cars) {
    const next = nearest(car.x, car.y);
    const previous = car.progress;
    const difference = ((next.index - previous + 540) % 360) - 180;
    if (next.distance < 90 && Math.abs(difference) < 35) {
      if (next.index >= 90 && next.index < 180 && car.gate === 0) car.gate = 1;
      if (next.index >= 180 && next.index < 270 && car.gate === 1) car.gate = 2;
      if (next.index >= 270 && next.index < 340 && car.gate === 2) car.gate = 3;
      if (previous >= 350 && next.index < 10 && difference > 0 && car.gate === 3) {
        car.laps += 1;
        car.gate = 0;
        if (car === state.player) {
          state.best = Math.min(state.best, state.elapsed - state.lapStarted);
          state.lapStarted = state.elapsed;
          if (car.laps >= TOTAL_LAPS) { state.phase = 'finish'; state.finishTime = state.elapsed; }
        }
      }
      car.progress = next.index;
    }
  }
  state.lap = Math.min(TOTAL_LAPS, state.player.laps + 1);
  const score = car => car.laps * 360 + car.progress;
  state.position = 1 + state.opponents.filter(car => score(car) > score(state.player)).length;
}
