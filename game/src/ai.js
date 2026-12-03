import { at, nearest, tangent } from './track.js';
import { createCar, moveCar } from './car.js';

const colors = ['#ffbd59', '#ff6988', '#93efb6', '#af9df9'];
export function createOpponents() {
  return colors.map((color, i) => {
    const p = at(350 - i * 5), a = tangent(350 - i * 5);
    const car = createCar(p.x, p.y + (i % 2 ? 17 : -17), a, color, i + 2);
    car.progress = 350 - i * 5;
    car.personality = .81 + i * .04;
    return car;
  });
}
export function updateOpponents(cars, dt) {
  for (const car of cars) {
    const n = nearest(car.x, car.y);
    const ahead = at(n.index + 12 + Math.round(car.speed / 33));
    const target = Math.atan2(ahead.y - car.y, ahead.x - car.x);
    const delta = Math.atan2(Math.sin(target - car.angle), Math.cos(target - car.angle));
    moveCar(car, { steer: Math.max(-1, Math.min(1, delta * 2.8)), gas: Math.abs(delta) < .65 ? (car.personality ?? .85) : .55, brake: Math.abs(delta) > .95 ? .42 : 0 }, dt);
  }
}
