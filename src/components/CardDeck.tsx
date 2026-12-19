import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { TIMING, inputSince, onInput, useReducedMotion } from '../lib/motion';
import { Link } from '../lib/router';
import { Icon, IconButton } from './ui';

const SLOT = ['translate(0,0) scale(1)', 'translate(0,18px) scale(.93)', 'translate(0,34px) scale(.86)', 'translate(0,46px) scale(.8)'];
// The card leaves and returns on the same side, along a straight path with only a slight tilt.
const OUT = 'translate(-112%,0) rotate(-6deg)';
const PEEK = 'translate(-12%,0) rotate(-1.5deg)';
const DRAG_START = 6; // px before a press becomes a drag
const DRAG_COMMIT = 72; // px after which releasing moves to the next or previous card

type DeckProps = {
  count: number;
  label: string;
  titleOf: (i: number) => string;
  renderCard: (i: number, isTop: boolean) => ReactNode;
  cardClass?: (i: number) => string;
  className?: string;
  /** ms between cards. The deck then loops by itself; it pauses on hover, focus, drag, when off screen, and with the pause button. */
  autoplay?: number;
};

// Card deck for moving through a set of content.
// "Next" slides the top card out to the left and to the back of the stack;
// "previous" brings the back card in from the left onto the top.
// The top card follows the finger or cursor while dragging (direct manipulation):
// release past the threshold to commit, otherwise it settles back.
export function ShuffleDeck({ count, label, titleOf, renderCard, cardClass, className = '', autoplay }: DeckProps) {
  const [playing, setPlaying] = useState(true);
  const hold = useRef(false);
  const deckEl = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(() => Array.from({ length: count }, (_, i) => i));
  const [fx, setFx] = useState<{ id: number; kind: 'out' | 'pre' | 'peek' } | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const dragged = useRef(false);
  const busy = useRef(false);
  const reduced = useReducedMotion();
  const pulse = useRef<HTMLDivElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);

  const shuffle = (dir: 1 | -1) => {
    if (busy.current) return;
    if (reduced) {
      setOrder((o) => (dir > 0 ? [...o.slice(1), o[0]] : [o[o.length - 1], ...o.slice(0, -1)]));
      return;
    }
    busy.current = true;
    if (dir > 0) {
      setFx({ id: order[0], kind: 'out' });
      window.setTimeout(() => {
        setOrder((o) => [...o.slice(1), o[0]]);
        setFx(null);
        busy.current = false;
      }, TIMING.cardOut);
    } else {
      const id = order[order.length - 1];
      setFx({ id, kind: 'pre' });
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
          setFx(null);
          window.setTimeout(() => (busy.current = false), TIMING.base);
        }),
      );
    }
  };

  // Autoplay loop
  const go = useRef(shuffle);
  go.current = shuffle;
  useEffect(() => {
    if (!autoplay || reduced || !playing) return;
    const id = window.setInterval(() => {
      const r = deckEl.current?.getBoundingClientRect();
      if (hold.current || document.hidden || !r || r.bottom < 80 || r.top > innerHeight - 80) return;
      go.current(1);
    }, autoplay);
    return () => clearInterval(id);
  }, [autoplay, reduced, playing]);

  // The deck leans toward the cursor and carries a highlight where the cursor is.
  useEffect(() => {
    const el = deckEl.current;
    if (!el || reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--rx', (x - 0.5).toFixed(3)); el.style.setProperty('--ry', (y - 0.5).toFixed(3));
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    };
    const leave = () => { el.style.setProperty('--rx', '0'); el.style.setProperty('--ry', '0'); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [reduced]);

  // Attract demo: once, when there has been no input since the deck appeared.
  useEffect(() => {
    if (reduced || autoplay) return;
    const mountedAt = performance.now();
    let back = 0, peeking = false;
    const cancel = () => {
      clearTimeout(start); clearTimeout(back);
      if (!peeking) return;
      peeking = false;
      setFx(null);
      busy.current = false;
    };
    const start = window.setTimeout(() => {
      const b = nextBtn.current?.getBoundingClientRect(), p = pulse.current;
      if (inputSince(mountedAt) || busy.current || !b || b.bottom < 0 || b.top > innerHeight) return;
      busy.current = true; peeking = true;
      setFx({ id: order[0], kind: 'peek' });
      if (p) {
        p.style.setProperty('--x', b.left + b.width / 2 + 'px'); p.style.setProperty('--y', b.top + b.height / 2 + 'px');
        p.classList.remove('is-go'); void p.offsetWidth; p.classList.add('is-go');
      }
      back = window.setTimeout(cancel, TIMING.nudge);
    }, TIMING.demoDelay + 400);
    const off = onInput(cancel);
    return () => { off(); clearTimeout(start); clearTimeout(back); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const sx = useRef<number | null>(null);
  const top = order[0];

  return (
    <div className={`deck-wrap ${className}`} onPointerEnter={() => (hold.current = true)} onPointerLeave={() => (hold.current = false)} onFocus={() => (hold.current = true)} onBlur={() => (hold.current = false)}>
      <div
        ref={deckEl}
        className={drag !== null ? 'deck is-dragging' : 'deck'}
        role="group"
        aria-roledescription="카드 묶음"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') shuffle(1);
          else if (e.key === 'ArrowLeft') shuffle(-1);
        }}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          sx.current = e.clientX;
          dragged.current = false;
        }}
        onPointerMove={(e) => {
          if (sx.current === null || busy.current) return;
          const dx = e.clientX - sx.current;
          if (!dragged.current && Math.abs(dx) < DRAG_START) return;
          dragged.current = true;
          setDrag(dx);
        }}
        onPointerUp={(e) => {
          if (sx.current === null) return;
          const dx = e.clientX - sx.current;
          sx.current = null;
          setDrag(null);
          if (dragged.current && Math.abs(dx) > DRAG_COMMIT) shuffle(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => { sx.current = null; setDrag(null); }}
        onPointerLeave={() => { if (sx.current !== null) { sx.current = null; setDrag(null); } }}
        onClickCapture={(e) => {
          // a drag must not also activate the link under the pointer
          if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; }
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        {Array.from({ length: count }, (_, ci) => {
          const pos = order.indexOf(ci);
          const style: CSSProperties = { transform: SLOT[Math.min(pos, SLOT.length - 1)], opacity: pos > 2 ? 0 : 1, zIndex: count - pos };
          const isTop = pos === 0;
          if (isTop && drag !== null) {
            // follows the pointer 1:1, with resistance when pulled to the right (there is no card to reveal there)
            const x = drag < 0 ? drag : drag * 0.35;
            style.transform = `translate(${x}px,0) rotate(${x / 40}deg)`;
            style.transition = 'none';
          }
          if (fx?.id === ci) {
            if (fx.kind === 'out') { style.transform = OUT; style.opacity = 0; style.transition = `transform ${TIMING.cardOut}ms cubic-bezier(0.4,0,1,1), opacity ${TIMING.cardOut}ms linear`; }
            if (fx.kind === 'peek') style.transform = PEEK;
            if (fx.kind === 'pre') { style.transform = OUT; style.transition = 'none'; style.opacity = 0; style.zIndex = count + 1; }
          }
          return (
            <article key={ci} className={`card ${cardClass ? cardClass(ci) : 't' + (ci % 3)}`} style={style} aria-hidden={!isTop}>
              {renderCard(ci, isTop)}
            </article>
          );
        })}
      </div>
      <p className="deck-live" aria-live="polite">
        {top + 1} / {count}
        <span className="sr-only"> · {titleOf(top)}</span>
      </p>
      <div className="deck-foot">
        <IconButton icon="arrowLeft" label="이전 카드" onClick={() => shuffle(-1)} />
        <ul className="dots" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <li key={i} className={i === top ? 'is-on' : ''} />
          ))}
        </ul>
        <IconButton ref={nextBtn} icon="arrowRight" label="다음 카드" onClick={() => shuffle(1)} />
      </div>
      {autoplay && !reduced && (
        <button type="button" className="deck-auto" aria-pressed={!playing} onClick={() => setPlaying(!playing)}>
          {playing ? '자동 넘김 멈추기' : '자동 넘김 켜기'}
        </button>
      )}
      <div className="gf-pulse" ref={pulse} aria-hidden="true" />
    </div>
  );
}

// Table-of-contents deck: every card links to a page.
export type DeckItem = { kind: string; title: string; sub: string; to: string; image?: string; gray?: boolean };
export function CardDeck({ items, label, autoplay, className }: { items: DeckItem[]; label: string; autoplay?: number; className?: string }) {
  return (
    <ShuffleDeck
      count={items.length}
      label={label}
      autoplay={autoplay}
      className={className}
      titleOf={(i) => items[i].title}
      cardClass={() => 'aurora'}
      renderCard={(i, isTop) => {
        const it = items[i];
        return (
          <>
            {it.image && (
              <div className="card-art" aria-hidden="true">
                <img className={it.gray ? 'is-gray' : undefined} src={it.image} alt="" draggable={false} />
              </div>
            )}
            <div className="card-top">
              <div className="card-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="card-kind">{it.kind}</div>
            </div>
            <div>
              <h3>{it.title}</h3>
              <p>{it.sub}</p>
            </div>
            <Link to={it.to} className="card-go" draggable={false} tabIndex={isTop ? 0 : -1} aria-label={`${it.title} 보러 가기`}>
              <Icon name="arrowRight" />
            </Link>
          </>
        );
      }}
    />
  );
}
