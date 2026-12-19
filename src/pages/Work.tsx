import { useState } from 'react';
import { thumbnail } from '../components/ProjectCard';
import { Icon, SectionHeader } from '../components/ui';
import { Mark } from '../components/Mark';
import { companyLogo } from '../logos';
import { companies, projects, type CompanyId, type Project } from '../data';
import { Link } from '../lib/router';

// Projects as an itinerary-style timeline. Two views: grouped by company (default) or one list of projects.
// A project with a case page is a large card with a "보기" pill; the others are draft cards marked "정리 중".
type View = 'company' | 'project';

const companyName = (id: CompanyId) => companies.find((c) => c.id === id)?.name ?? '';

function ProjectRow({ p, showCompany }: { p: Project; showCompany: boolean }) {
  const img = thumbnail[p.category];
  if (p.status === 'published') {
    return (
      <li className="it-card-row">
        <Link to={'work/' + p.id} className="it-card">
          <span className="it-card-text">
            {showCompany ? <span className="it-meta">{companyName(p.company)} · {p.period}</span> : <span className="it-meta">{p.period}</span>}
            <span className="it-title">{p.title}</span>
            <span className="it-role" title={p.role}>{p.role}</span>
            <span className="it-card-desc">{p.summary}</span>
          </span>
          <img className="it-card-img" src={img} alt="" width={960} height={540} loading="lazy" />
          <span className="it-pill">
            보기 <Icon name="arrowUpRight" size={18} />
          </span>
        </Link>
      </li>
    );
  }
  return (
    <li className="it-card-row">
      <div className="it-card is-draft">
        <span className="it-card-text">
          <span className="it-meta">{(showCompany ? companyName(p.company) + ' · ' : '') + [p.period, ...p.tags].join(' · ')}</span>
          <span className="it-title">{p.title}</span>
          <span className="it-role" title={p.role}>{p.role}</span>
          <span className="it-card-desc">{p.summary}</span>
        </span>
        {img ? <img className="it-card-img" src={img} alt="" width={960} height={540} loading="lazy" /> : null}
        <span className="it-pill">정리 중</span>
      </div>
    </li>
  );
}

function ViewTabs({ view, onView }: { view: View; onView: (v: View) => void }) {
  return (
    <div className="vtabs" role="group" aria-label="보기 방식">
      <button type="button" className="vtab" aria-pressed={view === 'company'} onClick={() => onView('company')}>
        <b>회사별</b>
        <span>회사 단위로 묶어 보기</span>
      </button>
      <button type="button" className="vtab" aria-pressed={view === 'project'} onClick={() => onView('project')}>
        <b>프로젝트별</b>
        <span>프로젝트만 쭉 보기</span>
      </button>
    </div>
  );
}

// 회사별로 근거가 가장 뚜렷한 수치 하나씩. 사례 본문에 이미 있는 지표와 한계 설명을 그대로 가져다 씁니다.
const companyHighlights: { id: CompanyId; caseId: string; metric: string; label: string }[] = [
  { id: 'buzzni', caseId: 'moa-ad-inventory', metric: '4.18배', label: '농장 전체 직접매출 · 2,683만 → 1억 1,204만 원' },
  { id: 'worxphere', caseId: 'worx-instatoon', metric: '2.81%', label: '소재 교체 직후 일별 CTR (12/16 기준)' },
  { id: 'sesac', caseId: 'hotel-zero-results', metric: '49.7%', label: '호텔 검색 중 결과 0건 비율 · 147/296건' },
];

function CompanyHighlights() {
  return (
    <div className="featured">
      <h2 className="h2">회사별 대표 성과</h2>
      <p className="caption muted">회사마다 근거가 가장 뚜렷한 수치 하나씩입니다. 전제와 한계는 각 사례 본문에 그대로 적었습니다.</p>
      <ol className="co-highlights">
        {companyHighlights.map((it, i) => {
          const c = companies.find((cc) => cc.id === it.id);
          if (!c) return null;
          const logo = companyLogo[it.id];
          return (
            <li key={it.id} className="reveal" style={{ transitionDelay: i * 90 + 'ms' }}>
              <Link to={'work/' + it.caseId} className="co-highlight">
                <span className="co-highlight-head">
                  {logo ? <img src={logo} alt="" width={22} height={22} loading="lazy" /> : null}
                  <span className="co-highlight-name">{c.name}</span>
                </span>
                <span className="co-highlight-metric">{it.metric}</span>
                <span className="co-highlight-label">{it.label}</span>
                <span className="co-highlight-link">
                  사례 보기 <Icon name="arrowUpRight" size={16} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Work() {
  const [view, setView] = useState<View>('company');
  const [filter, setFilter] = useState<CompanyId | 'all'>('all');
  if (view === 'project') {
    return (
      <section className="section">
        <SectionHeader title="프로젝트" detail={projects.length} sub={'프로젝트 중심으로 최신 순서입니다. "정리 중" 표시가 붙은 사례는 제목과 요약만 있고, 근거를 확인한 뒤 본문과 수치를 채웁니다.'} />
        <CompanyHighlights />
        <ViewTabs view={view} onView={setView} />
        <ol className="it-list pop" style={{ maxWidth: 960 }}>
          {projects.map((p) => (
            <ProjectRow key={p.id} p={p} showCompany />
          ))}
        </ol>
      </section>
    );
  }
  const shown = companies.filter((c) => filter === 'all' || c.id === filter);
  const count = projects.filter((p) => filter === 'all' || p.company === filter).length;
  return (
    <section className="section">
      <SectionHeader title="프로젝트" detail={count} sub={'회사별로 최신 순서입니다. "정리 중" 표시가 붙은 사례는 제목과 요약만 있고, 근거를 확인한 뒤 본문과 수치를 채웁니다.'} />
      <CompanyHighlights />
      <ViewTabs view={view} onView={setView} />
      <div className="vtabs vtabs-co" role="group" aria-label="회사 고르기">
        <button type="button" className="vtab" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          <b>전체</b>
          <span>{projects.length}개</span>
        </button>
        {companies.map((c) => (
          <button key={c.id} type="button" className="vtab" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            <b><Mark className={'co-mark' + (c.id === 'sesac' ? ' is-sesac' : '')} text={c.mark} logo={companyLogo[c.id]} />{c.name}</b>
            <span>{projects.filter((p) => p.company === c.id).length}개</span>
          </button>
        ))}
      </div>
      <p className="caption muted" aria-live="polite">{count}개 프로젝트</p>
      <ol className="it pop" key={filter}>
        {shown.map((c) => (
          <li className="it-group" key={c.id}>
            <div className="it-label">
              <Mark className={'co-mark co-mark-l' + (c.id === 'sesac' ? ' is-sesac' : '')} text={c.mark} logo={companyLogo[c.id]} />
              <h3 className="body-strong">{c.name}</h3>
              <p className="caption muted">{c.period}</p>
              <p className="caption muted">{c.role}</p>
              {c.what ? <p className="caption muted co-what">{c.what}</p> : null}
              {c.site ? <p className="caption muted">{c.site}</p> : null}
            </div>
            <ol className="it-list">
              {projects.filter((p) => p.company === c.id).map((p) => (
                <ProjectRow key={p.id} p={p} showCompany={false} />
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  );
}
