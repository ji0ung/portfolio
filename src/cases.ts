import type { Project } from './data';
import illGrowth from './assets/ill-growth.svg';
import illCrm from './assets/ill-crm.svg';
import p03 from './assets/cases/p03.webp';
import p04 from './assets/cases/p04.webp';
import p05 from './assets/cases/p05.webp';
import p07 from './assets/cases/p07.webp';
import p08 from './assets/cases/p08.webp';
import p09 from './assets/cases/p09.webp';
import p10 from './assets/cases/p10.webp';
import p11 from './assets/cases/p11.webp';
import p12 from './assets/cases/p12.webp';
import p13 from './assets/cases/p13.webp';
import p14 from './assets/cases/p14.webp';
import p15 from './assets/cases/p15.webp';
import p16 from './assets/cases/p16.webp';
import p17 from './assets/cases/p17.webp';
import p18 from './assets/cases/p18.webp';
import p19 from './assets/cases/p19.webp';
import p20 from './assets/cases/p20.webp';
import p21 from './assets/cases/p21.webp';
import p22 from './assets/cases/p22.webp';
import p23 from './assets/cases/p23.webp';
import p24 from './assets/cases/p24.webp';
import p25 from './assets/cases/p25.webp';
import moaDsColor from './assets/cases/moa-design-system-color.webp';
import moaDsIcons from './assets/cases/moa-design-system-icons.webp';
import moaDsBadges from './assets/cases/moa-design-system-badges.webp';
import moaDsInput from './assets/cases/moa-design-system-input.webp';
import moaDsButtonStates from './assets/cases/moa-design-system-button-states.webp';
import moaDsDaynight from './assets/cases/moa-design-system-daynight.webp';
import moaDsJondeugiGrowth from './assets/cases/moa-design-system-jondeugi-growth.webp';
import moaDsNamhaeGrowth from './assets/cases/moa-design-system-namhae-growth.webp';
import worxEsgCoverSojae1 from './assets/cases/worx-esg-cover-sojae1.webp';
import worxEsgCoverSojae3 from './assets/cases/worx-esg-cover-sojae3.webp';
import worxEsgProcessRaw from './assets/cases/worx-esg-process-raw.webp';
import worxEsgProcessFinal from './assets/cases/worx-esg-process-final.webp';
import moaEntryShot from './assets/story/03-moa-entry.webp';
import moaCropShot from './assets/story/04-moa-crop.webp';

// 제출 포트폴리오(26쪽)와 이력서에서 옮긴 사례입니다. 수치는 원문 그대로이며, 확인이 필요한 부분은 [확인 필요]로 남겼습니다.
// 쪽 번호는 제출 포트폴리오 PDF 기준입니다. 아직 공개 전이므로 이 파일에서 문장과 이미지를 바로 고치면 됩니다.
const fig = (src: string, page: number, what: string) => ({ src, alt: `발표 자료 ${page}쪽: ${what}` });

export const careerCases: Project[] = [

  {
    id: 'moa-mvp',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: moaDsJondeugiGrowth,
    title: '커머스형 농장 게임의 시장성 검증과 MVP',
    summary: '유입과 방문이 정체된 홈쇼핑 앱에서, 농장 게임이 통할지 가상 페이지로 먼저 확인한 뒤 MVP를 만든 과제.',
    role: '리드 PM과 함께 시장 조사와 반응 검증에 참여',
    roleScope: '시장 조사·검증 참여',
    period: '2023.05 – 2023.07',
    badge: '공개 전 검토',
    tags: ['MVP', '시장 조사', 'PMF 탐색'],
    metrics: [
      { label: '농장 오픈 알림 설정 참여 · 일주일 프리토타이핑', value: '400명' },
      { label: '알림 설정 전환', value: '10%' },
      { label: '이력서 기재: 론칭 4개월 활성 유저 · 재방문율', value: '8만 명 · 80%' },
    ],
    note: '400명과 10%는 제출 포트폴리오 3쪽 기준입니다. 8만 명과 80%는 이력서에만 있고 정의와 기간을 확인하지 못했습니다. 이력서의 MAU 60만, 일 평균 25,000명 이상, 홈쇼핑모아 이용자의 약 30%라는 서술은 서로 맞지 않아 지표 정의 확인 전에는 쓰지 않았습니다.',
    sections: [
      { id: 'problem', title: '배경과 문제', blocks: [{ kind: 'cards', items: [{ title: '산업 성숙기, 유입과 방문 정체', text: '1,300만+ 설치 기반은 있었지만 성장세가 둔화됐습니다. 생방송 중심 이용 구조라 신규·체류 확대가 필요했습니다.', tag: '문제 1' }, { title: '연계 광고·제휴 매출이 BM이자 리스크', text: '상품·고객·자체 앱은 홈쇼핑사가 보유해, 자사 성과가 약해지면 제휴가 축소·중단될 위험이 있었습니다.', tag: '문제 2' }, { title: '실시간 구매 방문 집중, 앱 내 탐색 저조', text: '사용은 생방송 확인·구매에 집중돼 체류가 짧았습니다. 방송 외에도 매일 방문할 새로운 이유가 필요했습니다.', tag: '문제 3' }] }, { kind: 'callout', label: '구조적 위험', text: '홈쇼핑사는 제휴사이자 앱으로는 경쟁 관계였고, 타사로 트래픽이 이탈할 위험이 있었습니다.' }], charts: [{ kind: 'hbars', title: '앱 MAU 규모 · 발표 자료 2쪽 기준', max: 450, rows: [{ label: 'GS SHOP', value: 420, display: '420만' }, { label: 'CJ온스타일', value: 310, display: '310만' }, { label: '홈앤쇼핑', value: 300, display: '300만' }, { label: '현대홈쇼핑', value: 250, display: '250만' }, { label: '홈쇼핑모아', value: 60, display: '60만' }], note: '수치는 제출 포트폴리오 2쪽의 그림 속 값이며, 집계 시점과 기준은 발표 자료에 적혀 있지 않습니다.' }], body: ['홈쇼핑 산업 성장이 둔화해 유입과 방문이 정체됐고, 2022년 내부 신사업이 종료되며 수익성이 나빠졌습니다. 트래픽과 매출을 다시 키울 방법이 필요했습니다.'] },
      { id: 'goal', title: '목표', body: ['Product-Market Fit을 탐색하고, 검증 테스트를 거쳐 MVP를 만드는 것이었습니다. 발표 자료에는 수치 목표가 따로 적혀 있지 않습니다.'] },
      { id: 'constraint', title: '제약', body: ['기존 신사업이 실패한 직후였고, 농장 게임이라는 형태가 낯설어 내부에 의구심이 있었습니다.', '빠른 개발과 배포 주기로 앱이 리부트되는 가운데 TF 형태로 새로 꾸려진 팀이었습니다.'] },
      { id: 'approach', title: '접근', body: ['시장 조사로 앱테크 형태의 가능성을 보고, 성공 사례를 분석했습니다. 올웨이즈의 11개월 리텐션 70~80%와 월 거래액 400억 돌파를 참고했습니다.', '실제 기능을 만들기 전에 가상 페이지로 4주간 반응을 확인했습니다. 럭키드로우 가설은 이벤트가 끝난 뒤 잔존과 구매로 이어지지 않아 접었고, 농장을 키우는 방향으로 옮겼습니다.', '프리토타이핑 페이지로 일주일 동안 농장 오픈 알림 설정을 유도해 400명이 참여했습니다.', '전략은 방문 목적을 미션과 보상 중심의 탐색으로 바꾸는 쪽이었습니다. 평균 수확 기간 60일, 아침·점심·저녁 하루 3회 방문을 기준으로 두었고, 레벨 4~5와 6~7에 이탈이 몰리는 구간을 따로 보았습니다.'], images: [fig(p03, 3, '시장 가능성 검증과 MVP'), fig(p04, 4, '방문 목적 전환 전략'), fig(p05, 5, '성장 단계별 전략')] },
      { id: 'result', title: '결과', body: ['검증 단계에서 확인된 수치는 알림 설정 400명(10% 전환)입니다. 발표 자료 5쪽의 DAU 곡선에는 수치가 없고, 이후 인력 재정비와 마케팅 중단 표기가 있습니다.', '이력서에는 마케팅 비용 없이 론칭 4개월 만에 활성 유저 8만 명, 재방문율 80%로 적혀 있지만, 정의와 집계 기준을 담은 원본 자료는 찾지 못해 참고 기록으로만 남겨 둡니다.'] },
      { id: 'system', title: '직접 운영한 디자인 시스템', body: ['MVP 이후에도 반복되는 화면 작업을 표준화하기 위해 Figma에 색상 토큰, 공용 아이콘, 뱃지·탭 컴포넌트, 인풋 상태, 버튼 상태표를 만들어 운영했습니다. 신규 이벤트나 기능을 추가할 때마다 이 기준으로 작업해, 화면마다 색과 컴포넌트가 따로 노는 일을 줄였습니다.', '미션 버튼처럼 비즈니스 조건에 따라 모양이 달라지는 요소는 참여가능·대기·불가능·보상획득 상태와 가능/불가능 조건을 교차한 상태표로 먼저 정의하고, 그 기준으로 화면을 만들었습니다.', '작물 캐릭터는 낮과 밤 배경, 레벨에 따라 커지는 성장 단계로 보상을 눈에 보이게 했습니다. 협찬 상품처럼 낯선 소재는 홍조와 수줍은 표정으로 의인화해 친근하게 만들었습니다.'], images: [{ src: moaDsColor, alt: '모아농장 Figma 색상 토큰(Primary/Secondary/System/Dim/Common Color) 스펙' }, { src: moaDsIcons, alt: '모아농장 공용 시스템 아이콘 세트' }, { src: moaDsBadges, alt: '뱃지, 카운트 N, 탭과 서브탭 컴포넌트 스펙' }, { src: moaDsInput, alt: '글자 수 제한이 있는 인풋/텍스트영역의 기본·에러·입력 중 상태' }, { src: moaDsButtonStates, alt: '미션 버튼의 상태(참여가능/대기/불가능/보상획득) × 조건(가능/불가능) 상태표' }, { src: moaDsDaynight, alt: '낮과 밤에 따라 배경이 바뀌는 농장 화면. 같은 작물 캐릭터가 시간대를 알려 줍니다.' }, { src: moaDsJondeugiGrowth, alt: '협찬 상품 캐릭터 쫀드기의 성장 단계 7종. 레벨이 오를수록 모습이 바뀌며 홍조와 표정으로 낯선 상품을 친근하게 보여 줍니다.' }, { src: moaDsNamhaeGrowth, alt: '남해 마늘 캐릭터의 성장 단계 7종. 새싹부터 수확까지 레벨에 따라 커지는 모습으로 성장 상태를 보여 줍니다.' }] },
    ],
  },
  {
    id: 'moa-ad-inventory',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: illGrowth,
    title: '광고 인벤토리 확장으로 농장 월 직접매출 4.18배',
    summary: '단순 체류형 보상을 30~90초 행동 미션으로 바꾸고, 쇼핑라이브와 점신 같은 새 수익원을 더해 광고주가 살 수 있는 상품을 늘린 과제.',
    role: '문제 정의, 광고 정책·UX 설계, 미션탭 운영 기준 표준화, 신규 수익원 제안, 쇼핑라이브 구축과 개선, 모니터링',
    roleScope: 'PM 단독',
    teamSize: 4,
    team: 'PM 1 · PD 1 · FE 1 · BE 1',
    period: '2024.09 – 2024.12',
    badge: '공개 전 검토',
    tags: ['광고 수익화', '미션 UX', '쇼핑라이브'],
    metrics: [
      { label: '농장 전체 직접매출 · 2,683만 → 1억 1,204만 원', value: '4.18배' },
      { label: '보상 신설 구좌가 활용된 광고', value: '약 234개' },
      { label: '쇼핑라이브 3개월 집행 · 매출 7,860만 원', value: '139건' },
    ],
    note: '4.18배는 광고 UX 단독 효과가 아니라 쿠팡, 직접 입점, AdMob, 점신, 코비 등 전체 직접매출 수익화의 결과이고, 비교 기준은 2024년 1월 대비 11월입니다(원문 각주). 프로젝트 기간과 기준 월이 서로 다르게 적혀 있어 이 차이는 밝히지 않은 채로 둡니다. 쇼핑라이브 지표는 30초 미션, 보상 이벤트, UX 개선이 함께 적용돼 개별 집계되지 않았습니다. 이력서에는 알림 설정과 생방송 시청이 각각 10% 상승, 분기 매출 1억 이상으로 달라, 어느 쪽이 맞는지 확인이 필요합니다.',
    sections: [
      { id: 'overview', title: '한눈에 보기', blocks: [{"kind": "stats", "items": [{"value": "2024.09 – 12", "label": "기간"}, {"value": "4명", "label": "PM 1 · PD 1 · FE 1 · BE 1"}, {"value": "3개", "label": "KPI", "sub": "광고 미션 트래픽 · CTR · 농장 광고 기여 매출"}]}], body: ['광고팀, 엔지니어링, 비즈니스와 함께 진행했습니다.'], images: [fig(p07, 7, '프로젝트 개요')] },
      { id: 'problem', title: '문제', blocks: [{"kind": "stats", "items": [{"value": "80%", "label": "농장 미션탭 진입률", "sub": "트래픽은 충분"}, {"value": "20+개", "label": "광고 선택지", "sub": "탐색 비용이 높음"}]}, {"kind": "cards", "items": [{"title": "메인 노출 구좌 부족", "text": "광고를 사려는 쪽이 원하는 메인 자리가 모자랐습니다.", "tag": "원인 1"}, {"title": "행동 가치 제한", "text": "내부 광고와 배너, 단순 체류형 미션이 중심이었습니다.", "tag": "원인 2"}, {"title": "판매 가능한 상품 제한", "text": "광고주가 사는 상품의 종류가 한정돼 있었습니다.", "tag": "원인 3"}]}], body: ['트래픽은 충분했지만 광고주가 살 만한 상품이 부족했습니다.'], images: [fig(p08, 8, '트래픽 대비 광고 인벤토리 부족')] },
      { id: 'goal', title: '목표', blocks: [{"kind": "callout", "label": "가설", "text": "같은 트래픽이라도 메인 구좌를 확보하고 행동 품질과 판매 가능한 인벤토리를 함께 늘리면 수익화로 이어질 것이라고 봤습니다."}], body: ['같은 트래픽에서 판매할 수 있는 인벤토리를 늘리는 것이 목표였습니다.'] },
      { id: 'constraint', title: '제약', blocks: [{"kind": "cards", "items": [{"title": "수익 구조", "text": "내부 광고와 체류형 미션, 배너 중심이었습니다."}, {"title": "점신 제휴", "text": "높은 수수료 때문에 내부에 우려가 있었습니다."}]}], body: [] },
      { id: 'approach', title: '접근', blocks: [{"kind": "steps", "items": [{"title": "1단계 · 인벤토리 확장", "text": "쇼핑라이브 생방송 시청형, 영상 20초 브랜드형, 이미지 배너형을 두고 광고 진입 → 30·60·90초 행동 → 완료 확인 → 보상 수령 순서로 맞췄습니다."}, {"title": "2단계 · 노출 우선순위", "text": "계약 조건, 예상 수익, 보장 노출, 운영 비용 기준으로 직접 광고를 먼저 쓰고, 없으면 코비 네트워크(CPM 1,500원)를 채웠습니다."}, {"title": "3단계 · 운영 기준 표준화", "text": "광고팀 설정 기준, 광고주 세팅 가이드, 유저 장애 보상 기준을 만들어 개별 캠페인 대응을 반복 판매 가능한 상품 운영으로 바꿨습니다."}]}, {"kind": "compare", "before": {"title": "이전", "items": ["단순 체류형 보상", "배너 중심의 수익 구조", "광고 선택지 20개 이상"]}, "after": {"title": "이후", "items": ["30~90초 행동 미션", "4종 광고 상품 카드", "노출 우선순위 규칙과 운영 기준"]}}, {"kind": "cards", "items": [{"title": "점신", "text": "온·오프 이벤트가 커뮤니티 반응 2위인 것을 확인하고 포춘쿠키 미션을 더해 정식 제휴 계약으로 이어졌습니다.", "tag": "사례 1"}, {"title": "쇼핑라이브 전용 상품", "text": "이벤트 브릿지 페이지로 전용 광고 상품을 만들었습니다.", "tag": "사례 2"}, {"title": "생방송 2배 알림", "text": "알림 설정과 생방송 시청을 필수 조건으로 묶었습니다.", "tag": "사례 3"}]}], body: ['세 단계로 인벤토리, 노출 순서, 운영 기준을 차례로 바꿨습니다.'], images: [fig(p09, 9, '광고 상품 재설계 3단계'), fig(p10, 10, '신규 광고·제휴 수익원 발굴')] },
      { id: 'design', title: '내가 디자인한 것', blocks: [{"kind": "cards", "items": [{"title": "행동 미션 흐름", "text": "광고 진입, 30·60·90초 행동, 완료 확인, 보상 수령 흐름과 4종 광고 상품 카드."}, {"title": "포춘쿠키 미션 카드", "text": "점신 제휴용 미션 구좌 화면."}, {"title": "쇼핑라이브 전용 페이지", "text": "이벤트 브릿지 페이지와 생방송 2배 알림 이벤트 화면."}, {"title": "운영 문서", "text": "광고팀 설정 기준, 광고주 세팅 가이드, 노출 우선순위 규칙."}]}], body: ['만든 화면과 정리한 문서입니다.'] },
      { id: 'result', title: '결과', charts: [{ kind: 'grouped', title: '농장 전체 직접매출', unit: '만 원', series: ['2024년 1월', '2024년 11월'], groups: [{ label: '월 직접매출', values: [2683, 11204] }], note: '4.18배. 광고 UX 단독 효과가 아니라 광고, 제휴, 커머스 수익화 전체의 결과입니다.' }], blocks: [{"kind": "stats", "items": [{"value": "약 234개", "label": "보상 신설 구좌가 쓰인 광고"}, {"value": "139건", "label": "쇼핑라이브 3개월 집행", "sub": "매출 7,860만 원"}, {"value": "+14% · +6%", "label": "알림 설정 · 생방송 시청"}, {"value": "최대 46%", "label": "점신이 차지한 분기 광고 매출 비중", "sub": "포춘쿠키 미션 도입 직후 일 수익 +31%"}]}, {"kind": "callout", "label": "해석", "text": "쇼핑라이브 지표는 30초 미션, 보상 이벤트, UX 개선이 함께 적용돼 개별로 집계되지 않았습니다."}], body: ['한계를 먼저 밝힙니다. 4.18배는 광고 UX 단독 효과가 아닙니다.'], images: [fig(p11, 11, '결과와 배운 점')] },
      { id: 'learned', title: '배운 점', blocks: [{"kind": "cards", "items": [{"title": "판매 가능한 행동", "text": "트래픽 자체보다 광고주가 살 수 있는 행동이 중요했습니다."}, {"title": "보상 설계", "text": "보상은 금액보다 지급 조건이 중요했습니다."}, {"title": "사후 관찰의 필요성", "text": "출시 이후의 사업 결과까지 지켜봐야 합니다."}]}], body: [] },
    ],
  },
  {
    id: 'moa-friend-invite',
    company: 'buzzni',
    status: 'published',
    category: 'crm',
    thumb: illCrm,
    title: '연속 방문 구조로 바꿔 늘린 친구초대 수 +68%',
    summary: '초대한 사람과 초대받은 사람이 함께 출석할수록 보상이 커지도록 바꿔, 초대가 정착으로 이어지게 한 과제.',
    role: '문제 정의, 정책 설계, CRM 시나리오, UX 요구사항, 지표 모니터링 (PM과 PD 겸업)',
    roleScope: 'PM·PD 겸업',
    teamSize: 3,
    team: 'PM·PD 겸업 1 · FE 1 · BE 1',
    period: '2024.05 – 2024.08',
    badge: '공개 전 검토',
    tags: ['친구초대', '리텐션', 'CRM'],
    metrics: [
      { label: '적용 전 대비 친구초대 건수 · 일평균 70명 → 110명', value: '+68%' },
      { label: '농장 최초 시작 사용자의 7일 이후 방문율', value: '약 48%' },
      { label: '문제 정의 시점의 정착률', value: '22.27%' },
    ],
    note: '참여자와 비참여자를 같은 조건에서 비교하는 코호트나 대조군을 만들지 못했고, 같은 기간 유료 유입이 병행됐으며 DAU가 1.6만에서 2.1만으로 늘었습니다. 측정 기준도 레벨 6~7 도달률에서 최초 시작 후 7일 이후 방문율로 바뀌었습니다. 그래서 +68%와 48%는 이 설계만의 효과로 볼 수 없습니다(원문 한계).',
    sections: [
      { id: 'overview', title: '한눈에 보기', blocks: [{"kind": "stats", "items": [{"value": "2024.05 – 08", "label": "기간"}, {"value": "3명", "label": "PM·PD 겸업 1 · FE 1 · BE 1", "sub": "엔지니어링, 마케팅과 협업"}, {"value": "2개", "label": "KPI", "sub": "신규 초대 유입 수 · 신규 사용자 7일 이후 방문률"}]}], body: ['PO의 OKR 목표를 배경으로 한 프로젝트입니다. OKR 수치는 문서로 남아 있지 않습니다.'], images: [fig(p12, 12, '프로젝트 개요')] },
      { id: 'problem', title: '문제', blocks: [{"kind": "stats", "items": [{"value": "1,000원", "label": "신규 유저 CAC"}, {"value": "68~79%", "label": "레벨 1~5 이탈률"}, {"value": "22.27%", "label": "정착률"}, {"value": "약 4,490원", "label": "정착 유저 CAC"}]}, {"kind": "cards", "items": [{"title": "초기 정착 구조 부족", "text": "레벨 6까지 가려면 최소 3일의 성장 구간 활동이 필요했습니다.", "tag": "원인 1"}, {"title": "관계 기반 재방문이 약함", "text": "친구초대로 들어온 신규 유저의 40%가 지인이었습니다.", "tag": "원인 2"}, {"title": "단발성 보상", "text": "초대 한 번으로 끝나는 보상이라 다음 방문을 만들지 못했습니다.", "tag": "원인 3"}]}], body: ['초대로 들어온 사용자가 초기 성장 구간에서 많이 떠났습니다.'], images: [fig(p13, 13, '초대 이후 이탈 문제')] },
      { id: 'goal', title: '목표', blocks: [{"kind": "callout", "label": "가설", "text": "같은 초대 유입 → 초기 활성화 ↑ + 재방문 ↑ → 정착률 ↑ → 정착 CAC ↓"}], body: ['같은 초대 유입에서 정착 유저 한 명당 비용을 낮추는 것이 목표였습니다.'] },
      { id: 'constraint', title: '제약', blocks: [{"kind": "cards", "items": [{"title": "비용 기준", "text": "신규 유저 CAC를 1,000원 미만으로 지켜야 했습니다.", "tag": "제약 1"}, {"title": "분석 한계", "text": "친구초대 참여자와 비참여자를 나눈 대조군 분석은 하지 못했습니다.", "tag": "제약 2"}]}], body: [] },
      { id: 'approach', title: '접근', blocks: [{"kind": "steps", "items": [{"title": "선택 기준", "text": "참여 난이도, 투입 비용, 재방문 가능 여부를 기준으로 후보를 골랐습니다."}, {"title": "행동 레버와 성과 지표", "text": "레버는 연속 출석, 성과 지표는 7일 재방문율과 신규 초대 수였습니다."}, {"title": "단계형 보상", "text": "D+1부터 D+10까지 출석이 쌓일수록 보상이 커지도록 표로 설계했습니다."}, {"title": "CRM 시나리오", "text": "초대자와 신규 사용자에게 서로 다른 푸시 시나리오를 보냈습니다."}]}, {"kind": "flow", "items": ["초대", "물 5번 주기", "D+N 출석", "양쪽 보상"]}], body: ['선택 기준을 먼저 정하고, 연속 출석을 행동 레버로 삼았습니다.'], images: [fig(p14, 14, '출석 기반 양방향 보상과 CRM')] },
      { id: 'design', title: '내가 디자인한 것', blocks: [{"kind": "cards", "items": [{"title": "초대 팝업", "text": "10일 출석 보상을 보여 주는 초대 화면입니다."}, {"title": "이번 달 출석 보상 그리드", "text": "출석이 쌓이는 정도를 한눈에 보이게 했습니다."}, {"title": "깜짝선물 화면", "text": "출석 중간에 받는 보상 화면입니다."}, {"title": "둘이 함께 받는 선물", "text": "초대자와 신규 사용자가 같이 받는 보상 화면입니다."}, {"title": "D+1~D+10 보상 표", "text": "단계별 보상량을 정리한 표입니다."}, {"title": "CRM 푸시 정책 시트", "text": "초대자와 신규 사용자별 시나리오를 정리한 시트입니다."}]}], body: ['화면과 CRM 정책을 직접 설계했습니다. 개발과 지표 집계는 팀이 맡았습니다.'] },
      { id: 'result', title: '결과', charts: [{ kind: 'grouped', title: '친구초대 일평균 신규 초대 수', unit: '명', series: ['적용 전', '적용 후'], groups: [{ label: '일평균', values: [70, 110] }], note: '약 +68%. 같은 기간 유료 유입이 병행됐고 대조군은 없습니다.' }, { kind: 'hbars', title: '두 지표는 측정 기준이 달라 서로 비교하지 않습니다', max: 100, rows: [{ label: '문제 정의 시점의 정착률', value: 22.27, display: '22.27%' }, { label: '농장 최초 시작 사용자의 7일 이후 방문율', value: 48, display: '약 48%' }], note: '측정 기준이 레벨 6~7 도달률에서 최초 시작 후 7일 이후 방문율로 바뀌었습니다.' }], blocks: [{"kind": "stats", "items": [{"value": "+68%", "label": "친구초대 건수", "sub": "일평균 70명 → 110명"}, {"value": "약 48%", "label": "농장 최초 시작 사용자 7일 이후 방문율"}, {"value": "1.6만 → 2.1만", "label": "같은 기간 DAU", "sub": "유료 유입 병행"}]}], body: ['한계를 먼저 밝힙니다. 이 수치는 이 설계만의 효과로 볼 수 없습니다.'], images: [fig(p15, 15, '결과와 배운 점')] },
      { id: 'learned', title: '배운 점', blocks: [{"kind": "cards", "items": [{"title": "행동 구조가 금액보다 중요", "text": "보상은 금액을 키우는 것보다 어떤 행동을 반복하게 하느냐가 중요했습니다."}, {"title": "초대만으로는 한계", "text": "친구초대만으로 전체 성장을 만들기에는 한계가 있었습니다."}, {"title": "측정을 먼저 정의", "text": "측정 대상, 분모, 비교군을 시작 전에 정해야 합니다."}]}], body: [] },
    ],
  },
  {
    id: 'moa-cpa-poc',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: illGrowth,
    title: 'CPA 광고 0→1 가능성 진단과 중단 결정',
    summary: '사용자 행동을 광고주 KPI와 연결한 참여형 광고를 작은 범위로 시험하고, 목표에 못 미친다고 판단해 확대를 멈춘 과제.',
    role: '문제 정의, 광고 수익 목표·KPI 설정, 보상·미션 정책 설계, POC 전략과 확장·중단 판단',
    roleScope: 'PM·PD 겸업',
    teamSize: 3,
    team: 'PM·PD 겸업 1 · FE 1 · BE 1',
    period: '2025.09 – 2025.12',
    badge: '공개 전 검토',
    tags: ['성과형 광고', 'MMP', 'POC'],
    metrics: [
      { label: '진행한 4곳의 유료 CPA 건당 단가 중앙값', value: '2,500원' },
      { label: '홈플러스 첫구매형 CPS가 4개 광고사 수익에서 차지한 비중', value: '50%' },
      { label: 'CPA 참여 목표 대비 달성금액', value: '26.7%' },
    ],
    note: '신규 광고 네트워크 대신 기존 미션과 MMP로 작게 시험했고, A/B 테스트 대신 기간 비교로 5차례 검증했습니다(원문). 전체 매출도 분기 목표의 약 50% 수준에 그쳤습니다. 광고주 이름과 단가는 공개 전 검토 대상이며, 프로젝트 기간은 다음 사례와 같게 적혀 있어, 이 기간 표기는 그대로 옮기되 겹침 여부는 밝히지 않습니다. 이력서에는 이 작업을 3개월 동안 광고주·대행사·에어브릿지·개발자 10명 이상과 연동했고, 첫 달 400만 원의 광고 매출을 냈다고 적혀 있습니다. 다만 위 결과와 같은 작업을 가리키는지 확인하지 못해 별도 기록으로만 남깁니다.',
    sections: [
      { id: 'overview', title: '한눈에 보기', blocks: [{"kind": "stats", "items": [{"value": "2025.09 – 12", "label": "기간"}, {"value": "3명", "label": "PM·PD 겸업 1 · FE 1 · BE 1", "sub": "광고팀, 대행사, 광고주, MMP사와 협업"}, {"value": "2개", "label": "KPI", "sub": "CPA 참여 목표 달성률 · 광고사별 매출 기여"}]}], body: ['광고 수익 목표를 배경으로 한 프로젝트입니다.'], images: [fig(p16, 16, '프로젝트 개요')] },
      { id: 'problem', title: '문제', blocks: [{"kind": "stats", "items": [{"value": "1,803원", "label": "보상형 eCPM 평균"}, {"value": "12,000명", "label": "광고 일별 참여 유저"}, {"value": "1위", "label": "일 광고 소진 VOC 문의량"}]}, {"kind": "callout", "label": "추가 제약", "text": "새 광고 네트워크는 SDK 업데이트 이슈로 도입이 늦어지고 있었습니다."}], body: ['노출형 광고는 공급량과 단가 모두 한계가 있었습니다.'], images: [fig(p17, 17, '노출형 광고의 한계')] },
      { id: 'goal', title: '목표', blocks: [{"kind": "callout", "label": "가설", "text": "동일 트래픽 → 전환 행동 ↑ × 건당 수익 ↑ → 광고 매출 확장 가능성 ↑"}], body: [] },
      { id: 'constraint', title: '제약', body: ['SDK를 새로 붙이지 않고 기존 미션과 MMP 연동으로 시험해야 했습니다. 동시 비교군을 만들 수 없어 기간 비교로 검증했습니다.'] },
      { id: 'approach', title: '접근', blocks: [{"kind": "steps", "items": [{"title": "사업성 검증", "text": "입점 시장의 상품 구조를 조사해 단가 리스트 300여 개를 모으고, 광고 단가와 사용자 보상과 내부 원가로 손익을 계산해 CPA, CPI, CPS를 비교했습니다."}, {"title": "선택 기준", "text": "동종 앱테크이거나, 주 사용자가 관심 없거나, 시장 규모와 효과가 모자라면 제외했습니다."}, {"title": "MMP 연동", "text": "전환 추적 기준과 포스트백 구조를 정하고, 추적 오류 실시간 알림과 비용 대시보드를 만들었습니다."}, {"title": "계속 · 보류 · 중단", "text": "한 크로스 마케팅은 실제 회원가입 성과가 30배 차이 나서 중단했습니다."}]}], body: ['사업성 검증, 실제 구축, 계속·보류·중단 판단의 순서로 진행했습니다.'], images: [fig(p18, 18, '사업성 검증'), fig(p19, 19, '실제 구축과 운영')] },
      { id: 'result', title: '결과', charts: [{ kind: 'hbars', title: 'CPA 광고 POC 결과', max: 100, rows: [{ label: 'CPA 참여 목표 대비 달성금액', value: 26.7, display: '26.7%' }, { label: '4개 광고사 수익 중 홈플러스 첫구매형 CPS', value: 50, display: '50%' }], note: '진행한 4곳의 유료 CPA 건당 단가 중앙값은 2,500원이었습니다.' }], blocks: [{"kind": "stats", "items": [{"value": "2,500원", "label": "4곳 유료 CPA 건당 단가 중앙값"}, {"value": "50%", "label": "4개 광고사 수익 중 홈플러스 첫구매형 CPS"}, {"value": "26.7%", "label": "CPA 참여 목표 대비 달성금액"}, {"value": "약 50%", "label": "전체 매출의 분기 목표 대비"}]}], body: [], images: [fig(p20, 20, '결과와 배운 점')] },
      { id: 'learned', title: '배운 점', blocks: [{"kind": "callout", "label": "배운 점", "text": "높은 단가만으로는 사업성이 성립하지 않았습니다. 참여할 수 있는 모수와 반복 가능성을 함께 봐야 합니다."}], body: [] },
    ],
  },
  {
    id: 'moa-sponsor-kpi',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: illGrowth,
    title: '원가 절감을 넘어선 파트너 KPI 기반 광고 구조 설계',
    summary: '협찬을 비용 절감 수단에서 파트너의 판매 목표를 사용자 행동으로 연결하는 구조로 바꾸고, 영업과 운영의 수작업을 줄인 과제.',
    role: '문제 정의, 제휴 사업성 검증, 파트너 KPI·보상 정책 설계, MVP 운영과 확장 판단',
    roleScope: 'PM·PD 겸업',
    teamSize: 3,
    team: 'PM·PD 겸업 1 · FE 1 · BE 1',
    period: '2025.09 – 2025.12',
    badge: '공개 전 검토',
    tags: ['제휴', '협찬 패키지', '운영 자동화'],
    metrics: [
      { label: '협찬 작물 선택 비중', value: '40% → 73%' },
      { label: '약 100곳 발굴 → 20곳 협의 → 광고·협찬 확보', value: '15곳' },
      { label: '행동형 제휴 미션 누적 참여', value: '1,300명 이상' },
    ],
    note: '문서 안에서 단계 표기가 다릅니다(100곳 접촉과 발굴, 미팅 10곳 이상 성사). 작물과 리포트 제작 기간은 4일에서 자동 생성으로 줄었다고 적혀 있으나 전후 시간 로그는 없습니다. 프로젝트 기간은 앞 사례와 동일하게 표기돼 있습니다. 다만 박람회 일정(2025.8.30)이 이 기간보다 앞서 있어, 두 날짜가 실제로 어떻게 겹치는지는 확인해 밝히지 않았습니다. 파트너 이름과 협찬비는 공개 전 검토 대상입니다.',
    sections: [
      { id: 'overview', title: '한눈에 보기', blocks: [{"kind": "stats", "items": [{"value": "2025.09 – 12", "label": "기간"}, {"value": "3명", "label": "PM·PD 겸업 1 · FE 1 · BE 1", "sub": "엔지니어링, 광고팀, MD팀, 파트너사와 협업"}, {"value": "3개", "label": "KPI", "sub": "협찬 작물 선택률 · 제휴 확보 수 · 미션 참여율"}]}], body: [], images: [fig(p21, 21, '프로젝트 개요')] },
      { id: 'problem', title: '문제', blocks: [{"kind": "stats", "items": [{"value": "7.6%", "label": "작물 제휴로 줄인 연간 작물비"}, {"value": "주 1회 · 2명", "label": "영업 투입 (성수기 기준)"}]}, {"kind": "cards", "items": [{"title": "수기 영업과 운영", "text": "전화와 지인 중심 영업, 수기 리포트로 일했습니다."}, {"title": "파트너가 원한 것", "text": "대량 판매와 자사몰, 스마트스토어 활성화였습니다."}]}], body: ['협찬을 노출만 제공하는 방식으로는 오래 넓히기 어려웠습니다.'], images: [fig(p22, 22, '단순 노출 협찬의 한계')] },
      { id: 'goal', title: '목표', blocks: [{"kind": "callout", "label": "가설", "text": "사용자 행동 → 파트너 KPI ↑ → 제휴 가치 ↑ → Reward 비용 ↓"}], body: [] },
      { id: 'constraint', title: '제약', body: ['수기 영업과 수기 리포트 중심의 운영이었고, 새 작물을 넣을 때마다 디자이너를 기다리는 병목이 있었습니다.'] },
      { id: 'approach', title: '접근', blocks: [{"kind": "compare", "before": {"title": "처음 가설", "items": ["무료 마케팅과 일정 금액의 광고 상품 제공"]}, "after": {"title": "현장에서 확인한 것", "items": ["사장님들은 무료 마케팅을 믿지 않고 판매를 원했다", "그래서 대량 판매를 해 주고 할인된 매입가를 받는 방식으로 바꿨다"]}}, {"kind": "steps", "items": [{"title": "선택 조건 완화", "text": "작물 변경 기능을 홈으로 옮기고, 협찬 작물을 먼저 보여 주고, 무료로 바꿀 수 있게 했습니다."}, {"title": "사진 인증 행동형 미션 MVP", "text": "승인과 반려를 관리하는 어드민과 슬랙 검토 흐름을 만들었습니다."}, {"title": "운영 자동화", "text": "검색과 생성형 AI를 이은 7단계 작물 이미지 자동 생성, 데이터 연결과 PDF 추출로 성과 리포트 자동 생성."}]}], body: ['영업, 화면, 운영 세 곳을 함께 바꿨습니다.'], images: [fig(p23, 23, '제휴 구조 검증'), fig(p24, 24, '운영 구조 확장')] },
      { id: 'result', title: '결과', charts: [{ kind: 'grouped', title: '협찬 작물 선택 비중', unit: '%', series: ['적용 전', '적용 후'], groups: [{ label: '선택 비중', values: [40, 73] }], note: '+33%p. 분자와 분모의 원장 확인이 필요합니다.' }, { kind: 'hbars', title: '파트너 발굴 단계', max: 100, rows: [{ label: '박람회 기반 발굴', value: 100, display: '약 100곳' }, { label: '협의', value: 20, display: '20곳' }, { label: '광고·협찬 확보', value: 15, display: '15곳' }], note: '문서 안에서 단계 표기가 서로 달라 확인이 필요합니다.' }], blocks: [{"kind": "stats", "items": [{"value": "15곳", "label": "광고·협찬 확보", "sub": "약 100곳 발굴 → 20곳 협의"}, {"value": "+33%p", "label": "협찬 작물 선택 비중", "sub": "40% → 73%"}, {"value": "1,300명+", "label": "행동형 제휴 미션 누적 참여"}, {"value": "4일 → 자동", "label": "작물 이미지와 리포트 제작"}]}], body: [], images: [fig(p25, 25, '결과와 배운 점')] },
      { id: 'learned', title: '배운 점', blocks: [{"kind": "callout", "label": "배운 점", "text": "파트너십은 파트너의 KPI를 사용자 행동으로 연결하는 일이었습니다. 협찬을 비용 절감으로만 보면 오래 가기 어렵습니다."}], body: [] },
    ],
  },
  {
    id: 'worx-instatoon',
    company: 'worxphere',
    status: 'published',
    thumb: worxEsgCoverSojae1,
    category: 'creative',
    title: '경계선지능청년 ESG 캠페인 소재 개선',
    summary: '타깃 키워드와 구체적인 상황 질문을 앞세운 소재로 바꿔 CTR을 올리고 CPC를 16~19% 낮춘 과제.',
    role: '인스타툰 소재 기획·제작, 제목 카피·비주얼 방향 설정, 원인 가설 수립과 개선 적용',
    roleScope: '콘텐츠 기획·제작',
    period: '2026.12.07 – 2026.12.24',
    badge: '공개 전 검토',
    tags: ['ESG 캠페인', '메타 광고 소재', '카피', '소재 실험'],
    metrics: [
      { label: '1주차 소재 3의 7일 CTR 범위', value: '1.62~1.85%' },
      { label: '교체 직후 일별 CTR · 12/16은 당일 수치', value: '2.12% → 2.17% → 2.81%' },
      { label: '교체 후 CPC 하락 폭 · 두 타깃 모두', value: '16~19%' },
    ],
    note: '중소벤처기업부·대한상공회의소가 주관하고 잡코리아와 서울특별시 경계선지능 평생교육지원센터가 운영하는 ESG 사업(2026 청년가능성캠프 포텐셜 온, 2026 미래내일일경험)의 일환으로, 경계선지능청년과 협업하는 기업을 모으는 전용관 유입이 캠페인의 목적입니다. WorxShift 교육 모집과는 별개 과제입니다. 평일 3일치 데이터이고, 소재를 동시에 비교한 A/B가 아니라 순차로 교체했습니다. 매체 알고리즘이 학습한 효과와 소재의 효과를 나눌 수 없고, 랜딩 GA4 세션, 체류, 전환은 확인하지 못했습니다. 그래서 "1차 위닝 소재 후보로 확인" 이상으로 말하지 않습니다. 회사 내부 성과 보고서 기반입니다. 공식 캐릭터(잡코·모니)는 브랜드팀 레퍼런스이며 본인 제작물이 아닙니다.',
    sections: [
      { id: 'overview', title: '한눈에 보기', blocks: [{"kind": "stats", "items": [{"value": "12.07 – 12.24", "label": "캠페인 기간", "sub": "기준일 12월 16일"}, {"value": "4개", "label": "내가 만든 소재", "sub": "1주차 3개, 2주차 1개"}]}, {"kind": "compare", "before": {"title": "내가 한 일", "items": ["소재 기획·제작", "제목 카피 설계와 비주얼 방향", "원인 가설 수립과 개선 적용"]}, "after": {"title": "하지 않은 일", "items": ["매체 세팅, 타깃·예산 배분, 입찰·게재 운영", "다른 매체 소재 제작과 집행", "대행사 소통과 캠페인 전체 KPI"]}}], body: ['경계선지능청년과 협업하는 ESG 전용관 유입 캠페인의 메타 인스타툰 채널 소재를 맡았습니다. 맡은 일과 맡지 않은 일을 나눠 적습니다.'] },
      { id: 'problem', title: '문제', blocks: [{"kind": "stats", "items": [{"value": "1.62 – 1.85%", "label": "1주차 소재 3의 7일 CTR 범위"}]}, {"kind": "compare", "before": {"title": "1주차 소재 3", "items": ["사무실 배경", "추상적인 제목", "무엇을 말하는지 피드에서 한눈에 읽히지 않음"]}, "after": {"title": "원인 가설", "items": ["대상이 보이지 않아 자기 이야기로 읽히지 않는다"]}}], body: ['반응이 일주일 내내 움직이지 않았습니다.'] },
      { id: 'goal', title: '가설과 성공 기준', blocks: [{"kind": "callout", "label": "가설", "text": "타깃 키워드를 질문형 제목 앞에 두고 상황을 구체적으로 보여 주면, 피드에서 자기 이야기로 읽혀 클릭이 늘 것이다."}, {"kind": "cards", "items": [{"title": "성공 기준", "text": "CTR 상승과 CPC 하락이며, 사전에 정한 수치 목표는 문서로 남아 있지 않습니다."}]}], body: [] },
      { id: 'design', title: '디자인 결정', blocks: [{"kind": "compare", "before": {"title": "소재 3", "items": ["추상적인 제목", "사무실 배경", "기존 캐릭터 색"]}, "after": {"title": "소재 1", "items": ["타깃 키워드를 앞세운 질문형 제목", "스마트팜 현장 배경", "초록 계열 캐릭터"]}}], body: ['바꾼 것은 제목, 배경, 캐릭터 세 가지입니다.'], images: [{ src: worxEsgCoverSojae1, alt: '소재 1 커버. 질문형 제목과 스마트팜 현장 배경을 앞세웠습니다.' }, { src: worxEsgCoverSojae3, alt: '소재 3 커버. 반응이 움직이지 않았던 추상적인 제목의 1주차 소재입니다.' }] },
      { id: 'process', title: '제작 방식', blocks: [
        { kind: 'steps', items: [
          { title: 'PRD 한 문서로 시작', text: '소재마다 기획 의도, 장별 흐름표, 장별 프롬프트, 원칙과 금지문, 근거 자료, 대본 확인을 같은 구성의 PRD 문서로 작성했습니다.' },
          { title: '반복 규칙은 공통 룰북으로', text: '캐릭터 외형, 그림체, 말풍선을 비워두는 규칙처럼 소재마다 반복되는 부분은 공통 룰북으로 모으고, 이 룰북을 Claude 스킬로 저장해 다음 소재부터는 기획 의도와 흐름만 새로 쓰면 되게 했습니다.' },
          { title: '생성은 나노바나나, 기획·검수는 Claude', text: 'Claude로 스토리·대사·영문 프롬프트를 쓰고 Gemini 나노바나나로 컷을 생성한 뒤, 틀어진 부분을 Claude로 다시 찾아 프롬프트를 고치는 과정을 2~4회 반복했습니다.' },
          { title: '판단은 사람의 몫', text: '모니가 허드렛일하는 것처럼 보일 수 있는 장면은 회의록·감사 자료 에피소드로 바꾸는 식으로, 연출 의도와 훅, 완성도는 직접 정했습니다.' },
        ] },
      ], body: ['소재 1과 소재 3 모두 실제 사례 수집 → PRD 작성 → 이미지 생성 → 대사와 검수 순서로 만들었습니다. 소재 1은 강북 스마트팜센터의 실제 사연을, 소재 3은 덤벙대는 팀장과 꼼꼼한 청년의 대비에서 출발했습니다.'], images: [{ src: worxEsgProcessRaw, alt: '나노바나나로 생성한 컷. 말풍선은 비워 둔 채로 받습니다.' }, { src: worxEsgProcessFinal, alt: '대사와 텍스트를 얹어 완성한 카드. 회의록 에피소드로 바꿔 모니가 허드렛일하는 것처럼 보이지 않게 했습니다.' }] },
      { id: 'approach', title: '실험 방식', blocks: [{"kind": "cards", "items": [{"title": "순차 교체", "text": "같은 시기에 두 소재를 동시에 돌린 A/B가 아니라 순서대로 바꿨습니다.", "tag": "방식"}, {"title": "주의", "text": "매체 알고리즘의 학습 효과와 소재 효과를 나눌 수 없습니다.", "tag": "한계"}]}], body: ['12월 14일에 소재 1로 교체했습니다.'] },
      { id: 'result', title: '결과와 해석', charts: [{ kind: 'grouped', title: '소재 교체 전후 CTR', unit: '%', decimals: 2, series: ['1주차 소재 3', '2주차 소재 1'], groups: [{ label: 'Primary', values: [1.77, 2.45] }, { label: 'Expansion', values: [1.74, 2.27] }], note: '평일 3일치 · 순차 교체라 소재만의 효과로 볼 수 없습니다.' }, { kind: 'grouped', title: '소재 교체 전후 CPC', unit: '원', series: ['1주차', '2주차'], groups: [{ label: 'Primary', values: [327, 263] }, { label: 'Expansion', values: [333, 278] }], note: 'Primary -19.6%, Expansion -16.5%.' }, { kind: 'grouped', title: '교체 직후 일별 CTR', unit: '%', decimals: 2, series: ['교체 후 일별 CTR'], groups: [{ label: '1일차', values: [2.12] }, { label: '2일차', values: [2.17] }, { label: '3일차 · 당일', values: [2.81] }], band: { label: '1주차 7일 범위', min: 1.62, max: 1.85 } }], blocks: [{"kind": "stats", "items": [{"value": "2.12 → 2.17 → 2.81%", "label": "교체 직후 일별 CTR", "sub": "마지막은 당일 수치"}, {"value": "-19.6% · -16.5%", "label": "CPC 변화", "sub": "Primary · Expansion"}]}, {"kind": "callout", "label": "해석", "text": "평일 3일치이고 순차 교체라 \"이 변경과 함께 반응이 올랐다\"까지만 말합니다. 가장 강하게 쓸 수 있는 표현은 1차 위닝 소재 후보입니다."}], body: ['교체 직후 반응이 올랐습니다. 단, 원인을 소재로 단정하지 않습니다.'] },
      { id: 'learned', title: '배운 점과 다음 가설', blocks: [{"kind": "cards", "items": [{"title": "다음에 확인할 것", "text": "주말을 포함해 7일 동안 유지되는지, 랜딩 GA4 세션과 체류, 전환이 어떤지 확인합니다."}]}], body: ['3주차 소재(12월 18일 교체 예정)에 같은 가설을 반영하기로 했습니다.'] },
    ],
  },

  {
    id: 'moa-entry',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: moaCropShot,
    title: '작물 선택 전 이탈을 줄인 첫 진입 개선',
    summary: '로그인·작물 선택 단계에서 거의 절반이 멈추는 문제를, 리뷰·수확 현황·작물 정보로 신뢰와 방향을 보완해 줄인 과제.',
    role: '가설 수립, 하위 기획, 디자인 진행',
    roleScope: '기획·디자인',
    teamSize: 3,
    team: 'PM 1 · PD 1(본인) · FE 1 · BE 1',
    period: '2024.03',
    tags: ['첫 진입', '사용자 관찰', '퍼널 개선'],
    metrics: [
      { label: '작물 선택 화면 진입률 · 2/1 전후 각 10일', value: '47.62% → 53.60%' },
      { label: '작물(과일) 클릭률 · 배포 전후 10일', value: '+8%p' },
      { label: '로그인 바텀시트 완료율 · 배포 전후 14일', value: '+7%p' },
    ],
    note: '모두 A/B 테스트가 아니라 배포 전후 기간 비교입니다. 2월 1일 전후 비교에는 설·발렌타인 프로모션이 겹쳐 있어 이 구간 변화를 개선 효과로만 보지 않습니다. 진입률 47.62%→53.60%는 상대 상승률로는 약 13%에 해당하며, 같은 지표를 다르게 표현한 기록입니다.',
    sections: [
      {
        id: 'overview',
        title: '한눈에 보기',
        blocks: [{ kind: 'stats', items: [{ value: '2024.03', label: '기간' }, { value: 'PM 1 · PD 1(본인) · FE 1 · BE 1', label: '팀 구성', sub: '디자인 스프린트로 협업' }, { value: '가설 수립, 기획, 디자인', label: '본인 역할' }] }],
        body: ['로그인·작물 선택 단계에서 거의 절반이 멈추던 모아농장 첫 진입 퍼널을 개선해, 작물 선택 화면 진입률을 47.62%→53.60%로, 작물 클릭률과 로그인 완료율을 각각 +8%p, +7%p 끌어올렸습니다.'],
      },
      {
        id: 'problem',
        title: '문제',
        blocks: [{ kind: 'cards', items: [{ title: '로그인에서 가장 많이 이탈', text: '작물 선택부터 로그인까지의 구간에서 이탈이 발생했고, 그중 로그인 단계의 이탈이 가장 컸습니다.', tag: '관찰 1' }, { title: '작물 선택 화면에서 그냥 돌아섬', text: '진입화면에서 작물을 선택하지 않고 이탈하는 사용자가 있었습니다.', tag: '관찰 2' }] }],
        body: ['작물 선택, 로그인, 본인인증을 거쳐야 첫 물주기를 시작할 수 있는데, 시작의 기준인 첫 물주기 전에 절반 가까운 사용자가 멈췄습니다. VOC를 통해 이탈 지점과 원인을 확인했습니다.'],
      },
      {
        id: 'approach',
        title: '접근',
        blocks: [{ kind: 'steps', items: [
          { title: '무료 배송에 대한 의구심 해소', text: 'VOC에서 "정말 무료로, 좋은 상태의 상품을 받을 수 있는지" 의구심이 확인됐습니다. 실제 사용자 리뷰와 다른 사용자의 수확 현황을 보여 주면 선택 확률이 오를 것이라는 가설을 세웠습니다.' },
          { title: '로그인 단계의 방향 제시', text: '이탈이 가장 큰 로그인 퍼널에서, 게임으로 무료 과일을 받을 수 있다는 방향과 짧은 시간 안에 로그인을 끝낼 수 있다는 점을 명확히 소구하면 이탈 대신 완료로 이어질 것이라고 봤습니다.' },
          { title: '작물 정보 안내 보강', text: '작물 선택에서 시각적 정보 위계를 정리하고, 작물별 이점을 뱃지와 참여자 수로 안내하면 클릭률이 오를 것이라고 봤습니다.' },
        ] }],
        body: ['세 가설을 순서대로 적용했습니다. 리뷰는 솔직한 응답을 유도하기 위해 이모지 평점(1~5점 척도)으로 받았고, 품질이 낮은 저평점 리뷰(이미지 없음, 비속어, 무관한 불만)는 노출에서 제외했습니다. 작물별 난이도 표시는 작물마다 필요 경험치가 달라 일정한 기준 없이 쉬움·보통·어려움으로 나누면 오히려 객관적이지 않은 정보가 될 수 있어 넣지 않았습니다.'],
        images: [{ src: moaEntryShot, alt: '모아농장 첫 진입 화면의 개선 전과 개선 후 비교' }, { src: moaCropShot, alt: '모아농장 작물 선택 화면의 개선 전과 개선 후, 바꾼 점 세 가지' }],
      },
      {
        id: 'result',
        title: '결과',
        blocks: [
          { kind: 'stats', items: [{ value: '47.62% → 53.60%', label: '작물 선택 화면 진입률', sub: '2/1 전후 각 10일' }, { value: '+8%p', label: '작물(과일) 클릭률', sub: '배포 전후 10일' }, { value: '+7%p', label: '로그인 바텀시트 완료율', sub: '배포 전후 14일' }, { value: '+10%p', label: '리뷰 작성 완료율', sub: '보조 지표' }] },
          { kind: 'callout', label: '한계', text: 'A/B 테스트가 아니라 배포 전후 기간을 비교한 관찰입니다. 2월 1일 전후 비교 구간에는 설·발렌타인 프로모션이 겹쳐 있어, 이 변화를 개선만의 효과로 단정하지 않습니다. 화면 진입 직후 즉시 이탈하는 비율은 24%로 줄었습니다.' },
        ],
        body: ['세 가설을 적용한 뒤 작물 선택 화면 진입률, 작물 클릭률, 로그인 완료율이 함께 올랐습니다. 다만 비교 기간에 프로모션이 겹쳐 있어 증감 폭 전부를 화면 개선의 효과로 보지 않습니다.'],
      },
      {
        id: 'next',
        title: '한계와 다음 단계',
        body: ['동일 기간 비교이므로 이후에도 지표 추이를 계속 확인해야 합니다. 작물별 난이도처럼 보류한 정보를 어떤 기준으로 다시 설계할지는 다음 과제로 남겨 두었습니다.'],
      },
    ],
  },
];
