import { useEffect, useRef, useState } from 'react';

// Interaction rules (see the System page, "모션" tab):
// - an attract demo plays once per element, only when there was no input
// - any real input cancels it; reduced motion disables it
export const TIMING = { pageOut: 150, cardOut: 260, base: 350, demoDelay: 800, nudge: 600 };

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

// True on a touch device (no hover, coarse pointer) — used to turn off autoplay
// where a moving carousel would fight a finger mid-read, in favor of manual swipe/buttons.
export function useCoarsePointer(): boolean {
  const q = '(hover: none) and (pointer: coarse)';
  const [coarse, setCoarse] = useState(() => typeof matchMedia === 'function' && matchMedia(q).matches);
  useEffect(() => {
    const mq = matchMedia(q);
    const on = () => setCoarse(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return coarse;
}

// Time of the last real user input, shared by every attract demo.
let lastInput = -1;
const listeners = new Set<() => void>();
if (typeof window !== 'undefined') {
  for (const type of ['pointerdown', 'keydown', 'wheel', 'touchstart', 'pointermove']) {
    addEventListener(
      type,
      (e) => {
        if (!e.isTrusted) return;
        lastInput = performance.now();
        listeners.forEach((fn) => fn());
      },
      { passive: true, capture: true },
    );
  }
}
export const inputSince = (t: number) => lastInput > t;
export function onInput(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

// Adds .is-in once when the element scrolls into view: content rises into place one time.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    el.querySelectorAll('.reveal, .crop-reveal').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}
