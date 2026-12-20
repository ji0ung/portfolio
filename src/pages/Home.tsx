import { useEffect, useRef, useState } from 'react';
import peekSystem from '../assets/peek-system.webp';
import peekAbout from '../assets/peek-about.webp';
import peekWork from '../assets/peek-work.webp';
import character from '../assets/story/06-character.webp';
import { CardDeck, type DeckItem } from '../components/CardDeck';
import { Button, Icon, PhoneReveal, SectionHeader } from '../components/ui';
import { projectThumb } from '../components/ProjectCard';
import { contents, profile, publishedProjects } from '../data';
import { useCoarsePointer, useReveal } from '../lib/motion';
import { installSectionKeys } from '../lib/sectionKeys';
import { Link } from '../lib/router';
import { SECTION_IDS, type SectionId } from '../lib/sections';
import { About } from './About';
import { Contact } from './Contact';
import { System } from './System';
import { Work } from './Work';

// Pictures for the contents cards: each project's own curated thumbnail (see ProjectCard.projectThumb),
// so cards show the actual work instead of all projects in the same category sharing one flat illustration.
// The hero deck shows the project work itself, not the site's other sections (소개/디자인 시스템/연락처) —
// those already have their own nav links, so they don't need a second place in this card deck.
const deckItems: DeckItem[] = [
  ...publishedProjects.map((p) => ({ kind: '사례', title: p.title, sub: p.summary, to: 'work/' + p.id, image: projectThumb(p, true) })),
];

const sections: Record<SectionId, () => JSX.Element> = { about: About, work: Work, system: System, contact: Contact };

// The whole portfolio on one page: hero, contents, then every section in order.
// The nav scrolls here; only a project's case study opens as its own page.
const peek: Record<string, string> = { about: peekAbout, work: peekWork, system: peekSystem, contact: character };

// A quiet nudge toward installSectionKeys' arrow-key navigation: shows once per visit after a few
// idle seconds on the first screen, then fades out again on its own or at the first key/scroll/touch.
function KeyHint() {
  const [show, setShow] = useState(false);
  const shownOnce = useRef(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (sessionStorage.getItem('keyHintSeen')) return undefined;
    const IDLE = 4000;
    let idleTimer = 0;
    let hideTimer = 0;
    const arm = () => {
      clearTimeout(idleTimer);
      if (shownOnce.current) return;
      idleTimer = window.setTimeout(() => {
        shownOnce.current = true;
        sessionStorage.setItem('keyHintSeen', '1');
        setShow(true);
        hideTimer = window.setTimeout(() => setShow(false), 2600);
      }, IDLE);
    };
    const onAct = () => {
      clearTimeout(hideTimer);
      setShow(false);
      arm();
    };
    const names = ['keydown', 'wheel', 'touchstart', 'pointerdown'] as const;
    names.forEach((e) => addEventListener(e, onAct, { passive: true }));
    arm();
    return () => {
      clearTimeout(idleTimer);
      clearTimeout(hideTimer);
      names.forEach((e) => removeEventListener(e, onAct));
    };
  }, []);

  return (
    <div className={'hero-hint' + (show ? ' is-on' : '')} aria-hidden="true">
      <span className="hero-hint-keys">
        <Icon name="arrowLeft" size={14} />
        <Icon name="arrowDown" size={14} />
        <Icon name="arrowRight" size={14} />
      </span>
      방향키로 화면을 둘러보세요
    </div>
  );
}

export function Home({ onSection }: { onSection: (id: SectionId | '') => void }) {
  const ref = useReveal<HTMLDivElement>();
  const touch = useCoarsePointer();

  // tell the nav which section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) onSection((en.target as HTMLElement).dataset.section as SectionId | '');
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    document.querySelectorAll('[data-section]').forEach((el) => io.observe(el));
    return () => { io.disconnect(); onSection(''); };
  }, [onSection]);

  useEffect(() => (ref.current ? installSectionKeys(ref.current) : undefined), [ref]);

  return (
    <div ref={ref}>
      <div data-section="">
        <section className="hero" data-theme="dark">
          <div className="hero-aurora" aria-hidden="true" />
          <div className="hero-copy">
            <p className="hero-year">{profile.year}년 포트폴리오</p>
            <h1 className="display">{profile.headline}</h1>
            <p className="hero-by">{profile.name} · {profile.role}</p>
            <p className="hero-sub">Product Design · PM/PO · Growth</p>
            <ul className="hero-contact" aria-label="연락처">
              <li><a href={`mailto:${profile.email}`}><Icon name="mail" size={18} />{profile.email}</a></li>
              <li><PhoneReveal phone={profile.phone} /></li>
            </ul>
            <div className="row wrap">
              <Button className="glow" href="#/work" icon="arrowDown">프로젝트 보기</Button>
              <Button variant="text" href="#/about">소개 보기</Button>
            </div>
          </div>
          <div className="hero-stage">
            <CardDeck items={deckItems} label="목차 카드" autoplay={touch ? undefined : 3200} className="deck-hero" />
          </div>
          <KeyHint />
        </section>

        <section className="section" aria-labelledby="contents-title">
          <SectionHeader title="목차" id="contents-title" detail={contents.length} />
          <div className="contents-wrap">
          <ol className="contents">
              {contents.map((c, i) => (
                <li className="reveal" style={{ transitionDelay: i * 60 + 'ms' }} key={c.to}>
                  <Link to={c.to} className="contents-row">
                    <span className="contents-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="contents-title">{c.title}</span>
                    <span className="contents-desc">{c.desc}</span>
                    <span className="contents-arrow" aria-hidden="true"><Icon name="arrowDown" size={28} /></span>
                  </Link>
                  {c.to === 'contact' ? (
                    <ul className="contents-contact" aria-label="연락처">
                      <li><a href={`mailto:${profile.email}`}><Icon name="mail" size={18} />{profile.email}</a></li>
                      <li><PhoneReveal phone={profile.phone} /></li>
                    </ul>
                  ) : (
                    <div className={'contents-peek' + (c.to === 'system' ? ' contents-peek-system' : '')} aria-hidden="true"><div><img src={peek[c.to]} alt="" loading="lazy" decoding="async" /></div></div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {SECTION_IDS.map((id) => {
        const Section = sections[id];
        return (
          <div key={id} id={'s-' + id} data-section={id} tabIndex={-1} className="home-section">
            <Section />
          </div>
        );
      })}
    </div>
  );
}
