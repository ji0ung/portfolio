// Scroll light: the page behaves as if a soft light hangs in the viewport.
// 1) A glow along the bottom edge wakes up while the page is moving and settles when it stops
//    (strength follows scroll speed, position follows how far down the page you are).
// 2) Cards pass through a fixed light: each card's highlight sits where the light would hit it.
// Off when the user asks for reduced motion.
const LIT = '.feature-card, .it-card, .contents-row';

export function installScrollLight() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const glow = document.createElement('div');
  glow.className = 'ambient';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);
  const root = document.documentElement;
  let lastY = scrollY, lastT = performance.now(), v = 0, raf = 0;

  const frame = () => {
    raf = 0;
    const now = performance.now(), y = scrollY;
    const speed = Math.abs(y - lastY) / Math.max(1, now - lastT); // px per ms
    lastY = y; lastT = now;
    v = Math.max(Math.min(1, speed / 2.5), v * 0.93);
    const max = Math.max(1, root.scrollHeight - innerHeight);
    root.style.setProperty('--sv', v.toFixed(3));
    root.style.setProperty('--sp', (y / max).toFixed(3));
    const lightY = innerHeight * 0.45;
    document.querySelectorAll<HTMLElement>(LIT).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      el.style.setProperty('--lp', (lightY - r.top).toFixed(0) + 'px');
    });
    if (v > 0.004) raf = requestAnimationFrame(frame);
    else root.style.setProperty('--sv', '0');
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  addEventListener('hashchange', () => setTimeout(kick, 200));
  setTimeout(kick, 300);
}
