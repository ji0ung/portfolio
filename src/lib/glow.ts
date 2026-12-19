// Press glow: any element with class "glow" lights an iridescent rim from the point where it was pressed.
// The rim appears at once on press and lingers for a moment after release, then fades.
// Works for mouse, touch and keyboard (Enter / Space light it from the centre).
const LINGER = 420;

function light(el: HTMLElement, x?: number, y?: number) {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--gx', (x === undefined ? 50 : ((x - r.left) / r.width) * 100).toFixed(1) + '%');
  el.style.setProperty('--gy', (y === undefined ? 50 : ((y - r.top) / r.height) * 100).toFixed(1) + '%');
  el.classList.add('is-pressed');
}
function release(el: HTMLElement) {
  window.setTimeout(() => el.classList.remove('is-pressed'), LINGER);
}
export function flashGlow(el: HTMLElement | null, hold = 500) {
  if (!el) return;
  light(el);
  window.setTimeout(() => el.classList.remove('is-pressed'), hold);
}

export function installPressGlow() {
  let current: HTMLElement | null = null;
  addEventListener('pointerdown', (e) => {
    const el = (e.target as Element).closest?.('.glow') as HTMLElement | null;
    if (!el) return;
    current = el;
    light(el, e.clientX, e.clientY);
  });
  const up = () => { if (current) { release(current); current = null; } };
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = (document.activeElement as Element | null)?.closest?.('.glow') as HTMLElement | null;
    if (el) { light(el); release(el); }
  });
}
