import profilePhoto from '../assets/profile.webp';
import { Mark } from '../components/Mark';
import { orgLogo } from '../logos';
import { EyeStory } from '../components/EyeStory';
import { ToolTiles } from '../components/ToolTiles';
import { projectThumb } from '../components/ProjectCard';
import { useEffect, useRef } from 'react';
import { Button, Icon } from '../components/ui';
import { about, companies, profile, publishedProjects } from '../data';
import { companyLogo } from '../logos';
import { Link } from '../lib/router';
import { useReveal } from '../lib/motion';

// The path timeline draws itself when it scrolls into view: the line runs, each dot pops, the text fades in,
// and the strip scrolls along slowly. Any action by the visitor stops the automatic scrolling.
const DRAW_STEP = 1100; // ms per milestone
function usePathDraw() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ul = ref.current;
    if (!ul || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    ul.classList.add('htl-anim');
    let timer = 0;
    let stopped = false;
    const stop = () => { stopped = true; clearTimeout(timer); };
    const items = Array.from(ul.children) as HTMLElement[];
    const follow = (i: number) => {
      if (stopped || i >= items.length) return;
      const target = items[i];
      const right = target.offsetLeft + target.offsetWidth - ul.clientWidth;
      if (right > ul.scrollLeft + 2) ul.scrollTo({ left: right, behavior: 'smooth' });
      timer = window.setTimeout(() => follow(i + 1), DRAW_STEP);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      ul.classList.add('is-draw');
      timer = window.setTimeout(() => follow(1), DRAW_STEP);
    }, { threshold: 0.5 });
    io.observe(ul);
    const names = ['pointerdown', 'wheel', 'touchstart', 'keydown'] as const;
    names.forEach((n) => ul.addEventListener(n, stop, { passive: true }));
    return () => { io.disconnect(); stop(); names.forEach((n) => ul.removeEventListener(n, stop)); ul.classList.remove('htl-anim', 'is-draw'); };
  }, []);
  return ref;
}

export function About() {
  const pathRef = usePathDraw();
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      <section className="section intro">
        <div className="intro-copy">
          <div className="row wrap">
            {about.draft && <span className="career-badge">정리 중</span>}
          </div>
          <h2 className="display measure-wide">{about.lead}</h2>
          <div className="stack measure">
            {about.paragraphs.map((p) => (
              <p className="body-lg" key={p}>
                {p}
              </p>
            ))}
          </div>
          <div className="htl-wrap">
            <button type="button" className="htl-nav htl-nav-prev" aria-label="이전 단계" onClick={() => pathRef.current?.scrollBy({ left: -200, behavior: 'smooth' })}>
              <Icon name="arrowLeft" size={16} />
            </button>
            <ol className="htl" aria-label="지나온 길" ref={pathRef}>
              {about.path.map((p, k) => {
                const logo = p.org ? orgLogo(p.org) : undefined;
                return (
                  <li key={p.name} style={{ ['--k' as string]: k }}>
                    <span className="htl-years">{p.years}</span>
                    <span className="htl-name">
                      <span className="htl-name-text">{p.name}</span>
                      {logo && <img className="htl-logo" src={logo} alt="" width={22} height={22} loading="lazy" />}
                    </span>
                    <span className="htl-role">{p.role}</span>
                  </li>
                );
              })}
            </ol>
            <button type="button" className="htl-nav htl-nav-next" aria-label="다음 단계" onClick={() => pathRef.current?.scrollBy({ left: 200, behavior: 'smooth' })}>
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
        <figure className="intro-photo reveal">
          <img src={profilePhoto} alt={profile.name + ' 프로필 사진'} width={720} height={900} />
          <div className="intro-photo-dim" aria-hidden="true" />
          <div className="intro-photo-contact">
            <a className="intro-photo-contact-btn" href={'tel:' + profile.phone.replace(/-/g, '')}>
              <span className="intro-photo-circle"><Icon name="phone" size={20} /></span>
              <span className="intro-photo-contact-label">전화하기</span>
            </a>
            <a className="intro-photo-contact-btn" href={'mailto:' + profile.email}>
              <span className="intro-photo-circle"><Icon name="mail" size={20} /></span>
              <span className="intro-photo-contact-label">메일 보내기</span>
            </a>
          </div>
          <figcaption className="intro-photo-cap">
            <span className="intro-photo-name">{profile.name}</span>
            <span className="intro-photo-role">{profile.role}</span>
          </figcaption>
        </figure>
      </section>

      <EyeStory />

      <section className="section">
        <div className="section-head reveal">
          <h2 className="h2">대표 프로젝트</h2>
          <Button variant="text" href="#/work" icon="arrowDown">전체 보기</Button>
        </div>
        <div className="feature">
          {publishedProjects.map((p, i) => {
            const co = companies.find((c) => c.id === p.company);
            const logo = companyLogo[p.company];
            return (
              <Link to={'work/' + p.id} className="feature-card glow reveal" style={{ transitionDelay: i * 80 + 'ms' }} key={p.id}>
                <span className="feature-thumb">
                  <img className="crop-reveal" src={projectThumb(p, true)} alt="" width={800} height={600} loading="lazy" />
                </span>
                <span className="feature-body">
                  <span className="feature-co">
                    {logo ? <img src={logo} alt="" width={18} height={18} loading="lazy" /> : null}
                    <span className="caption muted">{co?.name ?? p.company}</span>
                    <span className="caption muted">· {p.period}</span>
                  </span>
                  <span className="feature-title">{p.title}</span>
                  <span className="body muted">{p.summary}</span>
                  <span className="feature-tags">
                    <span className="tag" title={p.role}>{p.roleScope ?? p.role}</span>
                    {p.teamSize ? <span className="tag">협업 {p.teamSize}명</span> : null}
                  </span>
                </span>
                <span className="it-pill">
                  사례 보기 <Icon name="arrowUpRight" size={18} />
                </span>
              </Link>
            );
          })}
        </div>
        <p className="caption muted reveal">사례 페이지가 있는 프로젝트입니다. "공개 전 검토" 표시가 있는 사례는 수치와 이름의 공개 여부를 확인하는 중입니다.</p>
      </section>

      <section className="section">
        <h2 className="h2 reveal">경력</h2>
        <ol className="timeline">
          {about.career.map((c) => (
            <li className="reveal" key={c.org}>
              <span className="caption muted">{c.period}</span>
              <div className="stack-sm">
                <div className="career-head">
                  <Mark className={'career-mark' + (c.org.startsWith('SeSAC') ? ' is-sesac' : '')} text={c.mark} logo={orgLogo(c.org)} />
                  <h3 className="h3">{c.org}</h3>
                  {c.site && (
                    <a className="career-site" href={'https://' + c.site} target="_blank" rel="noreferrer">
                      {c.site} <Icon name="arrowUpRight" size={16} />
                    </a>
                  )}
                </div>
                <p className="career-role"><span>맡은 역할</span>{c.role}</p>
                {c.what && <p className="career-what">{c.what}</p>}
                {c.badge && <p className="career-badge">{c.badge}</p>}
                {c.why && <p className="career-why"><span>{c.whyLabel ?? '지원 이유'}</span> {c.why}</p>}
                <p className="body muted">{c.body}</p>
                {c.shots && (
                  <ul className={c.shots.length === 1 ? 'career-shots is-solo' : 'career-shots'}>
                    {c.shots.map((sh) => (
                      <li key={sh.alt} style={{ aspectRatio: sh.ratio }}><img className="crop-reveal" src={sh.src} alt={sh.alt} loading="lazy" /></li>
                    ))}
                  </ul>
                )}
                {c.photos && (
                  <ul className="career-photos">
                    {c.photos.map((ph) => (
                      <li key={ph.alt}><img className="crop-reveal" src={ph.src} alt={ph.alt} loading="lazy" /></li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
          {about.educations.map((e) => (
            <li className="reveal" key={e.school}>
              <span className="caption muted">{e.period}</span>
              <div className="stack-sm">
                <h3 className="h3">{e.school}</h3>
                {e.major && <p className="body muted">{e.major}</p>}
                {e.why && <p className="career-why"><span>{e.whyLabel ?? '커리어 선택 이유'}</span> {e.why}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 className="h2 reveal">도구</h2>
        <div className="reveal">
          <ToolTiles />
        </div>
      </section>
    </div>
  );
}
