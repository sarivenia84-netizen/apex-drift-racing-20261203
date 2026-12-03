import { W, H, COLORS, formatTime } from './config.js';

function label(ctx, value, x, y, size, color = '#e9f5f5', align = 'left', weight = 700) {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px system-ui`; ctx.textAlign = align; ctx.fillText(value, x, y);
}
export function drawHud(ctx, state) {
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = COLORS.panel; ctx.fillRect(22, 18, 255, 96); ctx.fillRect(W - 263, 18, 241, 96);
  ctx.fillRect(22, H - 118, 316, 94); ctx.fillRect(W - 263, H - 118, 241, 94);
  ctx.fillStyle = COLORS.cyan; ctx.fillRect(22, 18, 4, 96); ctx.fillRect(W - 263, 18, 4, 96);
  label(ctx, 'APEX', 43, 55, 30, '#f4f7e7', 'left', 900);
  label(ctx, 'DRIFT', 139, 55, 30, COLORS.cyan, 'left', 900);
  label(ctx, 'NEON CIRCUIT    /    01', 43, 79, 11, '#a2b7bd', 'left', 700);
  label(ctx, 'ARROWS / WASD TO DRIVE  •  R RESTART', 43, 98, 10, '#8ca0a6');
  label(ctx, `LAP ${state.lap}/3`, W - 242, 58, 32, '#fff9e9', 'left', 900);
  label(ctx, `P${state.position}/5`, W - 43, 91, 24, COLORS.yellow, 'right', 900);
  label(ctx, 'CURRENT LAP', 42, H - 90, 11, '#9aafb5');
  label(ctx, formatTime(state.lapTime), 42, H - 50, 30, '#ecf5ee', 'left', 900);
  label(ctx, `BEST  ${Number.isFinite(state.best) ? formatTime(state.best) : '--:--.--'}`, 196, H - 51, 13, COLORS.cyan);
  label(ctx, 'SPEED', W - 243, H - 88, 11, '#a5b8bd');
  label(ctx, String(Math.round(state.player.speed * .72)).padStart(3, '0'), W - 243, H - 46, 38, '#f5f7ef', 'left', 900);
  label(ctx, 'km/h', W - 55, H - 49, 14, COLORS.yellow, 'right');
  if (state.phase === 'countdown') {
    const n = Math.ceil(state.countdown);
    const title = n > 0 ? String(n) : 'GO!';
    ctx.fillStyle = 'rgba(4,12,20,.45)'; ctx.fillRect(0, H / 2 - 103, W, 172);
    label(ctx, title, W / 2, H / 2 + 27, 100, n > 0 ? '#fff8e8' : COLORS.cyan, 'center', 900);
    label(ctx, 'GET READY TO RACE', W / 2, H / 2 + 56, 15, COLORS.yellow, 'center', 800);
  }
  if (state.phase === 'finish') {
    ctx.fillStyle = 'rgba(4,12,20,.74)'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = COLORS.panel; ctx.fillRect(W / 2 - 310, H / 2 - 152, 620, 300);
    label(ctx, 'FINISH', W / 2, H / 2 - 59, 72, COLORS.cyan, 'center', 900);
    label(ctx, `P${state.position}/5  •  TOTAL  ${formatTime(state.finishTime)}`, W / 2, H / 2 + 5, 27, '#fff9e9', 'center');
    label(ctx, `BEST LAP  ${formatTime(state.best)}`, W / 2, H / 2 + 49, 19, COLORS.yellow, 'center');
    label(ctx, 'PRESS R TO RACE AGAIN', W / 2, H / 2 + 100, 15, '#b5c9c7', 'center');
  }
}
