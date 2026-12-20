import { useEffect, useRef, useState } from 'react';
import { about } from '../data';
import portrait from '../assets/story/01-portrait.webp';
import daeum from '../assets/story/02-daeum-app.webp';
import farmMain from '../assets/cases/moa-ad-live-30g.webp';
import farmLeaf from '../assets/cases/moa-invite-attendance.webp';
import santa from '../assets/story/05-santa.webp';
import character from '../assets/story/06-character.webp';
import gameUi from '../assets/story/07-moa-game-ui.webp';
import lightDark from '../assets/story/08-moa-light-dark.webp';
import ai from '../assets/thumb-dark-creative.webp';
import pixoLogo from '../assets/story/09-pixo.webp';
import pixoMagicalPortrait from '../assets/career/pixo-drive-magical-portrait.webp';
import worxAds from '../assets/career/worx-ads.webp';
import { Icon } from './ui';

// The person's own work, one or more images per chapter.
const SHOT: Record<string, { src: string; alt: string }> = {
  portrait: { src: portrait, alt: '붉은 배경에 거친 붓질로 그린 인물 디지털 페인팅' },
  daeum: { src: daeum, alt: '함께 장보기 앱 다믐의 화면 여섯 개를 모은 팀 프로젝트 소개 이미지' },
  santa: { src: santa, alt: '어묵 꼬치를 든 산타를 도형으로 그린 벡터 일러스트' },
  character: { src: character, alt: '이어폰을 끼고 스트레칭하는 인물을 도형으로 그린 벡터 일러스트' },
  lightDark: { src: lightDark, alt: '모아농장 친구 농장 화면의 낮 버전과 밤 버전' },
  gameUi: { src: gameUi, alt: '모아농장 농장 화면 네 가지와 아이콘, 버튼 등 게임 UI' },
  farmMain: { src: farmMain, alt: '모아농장 쇼핑라이브 LIVE 방송 보고 물 30g 획득 화면' },
  farmLeaf: { src: farmLeaf, alt: '모아농장 친구초대 둘이함께선물 출석 보상 표 화면' },
  ai: { src: ai, alt: '이 포트폴리오의 썸네일로 쓴, AI로 만든 유리 카드 3D 이미지' },
  pixo: { src: pixoLogo, alt: '픽소 로고' },
  pixoPortrait: { src: pixoMagicalPortrait, alt: 'AI 포트레이트 홈 화면과 생성 결과' },
  worx: { src: worxAds, alt: '교육장에서 진행된 광고 운영 발표 세션' },
};

const NAV = 64;
const LEAD = 1.1; // steps of scrolling spent opening the card before the first chapter

// "보는 눈이 먼저 자랐습니다": the chronicle is a card that grows as the section scrolls up the screen.
// 1) The section first shows a rolling banner of the six chapters, with the first chapter as a larger card in the middle.
// 2) Once the banner is fully on screen, that card grows with the section's position until it fills the stage (no pause, no extra scrolling);
//    the heading and banner fade away first, and the chapter content is scaled with the card. It is dark, so the page turning dark at the end (index.html) hardly shows.
// 3) Once it is pinned, each stretch of scrolling brings the next chapter and moves the long bar along.
// With no action for a few seconds the chapters also move on by themselves; any action pauses that, and a button turns it off.
// Once it has fully grown it stays open (scrolling up or down only moves between chapters); the close button returns to the banner.
// Before it has fully grown, scrolling back up runs it in reverse. There is no video, so no playback controls or time readouts.
const ease = (t: number) => t * t * (3 - 2 * t);

function EyeStoryDesktop() {
  const { title, sub, chapters } = about.eye;
  const n = chapters.length;
  const wrap = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const roll = useRef<HTMLDivElement>(null);
  // once the card has grown to full size it stays that way, also when scrolling back up, until "처음 배너로" is pressed
  const opened = useRef(false);
  const closing = useRef(false); // while scrolling back up to the banner, do not remember it as open again
  const [rolling, setRolling] = useState(true);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false); // stop the per-chapter auto-advance without skipping away, for a long chapter
  const lastAct = useRef(0);
  const reduced = useRef(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [card, setCard] = useState(false);
  const [idx, setIdx] = useState(0);
  const [frac, setFrac] = useState(0);
  const [fi, setFi] = useState(0); // the banner frame the card grows out of

  const step = () => Math.max(260, Math.round(innerHeight * 0.55));
  const top = () => wrap.current!.getBoundingClientRect().top + scrollY - NAV;
  const smooth = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = wrap.current;
      const st = stage.current;
      if (!el || !st) return;
      const y = scrollY - top();
      // the card grows while the section travels from the bottom of the screen to the top (no waiting stretch)
      // growth starts once the heading and the banner are fully on screen, and ends when the section reaches the top
      let g = Math.min(1, Math.max(0, (y - step() * 0.45) / (step() * 0.65)));
      if (y < -20) opened.current = false;
      if (closing.current && g < 0.98) closing.current = false;
      if (!closing.current && g >= 0.999) opened.current = true;
      if (opened.current) g = 1;
      const ge = ease(g);
      // the card appears from the banner frame that is in the middle of the stage when it starts to grow
      if (ge > 0.0005) {
        if (!st.hasAttribute('data-open')) {
          st.setAttribute('data-open', '');
          const rl = roll.current;
          if (rl) {
            const frs = rl.querySelectorAll('.eye-frame');
            const sr = st.getBoundingClientRect();
            const cx = sr.left + sr.width / 2;
            let bi = 0;
            let bd = 1e9;
            let bo = 0;
            frs.forEach((fr, ix) => {
              const rc = fr.getBoundingClientRect();
              const dx = rc.left + rc.width / 2 - cx;
              if (Math.abs(dx) < bd) { bd = Math.abs(dx); bi = ix; bo = dx; }
            });
            st.style.setProperty('--ox', bo.toFixed(1) + 'px');
            setFi(bi % n);
          }
        }
      } else if (st.hasAttribute('data-open')) st.removeAttribute('data-open');
      st.style.setProperty('--g', ge.toFixed(4));
      el.style.setProperty('--g', ge.toFixed(4));
      // the content inside the card is scaled with the card (not cropped), so it always shows whole
      const W = st.clientWidth;
      const Hh = st.clientHeight;
      const fw = Math.min(innerWidth * 0.72, 360);
      const cw = fw + (W - fw) * ge;
      const ch = (fw * 9) / 16 + (Hh - (fw * 9) / 16) * ge;
      st.style.setProperty('--s', Math.max(cw / W, ch / Hh).toFixed(4));
      el.style.setProperty('--step', step() + 'px');
      const p = Math.min(n - 1 + 0.999, Math.max(0, y / step() - LEAD));
      setCard(g > 0.7);
      setIdx(Math.min(n - 1, Math.floor(p + 0.0001)));
      setFrac(p - Math.floor(p));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [n]);

  // with no action at all, the chapters move on by themselves (like a video playing); any action pauses it for a moment
  useEffect(() => {
    const act = () => { lastAct.current = performance.now(); };
    const names = ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'] as const;
    names.forEach((e) => addEventListener(e, act, { passive: true }));
    return () => names.forEach((e) => removeEventListener(e, act));
  }, []);

  useEffect(() => {
    if (!auto || reduced.current || paused) return;
    const IDLE = 1500; // ms without any action before it starts moving
    const PER = 6000; // ms for each chapter
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let expect = -1;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(64, now - last);
      last = now;
      const el = wrap.current;
      if (!el) return;
      // a scroll we did not make ourselves counts as an action
      if (expect >= 0 && Math.abs(scrollY - expect) > 14) lastAct.current = now;
      expect = -1;
      const y = scrollY - top();
      const pinned = opened.current && y >= -8 && y < (n - 1 + LEAD) * step() - 0.5;
      if (!pinned || now - lastAct.current < IDLE) { acc = 0; return; }
      acc += (dt * step()) / PER;
      const whole = Math.floor(acc);
      if (whole >= 1) {
        acc -= whole;
        scrollTo({ top: scrollY + Math.min(whole, (n - 1 + LEAD) * step() - y), behavior: 'instant' });
        expect = scrollY;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto, paused, n]);

  // only the visible layer can be reached with the keyboard
  useEffect(() => {
    if (inner.current) (inner.current as HTMLElement & { inert: boolean }).inert = !card;
    if (roll.current) (roll.current as HTMLElement & { inert: boolean }).inert = card;
  }, [card]);

  const go = (i: number) => { lastAct.current = performance.now(); scrollTo({ top: top() + (i + LEAD) * step() + 2, behavior: smooth() ? 'smooth' : 'auto' }); };
  const back = () => {
    opened.current = false;
    closing.current = true;
    scrollTo({ top: Math.max(0, top() - Math.round((innerHeight - NAV) * 0.75)), behavior: smooth() ? 'smooth' : 'auto' });
  };
  // Skip past every remaining chapter at once: stop any auto-advance, unpin the card,
  // and scroll straight to just after this section so the next section follows immediately.
  const skip = () => {
    lastAct.current = performance.now();
    setAuto(false);
    opened.current = false;
    closing.current = true;
    const el = wrap.current;
    if (!el) return;
    scrollTo({ top: top() + el.offsetHeight + 4, behavior: smooth() ? 'smooth' : 'auto' });
  };

  const frames = (dup: boolean) =>
    chapters.map((c, i) => (
      <li key={(dup ? 'd' : '') + c.when} aria-hidden={dup || undefined}>
        <button type="button" className="eye-frame" tabIndex={dup ? -1 : 0} onClick={() => go(i)}>
          <img className="eye-frame-img" src={SHOT[c.shots[0]].src} alt="" loading="lazy" draggable={false} />
          <span className="eye-frame-num">{String(i + 1).padStart(2, '0')}</span>
          <span className="eye-frame-when">{c.when}</span>
          <span className="eye-frame-head">{c.head}</span>
          <span className="eye-frame-go" aria-hidden="true"><Icon name="play" size={18} /></span>
        </button>
      </li>
    ));

  return (
    <section className="eye" ref={wrap} style={{ ['--n' as string]: n }} aria-label={title}>
      {chapters.map((c, i) => <span key={c.when} className="eye-stop" data-stop style={{ top: `calc(var(--step, 55vh) * ${i + LEAD})` }} />)}
      <div className="eye-pin">
        <div className="eye-stage" ref={stage}>
          <header className="eye-intro">
            <h2 className="eye-heading">{title}</h2>
            <p className="eye-sub">{sub}</p>
            <div className="row wrap">
              <button type="button" className="eye-start" onClick={() => go(0)}>
                <Icon name="play" size={18} /> 처음부터 보기
              </button>
              <button type="button" className="eye-toggle" aria-pressed={!rolling} onClick={() => setRolling(!rolling)}>
                {rolling ? '흐름 멈추기' : '흐름 켜기'}
              </button>
            </div>
          </header>
          <div className={rolling ? 'eye-roll' : 'eye-roll is-paused'} ref={roll}>
            <ul className="eye-track">
              {frames(false)}
              {frames(true)}
            </ul>
          </div>
          <div className="eye-card">
            <button type="button" className="eye-face" tabIndex={card ? -1 : 0} aria-hidden={card || undefined} aria-label={`${chapters[fi].head} 보기`} onClick={() => go(0)}>
              <img className="eye-frame-img" src={SHOT[chapters[fi].shots[0]].src} alt="" draggable={false} />
              <span className="eye-frame-num">{String(fi + 1).padStart(2, '0')}</span>
              <span className="eye-frame-when">{chapters[fi].when}</span>
              <span className="eye-frame-head">{chapters[fi].head}</span>
              <span className="eye-frame-go" aria-hidden="true"><Icon name="play" size={18} /></span>
            </button>
            <div className="eye-inner" ref={inner} style={{ ['--i' as string]: idx }}>
              <div className="eye-aurora" aria-hidden="true" />
              <button type="button" className="eye-close" onClick={back} aria-label="처음 배너로 돌아가기">
                <Icon name="close" size={20} />
              </button>
              <header className="eye-head">
                <p className="eye-title">{title}</p>
              </header>
              <ol className="eye-chapters">
                {chapters.map((c, i) => (
                  <li key={c.when} className={i === idx ? 'is-on' : i < idx ? 'is-past' : ''}>
                    <div className="eye-text">
                      <p className="eye-when">
                        <span>{String(i + 1).padStart(2, '0')}</span> {c.when}
                      </p>
                      <h3 className="eye-chapter">{c.head}</h3>
                      <p className="eye-lead">{c.lead}</p>
                      <p className="eye-body">{c.body}</p>
                    </div>
                    <div className={'eye-media n' + c.shots.length}>
                      {c.shots.map((s) => (
                        <img key={s} src={SHOT[s].src} alt={SHOT[s].alt} loading="lazy" draggable={false} />
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
              <div className="eye-foot">
                <button type="button" className="eye-step" aria-label="이전 장" disabled={idx === 0} onClick={() => go(idx - 1)}><Icon name="arrowLeft" size={18} /></button>
                <ul className="eye-bars">
                  {chapters.map((c, i) => (
                    <li key={c.when}>
                      <button type="button" className={i === idx ? 'is-on' : ''} aria-label={`${i + 1}번째: ${c.when}`} aria-current={i === idx ? 'step' : undefined} onClick={() => go(i)}>
                        <i style={{ transform: `scaleX(${i < idx ? 1 : i === idx ? Math.max(0.12, frac) : 0})` }} />
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" className="eye-step" aria-label="다음 장" disabled={idx === n - 1} onClick={() => go(idx + 1)}><Icon name="arrowRight" size={18} /></button>
                {!reduced.current && auto && (
                  <button type="button" className="eye-pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
                    {paused ? '이어보기' : '잠시 멈춤'}
                  </button>
                )}
                {!reduced.current && (
                  <button type="button" className="eye-auto" aria-pressed={!auto} onClick={() => (auto ? skip() : setAuto(true))}>
                    {auto ? '스킵' : '자동 넘김 켜기'}
                  </button>
                )}
                <p className="eye-count" aria-hidden="true">{String(idx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// On a phone the section is a plain swipe row: no scroll-driven growth, no automatic scrolling, nothing pinned.
function useIsPhone() {
  const q = '(max-width: 767px)';
  const [phone, setPhone] = useState(() => typeof matchMedia === 'function' && matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q);
    const on = () => setPhone(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return phone;
}

function EyeStoryPhone() {
  const { title, sub, chapters } = about.eye;
  return (
    <section className="eyem" aria-label={title}>
      <header className="eyem-head">
        <h2 className="eyem-title">{title}</h2>
        <p className="eyem-sub">{sub}</p>
      </header>
      <ol className="eyem-pages">
        {chapters.map((c, i) => (
          <li key={c.when} className="eyem-page">
            <p className="eyem-when"><span>{String(i + 1).padStart(2, '0')}</span> {c.when}</p>
            <div className={'eyem-media n' + Math.min(c.shots.length, 3)}>
              {c.shots.slice(0, 3).map((k) => (
                <img key={k} className="crop-reveal" src={SHOT[k].src} alt={SHOT[k].alt} loading="lazy" draggable={false} />
              ))}
            </div>
            <h3 className="eyem-chapter">{c.head}</h3>
            <p className="eyem-lead">{c.lead}</p>
            <p className="eyem-body">{c.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function EyeStory() {
  const phone = useIsPhone();
  return phone ? <EyeStoryPhone /> : <EyeStoryDesktop />;
}
