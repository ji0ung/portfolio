import { useState } from 'react';
import { CardDeck } from '../components/CardDeck';
import { illustration, thumbnail } from '../components/ProjectCard';
import { Button, Chip, Icon, IconButton, MetricCard, Tabs, Tag, iconNames, useToast, SectionHeader } from '../components/ui';
import { TIMING } from '../lib/motion';

const tabs = [
  { id: 'brand', label: '브랜드' },
  { id: 'principles', label: '원칙' },
  { id: 'tokens', label: '토큰' },
  { id: 'components', label: '컴포넌트' },
  { id: 'motion', label: '모션' },
  { id: 'assets', label: '아이콘과 이미지' },
  { id: 'research', label: '조사와 출처' },
];

const principles = [
  { t: '결과가 먼저 보입니다', d: '카드 제목에 프로젝트 이름과 결과를 함께 적고, 사례 머리말 바로 아래에 지표 카드를 둡니다.' },
  { t: '한 번에 하나만 바꿉니다', d: '강조색은 한 가지, 주요 버튼은 화면마다 하나입니다. 광고 소재도 한 장에 문장 하나만 둡니다.' },
  { t: '색보다 위계로 구분합니다', d: '구분은 글자 크기 8단계와 4px 단위 여백으로 만들고, 색은 역할 이름이 붙은 토큰만 씁니다.' },
  { t: '움직임은 한 번 보여 주고 물러납니다', d: '자동 시연은 화면마다 한 번만 재생하고, 사용자가 입력하면 즉시 멈춥니다.' },
  { t: '누구나 읽을 수 있어야 합니다', d: '본문 대비 4.5:1 이상, 조작 요소 높이 44px 이상, 키보드만으로 모든 기능을 씁니다.' },
];

const colorGroups: { name: string; tokens: [string, string][] }[] = [
  { name: '배경', tokens: [['color-bg-default', '페이지, 카드'], ['color-bg-subtle', '교차 섹션, 지표 카드'], ['color-bg-muted', '태그, 자리 표시'], ['color-bg-inverse', '반전 블록']] },
  { name: '글자', tokens: [['color-text-primary', '제목과 본문'], ['color-text-secondary', '보조 정보'], ['color-text-accent', '링크, 작은 라벨'], ['color-text-on-accent', '강조색 위 글자'], ['color-text-inverse', '반전 배경 위 글자']] },
  { name: '강조', tokens: [['color-accent-default', '주요 버튼'], ['color-accent-hover', '버튼 호버'], ['color-accent-subtle', '선택된 항목 배경']] },
  { name: '테두리', tokens: [['color-border-default', '구분선, 카드 외곽'], ['color-border-strong', '조작 요소 테두리'], ['color-border-focus', '키보드 포커스']] },
  { name: '상태', tokens: [['color-status-success', '좋아진 결과'], ['color-status-danger', '나빠진 결과'], ['color-status-warning', '주의']] },
];
const typeSteps = ['display', 'h1', 'h2', 'h3', 'body-lg', 'body', 'body-strong', 'caption'];
const spaces = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 24];
const radii = ['sm', 'md', 'lg', 'full'];
const layout = [
  ['폭 기준', '360–767', '768–1279', '1280 이상'],
  ['열 수', '4', '8', '12'],
  ['좌우 여백', '16', '32', '48'],
  ['칸 사이', '16', '24', '24'],
  ['프로젝트 카드', '한 줄에 1개', '2개', '3개'],
];

const research = [
  { sys: 'Google Material Design 3', url: 'https://m3.material.io/', took: '색을 역할 이름으로 부르는 방식, 화면 폭 구간별 열 수(4, 8, 12)', made: '역할 이름 체계(bg, text, accent, border, status)와 값은 새로 정했습니다. Android 시각 스타일은 가져오지 않았습니다.' },
  { sys: '당근 SEED Design', url: 'https://seed-design.io/', took: '한 벌의 토큰을 여러 화면에 쓰는 구조, 4px 단위 간격', made: '간격 단계와 컴포넌트 구성은 웹 포트폴리오에 맞게 새로 정했습니다.' },
  { sys: 'KRDS', url: 'https://www.krds.go.kr/', took: '대비, 포커스 표시, 색에만 의존하지 않는 상태 전달 같은 접근성 점검 항목', made: '공공 서비스의 시각 스타일은 가져오지 않았습니다.' },
  { sys: 'Apple Human Interface Guidelines', url: 'https://developer.apple.com/design/human-interface-guidelines', took: '위계와 일관성 원칙, 44pt 이상 터치 영역', made: '원칙 문장은 이 시스템의 화면 규칙으로 다시 썼습니다.' },
  { sys: '토스 TDS', url: '', took: '사용하지 않음', made: '공개된 사용 조건이 앱인토스 서비스 범위로 한정되어 있어, 에셋과 스타일을 가져오지 않았습니다.' },
];

const brandCategories: { k: 'growth' | 'creative' | 'crm'; label: string; meaning: string }[] = [
  { k: 'growth', label: '그로스', meaning: '지표를 움직인 실험·퍼널·수익화 과제' },
  { k: 'creative', label: '크리에이티브', meaning: '소재·카피·비주얼을 직접 만든 과제' },
  { k: 'crm', label: 'CRM', meaning: '리텐션·메시지 정책으로 재방문을 설계한 과제' },
];

export function System() {
  const [tab, setTab] = useState('brand');
  const [chip, setChip] = useState([true, false, false]);
  const [deckKey, setDeckKey] = useState(0);
  const toast = useToast();

  const copy = async (name: string) => {
    const text = `var(--${name})`;
    try {
      await navigator.clipboard.writeText(text);
      toast(`${text} 복사했습니다`);
    } catch {
      toast(`${text} · 복사 권한이 없어 이름만 표시합니다`);
    }
  };

  return (
    <section className="section">
      <SectionHeader title="디자인 시스템" sub="이 사이트를 만든 원칙, 토큰, 컴포넌트입니다. 여기 보이는 예시는 그림이 아니라 실제 컴포넌트라서 직접 눌러 볼 수 있습니다." />
      <Tabs tabs={tabs} value={tab} onChange={setTab} label="디자인 시스템 영역" />

      <div role="tabpanel" id={'panel-' + tab} aria-labelledby={'tab-' + tab} tabIndex={0} className="panel pop" key={tab}>
        {tab === 'brand' && (
          <div className="stack-lg">
            <div>
              <h2 className="h2">워드마크</h2>
              <p className="body muted measure">로고 대신 "{'{연도} Portfolio'}" 텍스트를 Pretendard SemiBold로 씁니다. 그림 기호나 이니셜 마크는 만들지 않았습니다 — 매 사례의 결과와 글이 알아보는 기준이라고 봤기 때문입니다.</p>
              <div className="demo">
                <span className="h3" style={{ fontWeight: 600 }}>2026 Portfolio</span>
              </div>
            </div>
            <div>
              <h2 className="h2">색 정체성</h2>
              <p className="body muted measure">강조색 한 가지(color-accent-default)만 브랜드 색으로 쓰고, 나머지는 전부 역할 토큰입니다. 그 아래, 프로젝트 카테고리 세 가지를 구분하는 색은 따로 둡니다.</p>
              <div className="row wrap">
                {brandCategories.map((c) => (
                  <figure key={c.k} className="ill-cell" style={{ minWidth: 160 }}>
                    <img src={illustration[c.k]} alt="" width={160} height={90} />
                    <figcaption className="caption muted">{c.label} · {c.meaning}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div>
              <h2 className="h2">사진·화면 톤</h2>
              <ul className="rules body">
                <li>실제 제품·화면 스크린샷을 가장 우선합니다. 발표 자료 슬라이드를 그대로 쓰는 것은 최후 수단이며, 같은 내용이 지표 카드·표로 이미 정리돼 있으면 슬라이드는 덧붙이지 않습니다.</li>
                <li>프로젝트 목록·대표 카드의 썸네일은 그 과제를 가장 잘 보여주는 한 장면을 직접 고릅니다(작업 화면 캡처 전체가 아니라). 실제 화면이 없는 과제는 3D 일러스트로 대체하고, 임의로 아무 캡처나 쓰지 않습니다.</li>
                <li>사람 얼굴·아이디·사내 수치처럼 식별 가능한 정보는 공개 전 반드시 비식별 처리하거나 자른 뒤 올립니다.</li>
              </ul>
            </div>
            <div>
              <h2 className="h2">말투</h2>
              <p className="body muted measure">확인 안 된 수치는 "확인하지 못했습니다"라고 그대로 적고, 효과를 과장하는 대신 비교 조건의 한계를 먼저 밝힙니다. 이 정직함이 이 포트폴리오의 브랜드입니다.</p>
            </div>
          </div>
        )}

        {tab === 'principles' && (
          <ol className="principles">
            {principles.map((p, i) => (
              <li key={p.t}>
                <span className="principle-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="h3">{p.t}</h2>
                  <p className="body muted">{p.d}</p>
                </div>
              </li>
            ))}
          </ol>
        )}

        {tab === 'tokens' && (
          <div className="stack-lg">
            <div>
              <h2 className="h2">색</h2>
              <p className="body muted measure">기본 색(gray, blue 등)은 직접 쓰지 않고 역할 토큰만 씁니다. 오른쪽 위 버튼으로 테마를 바꾸면 같은 토큰이 다른 값을 가리킵니다. 견본을 누르면 CSS 변수 이름을 복사합니다.</p>
              {colorGroups.map((g) => (
                <div key={g.name} className="swatch-group">
                  <h3 className="caption muted">{g.name}</h3>
                  <div className="swatches">
                    {g.tokens.map(([name, use]) => (
                      <button key={name} type="button" className="swatch" onClick={() => copy(name)}>
                        <span className="swatch-color" style={{ background: `var(--${name})` }} />
                        <span className="swatch-name">{name}</span>
                        <span className="caption muted">{use}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h2 className="h2">글자</h2>
              <p className="body muted measure">Pretendard 한 가지, 굵기는 400, 500, 600, 700만 씁니다. 화면 폭에 따라 제목 크기가 달라집니다.</p>
              <div className="type-list">
                {typeSteps.map((s) => (
                  <div key={s} className="type-row">
                    <span className="caption muted">{s}</span>
                    <span className={s}>실험 12건, 소재 48개 Growth</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="h2">간격과 모서리</h2>
              <div className="space-list">
                {spaces.map((n) => (
                  <div key={n} className="space-row">
                    <span className="caption muted">space-{n}</span>
                    <span className="space-bar" style={{ width: `var(--space-${n})` }} />
                    <span className="caption muted">{n * 4}px</span>
                  </div>
                ))}
              </div>
              <div className="row wrap">
                {radii.map((r) => (
                  <div key={r} className="radius-box" style={{ borderRadius: `var(--radius-${r})` }}>
                    <span className="caption">radius-{r}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="h2">레이아웃</h2>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr><th scope="col">값</th><th scope="col">모바일</th><th scope="col">태블릿</th><th scope="col">데스크톱</th></tr>
                  </thead>
                  <tbody>
                    {layout.map((r) => (
                      <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'components' && (
          <div className="stack-lg">
            <div className="demo">
              <h2 className="h3">Button</h2>
              <p className="body muted">주요 버튼은 화면마다 하나입니다. Tab 키로 이동하면 포커스 표시가 보입니다.</p>
              <div className="row wrap">
                <Button onClick={() => toast('주요 버튼을 눌렀습니다')}>주요 행동</Button>
                <Button variant="secondary" onClick={() => toast('보조 버튼을 눌렀습니다')}>보조 행동</Button>
                <Button variant="text" onClick={() => toast('텍스트 버튼을 눌렀습니다')}>텍스트 행동</Button>
                <Button disabled>비활성</Button>
                <IconButton icon="copy" label="복사 예시" onClick={() => toast('아이콘 버튼을 눌렀습니다')} />
              </div>
            </div>
            <div className="demo">
              <h2 className="h3">Chip과 Tag</h2>
              <p className="body muted">Chip은 누르는 필터이고, 선택 상태를 색과 체크 표시로 함께 알립니다. Tag는 누를 수 없는 라벨입니다.</p>
              <div className="row wrap">
                {['그로스 실험', '광고 소재', 'CRM'].map((l, i) => (
                  <Chip key={l} selected={chip[i]} onClick={() => setChip(chip.map((v, j) => (j === i ? !v : v)))}>{l}</Chip>
                ))}
                <Tag>팀 프로젝트</Tag>
                <Tag>A/B 테스트</Tag>
              </div>
            </div>
            <div className="demo">
              <h2 className="h3">Metric Card</h2>
              <p className="body muted">값이 없으면 "입력 필요"로 표시합니다. 임의의 수치를 채우지 않습니다.</p>
              <div className="metrics">
                <MetricCard label="값이 있을 때의 모습 · 예시 표기" value="+00%p" />
                <MetricCard label="값이 없을 때" />
              </div>
            </div>
            <div className="demo">
              <h2 className="h3">Tabs, Toast</h2>
              <p className="body muted">이 페이지 위쪽의 탭이 Tabs 컴포넌트입니다. 좌우 방향키로 이동합니다. 버튼을 누르면 뜨는 알림이 Toast입니다.</p>
            </div>
          </div>
        )}

        {tab === 'motion' && (
          <div className="stack-lg">
            <div>
              <h2 className="h2">규칙</h2>
              <p className="body muted measure">움직임의 기준은 Apple의 Human Interface Guidelines입니다. 움직임은 짧고, 목적이 있고, 사용자가 직접 움직이는 것처럼 느껴져야 합니다.</p>
              <ol className="rules body">
                <li>움직임은 무엇이 어디로 갔는지 알려 줄 때만 씁니다. 장식으로 돌리거나 튕기지 않습니다.</li>
                <li>끝에서 넘쳤다 돌아오는 곡선을 쓰지 않습니다. 빠르게 출발해 부드럽게 멈추는 곡선 한 가지로 통일합니다.</li>
                <li>카드는 손가락이나 커서를 그대로 따라옵니다. 72px 넘게 끌고 놓으면 넘어가고, 덜 끌면 제자리로 돌아옵니다.</li>
                <li>페이지 이동은 빠른 교차 페이드입니다. 이전 페이지가 150ms 동안 사라지고 새 페이지가 8px 올라오며 나타납니다.</li>
                <li>누르는 요소는 누르는 순간 97%로 살짝 줄어들어 눌렸다는 것을 바로 알려 줍니다.</li>
                <li>자동 시연은 화면마다 한 번만 재생하고, 입력이 들어오면 즉시 멈춥니다. 시연은 상태를 바꾸지 않습니다.</li>
                <li>동작 줄이기를 켠 사용자에게는 시연과 전환 효과를 끕니다.</li>
              </ol>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th scope="col">이름</th><th scope="col">값</th><th scope="col">쓰는 곳</th></tr></thead>
                <tbody>
                  <tr><th scope="row">빠름</th><td>200ms</td><td>버튼과 칩의 색, 눌림</td></tr>
                  <tr><th scope="row">기본</th><td>{TIMING.base}ms</td><td>카드 자리 이동, 새 페이지 등장, 호버</td></tr>
                  <tr><th scope="row">느림</th><td>600ms</td><td>스크롤로 들어오는 섹션, 표지의 단계 이동</td></tr>
                  <tr><th scope="row">카드 퇴장</th><td>{TIMING.cardOut}ms</td><td>맨 위 카드가 옆으로 빠질 때</td></tr>
                  <tr><th scope="row">시연 대기</th><td>{TIMING.demoDelay}ms</td><td>화면 진입 후 시연 시작까지</td></tr>
                </tbody>
              </table>
            </div>
            <div className="demo">
              <h2 className="h3">카드 셔플</h2>
              <p className="body muted">카드를 왼쪽으로 끌어 넘겨 보세요. 맨 위 카드가 왼쪽으로 빠져 맨 뒤로 들어갑니다. 버튼과 좌우 방향키로도 넘길 수 있습니다.</p>
              <div className="demo-deck">
                <CardDeck key={deckKey} label="카드 셔플 예시" items={[
                  { kind: 'Demo', title: '첫 번째', sub: '맨 위 카드', to: 'system' },
                  { kind: 'Demo', title: '두 번째', sub: '바로 아래 카드', to: 'system' },
                  { kind: 'Demo', title: '세 번째', sub: '맨 뒤 카드', to: 'system' },
                ]} />
              </div>
              <Button variant="secondary" onClick={() => setDeckKey(deckKey + 1)}>처음 상태로 되돌리기</Button>
            </div>
          </div>
        )}

        {tab === 'assets' && (
          <div className="stack-lg">
            <div>
              <h2 className="h2">아이콘</h2>
              <p className="body muted measure">이 사이트를 위해 새로 그린 한 벌입니다. 24px 격자, 선 굵기 1.75, 둥근 끝, 채움 없음. 외부 아이콘 세트는 쓰지 않았습니다.</p>
              <div className="icon-grid">
                {iconNames.map((n) => (
                  <div key={n} className="icon-cell">
                    <Icon name={n} />
                    <span className="caption muted">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="h2">3D 썸네일</h2>
              <p className="body measure">프로젝트 카드의 썸네일입니다. Figma AI로 생성한 이미지이고, 무광 재질에 강조색 계열과 흰색, 짙은 회색만 쓰도록 지시했습니다. 글자와 인물은 넣지 않았습니다.</p>
              <div className="ill-grid">
                {([['growth', '그로스 · 상승 지표'], ['creative', '크리에이티브 · 팔레트와 펜'], ['crm', 'CRM · 알림과 메시지']] as const).map(([k, label]) => (
                  <figure key={k} className="ill-cell">
                    <img src={thumbnail[k]} alt="" width={960} height={540} loading="lazy" />
                    <figcaption className="caption muted">{label}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="body muted measure">배경이 밝은 회색으로 고정되어 있어 다크 테마에서도 썸네일 칸은 밝게 유지합니다.</p>
            </div>
            <div>
              <h2 className="h2">벡터 일러스트</h2>
              <p className="body measure">같은 세 주제를 직접 그린 등각 투영 벡터입니다. 작은 크기나 인쇄물처럼 3D 이미지를 쓰기 어려운 곳에 씁니다.</p>
              <div className="ill-grid">
                {([['growth', '그로스 실험 · 좁아지는 퍼널'], ['creative', '광고 소재 · 넘기는 카드'], ['crm', 'CRM · 단계별 메시지']] as const).map(([k, label]) => (
                  <figure key={k} className="ill-cell">
                    <img src={illustration[k]} alt="" width={320} height={180} />
                    <figcaption className="caption muted">{label}</figcaption>
                  </figure>
                ))}
              </div>
              <ul className="rules body">
                <li>상자 하나에 윗면, 왼쪽 면, 오른쪽 면 세 가지 밝기만 씁니다. 그림자와 그라데이션은 쓰지 않습니다.</li>
                <li>색은 강조색 계열 하나와 무채색 두 계열(밝은 것, 어두운 것)로 제한합니다.</li>
                <li>120px 폭으로 줄여도 형태가 구분되도록 덩어리를 다섯 개 이하로 둡니다.</li>
                <li>3D 썸네일과 한 화면에 함께 쓰지 않습니다.</li>
              </ul>
            </div>
          </div>
        )}

        {tab === 'research' && (
          <div className="stack-lg">
            <p className="body muted measure">참고한 규칙과 새로 만든 규칙을 구분해 적었습니다. 각 시스템의 에셋과 화면은 가져오지 않았습니다.</p>
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th scope="col">시스템</th><th scope="col">참고한 것</th><th scope="col">새로 만든 것</th></tr></thead>
                <tbody>
                  {research.map((r) => (
                    <tr key={r.sys}>
                      <th scope="row">{r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.sys}</a> : r.sys}</th>
                      <td>{r.took}</td>
                      <td>{r.made}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="body muted measure">서체 Pretendard는 SIL Open Font License 1.1로 배포되며, 쓰는 굵기 네 가지 파일만 저장소에 넣었습니다.</p>
          </div>
        )}
      </div>
    </section>
  );
}
