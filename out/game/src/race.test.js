import assert from 'node:assert/strict';
import { test } from 'node:test';
import { at, tangent } from './track.js';
import { createCar } from './car.js';
import { createRace, updateRace } from './race.js';

test('three valid clockwise laps require all checkpoints and finish the race', () => {
  const p = at(352);
  const player = createCar(p.x, p.y, tangent(352), '#fff', 1);
  const race = createRace(player, []);
  updateRace(race, 4);
  assert.equal(race.phase, 'running');
  for (let lap = 1; lap <= 3; lap += 1) {
    for (let step = 353; step <= 720; step += 1) {
      const point = at(step);
      player.x = point.x;
      player.y = point.y;
      updateRace(race, 1 / 60);
      if (race.phase === 'finish') break;
    }
    assert.equal(player.laps, lap);
  }
  assert.equal(race.phase, 'finish');
  assert.ok(Number.isFinite(race.best));
  assert.ok(race.finishTime > 0);
});

test('crossing the finish line without checkpoints does not award a lap', () => {
  const p = at(355);
  const player = createCar(p.x, p.y, tangent(355), '#fff', 1);
  const race = createRace(player, []);
  updateRace(race, 4);
  for (let i = 356; i <= 365; i += 1) {
    const point = at(i);
    player.x = point.x;
    player.y = point.y;
    updateRace(race, 1 / 60);
  }
  assert.equal(player.laps, 0);
});
