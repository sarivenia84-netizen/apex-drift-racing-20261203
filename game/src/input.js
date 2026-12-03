const bindings = {
  ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake',
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right'
};
export function createInput(canvas) {
  const held = new Set();
  let restart = false;
  window.addEventListener('keydown', event => {
    if (bindings[event.code]) { held.add(bindings[event.code]); event.preventDefault(); }
    if (event.code === 'KeyR' && !event.repeat) { restart = true; event.preventDefault(); }
  });
  window.addEventListener('keyup', event => { if (bindings[event.code]) held.delete(bindings[event.code]); });
  window.addEventListener('blur', () => held.clear());
  canvas.addEventListener('pointerdown', event => { if (event.clientX < innerWidth / 2) held.add('left'); else held.add('right'); held.add('gas'); });
  window.addEventListener('pointerup', () => { held.delete('left'); held.delete('right'); held.delete('gas'); });
  return {
    controls() { return { steer: Number(held.has('right')) - Number(held.has('left')), gas: Number(held.has('gas')), brake: Number(held.has('brake')) }; },
    takeRestart() { const value = restart; restart = false; return value; }
  };
}
