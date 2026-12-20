import { useEffect, useState } from 'react';
import { InstaDeck } from '../components/InstaCarousel';
import { Blocks } from '../components/Blocks';
import { Chart } from '../components/Chart';
import { Button, MetricCard, Tag } from '../components/ui';
import { categoryLabel, publishedProjects as projects } from '../data';
import { useReveal } from '../lib/motion';

// Groups consecutive images sharing the same `group` key into one grid row (2~3 side by side),
// used for mobile app captures and before/after pairs; ungrouped images stay full-width.
function groupImages(images?: { src: string; alt: string; group?: string }[]) {
  const out: { src: string; alt: string; group?: string }[][] = [];
  for (const im of images ?? []) {
    const last = out[out.length - 1];
    if (im.group && last && last[0]?.group === im.group) last.push(im);
    else out.push([im]);
  }
  return out;
}

export function CaseStudy({ id }: { id: string }) {
  const project = projects.find((p) => p.id === id);
  const [active, setActive] = useState(project?.sections[0].id ?? '');
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const ref = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  // scroll spy for the table of contents
  useEffect(() => {
    if (!project) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setActive(en.target.id.replace('sec-', ''));
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    project.sections.forEach((s) => {
      const el = document.getElementById('sec-' + s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [project]);

  if (!project) {
    return (
      <section className="section page-top">
        <h1 className="h1">프로젝트를 찾을 수 없습니다</h1>
        <Button href="#/work">프로젝트 목록으로</Button>
      </section>
    );
  }

  const jump = (sid: string) => {
    const el = document.getElementById('sec-' + sid);
    if (!el) return;
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  };
  const pool = projects.filter((p) => p.status === 'published');
  const next = pool.length > 1 ? pool[(pool.indexOf(project) + 1) % pool.length] : null;

  return (
    <div ref={ref}>
      <section className="section page-top case-head">
        <div className="row wrap">
          <Tag>{categoryLabel[project.category]}</Tag>
          {project.badge ? <Tag>{project.badge}</Tag> : null}
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <h1 className="display">{project.title}</h1>
        <p className="body-lg muted measure">{project.summary}</p>
        <p className="caption muted">
          {project.role} · {project.period}
        </p>
        <div className="metrics">
          {project.metrics.map((m) => (
            <MetricCard key={m.label} label={m.label} value={m.value} />
          ))}
        </div>
        <p className="caption muted">{project.note ?? '지표 값은 확인된 자료로 채웁니다. 임의의 수치를 넣지 않았습니다.'}</p>
      </section>

      <div className="case-body">
        <nav className="toc" aria-label="사례 목차">
          {project.sections.map((s, i) => (
            <button key={s.id} type="button" className="toc-item" aria-current={active === s.id ? 'true' : undefined} onClick={() => jump(s.id)}>
              <span className="toc-item-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {s.title}
            </button>
          ))}
        </nav>
        <article className="case-article">
          {project.sections.map((s, i) => (
            <section key={s.id} id={'sec-' + s.id} tabIndex={-1} className="case-section reveal">
              <div className="case-section-head">
                <span className="case-section-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="h2">{s.title}</h2>
              </div>
              {s.body.map((b, i) => (
                <p className="body-lg" key={i}>
                  {b}
                </p>
              ))}
              {s.blocks ? <Blocks blocks={s.blocks} /> : null}
              {s.charts?.map((c) => <Chart key={c.title} spec={c} />)}
              {groupImages(s.images).map((group, gi) =>
                group.length > 1 ? (
                  <div className={'case-fig-grid cols-' + Math.min(group.length, 3)} key={'g' + gi}>
                    {group.map((im) => (
                      <figure className="case-fig" key={im.src}>
                        <button type="button" className="case-fig-btn" aria-label={im.alt + ' 크게 보기'} onClick={() => setLightbox(im)}>
                          <img src={im.src} alt={im.alt} loading="lazy" />
                        </button>
                        {im.alt ? <figcaption className="caption muted">{im.alt}</figcaption> : null}
                      </figure>
                    ))}
                  </div>
                ) : (
                  group.map((im) => (
                    <figure className="case-fig" key={im.src}>
                      <button type="button" className="case-fig-btn" aria-label={im.alt + ' 크게 보기'} onClick={() => setLightbox(im)}>
                        <img src={im.src} alt={im.alt} loading="lazy" />
                      </button>
                      {im.alt ? <figcaption className="caption muted">{im.alt}</figcaption> : null}
                    </figure>
                  ))
                ),
              )}
              {s.id === 'approach' && project.creatives && <InstaDeck creatives={project.creatives} />}
            </section>
          ))}
          <div className="next-case reveal">
            {next ? (
              <>
                <span className="caption muted">다음 프로젝트</span>
                <Button variant="secondary" href={'#/work/' + next.id} icon="arrowRight">
                  {next.title}
                </Button>
              </>
            ) : (
              <Button variant="secondary" href="#/work" icon="arrowLeft">
                프로젝트 목록으로
              </Button>
            )}
            <Button variant="text" href="#/contact" icon="mail">이 사례가 궁금하다면 · 연락하기</Button>
          </div>
        </article>
      </div>

      {lightbox ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.alt} onClick={() => setLightbox(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lightbox-close" aria-label="닫기" onClick={() => setLightbox(null)}>
              ✕
            </button>
            <img src={lightbox.src} alt={lightbox.alt} />
            {lightbox.alt ? <p className="lightbox-caption">{lightbox.alt}</p> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
