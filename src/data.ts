import presentation from './assets/career/sesac-presentation.webp';
import teamCafe from './assets/career/sesac-team-cafe.webp';
import teamToast from './assets/career/sesac-team-toast.webp';
import worxBooth from './assets/career/worx-booth.webp';
import worxSession from './assets/career/worx-session.webp';
import worxKnewdeal from './assets/career/worx-knewdeal.webp';
import worxAds from './assets/career/worx-ads.webp';
import moaCheckin from './assets/career/moa-special-checkin.webp';
import moaStamp from './assets/career/moa-stamp-rewards.webp';
import moaLeaf from './assets/career/moa-leaf-popup.webp';
import moaWater from './assets/career/moa-water-missions.webp';
import pixoAbPaywall from './assets/cases/pixo-ab-paywall.webp';
import pixoConversionTrend from './assets/cases/pixo-conversion-trend.webp';
import pixoFunnelBreakdown from './assets/cases/pixo-funnel-breakdown.webp';
import pixoAiPortraitTheme from './assets/cases/pixo-ai-portrait-theme.webp';
import pixoAppHome from './assets/cases/pixo-app-home.webp';
import pixoAiPortraitCatalog from './assets/cases/pixo-ai-portrait-catalog.webp';
import pixoStudioBeforeAfter from './assets/cases/pixo-studio-before-after.webp';
import { careerCases } from './cases';

// All portfolio content lives here. Replace the bracketed placeholders with real content.
// Every project below is a CONCEPT project: no real company, user research or performance numbers.

export const profile = {
  name: '손지영',
  role: '그로스 디자이너',
  headline: '관찰로 시작해서,\n디자인과 판단을 통해 데이터로 검증합니다',
  intro:
    '지표를 움직이는 가설을 세우고, 그 가설을 검증할 화면과 광고 소재를 직접 디자인합니다. 데이터를 읽고, 설계하고, 만들어 검증하기까지 한 사람이 다루기 때문에 실험 한 바퀴가 짧습니다.',
  year: '2026',
  // Leave empty until you have real links. Empty values render as "입력 필요" instead of a dead link.
  // 이메일과 전화번호는 Notion의 '손지영 이력서 및 경력기술서'(2025-10)에서 옮겼습니다. 바뀌었다면 여기만 고치면 됩니다.
  email: 'thswldud112@naver.com',
  phone: '010-5154-9064',
  linkedin: '',
  instagram: '',
};

// The working loop shown on the cover, one stage at a time.
export const stages = [
  { icon: 'bulb', label: '가설', desc: '어떤 지표가 왜 움직일지 먼저 글로 적습니다' },
  { icon: 'flask', label: '실험 설계', desc: '한 번에 한 요소만 바꾸도록 실험을 짭니다' },
  { icon: 'pen', label: '소재 제작', desc: '검증에 필요한 화면과 광고 소재를 직접 만듭니다' },
  { icon: 'play', label: '집행', desc: '정해 둔 기간과 예산 안에서 내보냅니다' },
  { icon: 'chart', label: '측정', desc: '실험 전에 적어 둔 기준으로 결과를 읽습니다' },
  { icon: 'check', label: '학습', desc: '채택한 안을 템플릿과 규칙으로 남깁니다' },
  { icon: 'loop', label: '반복', desc: '남긴 규칙이 다음 가설의 출발점이 됩니다' },
] as const;

// 소개 페이지 내용. Notion의 이력서와 경력기술서에서 옮긴 초안이며, 수치는 넣지 않았습니다.
// draft: true 인 동안 페이지에 "초안" 표시가 붙습니다. 검토를 마치면 false 로 바꾸세요.
export const about = {
  draft: true,
  lead: '작은 차이를 관찰하던 시선으로 사용자를 이해하고 제품을 성장시키며, 이제 사업 기회로 연결합니다.',
  paragraphs: [
    '시각디자인 전공 후 디자이너로 시작해, 지금은 이탈 구간을 찾아 화면과 보상 구조를 설계하고 수치로 확인합니다.',
  ],
  // 사용자가 직접 써 준 연대기입니다(2026-12-19 댓글). 수치도 사용자가 제공한 그대로입니다.
  // shots: 사용자가 올린 작업 이미지 8장을 단계에 맞춰 배치했습니다(src/assets/story). 배치는 제안이며 바꿀 수 있습니다.
  // 소개 문구 아래 가로 타임라인. 사용자가 써 준 여섯 단계(아래 eye.chapters와 같은 글)를 한 줄씩으로 줄였습니다.
  path: [
    { years: '10대', name: '작은 차이를 관찰하고 그리다', role: '초등학생 때부터 그림과 크로키를 그리며 인체와 표정의 작은 차이를 관찰했습니다. 직접 그린 그림과 일러스트 작업을 통해 본 것을 제 방식으로 표현했습니다.' },
    { years: '2017 – 2022', name: '관찰을 시각 언어로 구체화하다', role: '상명대학교 시각디자인학부에서 공간, 타이포그래피, 시각디자인과 인터랙션을 공부했습니다. 관찰한 생각을 다른 사람도 이해할 수 있는 형태로 만드는 법을 익혔습니다.' },
    { years: '2020.01 – 2020.07', name: '사용자에게 닿는 콘텐츠를 경험하다', role: '재학 중 당근마켓 인턴으로 SNS 채널과 앱 내 이벤트를 운영했습니다. 콘텐츠와 서비스 경험이 사용자에게 닿는 과정을 배웠습니다.' },
    { years: '2022.09 – 2026.03', name: '디자인을 제품의 성장으로 연결하다', role: '버즈니에서 프로덕트 디자이너로 시작해 모아농장 PM으로 역할을 넓혔습니다. 초기 MVP부터 UX 개선, 광고 수익화, 제휴와 운영까지 다뤘고, 베타 신청자 400명을 모아 출시 2주 만에 DAU 4,000명을 넘겼습니다.' },
    { years: '2026.03 – 2026.07', name: '구독 제품의 흐름을 맡다', role: '픽소의 글로벌 육아 앱 베이비스토리에서 Business PO로 일했습니다. 퍼널과 코호트를 살펴 사용자가 멈추는 구간과 제품 개선 우선순위를 찾았습니다.' },
    { years: '2026.07 – 2026.10', name: '데이터로 판단하는 기반을 다지다', role: 'SeSAC 데이터 분석 과정 420시간을 수료했습니다. Python, 통계 검정, 코호트 분석을 학습했습니다.' },
    { years: '2026.10 – 현재', name: '고객의 문제를 사업 기회로 넓히다', role: '웍스피어에서 프로젝트 매니저·사업개발 업무로 콘텐츠, 캠페인, CRM, ESG 과제를 다룹니다. 반응이 정체된 인스타툰 소재를 타깃과 상황이 잘 드러나도록 다시 설계했고, 교체 후 반응이 개선됐지만 순차 교체와 평일 3일 데이터라 1차 위닝 소재 후보로 해석합니다.' },
  ],
  eye: {
    title: '그림에서 시작해, 사람의 행동을 설계하는 디자이너가 되기까지',
    sub: '작은 차이를 관찰하던 시선은 디자인 감각이 되었고, 사용자 행동과 제품 성장을 살피는 방식으로 이어졌습니다. 지금은 그 시선을 고객과 시장의 사업 기회까지 넓히고 있습니다.',
    chapters: [
      { shots: ['portrait'], when: '10대', head: '차이를 관찰하고 그리다', lead: '초등학생 때부터 그림과 크로키를 그렸습니다.', body: '사람의 인체를 같은 비율로 그리며 작은 차이를 관찰했고, 직접 그린 그림을 판매하거나 일러스트 작업을 하며 본 것을 제 방식으로 표현했습니다. 그림 그리는 것을 좋아해 디자인을 전공으로 택하기 위해 예체능과를 선택했습니다.' },
      { shots: ['daeum', 'santa', 'character'], when: '20대', head: '시선을 디자인으로 구체화하다', lead: '상명대학교 디자인학부에 입학해 여러 디자인 분야를 두루 경험했고, 시각디자인을 전공으로 택했습니다.', body: '스케치업과 일러스트레이터를 익히고, 타이포그래피와 시각디자인을 배우며 시선을 구체적인 형태로 만드는 법을 익혔습니다. 인터랙션 디자인을 계기로 사람과 제품이 만나는 경험에도 관심을 넓혔습니다.' },
      { shots: ['lightDark'], when: '취업 후', head: '디자인을 제품으로 연결하다', lead: '2022년 버즈니 그로스팀에서 프로덕트 디자인을 시작했습니다.', body: '화면을 만드는 데서 그치지 않고, 사용자가 어디서 들어오고 무엇을 하며 다시 돌아오는지 살피며 제품의 흐름을 설계했습니다.' },
      { shots: ['gameUi'], when: '그로스', head: '감각을 실험으로 확인하다', lead: '모아농장 MVP를 기획하고 디자인하며 신규 유입과 재방문을 고민했습니다.', body: '프리토타이핑으로 베타 신청자 400명을 모았고, 출시 2주 안에 DAU 4,000명을 넘겼습니다. 떠올린 아이디어를 사용자 반응과 지표로 확인하는 일이 제 일의 방식이 되었습니다.' },
      { shots: ['entry', 'crop'], when: '모아농장', head: '사용자와 비즈니스를 함께 키우다', lead: '모아농장에서 프로덕트 디자인과 PM 역할을 맡아 UX 개선, 커머스, 광고 수익화, 운영 과제를 다뤘습니다.', body: '2024년에는 DAU가 16,493명에서 32,864명으로 두 배가 되었습니다. 사용자 경험을 세심하게 살피는 일과 서비스가 지속해서 성장할 구조를 만드는 일을 함께 해왔습니다.' },
      { shots: ['pixo'], when: '픽소', head: '행동에서 우선순위를 찾다', lead: '픽소의 글로벌 육아 앱 베이비스토리에서 Business PO로 일했습니다.', body: '퍼널과 코호트를 살펴 사용자가 멈추는 구간과 제품 개선의 우선순위를 찾는 일을 맡았습니다.' },
      { shots: ['worx'], when: '웍스피어', head: '고객의 문제를 사업 기회로 넓히다', lead: '웍스피어에서 프로젝트 매니저·사업개발 업무를 맡아 콘텐츠, 캠페인, CRM, ESG 과제를 다룹니다.', body: '반응이 정체된 인스타툰 소재를 타깃과 상황이 잘 드러나도록 다시 설계했습니다. 교체 후 CTR과 CPC가 개선됐지만, 순차 교체와 평일 3일 데이터라 소재만의 효과로 단정하지 않고 1차 위닝 소재 후보로 해석했습니다.' },
      { shots: ['ai'], when: 'AI 시대', head: 'AI가 빨라질수록, 사람을 이해하는 눈은 더 중요해집니다', lead: 'AI가 화면과 콘텐츠를 빠르게 만드는 시대일수록, 누구의 어떤 문제를 풀어야 하는지 알아채고 사용자가 의미 있는 다음 행동을 하도록 돕는 관찰력과 고객 중심 설계가 중요합니다.', body: '저는 AI로 탐색과 실행을 빠르게 하고, 판단은 사용자 맥락과 실제 행동 데이터로 확인합니다.' },
    ],
  },
  strengths: [
    { title: '문제를 먼저 정합니다', body: '아이디어보다 퍼널과 VOC에서 어디가 막혔는지부터 봅니다.' },
    { title: '직접 만들어 검증합니다', body: '가설을 검증할 화면, 미션 구조, 소재를 직접 설계합니다.' },
    { title: '멈출 일을 정합니다', body: '수익이 나도 반복 가능성과 운영 공수가 맞지 않으면 확장을 멈춥니다.' },
  ],
  career: [
    { period: '2026.10 – 현재', org: '웍스피어', mark: 'W', role: '프로젝트 매니저 · 사업개발', body: '운영, 콘텐츠, 캠페인 실무를 이어 가며 CRM과 ESG 과제를 다룹니다. 이 과제들을 새로운 사업 기회와 제안으로 이어 가는 사업개발 업무를 함께 맡습니다.', why: '제 기여가 지표로 선명하게 연결되는 환경에서 장기적으로 성장하고 싶습니다.', whyLabel: '지원 이유', photos: [{ src: worxBooth, alt: '행사장 안내 데스크' }, { src: worxSession, alt: '웍스피어 포스터가 걸린 교육장의 발표 세션' }, { src: worxKnewdeal, alt: 'K-뉴딜 아카데미 사업참여 안내 자리' }, { src: worxAds, alt: '교육장에서 진행된 광고 운영 발표 세션' }] },
    { period: '2026.07 – 2026.10', org: '서울시 SeSAC 데이터 분석 부트캠프', mark: 'S', role: '교육 과정 수료', badge: '수료 · 420시간 · 서울경제진흥원 청년취업사관학교 새싹', photos: [{ src: presentation, alt: '부트캠프 최종 발표에서 포트폴리오를 소개하는 모습' }, { src: teamCafe, alt: '팀원들과 카페에서 함께 작업하는 모습' }, { src: teamToast, alt: '팀원들과 건배하는 모습' }], body: 'AI로 끝내자! 바이브 코딩으로 배우는 데이터 분석 실전 과정을 수료했습니다. Python, 통계 검정, 코호트 분석을 체계적으로 학습하며 데이터 기반 의사결정 역량을 보강했습니다.', why: '' },
    { period: '2026.03 – 2026.07', org: '픽소 · 베이비스토리', mark: 'P', site: 'babystoryapp.com', what: '임신과 아기의 성장 기록을 사진으로 꾸며 남기는 글로벌 육아 앱 Baby Story(베이비스토리)를 만드는 회사입니다. 북미 사용자 비중이 높고, AI 아기 사진 서비스로 방향을 바꾸는 시기에 합류했습니다.', role: 'Business PO', body: '글로벌 육아 앱의 구독 경험과 서비스 피벗을 담당했습니다.', why: '글로벌 구독 서비스의 온보딩과 유료 전환 실험을 직접 주도하고 싶어 합류했고, 회사 사정으로 2026년 7월에 퇴사했습니다.' },
    { period: '2022.09 – 2026.03', org: '버즈니 · 홈쇼핑모아, 모아농장', mark: 'B', site: 'buzzni.com', what: '여러 홈쇼핑과 T커머스 채널의 방송과 상품을 한곳에 모아 보여 주는 모바일 홈쇼핑 포털 앱 홈쇼핑모아를 만드는 회사입니다. 모아농장은 그 앱 안에서 작물을 키우면 실제 상품을 받는 리워드형 게임 서비스입니다.', role: 'Product Designer → Product Manager', shots: [{ src: moaCheckin, alt: '모아농장 특별 출석체크 화면', ratio: '9 / 16' }, { src: moaStamp, alt: '출석 도장판의 보상 목록 화면', ratio: '9 / 16' }, { src: moaLeaf, alt: '낙엽 줍기 안내 팝업', ratio: '9 / 16' }, { src: moaWater, alt: '물 받기 미션 목록 화면', ratio: '3 / 4' }], body: '리워드 서비스 모아농장의 초기 구축부터 성장, 광고 수익화, 제휴, 운영 개선을 경험했습니다.', why: '디자인으로 시작해 화면이 매출과 지표에 미치는 영향을 직접 다루고 싶어 PM으로 전환했습니다. 이후 더 주도적으로 실험하고 글로벌 구독 모델까지 경험하고 싶어 이직을 결정했습니다.' },
    { period: '2020.01 – 2020.07', org: '당근마켓', mark: 'D', site: 'daangn.com', role: '인턴', body: '재학 중 SNS 채널 관리, 앱 내 이벤트 운영 등 콘텐츠 마케팅 실무를 경험했습니다.', why: '인턴 기간을 마치고 복학과 졸업 준비에 집중했습니다.', whyLabel: '이후' },
  ] as { period: string; org: string; mark: string; site?: string; what?: string; role: string; body: string; why: string; whyLabel?: string; badge?: string; photos?: { src: string; alt: string }[]; shots?: { src: string; alt: string; ratio: string }[] }[],
  educations: [
    { period: '2017 – 2022', school: '상명대학교', major: '시각디자인 전공 · 학사' },
    { period: '2013 – 2016', school: '둔산여자고등학교', major: '' },
  ],
  // 직접 쓰는 도구만 적습니다(SDK, API 같은 연동 대상은 제외).
  // use(무엇을 했는지)와 where(어느 프로젝트)는 Notion의 공개용 경력기술서에 적힌 내용만 옮겼습니다. 수치는 넣지 않았습니다.
  // level(숙련도)은 본인 판단이 필요해 비워 두었습니다. '기본' | '실무' | '능숙' 중 하나를 적으면 타일에 표시됩니다.
  // 경력기술서에 사용 사례가 없는 도구는 use와 where를 비워 두었습니다. [확인 필요]
  tools: [
    { name: 'Figma', logo: 'figma', icon: 'pen', level: '', use: '화면·아이콘·팝업을 컴포넌트와 템플릿으로 표준화', where: '모아농장 기획전' },
    { name: 'Amplitude', logo: '', icon: 'chart', level: '', use: 'AARRR 퍼널·코호트 분석, A/B 테스트', where: '베이비스토리' },
    { name: 'SQL', logo: '', icon: 'chart', level: '', use: '개발자가 작성한 쿼리를 바탕으로 대시보드 구성', where: '모아농장 핵이득몰' },
    { name: 'Redash', logo: 'redash', icon: 'chart', level: '', use: '매출 대시보드 구성, 거래처 보고', where: '모아농장 핵이득몰·기획전' },
    { name: 'Kibana', logo: 'kibana', icon: 'chart', level: '', use: '매출 대시보드 구성, 후속 기획전 판단', where: '모아농장 핵이득몰·기획전' },
    { name: 'Airbridge', logo: '', icon: 'loop', level: '', use: '광고 연동과 Postback 테스트 오류 추적', where: '모아농장 CPA 광고상품' },
    { name: 'Notion', logo: 'notion', icon: 'copy', level: '', use: '기획전 공동 템플릿으로 정보 재확인 제거', where: '모아농장 기획전' },
    { name: 'Slack', logo: '', icon: 'mail', level: '', use: '답변 추천 슬랙봇 기획', where: '모아농장 VOC 개선' },
    { name: 'Claude Code', logo: 'claude', icon: 'bulb', level: '', use: '디자인 시스템과 사이트 제작', where: '이 포트폴리오' },
    { name: 'Google AdMob', logo: 'admob', icon: 'loop', level: '', use: '', where: '' },
    { name: 'Google Sheets', logo: 'sheets', icon: 'copy', level: '', use: '', where: '' },
    { name: 'GitHub', logo: 'github', icon: 'copy', level: '', use: '', where: '' },
  ] as const,
};

// 사이트 전체 목차. 홈의 목차 섹션, 목차 카드, 상단 메뉴가 이 순서를 따릅니다.
export const contents = [
  { to: 'about', title: '소개', desc: '어떤 사람이고 어떻게 일하는지' },
  { to: 'work', title: '프로젝트', desc: '문제, 가설, 디자인, 결과 순서로 정리한 사례' },
  { to: 'system', title: '디자인 시스템', desc: '이 사이트를 만든 토큰, 컴포넌트, 모션 규칙' },
  { to: 'contact', title: '연락처', desc: '함께 일할 방법' },
];

export type Category = 'growth' | 'creative' | 'crm';

// 회사 단위 타임라인. 최신 순서입니다.
export type CompanyId = 'worxphere' | 'sesac' | 'pixo' | 'buzzni' | 'personal';
// mark는 로고 파일을 받기 전까지 쓰는 이니셜 마크입니다. 회사 규모와 인원은 확인된 자료가 없어 적지 않았습니다. [확인 필요]
export const companies: { id: CompanyId; name: string; mark: string; period: string; role: string; what?: string; site?: string; note?: string }[] = [
  { id: 'worxphere', name: '웍스피어', mark: 'W', period: '2026.10 – 현재', role: '프로젝트 매니저 · 사업개발', what: '운영, 콘텐츠, 캠페인과 CRM, ESG 과제를 다루는 곳입니다. 회사 소개는 확인 후 채웁니다.' },
  { id: 'sesac', name: 'SeSAC 데이터 분석', mark: 'S', period: '2026.07 – 2026.10', role: '교육 과정 수료 · 팀 프로젝트', what: '서울경제진흥원 청년취업사관학교 새싹의 데이터 분석 부트캠프입니다. 420시간 과정을 수료했고, 과정 중 팀 프로젝트로 호텔 검색 행동을 분석했습니다.' },
  { id: 'pixo', name: '픽소 · 베이비스토리', mark: 'P', period: '2026.03 – 2026.07', role: 'Business PO', what: '임신과 아기의 성장 기록을 사진으로 꾸며 남기는 글로벌 육아 앱 Baby Story(베이비스토리)를 만드는 회사입니다. 북미 사용자 비중이 높고, AI 아기 사진 서비스로 방향을 바꾸는 시기에 합류했습니다.', site: 'babystoryapp.com' },
  { id: 'buzzni', name: '버즈니 · 모아농장', mark: 'B', period: '2022.09 – 2026.03', role: 'Product Designer → Product Manager', what: '여러 홈쇼핑과 T커머스 채널의 방송과 상품을 한곳에 모아 보여 주는 모바일 홈쇼핑 포털 앱 홈쇼핑모아를 만드는 회사입니다. 모아농장은 그 앱 안에서 작물을 키우면 실제 상품을 받는 리워드형 게임 서비스입니다.', site: 'buzzni.com' },
  { id: 'personal', name: '개인 프로젝트', mark: '개', period: '개인 작업', role: '직접 기획하고 만든 작업', what: 'GitHub에 올려 둔 개인 작업 중 정리가 끝난 것부터 싣습니다.' },
];

// 사례 본문에 넣는 그래프입니다. 문서에 적힌 값만 넣고, 0에서 시작하는 막대로만 그립니다.
export type ChartSpec =
  | { kind: 'grouped'; title: string; unit: string; series: string[]; groups: { label: string; values: number[] }[]; band?: { label: string; min: number; max: number }; note?: string; decimals?: number }
  | { kind: 'hbars'; title: string; rows: { label: string; value: number; display: string; detail?: string }[]; max: number; note?: string };

// 사례 본문의 시각 블록입니다. 문서에 있는 내용만 넣습니다.
export type Block =
  | { kind: 'stats'; items: { value: string; label: string; sub?: string }[] }
  | { kind: 'cards'; items: { title: string; text: string; tag?: string }[] }
  | { kind: 'steps'; items: { title: string; text: string }[] }
  | { kind: 'flow'; items: string[] }
  | { kind: 'compare'; before: { title: string; items: string[] }; after: { title: string; items: string[] } }
  | { kind: 'callout'; label: string; text: string };

export type Section = { id: string; title: string; body: string[]; blocks?: Block[]; images?: { src: string; alt: string }[]; charts?: ChartSpec[] };

export type Project = {
  id: string;
  company: CompanyId;
  // 'published': 사례 페이지가 있음. 'draft': 제목과 한 줄 설명만 보이고 "정리 중"으로 표시됨.
  status: 'published' | 'draft';
  category: Category;
  title: string;
  summary: string;
  role: string;
  roleScope?: string; // 목록 카드의 태그용 짧은 역할 범위 (쉼표로 나열하지 않고, role을 한 구로 요약)
  teamSize?: number; // 목록 카드의 태그용 협업 인원수 (team 필드의 합계와 같아야 함)
  team?: string; // 사례 본문의 '한눈에 보기' 팀 구성을 그대로 옮긴 것. 근거가 없으면 비워 둡니다.
  period: string;
  tags: string[];
  metrics: { label: string; value?: string }[]; // 값은 확인된 자료에 있는 것만 적습니다.
  badge?: string; // 사례 머리글의 종류 라벨
  note?: string; // 지표 아래 출처와 한계 문구
  sections: Section[];
  creatives?: { variant: string; hook: string; body: string; cta: string }[];
};

const published: Project[] = [
  ...careerCases,
  {
    id: 'pixo-behavior',
    company: 'pixo',
    status: 'published',
    category: 'growth',
    title: '구독 퍼널 개선 및 AI 기능 운영',
    summary: 'AI 결과물을 충분히 경험하기 전에 페이월에 도달해 생기던 온보딩 이탈을, 흐름 재설계와 생성 정책 조정으로 줄인 과제.',
    role: 'Business PO',
    roleScope: 'Business PO 단독',
    period: '2026.03 – 2026.07',
    tags: ['퍼널 분석', '코호트', 'A/B 테스트', '페이월', 'AI 기능 운영'],
    metrics: [
      { label: '구독 페이지 도달률 (온보딩 시작 → 구독 페이지)', value: '68.3% → 77.4%' },
      { label: '구독 페이월 Total Conversion · control → iteration', value: '5.02% → 7.07%' },
    ],
    note: '구독 페이지 도달률은 이력서 기준 수치(2026.05–06, 배포 후 Trial 취소 사용자 33명 행동 분석 포함)이며, 페이월 Total Conversion은 Amplitude 대시보드 캡처(2026.04.17–06.16) 기준입니다. 최종 결제 전환의 통계적 유의성은 짧은 관찰 기간 안에서 확인하지 못했습니다.',
    sections: [
      {
        id: 'overview',
        title: '한눈에 보기',
        blocks: [{ kind: 'stats', items: [{ value: '2026.05 – 06', label: '세부 기간', sub: '픽소 재직 2026.03–07 중' }, { value: 'Business PO', label: '역할' }, { value: 'Trial 취소 33명', label: '행동 분석 규모' }] }],
        body: ['글로벌 육아 기록 앱 Baby Story(베이비스토리)에서 구독 정책과 AI 사진 생성 기능을 운영했습니다. Amplitude의 Funnel·Cohort로 온보딩·페이월·구독 퍼널을 분석해 이탈 원인을 정의하고, Product·Engineering 조직과 함께 개발·QA·출시를 조율했습니다.'],
      },
      {
        id: 'problem',
        title: '문제',
        body: ['사용자가 AI 결과물을 충분히 경험하기 전에 페이월에 도달해 온보딩 중 이탈이 발생했습니다. 구독 전환을 가르는 핵심 요인을 구분할 필요가 있었습니다.'],
      },
      {
        id: 'approach',
        title: '접근',
        blocks: [{ kind: 'steps', items: [
          { title: '퍼널 분석', text: 'Amplitude로 온보딩 시작 → 구독 페이지 → 완료 이벤트까지 단계별 이탈을 분석했습니다.' },
          { title: '흐름 재설계', text: 'AI 결과물을 먼저 경험한 뒤 구독을 제안하도록 흐름을 바꾸고, 생성 상태와 실패 대응 같은 운영 정책을 함께 정의했습니다.' },
          { title: '생성 횟수 조정', text: '무료 생성 횟수를 먼저 늘려 체험을 유도했고, 이후 생성 비용과 사용량을 모니터링하며 다시 줄였습니다.' },
          { title: '취소 사용자 분석', text: '배포 후 Trial 취소 사용자 33명의 행동을 분석해 결과물 품질, 반복 사용 가치, 가격을 후속 실험 변수로 정리했습니다.' },
        ] }],
        body: [],
        images: [
          { src: pixoAppHome, alt: 'Baby Story 앱 홈 화면. 하단 탭에 AI 포트레이트·아트워크·스토리가 있고, 상단에 아트워크 배너와 내 디자인 목록이 보입니다.' },
          { src: pixoAiPortraitTheme, alt: 'AI 포트레이트 테마 상세 화면(오로라 장미). "지금 만들기" 버튼으로 생성을 시작하고, 하단에 내 디자인 목록이 이어집니다. 제가 운영을 맡았던 AI 생성·구독 흐름이 실제로 보이는 화면입니다.' },
          { src: pixoAiPortraitCatalog, alt: '아버지날 테마 생성 결과물 목록 화면. 같은 아기 사진으로 만든 여러 컨셉(꼬마 셰프, 출근룩, 꼬마 도우미, 루키 등)이 그리드로 보입니다. 구독 전 사용자가 페이월에 닿기 전에 보는 결과물의 다양성을 보여 줍니다.' },
        ],
      },
      {
        id: 'result',
        title: '결과',
        charts: [{ kind: 'grouped', title: '구독 페이월 Total Conversion · 2026.04.17–06.16', unit: '%', decimals: 2, series: ['control', 'iteration'], groups: [{ label: 'view_subscribe → 구독 시작/결제', values: [5.02, 7.07] }], note: 'control 1,553명 중 78명, iteration 947명 중 67명이 전환했습니다. Amplitude 대시보드 캡처 기준입니다.' }],
        blocks: [
          { kind: 'stats', items: [{ value: '68.3% → 77.4%', label: '구독 페이지 도달률', sub: '+9.1%p' }, { value: '59.6% vs 42.2%', label: '온보딩 → 첫 생성 전환율', sub: '구독 유저 vs 미구독 유저, +17%p' }, { value: '24.0% vs 17.6%', label: '생성 1~5회 누적 전환율', sub: '구독 유저 vs 미구독 유저' }] },
          { kind: 'callout', label: '해석', text: '구독 유저는 첫 생성 전환율이 17%p 더 높았지만, 그 이후 단계의 생성 전환율은 오히려 미구독 유저 쪽이 소폭 높게 나타났습니다. 누적 전환율 차이(24.0% vs 17.6%)는 이후 단계가 아니라 첫 진입 장벽에서 갈렸습니다.' },
          { kind: 'callout', label: '한계', text: '페이월 Total Conversion은 같은 기간 두 그룹의 모수가 달라(1,553명 vs 947명) 통계적 유의성을 확인하지 않았습니다. 최종 결제 전환까지의 인과는 단정하지 않고, 구독 페이지 도달률 개선까지만 결과로 말합니다.' },
        ],
        body: ['온보딩 시작부터 구독 페이지까지의 도달률이 68.3%에서 77.4%로 9.1%p 올랐습니다. 페이월 이후 전환도 iteration 쪽이 높게 나타났지만, 이 비교는 유의성을 확인하지 않은 관찰입니다.'],
        images: [
          { src: pixoAbPaywall, alt: 'Amplitude 대시보드: Portraits 페이월 이터레이션 전환 비교 (control 5.02% vs iteration 7.07%)' },
          { src: pixoConversionTrend, alt: '같은 시기 구독 전환율 추이 캡처. 빨간 박스는 작성자가 특정 구간을 강조하기 위해 표시한 것으로, 정확한 변경 시점과 표본 조건은 확인되지 않았습니다.' },
          { src: pixoFunnelBreakdown, alt: 'Amplitude 대시보드: 온보딩 이후 구독 vs 미구독 유저의 생성 횟수별 전환 비교, 생성 횟수 조정 전후 퍼널' },
        ],
      },
      {
        id: 'next',
        title: '한계와 다음 단계',
        body: ['최종 결제 전환의 통계적 유의성은 짧은 관찰 기간 안에서 확인하지 못해, 구독 페이지 도달률 개선까지만 결과로 말합니다.', '결과물 품질, 반복 사용 가치, 가격, Trial 조건을 후속 실험 변수로 정리했습니다.'],
        images: [
          { src: pixoStudioBeforeAfter, alt: '스튜디오 테마 전후 비교 화면. 원본 사진과 AI 생성 결과를 슬라이더로 비교해 보여 줍니다. Trial 취소 사용자 분석에서 변수로 정리한 "결과물 품질"이 실제로 어떤 식으로 노출되는지 보여 주는 화면입니다.' },
        ],
      },
    ],
  },
  {
    id: 'hotel-zero-results',
    company: 'sesac',
    status: 'published',
    category: 'growth',
    title: '호텔 검색 0건 이후 행동 분석',
    summary: '일본 호텔 검색에서 결과가 0건이 된 뒤의 재검색 행동을 분석하고, 실제로 실험할 안내 기능 후보를 정리한 팀 프로젝트.',
    role: '새싹 데이터 분석 2팀 · 담당 역할 [확인 필요]',
    roleScope: '팀 프로젝트 · 역할 확인 필요',
    team: '새싹 데이터 분석 2팀',
    period: '[기간 확인 필요] · 최종 발표 2026.09.09',
    badge: '새싹 팀 프로젝트',
    tags: ['검색 로그', '재검색 유형', 'A/B 테스트 설계'],
    metrics: [
      { label: '검색 중 결과 0건 비율 · 147/296건', value: '49.7%' },
      { label: '0건 직후 결과 회복 · 24/140건', value: '17.1%' },
      { label: '0건 후 호텔 상세 진입 · 14/140건', value: '10.0%' },
    ],
    note: '수치는 팀 프로젝트의 비식별 원본 로그(사용자 41명, 검색 세션 43개, 검색 296건) 기준입니다. 표본이 작아 전체 이용자를 대표한다고 말할 수 없습니다.',
    sections: [
      { id: 'service', title: '서비스 소개', body: ['StayTrace는 일본 호텔을 찾는 과정에서 검색 의도, 검색 조건, 결과 노출, 상세 조회, 찜, 예약까지의 행동을 이벤트 로그로 기록하는 연구용 웹앱입니다. 실제 예약 사이트와 비슷한 자유 탐색 흐름을 제공합니다.', '사용자는 등록, 검색, 결과 확인과 필터·정렬, 호텔 상세, 리뷰와 찜, 예약 확인 순서로 이동합니다. 호텔은 일본 호텔을 흉내 낸 가상 데이터 180개이고, 실제 결제와 개인정보는 다루지 않습니다.', '모든 행동은 SQLite 이벤트 로그에 저장됩니다. 관리자 화면에서 재검색 횟수, 검색 무결과율, 노출 대비 클릭, 예약 전환 같은 지표와 시간순 행동 경로를 보고 CSV로 내려받을 수 있습니다.', '이 웹앱은 새싹 팀 프로젝트 저장소에 있는 서비스입니다. 아래 분석에 쓴 원본 로그와의 관계와 제가 맡은 범위는 [확인 필요]입니다.'] },
      { id: 'problem', title: '문제', charts: [{ kind: 'hbars', title: '0건 이후 행동 · 비식별 원본 로그', max: 100, rows: [{ label: '검색 296건 중 결과 0건', value: 49.7, display: '49.7%', detail: '147건' }, { label: '0건 147건 중 다음 검색으로 이어짐', value: 95.2, display: '95.2%', detail: '140건' }, { label: '0건 후 재검색 140건 중 바로 결과 회복', value: 17.1, display: '17.1%', detail: '24건' }, { label: '0건 후 재검색 140건 중 호텔 상세 진입', value: 10.0, display: '10.0%', detail: '14건' }], note: '사용자 41명, 검색 세션 43개, 검색 296건의 작은 표본입니다. 전체 이용자를 대표한다고 말할 수 없습니다.' }], body: ['일본 여행을 준비하는 한국인의 호텔 검색 296건 가운데 147건, 49.7%가 결과 0건이었습니다.', '이 중 140건, 95.2%는 다시 검색으로 이어졌습니다. 그러나 바로 다음 검색에서 결과가 회복된 경우는 24건, 17.1%였고 호텔 상세 진입은 14건, 10.0%였습니다.', '사용자가 재검색을 포기하는 것이 아니라, 재검색을 계속해도 결과 회복과 상세 탐색까지 이어지지 않는 것이 문제였습니다.'] },
      { id: 'goal', title: '목표', body: ['결과 0건 이후의 행동을 재검색 방법별로 나눠 보고, 어떤 안내를 먼저 실험할지 정합니다.', '효과를 증명하는 것이 아니라 실제 A/B 테스트 후보를 근거와 함께 좁히는 것이 목표였습니다.'] },
      { id: 'constraint', title: '제약', body: ['원본 데이터는 사용자 41명, 검색 세션 43개, 검색 296건으로 작습니다. 전체 이용자를 대표하는지 확인할 수 없습니다.', '1,000명과 10,000명 합성 데이터는 원본의 구조와 행동 패턴을 바탕으로 만든 시뮬레이션입니다. 지표 계산 구조와 실험 구조를 점검하는 데만 쓰고, 효과나 인과관계의 근거로 쓰지 않았습니다.'] },
      { id: 'approach', title: '접근', body: ['먼저 지표를 분리했습니다. 재검색 전환율(0건 검색 중 다음 검색으로 이어진 비율), 즉시 회복률(0건 직후 다음 검색에서 결과가 나온 비율), 세션 최종 회복률, 상세 진입률은 분모가 달라 서로 직접 비교하지 않았습니다.', '같은 세션에서 0건 검색과 바로 다음 검색을 한 쌍으로 묶어 140개 전이를 만들고, 6개 재검색 유형으로 중복 없이 분류했습니다. 동일조건 반복 53건, 조건 완화 41건, 지역 변경 24건, 검색어 수정 10건, 조건 강화 10건, 혼합 변경 2건입니다.', '원본에서 회복이 관찰된 유형은 지역 변경 10/24건(41.7%), 검색어 수정 3/10건(30.0%), 조건 완화 11/41건(26.8%)이었습니다. 지역 변경 표본은 24건뿐이고 사용자가 직접 방법을 고른 결과이므로, 기능의 효과가 아니라 실험 후보를 정하는 탐색적 근거로만 해석했습니다.', '이 관찰을 가격 범위 확대, 요구 옵션 수 감소, 인접지역 확대라는 세 가설로 옮기고, 행동 기반 사용자 유형(조건 고수형, 위치 유연형 등)별로 어떤 안내를 먼저 실험할지 나눴습니다.'] },
      { id: 'result', title: '결과', body: ['합성 데이터에서 가격 범위 확대는 지지되지 않았습니다. 즉시 회복률이 가격 유지군 19.6%, 완화군 17.5%였습니다. 옵션 수별 즉시 회복률도 18.3~20.8%로 큰 차이가 없었습니다.', '인접지역은 1,000명 합성 데이터에서 지역 변경군의 즉시 회복률이 42.7%, 유지군이 13.0%로 29.7%포인트 차이가 났지만, 상세 진입률은 9.6%와 9.8%로 비슷했습니다. 자발적으로 지역을 바꾼 사용자의 관찰값이라 제안 기능의 효과로 단정하지 않았습니다.', '세 조건을 함께 조정한 10,000명 시뮬레이션에서는 검색 0건률이 6.34%포인트 줄고 세션 최종 회복률이 6.71%포인트 늘었지만 상세 진입률은 0.27%포인트 줄었습니다. 어느 기능이 변화를 만들었는지 구분할 수 없어, 측정 지표의 방향을 점검한 결과로만 정리했습니다.', '산출물은 지표 정의서, 재검색 유형 분류, 가설별 실험 설계, 최종 대시보드와 발표 자료입니다.'] },
      { id: 'next', title: '다음 단계', body: ['가격·옵션·지역 안내를 하나씩 분리해 대조군과 실험군으로 나눈 실제 A/B 테스트를 진행해야 합니다.', '제안 노출, 선택, 조건 변경, 결과 회복, 상세 진입, 예약까지 이어지는 로그를 함께 모아야 검색 회복이 예약 전환으로 이어지는지 확인할 수 있습니다.'] },
    ],
  },
];

// 실제 경력의 사례 후보. 공개용 경력기술서에 있는 제목과 기간만 옮겼고, 수치와 본문은 검토 후 채웁니다.
const draft = (id: string, company: CompanyId, category: Category, title: string, summary: string, period: string, role: string, tags: string[]): Project => ({
  id, company, status: 'draft', category, title, summary, period, role, tags, metrics: [], sections: [],
});
const drafts: Project[] = [
  draft('worxphere-crm', 'worxphere', 'crm', 'CRM 캠페인', '어떤 사용자에게 어떤 메시지를 왜 보냈는지는 정리 중입니다.', '정리 중', '정리 중', ['CRM']),
  draft('moa-ad-mission', 'buzzni', 'growth', '광고 미션 시작 전 이탈 개선', '시작 전에 떠나는 사용자를 줄이기 위해 광고 미션의 진입 방식을 다시 설계한 과제.', '2024.09 – 2024.12', '정책, 사용자 흐름, 미션 UX', ['광고 수익화', '미션 UX']),
  draft('moa-entry', 'buzzni', 'growth', '초기 진입 화면 개선', '작물 선택과 로그인 단계의 이탈을 리뷰와 안내로 줄인 과제.', '정리 중', '정리 중', ['온보딩', 'VOC']),
  draft('moa-admin-assets', 'buzzni', 'creative', '기획전 어드민과 디자인 자산 표준화', '반복되던 기획전 세팅과 디자인 요청을 컴포넌트, 템플릿, 설정 화면으로 바꾼 과제.', '2025.01 – 2025.02', '요구사항 정의, Figma 자산 표준화', ['디자인 자산', '운영 효율화']),
  draft('farminfo-landing', 'buzzni', 'growth', '모아농장 제휴 B2B 랜딩페이지', '제휴 문의를 받기 위해 지표, 사례, 진행 절차, FAQ, 문의 순서로 구성한 B2B 랜딩페이지.', '2026.01', '정리 중', ['랜딩페이지', 'B2B']),
  draft('chat-memory', 'personal', 'growth', 'AI 캐릭터챗 장기기억 프로토타입', '대화를 기억으로 저장해 다음 대화에 불러오는 캐릭터챗 MVP. 장기기억 검색, 반응형 화면, 어드민 화면을 다룬 개인 프로젝트.', '2026.09', '정리 중', ['AI 캐릭터챗', '프로토타입']),
  draft('weekly-report-habit', 'personal', 'growth', '습관 형성을 돕는 회고 웹앱', '일일·주간 회고를 이어 쓰게 하는 연속 작성 기록, 365일 활동 그리드, 스트릭 보호 장치를 만든 웹앱.', '2026.01', '정리 중', ['리텐션 장치', '스트릭']),
];

// 그로스 디자이너로 먼저 보여 줄 대표 사례입니다. 순서대로 Work 맨 위에 나옵니다.
export const featuredIds = ['moa-friend-invite', 'worx-instatoon', 'moa-ad-inventory'];
export const projects: Project[] = [...drafts, ...published];
export const publishedProjects = published;

export const categoryLabel: Record<Category, string> = { growth: '그로스 실험', creative: '광고 소재', crm: 'CRM' };
