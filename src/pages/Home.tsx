import { useEffect } from 'react';
import profileImg from '../assets/profile.webp';
import gameUi from '../assets/story/07-moa-game-ui.webp';
import lightDark from '../assets/story/08-moa-light-dark.webp';
import peekSystem from '../assets/peek-system.webp';
import peekAbout from '../assets/peek-about.webp';
import peekWork from '../assets/peek-work.webp';
import character from '../assets/story/06-character.webp';
import darkGrowth from '../assets/thumb-dark-growth.webp';
import darkCreative from '../assets/thumb-dark-creative.webp';
import darkCrm from '../assets/thumb-dark-crm.webp';
import { CardDeck, type DeckItem } from '../components/CardDeck';
import { Button, Icon, SectionHeader } from '../components/ui';
import { contents, profile, publishedProjects } from '../data';
import { useReveal } from '../lib/motion';
import { installSectionKeys } from '../lib/sectionKeys';
import { Link } from '../lib/router';
import { SECTION_IDS, type SectionId } from '../lib/sections';
import { About } from './About';
import { Contact } from './Contact';
import { System } from './System';
import { Work } from './Work';

// Pictures for the contents cards: only images that are already part of this site.
const categoryImage = { growth: darkGrowth, creative: darkCreative, crm: darkCrm };
const deckItems: DeckItem[] = [
  { kind: 'About', title: '소개', sub: contents[0].desc, to: 'about', image: profileImg, gray: true },
  { kind: 'Projects', title: '프로젝트', sub: contents[1].desc, to: 'work', image: gameUi },
  ...publishedProjects.map((p) => ({ kind: '사례', title: p.title, sub: p.summary, to: 'work/' + p.id, image: categoryImage[p.category] })),
  { kind: 'System', title: '디자인 시스템', sub: contents[2].desc, to: 'system', image: lightDark },
  { kind: 'Contact', title: '연락처', sub: contents[3].desc, to: 'contact', image: character },
];

const sections: Record<SectionId, () => JSX.Element> = { about: About, work: Work, system: System, contact: Contact };

// The whole portfolio on one page: hero, contents, then every section in order.
// The nav scrolls here; only a project's case study opens as its own page.
const peek: Record<string, string> = { about: peekAbout, work: peekWork, system: peekSystem, contact: character };

export function Home({ onSection }: { onSection: (id: SectionId | '') => void }) {
  const ref = useReveal<HTMLDivElement>();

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
            <ul className="hero-contact" aria-label="연락처">
              <li><a href={`mailto:${profile.email}`}><Icon name="mail" size={18} />{profile.email}</a></li>
              <li><a href={`tel:${profile.phone.replace(/-/g, '')}`}><Icon name="phone" size={18} />{profile.phone}</a></li>
            </ul>
            <div className="row wrap">
              <Button className="glow" href="#/work" icon="arrowDown">프로젝트 보기</Button>
              <Button variant="text" href="#/about">소개 보기</Button>
            </div>
          </div>
          <div className="hero-stage">
            <CardDeck items={deckItems} label="목차 카드" autoplay={3200} className="deck-hero" />
          </div>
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
                      <li><a href={`tel:${profile.phone.replace(/-/g, '')}`}><Icon name="phone" size={18} />{profile.phone}</a></li>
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
