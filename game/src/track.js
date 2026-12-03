import { W, H, COLORS } from './config.js';

export const ROAD = 112;
export const POINTS = Array.from({ length: 360 }, (_, i) => {
  const t = Math.PI / 2 + i * Math.PI * 2 / 360;
  return { x: 640 + 380 * Math.cos(t) + 26 * Math.cos(3 * t), y: 360 + 183 * Math.sin(t) - 34 * Math.sin(3 * t) };
});
export const at = (index) => POINTS[((Math.round(index) % 360) + 360) % 360];
export function tangent(index) { const a = at(index - 2), b = at(index + 2); return Math.atan2(b.y - a.y, b.x - a.x); }
export function nearest(x, y) {
  let best = Infinity, index = 0;
  for (let i = 0; i < POINTS.length; i += 1) {
    const p = POINTS[i], d = (p.x - x) ** 2 + (p.y - y) ** 2;
    if (d < best) { best = d; index = i; }
  }
  return { index, distance: Math.sqrt(best) };
}
function path(ctx) {
  ctx.beginPath();
  ctx.moveTo(POINTS[0].x, POINTS[0].y);
  for (let i = 1; i < POINTS.length; i += 1) ctx.lineTo(POINTS[i].x, POINTS[i].y);
  ctx.closePath();
}
function stroke(ctx, width, color, dash = []) {
  path(ctx); ctx.lineWidth = width; ctx.strokeStyle = color; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
}
export function drawTrack(ctx) {
  ctx.fillStyle = COLORS.grass; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = COLORS.grass2;
  for (let y = -60; y < 850; y += 58) for (let x = -40; x < 1400; x += 64) {
    const n = Math.sin(x * 13.37 + y * 2.41);
    ctx.fillRect(x + n * 12, y + n * 5, 3, 2);
  }
  stroke(ctx, ROAD + 38, '#10282a');
  stroke(ctx, ROAD + 24, COLORS.white);
  stroke(ctx, ROAD + 22, COLORS.red, [21, 21]);
  stroke(ctx, ROAD + 2, '#202a34');
  stroke(ctx, ROAD - 7, COLORS.asphalt);
  stroke(ctx, 2, '#717d83', [15, 24]);
  for (const side of [-1, 1]) {
    ctx.beginPath();
    for (let i = 0; i <= 360; i += 1) {
      const p = at(i), a = tangent(i) + Math.PI / 2;
      const x = p.x + Math.cos(a) * side * (ROAD / 2 - 12), y = p.y + Math.sin(a) * side * (ROAD / 2 - 12);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(220,237,228,.16)'; ctx.lineWidth = 2; ctx.stroke();
  }
  const p = at(0), a = tangent(0);
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(a);
  for (let row = 0; row < 12; row += 1) for (let col = 0; col < 2; col += 1) {
    ctx.fillStyle = (row + col) % 2 ? '#0e1720' : '#fff8e5';
    ctx.fillRect(-8 + col * 8, -ROAD / 2 + row * ROAD / 12, 8, ROAD / 12 + .5);
  }
  ctx.restore();
  ctx.fillStyle = '#12282b'; ctx.beginPath(); ctx.ellipse(640, 356, 190, 80, -.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c6251'; ctx.beginPath(); ctx.ellipse(640, 350, 163, 59, -.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cce5bb'; ctx.font = '900 22px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('APEX', 640, 350); ctx.fillStyle = COLORS.yellow; ctx.font = '700 12px system-ui'; ctx.fillText('DRIFT CIRCUIT  /  01', 640, 373);
  for (let i = 0; i < 16; i += 1) {
    const p = at(i * 22 + 9), a = tangent(i * 22 + 9) + Math.PI / 2;
    for (const s of [-1, 1]) {
      const x = p.x + Math.cos(a) * s * 92, y = p.y + Math.sin(a) * s * 92;
      ctx.fillStyle = '#0c2424'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
      ctx.fillStyle = '#317259'; ctx.beginPath(); ctx.arc(x - 2, y - 2, 6, 0, 7); ctx.fill();
    }
  }
}
