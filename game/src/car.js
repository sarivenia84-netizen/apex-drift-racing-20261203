import { clamp } from './config.js';
import { nearest } from './track.js';

export function createCar(x, y, angle, color, number) {
  return { x, y, angle, vx: 0, vy: 0, speed: 0, color, number, progress: 0, laps: 0, gate: 0, skid: [], offroad: false };
}
export function moveCar(car, control, dt) {
  const road = nearest(car.x, car.y);
  car.offroad = road.distance > 56;
  const traction = car.offroad ? .57 : 1;
  const forward = Math.cos(car.angle) * car.vx + Math.sin(car.angle) * car.vy;
  const acceleration = control.gas * (car.offroad ? 155 : 235) - control.brake * 360 - 46 * Math.sign(forward);
  let speed = clamp(forward + acceleration * dt, -80, car.offroad ? 185 : 320);
  if (Math.abs(speed) < 1.1 && !control.gas && !control.brake) speed = 0;
  const steer = clamp(control.steer, -1, 1);
  car.angle += steer * Math.min(Math.abs(speed) / 70, 1) * 2.15 * dt * (speed >= 0 ? 1 : -1) * traction;
  const fx = Math.cos(car.angle) * speed, fy = Math.sin(car.angle) * speed;
  const grip = clamp((car.offroad ? 3.5 : 6.5) * dt, 0, 1);
  car.vx += (fx - car.vx) * grip;
  car.vy += (fy - car.vy) * grip;
  car.x += car.vx * dt;
  car.y += car.vy * dt;
  car.speed = Math.hypot(car.vx, car.vy);
  if (car.offroad) { car.vx *= .989; car.vy *= .989; }
  if (car.speed > 140 && Math.abs(steer) > .6 && !car.offroad) {
    car.skid.push({ x: car.x - Math.cos(car.angle) * 18, y: car.y - Math.sin(car.angle) * 18, life: 1 });
  }
  for (const mark of car.skid) mark.life -= dt * .9;
  car.skid = car.skid.filter(mark => mark.life > 0).slice(-32);
}
