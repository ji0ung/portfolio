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

// All portfolio content lives here. Replace the bracketed placeholders with real content.
// Every project below is a CONCEPT project: no real company, user research or performance numbers.

export const profile = {
  name: '손지영',
  role: '그로스 마케터 + 디자이너',
  headline: '실험으로 묻고,\n디자인으로 답합니다',
  intro:
    '지표를 움직이는 가설을 세우고, 그 가설을 검증할 화면과 광고 소재를 직접 만듭니다. 숫자와 시각물을 한 사람이 다루기 때문에 실험 한 바퀴가 짧습니다.',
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
  lead: '디자이너로 시작해, 만든 화면이 지표를 움직이는지까지 책임지게 된 사람입니다.',
  paragraphs: [
    '시각디자인 전공 후 디자이너로 시작해, 지금은 이탈 구간을 찾아 화면과 보상 구조를 설계하고 수치로 확인합니다.',
  ],
  // 사용자가 직접 써 준 연대기입니다(2026-12-19 댓글). 수치도 사용자가 제공한 그대로입니다.
  // shots: 사용자가 올린 작업 이미지 8장을 단계에 맞춰 배치했습니다(src/assets/story). 배치는 제안이며 바꿀 수 있습니다.
  // 소개 문구 아래 가로 타임라인. 사용자가 써 준 여섯 단계(아래 eye.chapters와 같은 글)를 한 줄씩으로 줄였습니다.
  path: [
    { years: '10대', name: '그림과 크로키', role: '인체를 그리며 작은 차이를 관찰' },
    { years: '20대', name: '상명대 시각디자인', role: '공간 · 타이포그래피 · 인터랙션 디자인' },
    { years: '2020', name: '당근마켓 인턴', role: '재학 중 콘텐츠 마케팅 실무 경험' },
    { years: '2022 – 2026', name: '버즈니 · 모아농장', role: 'Product Designer → PM. MVP 베타 400명, 2주 만에 DAU 4,000명. UX 개선 · 광고 수익화 · 운영' },
    { years: '2026.03', name: '픽소 · 베이비스토리', role: 'Product Manager / Owner. 글로벌 구독 서비스' },
    { years: '2026.07', name: 'SeSAC 데이터 분석', role: '420시간 수료 · Python · 통계 검정 · 코호트 분석' },
    { years: '지금', name: '웍스피어', role: '프로젝트 매니저 · 사업개발. CRM · ESG 과제' },
  ],
  eye: {
    title: '보는 눈이 먼저 자랐습니다',
    sub: '어릴 때부터 그림으로 길러 온 관찰력을 바탕으로, 화면에서 어긋난 곳을 먼저 알아차리고 실험으로 확인합니다.',
    chapters: [
      { shots: ['portrait'], when: '10대', head: '차이를 관찰하고 그리다', lead: '초등학생 때부터 그림과 크로키를 그렸습니다.', body: '사람의 인체를 같은 비율로 그리며 작은 차이를 관찰했고, 직접 그린 그림을 판매하거나 일러스트 작업을 하며 본 것을 제 방식으로 표현했습니다.' },
      { shots: ['daeum', 'santa', 'character'], when: '20대', head: '시선을 디자인으로 구체화하다', lead: '상명대학교 시각디자인학부에서 공간 디자인과 여러 프로젝트를 경험했습니다.', body: '스케치업과 일러스트레이터를 익히고, 타이포그래피와 시각디자인을 배우며 시선을 구체적인 형태로 만드는 법을 익혔습니다. 인터랙션 디자인을 계기로 사람과 제품이 만나는 경험에도 관심을 넓혔습니다.' },
      { shots: ['lightDark'], when: '취업 후', head: '디자인을 제품으로 연결하다', lead: '2022년 버즈니 그로스팀에서 프로덕트 디자인을 시작했습니다.', body: '화면을 만드는 데서 그치지 않고, 사용자가 어디서 들어오고 무엇을 하며 다시 돌아오는지 살피며 제품의 흐름을 설계했습니다.' },
      { shots: ['gameUi'], when: '그로스', head: '감각을 실험으로 확인하다', lead: '모아농장 MVP를 기획하고 디자인하며 신규 유입과 재방문을 고민했습니다.', body: '프리토타이핑으로 베타 신청자 400명을 모았고, 출시 2주 안에 DAU 4,000명을 넘겼습니다. 떠올린 아이디어를 사용자 반응과 지표로 확인하는 일이 제 일의 방식이 되었습니다.' },
      { shots: ['entry', 'crop'], when: '모아농장', head: '사용자와 비즈니스를 함께 키우다', lead: '모아농장에서 프로덕트 디자인과 PM 역할을 맡아 UX 개선, 커머스, 광고 수익화, 운영 과제를 다뤘습니다.', body: '2024년에는 DAU가 16,493명에서 32,864명으로 두 배가 되었습니다. 사용자 경험을 세심하게 살피는 일과 서비스가 지속해서 성장할 구조를 만드는 일을 함께 해왔습니다.' },
      { shots: ['ai'], when: '지금', head: 'AI로 가능성을 더 크게 펼치다', lead: 'AI가 시각적 디테일과 상상력을 빠르게 구체화하는 시대입니다.', body: '제가 쌓아온 관찰력과 디자인 경험, 그로스와 비즈니스에 대한 이해가 AI와 만나면 더 큰 시너지를 낼 수 있다고 생각합니다. 먼저 가능성을 발견하고, 형태로 만들고, 실험으로 결과를 확인합니다.' },
    ],
  },
  strengths: [
    { title: '문제를 먼저 정합니다', body: '아이디어보다 퍼널과 VOC에서 어디가 막혔는지부터 봅니다.' },
    { title: '직접 만들어 검증합니다', body: '가설을 검증할 화면, 미션 구조, 소재를 직접 설계합니다.' },
    { title: '멈출 일을 정합니다', body: '수익이 나도 반복 가능성과 운영 공수가 맞지 않으면 확장을 멈춥니다.' },
  ],
  career: [
    { period: '2026.10 – 현재', org: '웍스피어', mark: 'W', role: '프로젝트 매니저 · 사업개발', body: '운영, 콘텐츠, 캠페인 실무를 이어 가며 CRM과 ESG 과제를 다룹니다. 이 과제들을 새로운 사업 기회와 제안으로 이어 가는 사업개발 업무를 함께 맡습니다.', why: '제 기여가 지표로 선명하게 연결되는 환경에서 장기적으로 성장하고 싶습니다.', whyLabel: '지원 이유', photos: [{ src: worxBooth, alt: '행사장 안내 데스크' }, { src: worxSession, alt: '웍스피어 포스터가 걸린 교육장의 발표 세션' }, { src: worxKnewdeal, alt: 'K-뉴딜 아카데미 사업참여 안내 자리' }, { src: worxAds, alt: '교육장에서 진행된 광고 운영 발표 세션' }] },
    { period: '2026.07 – 2026.10', org: 'SeSAC 데이터 분석 부트캠프', mark: 'S', role: '교육 과정 수료', badge: '수료 · 420시간 · 서울경제진흥원 청년취업사관학교 새싹', photos: [{ src: presentation, alt: '부트캠프 최종 발표에서 포트폴리오를 소개하는 모습' }, { src: teamCafe, alt: '팀원들과 카페에서 함께 작업하는 모습' }, { src: teamToast, alt: '팀원들과 건배하는 모습' }], body: 'AI로 끝내자! 바이브 코딩으로 배우는 데이터 분석 실전 과정을 수료했습니다. Python, 통계 검정, 코호트 분석을 체계적으로 학습하며 데이터 기반 의사결정 역량을 보강했습니다.', why: '' },
    { period: '2026.03 – 2026.07', org: '픽소 · 베이비스토리', mark: 'P', site: 'babystoryapp.com', what: '임신과 아기의 성장 기록을 사진으로 꾸며 남기는 글로벌 육아 앱 Baby Story(베이비스토리)를 만드는 회사입니다. 북미 사용자 비중이 높고, AI 아기 사진 서비스로 방향을 바꾸는 시기에 합류했습니다.', role: 'Product Manager / Owner', body: '글로벌 육아 앱의 구독 경험과 서비스 피벗을 담당했습니다.', why: '글로벌 구독 서비스의 온보딩과 유료 전환 실험을 직접 주도하고 싶어 합류했고, 회사 사정으로 2026년 7월에 퇴사했습니다.' },
    { period: '2022.09 – 2026.03', org: '버즈니 · 홈쇼핑모아, 모아농장', mark: 'B', site: 'buzzni.com', what: '여러 홈쇼핑과 T커머스 채널의 방송과 상품을 한곳에 모아 보여 주는 모바일 홈쇼핑 포털 앱 홈쇼핑모아를 만드는 회사입니다. 모아농장은 그 앱 안에서 작물을 키우면 실제 상품을 받는 리워드형 게임 서비스입니다.', role: 'Product Designer → Product Manager', shots: [{ src: moaCheckin, alt: '모아농장 특별 출석체크 화면', ratio: '9 / 16' }, { src: moaStamp, alt: '출석 도장판의 보상 목록 화면', ratio: '9 / 16' }, { src: moaLeaf, alt: '낙엽 줍기 안내 팝업', ratio: '9 / 16' }, { src: moaWater, alt: '물 받기 미션 목록 화면', ratio: '3 / 4' }], body: '리워드 서비스 모아농장의 초기 구축부터 성장, 광고 수익화, 제휴, 운영 개선을 경험했습니다.', why: '디자인으로 시작해 화면이 매출과 지표에 미치는 영향을 직접 다루고 싶어 PM으로 전환했습니다. 이후 더 주도적으로 실험하고 글로벌 구독 모델까지 경험하고 싶어 이직을 결정했습니다.' },
    { period: '2020.01 – 2020.07', org: '당근마켓', mark: 'D', role: '인턴', body: '재학 중 콘텐츠 마케팅 실무를 경험했습니다.', why: '인턴 기간을 마치고 복학과 졸업 준비에 집중했습니다.', whyLabel: '이후' },
  ] as { period: string; org: string; mark: string; site?: string; what?: string; role: string; body: string; why: string; whyLabel?: string; badge?: string; photos?: { src: string; alt: string }[]; shots?: { src: string; alt: string; ratio: string }[] }[],
  education: { period: '2017 – 2022', school: '상명대학교', major: '시각디자인 전공 · 학사' },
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
export type CompanyId = 'worxphere' | 'pixo' | 'buzzni' | 'concept';
// mark는 로고 파일을 받기 전까지 쓰는 이니셜 마크입니다. 회사 규모와 인원은 확인된 자료가 없어 적지 않았습니다. [확인 필요]
export const companies: { id: CompanyId; name: string; mark: string; period: string; role: string; what?: string; site?: string; note?: string }[] = [
  { id: 'worxphere', name: '웍스피어', mark: 'W', period: '2026.10 – 현재', role: '프로젝트 매니저 · 사업개발', what: '운영, 콘텐츠, 캠페인과 CRM, ESG 과제를 다루는 곳입니다. 회사 소개는 확인 후 채웁니다.' },
  { id: 'pixo', name: '픽소 · 베이비스토리', mark: 'P', period: '2026.03 – 2026.07', role: 'Product Manager / Owner', what: '임신과 아기의 성장 기록을 사진으로 꾸며 남기는 글로벌 육아 앱 Baby Story(베이비스토리)를 만드는 회사입니다. 북미 사용자 비중이 높고, AI 아기 사진 서비스로 방향을 바꾸는 시기에 합류했습니다.', site: 'babystoryapp.com' },
  { id: 'buzzni', name: '버즈니 · 모아농장', mark: 'B', period: '2022.09 – 2026.03', role: 'Product Designer → Product Manager', what: '여러 홈쇼핑과 T커머스 채널의 방송과 상품을 한곳에 모아 보여 주는 모바일 홈쇼핑 포털 앱 홈쇼핑모아를 만드는 회사입니다. 모아농장은 그 앱 안에서 작물을 키우면 실제 상품을 받는 리워드형 게임 서비스입니다.', site: 'buzzni.com' },
  { id: 'concept', name: '콘셉트 프로젝트', mark: 'C', period: '개인 작업', role: '실제 회사와 무관한 연습 과제' },
];

export type Section = { id: string; title: string; body: string[] };

export type Project = {
  id: string;
  company: CompanyId;
  // 'published': 사례 페이지가 있음. 'draft': 제목과 한 줄 설명만 보이고 "정리 중"으로 표시됨.
  status: 'published' | 'draft';
  category: Category;
  title: string;
  summary: string;
  role: string;
  period: string;
  tags: string[];
  metrics: { label: string }[]; // values are intentionally not invented
  sections: Section[];
  creatives?: { variant: string; hook: string; body: string; cta: string }[];
};

const published: Project[] = [
  {
    id: 'subscription-funnel',
    company: 'concept',
    status: 'published',
    category: 'growth',
    title: '구독 전환 퍼널 실험',
    summary: '무료 체험에서 유료 구독으로 넘어가는 구간을 가설 단위로 쪼개 실험한 콘셉트 프로젝트.',
    role: '그로스 마케터 · 실험 설계와 화면 디자인',
    period: '[기간]',
    tags: ['퍼널', 'A/B 테스트', '온보딩'],
    metrics: [{ label: '체험 → 유료 전환율' }, { label: '결제 화면 이탈률' }, { label: '실험 1회 소요 기간' }],
    sections: [
      { id: 'problem', title: '문제', body: ['무료 체험 가입은 늘지만 유료 전환이 따라오지 않는 상황을 가정했습니다.', '어느 단계에서 사용자가 빠지는지 구간별로 나눠 보지 않으면, 화면을 고쳐도 무엇이 효과였는지 알 수 없습니다.'] },
      { id: 'goal', title: '목표', body: ['전환 구간을 "가치 경험", "요금 이해", "결제" 세 단계로 나누고, 단계마다 하나의 가설만 검증합니다.'] },
      { id: 'constraint', title: '제약', body: ['개발 리소스 없이 마케터가 직접 바꿀 수 있는 범위(문구, 화면 순서, 소재)로 실험을 한정했습니다.', '표본이 작은 구간은 통계적 판단을 미루고 정성 관찰로 대체합니다.'] },
      { id: 'approach', title: '접근', body: ['가설마다 "무엇을 바꾸고, 어떤 지표가, 어느 방향으로 움직이면 채택하는지"를 실험 전에 적었습니다.', '요금 화면은 선택지 수를 줄인 안과 비교표를 강조한 안을 직접 디자인해 비교합니다.', '광고 소재의 약속과 랜딩 첫 화면의 문구를 일치시켜 기대 불일치를 줄입니다.'] },
      { id: 'result', title: '결과', body: ['콘셉트 프로젝트라 실제 성과 수치는 없습니다. 위 지표 칸은 실제 사례로 바꿀 때 채웁니다.', '산출물은 실험 설계서 양식, 요금 화면 2안, 소재와 랜딩의 문구 대응표입니다.'] },
      { id: 'next', title: '다음 단계', body: ['채택된 안을 디자인 시스템 컴포넌트로 옮겨 다음 실험의 제작 시간을 줄입니다.'] },
    ],
  },
  {
    id: 'instagram-creative-system',
    company: 'concept',
    status: 'published',
    category: 'creative',
    title: '인스타그램 광고 소재 시스템',
    summary: '후킹 문장, 본문, 행동 유도를 블록으로 나눠 소재를 빠르게 변주하는 콘셉트 프로젝트.',
    role: '디자이너 · 소재 템플릿과 변주 규칙',
    period: '[기간]',
    tags: ['인스타그램', '변주 규칙', '템플릿'],
    metrics: [{ label: '소재당 제작 시간' }, { label: '클릭률' }, { label: '주간 테스트 소재 수' }],
    sections: [
      { id: 'problem', title: '문제', body: ['소재를 매번 처음부터 만들면 테스트할 수 있는 가설 수가 제작 속도에 묶입니다.', '소재마다 생김새가 달라 무엇이 성과 차이를 만들었는지 비교하기 어렵습니다.'] },
      { id: 'goal', title: '목표', body: ['한 번에 한 요소만 바꾼 소재를 같은 틀에서 찍어 낼 수 있게 합니다.'] },
      { id: 'constraint', title: '제약', body: ['피드 4:5 비율 한 가지로 시작합니다.', '작은 화면에서 읽히도록 한 장에 문장 하나만 둡니다.'] },
      { id: 'approach', title: '접근', body: ['소재를 후킹 문장, 본문, 행동 유도 세 블록으로 나누고 블록마다 글자 크기와 위치를 고정했습니다.', '변주는 후킹 문장만 바꾸는 A, 배색만 바꾸는 B, 행동 유도만 바꾸는 C로 구분해 이름에 남깁니다.', '아래 소재는 이 포트폴리오의 토큰으로 만든 예시입니다.'] },
      { id: 'result', title: '결과', body: ['콘셉트 프로젝트라 실제 성과 수치는 없습니다.', '산출물은 4:5 템플릿, 변주 이름 규칙, 소재 검수 체크리스트입니다.'] },
      { id: 'next', title: '다음 단계', body: ['릴스와 스토리 비율(9:16)로 템플릿을 넓힙니다.'] },
    ],
    creatives: [
      { variant: 'A · 후킹 문장', hook: '첫 주에 그만두는 이유는 의지가 아닙니다', body: '[서비스가 해결하는 문제 한 줄]', cta: '무료로 시작하기' },
      { variant: 'B · 배색', hook: '첫 주에 그만두는 이유는 의지가 아닙니다', body: '[서비스가 해결하는 문제 한 줄]', cta: '무료로 시작하기' },
      { variant: 'C · 행동 유도', hook: '첫 주에 그만두는 이유는 의지가 아닙니다', body: '[서비스가 해결하는 문제 한 줄]', cta: '3분 만에 확인하기' },
      { variant: 'A2 · 후킹 문장', hook: '계획은 세웠는데 시작을 못 했다면', body: '[서비스가 해결하는 문제 한 줄]', cta: '무료로 시작하기' },
    ],
  },
  {
    id: 'crm-onboarding',
    company: 'concept',
    status: 'published',
    category: 'crm',
    title: 'CRM 온보딩 메시지 재설계',
    summary: '가입 후 첫 일주일의 메시지를 행동 기준으로 다시 짠 콘셉트 프로젝트.',
    role: '그로스 마케터 · 시나리오 설계와 메시지 디자인',
    period: '[기간]',
    tags: ['CRM', '리텐션', '메시지'],
    metrics: [{ label: '7일 리텐션' }, { label: '메시지 오픈율' }, { label: '수신 거부율' }],
    sections: [
      { id: 'problem', title: '문제', body: ['가입 후 메시지가 날짜 기준으로만 나가면, 이미 핵심 기능을 쓴 사람과 아직 안 쓴 사람이 같은 내용을 받습니다.'] },
      { id: 'goal', title: '목표', body: ['사용자가 한 행동과 아직 하지 않은 행동을 기준으로 다음 메시지를 정합니다.'] },
      { id: 'constraint', title: '제약', body: ['하루에 메시지 하나를 넘기지 않습니다.', '야간 발송을 하지 않습니다.'] },
      { id: 'approach', title: '접근', body: ['첫 일주일의 핵심 행동 세 가지를 정하고, 행동별로 "했을 때"와 "안 했을 때" 메시지를 나눴습니다.', '메시지 한 통에는 행동 하나만 요청합니다.', '푸시, 이메일, 앱 내 배너의 문구와 이미지를 같은 템플릿으로 맞췄습니다.'] },
      { id: 'result', title: '결과', body: ['콘셉트 프로젝트라 실제 성과 수치는 없습니다.', '산출물은 시나리오 지도, 메시지 템플릿, 발송 규칙표입니다.'] },
      { id: 'next', title: '다음 단계', body: ['이탈 조짐이 보이는 사용자를 위한 복귀 시나리오를 추가합니다.'] },
    ],
  },
];


// 실제 경력의 사례 후보. 공개용 경력기술서에 있는 제목과 기간만 옮겼고, 수치와 본문은 검토 후 채웁니다.
const draft = (id: string, company: CompanyId, category: Category, title: string, summary: string, period: string, role: string, tags: string[]): Project => ({
  id, company, status: 'draft', category, title, summary, period, role, tags, metrics: [], sections: [],
});
const drafts: Project[] = [
  draft('worxphere-crm', 'worxphere', 'crm', 'CRM [과제명 입력 필요]', '[어떤 사용자에게 어떤 메시지를 왜 보냈는지 입력 필요]', '[기간]', '[역할]', ['CRM']),
  draft('worxphere-esg', 'worxphere', 'growth', 'ESG [과제명 입력 필요]', '[과제의 목표와 맡은 범위 입력 필요]', '[기간]', '[역할]', ['ESG']),
  draft('pixo-behavior', 'pixo', 'growth', '사용자 행동 데이터 기반 제품 개선', '퍼널과 코호트 분석으로 이탈 구간을 찾고 개선 우선순위를 정한 과제.', '2026.03 – 2026.06', 'Product Owner', ['퍼널', '코호트', 'A/B 테스트']),
  draft('moa-ad-mission', 'buzzni', 'growth', '광고 미션 시작 전 이탈 개선', '시작 전에 떠나는 사용자를 줄이기 위해 광고 미션의 진입 방식을 다시 설계한 과제.', '2024.09 – 2024.12', '정책, 사용자 흐름, 미션 UX', ['광고 수익화', '미션 UX']),
  draft('moa-shopping-live', 'buzzni', 'crm', '쇼핑라이브 참여 퍼널 개선', '알림을 설정하고도 방송에 오지 않는 구간을 보상과 CRM으로 이은 과제.', '2024.09 – 2025.02', '퍼널 분석, 미션과 보상 정책, UX/UI', ['퍼널', 'CRM', '라이브커머스']),
  draft('moa-entry', 'buzzni', 'growth', '초기 진입 화면 개선', '작물 선택과 로그인 단계의 이탈을 리뷰와 안내로 줄인 과제.', '[기간 확인 필요]', '[역할 확인 필요]', ['온보딩', 'VOC']),
  draft('moa-admin-assets', 'buzzni', 'creative', '기획전 어드민과 디자인 자산 표준화', '반복되던 기획전 세팅과 디자인 요청을 컴포넌트, 템플릿, 설정 화면으로 바꾼 과제.', '2025.01 – 2025.02', '요구사항 정의, Figma 자산 표준화', ['디자인 자산', '운영 효율화']),
];

export const projects: Project[] = [...drafts, ...published];
export const publishedProjects = published;

export const categoryLabel: Record<Category, string> = { growth: '그로스 실험', creative: '광고 소재', crm: 'CRM' };
