export const W = 1280;
export const H = 720;
export const TOTAL_LAPS = 3;
export const TRACK = { cx: 640, cy: 360, outerX: 500, outerY: 260, innerX: 260, innerY: 112 };
export const COLORS = { ink: '#08111b', grass: '#173e35', grass2: '#245c46', asphalt: '#303944', asphalt2: '#414c58', white: '#f4f1dc', red: '#e44d4d', cyan: '#43d7ef', yellow: '#ffd166', orange: '#ff8b3d', panel: 'rgba(6,13,22,.9)' };
export const START = { x: 640, y: 475, angle: -Math.PI / 2 };
export const WAYPOINTS = [
  { x: 640, y: 125 }, { x: 850, y: 150 }, { x: 1000, y: 270 }, { x: 930, y: 420 },
  { x: 790, y: 510 }, { x: 640, y: 570 }, { x: 500, y: 520 }, { x: 350, y: 560 },
  { x: 220, y: 430 }, { x: 260, y: 265 }, { x: 390, y: 170 }
];
export const STEP = 1 / 60;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const formatTime = (seconds) => { const m = Math.floor(seconds / 60); const s = seconds % 60; return `${String(m).padStart(2, '0')}:${s.toFixed(2).padStart(5, '0')}`; };
