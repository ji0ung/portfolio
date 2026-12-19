import { useEffect, useRef, useState } from 'react';
import { stages } from '../data';
import { TIMING, inputSince, onInput, useReducedMotion } from '../lib/motion';
import { Icon, IconButton } from './ui';

const FADE = [1, 0.28, 0.15, 0.07, 0.02];
const STEP = 900; // ms per stage during the attract demo

// The cover: the working loop as a list of stages. The active stage is bright, its icon
// slides in on the left and the rows after it fade out step by step. With no input it runs
// through every stage once and returns to the first; after that the visitor drives it.
export function StageList() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const pulse = useRef<HTMLDivElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const n = stages.length;
  const go = (i: number) => setActive(((i % n) + n) % n);

  useEffect(() => {
    if (reduced) return;
    const mountedAt = performance.now();
    let timer = 0, i = 0, running = false;
    const stop = () => { clearTimeout(timer); running = false; };
    const tick = () => {
      i += 1;
      if (i < n) { setActive(i); timer = window.setTimeout(tick, STEP); return; }
      // the loop is over: back to the first stage, then point at the control once
      setActive(0);
      running = false;
      const b = nextBtn.current?.getBoundingClientRect(), p = pulse.current;
      if (b && p && b.top < innerHeight && b.bottom > 0) {
        p.style.setProperty('--x', b.left + b.width / 2 + 'px'); p.style.setProperty('--y', b.top + b.height / 2 + 'px');
        p.classList.remove('is-go'); void p.offsetWidth; p.classList.add('is-go');
      }
    };
    timer = window.setTimeout(() => {
      if (inputSince(mountedAt)) return;
      running = true;
      timer = window.setTimeout(tick, STEP);
    }, TIMING.demoDelay);
    const off = onInput(() => { if (running || timer) stop(); });
    return () => { off(); stop(); };
  }, [reduced, n]);

  return (
    <div className="stages">
      <div
        className="stages-window"
        role="group"
        aria-roledescription="단계 목록"
        aria-label="일하는 순서"
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); go(active + 1); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); go(active - 1); }
        }}
      >
        <ol className="stages-list" style={{ transform: `translateY(calc(var(--row) * ${-active}))` }}>
          {stages.map((s, i) => {
            const d = i - active;
            const visible = d >= 0 && d < FADE.length;
            return (
              <li key={s.label} className={d === 0 ? 'stage is-active' : 'stage'} style={{ opacity: visible ? FADE[d] : 0 }}>
                <button type="button" className="stage-btn" tabIndex={visible ? 0 : -1} aria-current={d === 0 ? 'step' : undefined} onClick={() => go(i)}>
                  <span className="stage-icon" aria-hidden="true"><Icon name={s.icon} size={44} /></span>
                  <span className="stage-label">{s.label}</span>
                  <span className="stage-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="stages-foot">
        <p className="stages-desc" aria-live="polite">
          <b>{active + 1} / {n}</b> {stages[active].desc}
        </p>
        <div className="row">
          <IconButton icon="arrowUp" label="이전 단계" onClick={() => go(active - 1)} />
          <IconButton ref={nextBtn} icon="arrowDown" label="다음 단계" onClick={() => go(active + 1)} />
        </div>
      </div>
      <p className="hint">단계를 누르거나 화살표로 넘겨 보세요.</p>
      <div className="gf-pulse" ref={pulse} aria-hidden="true" />
    </div>
  );
}
