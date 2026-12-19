import { useEffect, useState } from 'react';
import { InstaDeck } from '../components/InstaCarousel';
import { Blocks } from '../components/Blocks';
import { Chart } from '../components/Chart';
import { Button, MetricCard, Tag } from '../components/ui';
import { categoryLabel, publishedProjects as projects } from '../data';
import { useReveal } from '../lib/motion';

export function CaseStudy({ id }: { id: string }) {
  const project = projects.find((p) => p.id === id);
  const [active, setActive] = useState(project?.sections[0].id ?? '');
  const ref = useReveal<HTMLDivElement>();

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
          {project.sections.map((s) => (
            <button key={s.id} type="button" className="toc-item" aria-current={active === s.id ? 'true' : undefined} onClick={() => jump(s.id)}>
              {s.title}
            </button>
          ))}
        </nav>
        <article className="case-article">
          {project.sections.map((s) => (
            <section key={s.id} id={'sec-' + s.id} tabIndex={-1} className="case-section reveal">
              <h2 className="h2">{s.title}</h2>
              {s.body.map((b, i) => (
                <p className="body-lg" key={i}>
                  {b}
                </p>
              ))}
              {s.blocks ? <Blocks blocks={s.blocks} /> : null}
              {s.charts?.map((c) => <Chart key={c.title} spec={c} />)}
              {s.images?.map((im) => (
                <figure className="case-fig" key={im.src}>
                  <a href={im.src} target="_blank" rel="noreferrer" aria-label={im.alt + ' 크게 보기'}>
                    <img src={im.src} alt={im.alt} loading="lazy" />
                  </a>
                </figure>
              ))}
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
          </div>
        </article>
      </div>
    </div>
  );
}
