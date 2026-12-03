import { W, H, COLORS } from './config.js';
import { drawTrack } from './track.js';
import { drawHud } from './hud.js';

function drawCar(ctx, car, player) {
  for (const mark of car.skid) {
    ctx.fillStyle = `rgba(10,17,20,${mark.life * .22})`;
    ctx.beginPath(); ctx.arc(mark.x, mark.y, 3, 0, 7); ctx.fill();
  }
  ctx.save(); ctx.translate(car.x, car.y); ctx.rotate(car.angle);
  ctx.fillStyle = 'rgba(0,0,0,.38)'; ctx.beginPath(); ctx.ellipse(3, 4, 28, 14, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#0a1824'; ctx.fillRect(-19, -15, 11, 5); ctx.fillRect(-19, 10, 11, 5); ctx.fillRect(12, -15, 10, 5); ctx.fillRect(12, 10, 10, 5);
  ctx.fillStyle = car.color; ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(15, -10); ctx.lineTo(-17, -10); ctx.lineTo(-23, -5); ctx.lineTo(-23, 5); ctx.lineTo(-17, 10); ctx.lineTo(15, 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = player ? '#ecfbff' : '#d6e9e7'; ctx.beginPath(); ctx.moveTo(8, -7); ctx.lineTo(-3, -7); ctx.lineTo(-10, -5); ctx.lineTo(-10, 5); ctx.lineTo(-3, 7); ctx.lineTo(8, 7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#132c3a'; ctx.fillRect(-8, -5, 10, 10);
  ctx.fillStyle = '#fff4c6'; ctx.fillRect(17, -7, 5, 3); ctx.fillRect(17, 4, 5, 3);
  ctx.fillStyle = '#e84950'; ctx.fillRect(-22, -7, 3, 4); ctx.fillRect(-22, 3, 3, 4);
  ctx.fillStyle = '#11222b'; ctx.fillRect(-18, -12, 4, 24);
  if (player) { ctx.strokeStyle = '#d1fdff'; ctx.lineWidth = 2; ctx.strokeRect(-15, -8, 26, 16); }
  ctx.restore();
  ctx.textAlign = 'center'; ctx.font = '800 11px system-ui'; ctx.fillStyle = player ? '#eaffff' : '#d2e5db';
  ctx.fillText(player ? 'YOU' : `#${car.number}`, car.x, car.y - 20);
}
export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function resize() { const dpr = Math.min(window.devicePixelRatio || 1, 2); canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr); }
  window.addEventListener('resize', resize); resize();
  return { draw(state) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = COLORS.ink; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const scale = Math.min(canvas.width / W, canvas.height / H);
    ctx.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    ctx.fillStyle = '#122a2b'; ctx.fillRect(0, 0, W, H);
    const focusX = 640 + (state.player.x - 640) * .15;
    const focusY = 360 + (state.player.y - 360) * .15;
    ctx.translate(W / 2, H / 2); ctx.scale(1.035, 1.035); ctx.translate(-focusX, -focusY);
    drawTrack(ctx);
    for (const car of state.opponents) drawCar(ctx, car, false);
    drawCar(ctx, state.player, true);
    ctx.restore();
    ctx.fillStyle = 'rgba(7,17,25,.66)'; ctx.fillRect(0, 0, W, 5); ctx.fillRect(0, H - 5, W, 5);
    drawHud(ctx, state);
  } };
}
