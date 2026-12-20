import type { Project } from './data';
import p03 from './assets/cases/p03.webp';
import p05 from './assets/cases/p05.webp';
import p09 from './assets/cases/p09.webp';
import p10 from './assets/cases/p10.webp';
import p14 from './assets/cases/p14.webp';
import moaAdMissionTab from './assets/cases/moa-ad-mission-tab.webp';
import moaAdLive30g from './assets/cases/moa-ad-live-30g.webp';
import moaAdLive2x from './assets/cases/moa-ad-live-2x.webp';
import moaInviteAttendance from './assets/cases/moa-invite-attendance.webp';
import moaInviteBidirectional from './assets/cases/moa-invite-bidirectional.webp';
import moaInviteTogetherTable from './assets/cases/moa-invite-together-table.webp';
import moaCropChangeMethod from './assets/cases/moa-crop-change-method.webp';
import moaThumbFarmMain from './assets/career/moa-farm-main.webp';
import moaThumbWaterMissions from './assets/career/moa-water-missions.webp';
import moaThumbStampRewards from './assets/career/moa-stamp-rewards.webp';
import moaCheckinShot from './assets/career/moa-special-checkin.webp';
import moaDsCropStages from './assets/cases/moa-ds/ds-crop-stages.webp';
import moaDsAssetBoard from './assets/cases/moa-ds/ds-crop-asset-board.webp';
import moaDsEyeStages from './assets/cases/moa-ds/ds-eye-stages.webp';
import moaDsFigmaProps1 from './assets/cases/moa-ds/ds-figma-props-1.webp';
import moaDsIconsCrops from './assets/cases/moa-ds/ds-icons-crops.webp';
import moaDsIconsTrucks from './assets/cases/moa-ds/ds-icons-trucks.webp';
import moaDsIconsRewards from './assets/cases/moa-ds/ds-icons-rewards.webp';
import moaEntryShot from './assets/story/03-moa-entry.webp';
import moaCropShot from './assets/story/04-moa-crop.webp';
import moaTourWater from './assets/cases/moa-tour/water-loop.mp4';
import moaTourGift from './assets/cases/moa-tour/gift-pick.mp4';
import moaTourWheel from './assets/cases/moa-tour/wheel-spin.mp4';
import moaTourFertilizer from './assets/cases/moa-tour/fertilizer.mp4';
import moaTourMissionExt from './assets/cases/moa-tour/mission-ext.mp4';
import moaTourMissionList from './assets/cases/moa-tour/mission-list.mp4';
import moaTourDailySurvey from './assets/cases/moa-tour/daily-survey.mp4';
import moaTourTurtleSpring from './assets/cases/moa-tour/turtle-spring.mp4';
import moaTourLeafCollecting from './assets/cases/moa-tour/leaf-collecting.mp4';
import moaTourLiveAd from './assets/cases/moa-tour/live-ad.mp4';
import moaTourFriendGift from './assets/cases/moa-tour/friend-gift.mp4';

// 제출 포트폴리오(26쪽)와 이력서에서 옮긴 사례입니다. 수치는 원문 그대로이며, 확인이 필요한 부분은 [확인 필요]로 남겼습니다.
// 쪽 번호는 제출 포트폴리오 PDF 기준입니다. 아직 공개 전이므로 이 파일에서 문장과 이미지를 바로 고치면 됩니다.
const fig = (src: string, _page: number, what: string) => ({ src, alt: what });

export const careerCases: Project[] = [

  {
    id: 'moa-mvp',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: moaThumbFarmMain,
    title: '커머스형 농장 게임의 시장성 검증과 MVP',
    summary: '유입과 방문이 정체된 홈쇼핑 앱에서, 농장 게임이 통할지 가상 페이지로 먼저 확인한 뒤 MVP를 만들었습니다.',
    role: '리드 PM과 함께 시장 조사와 반응 검증에 참여',
    roleScope: '시장 조사·검증 참여',
    period: '2023.05 – 2023.07',
    tags: ['MVP', '시장 조사', 'PMF 탐색'],
    metrics: [
      { label: '농장 오픈 알림 설정 참여 · 일주일 프리토타이핑', value: '400명' },
      { label: '알림 설정 전환', value: '10%' },
      { label: '론칭 4개월 누적 MAU · 일일 재방문율', value: '8만 명 · 80%' },
    ],
    note: '400명·10%는 프리토타이핑 일주일 기준이며, 재방문율 80%는 당시 활성 사용자의 일일 재방문율(코호트 리텐션 아님) 기준입니다.',
    sections: [
      { id: 'problem', title: '배경과 문제', blocks: [{ kind: 'cards', items: [{ title: '산업 성숙기, 유입과 방문 정체', text: '1,300만+ 설치 기반은 있었지만 성장세가 둔화됐습니다. 생방송 중심 이용 구조라 신규·체류 확대가 필요했습니다.', tag: '문제 1' }, { title: '연계 광고·제휴 매출이 BM이자 리스크', text: '상품·고객·자체 앱은 홈쇼핑사가 보유해, 자사 성과가 약해지면 제휴가 축소·중단될 위험이 있었습니다.', tag: '문제 2' }, { title: '실시간 구매 방문 집중, 앱 내 탐색 저조', text: '사용은 생방송 확인·구매에 집중돼 체류가 짧았습니다. 방송 외에도 매일 방문할 새로운 이유가 필요했습니다.', tag: '문제 3' }, { title: '경쟁사 대비 낮은 MAU', text: '자사 MAU는 60만으로, 상위 4개사(250만~420만)와 큰 격차가 있었습니다. 업계 평균에도 못 미치는 숫자였습니다.', tag: '데이터로 본 현상' }] }, { kind: 'callout', label: '구조적 위험', text: '홈쇼핑사는 제휴사이자 앱으로는 경쟁 관계였고, 타사로 트래픽이 이탈할 위험이 있었습니다.' }], charts: [{ kind: 'hbars', title: '국내 주요 홈쇼핑 앱 MAU 비교', max: 450, rows: [{ label: 'GS SHOP', value: 420, display: '420만' }, { label: 'CJ온스타일', value: 310, display: '310만' }, { label: '홈앤쇼핑', value: 300, display: '300만' }, { label: '현대홈쇼핑', value: 250, display: '250만' }, { label: '홈쇼핑모아', value: 60, display: '60만' }], note: '비교 목적 참고 수치' }], body: ['홈쇼핑모아 앱 안의 리워드형 미니게임 모아농장(매일 물을 줘서 무료 과일을 수확하는 구조) 사례입니다.', '홈쇼핑 산업 성장이 둔화해 유입과 방문이 정체됐고, 2022년 내부 신사업이 종료되며 수익성이 나빠졌습니다. 트래픽과 매출을 다시 키울 방법이 필요했습니다.'] },
      { id: 'goal', title: '목표와 제약', body: [], blocks: [{ kind: 'cards', items: [
        { tag: '목표', title: 'PMF 탐색과 MVP 검증', text: 'Product-Market Fit을 탐색하고, 검증 테스트를 거쳐 MVP를 만드는 것이 목표였습니다.' },
        { tag: '제약', title: '낯선 형태, 재정비된 팀', text: '기존 신사업이 실패한 직후였고, 농장 게임이라는 형태가 낯설어 내부에 의구심이 있었습니다. 빠른 개발과 배포 주기로 앱이 리부트되는 가운데 TF 형태로 새로 꾸려진 팀이었습니다.' },
      ] }] },
      { id: 'approach', title: '접근', body: ['신사업이 실패한 직후 다시 꾸려진 TF팀에 디자이너로 합류해, 농장 게임이라는 낯선 형태가 통할지부터 확인해야 했습니다.', '시장 조사로 앱테크 형태의 가능성을 먼저 살피고, 공동구매 앱 올웨이즈의 미니게임(올팜) 11개월 리텐션 70~80%와 월 거래액 400억 돌파 같은 성공 사례를 참고했습니다.', '실제 기능을 만들기 전에 가상 페이지로 4주간 반응을 확인했습니다. 럭키드로우 가설은 이벤트 이후 잔존·구매로 이어지지 않아 접었고, 작물을 키우는 농장 쪽으로 방향을 옮겼습니다.', '프리토타이핑(개발 전 가상 페이지로 수요 검증) 페이지로 일주일 동안 농장 오픈 알림 설정을 유도해 400명이 참여하는 것까지 확인한 뒤, 방문 목적을 미션과 보상 중심의 탐색으로 바꾸는 쪽으로 전략을 세웠습니다.', '평균 수확 기간 60일, 하루 3회(아침·점심·저녁) 방문을 기준으로 레벨 구간별 성장 단계를 나눠 전략을 정리했고, 그중 레벨 4~5와 6~7에 이탈이 몰리는 구간은 따로 짚어 뒀습니다.'], images: [fig(p03, 3, '시장 가능성 검증과 MVP'), fig(p05, 5, '성장 단계별 전략')] },
      { id: 'tour', title: '핵심 루프 둘러보기', body: ['직접 녹화한 화면으로 출시 버전의 핵심 보상 루프 5가지를 모았습니다. 반복 재생되는 루프는 영상으로, 목록형 화면은 넘겨 보는 스틸컷으로 담아 교차 배치했습니다.', '미션은 무료미션과 유료미션으로 나눠 구성했습니다. 무료미션은 매일 방문하게 만드는 리텐션 목적이고, 유료미션은 보상 획득을 중심에 두었습니다.'], blocks: [{ kind: 'tour', items: [
        { title: '물주기 · 메인 루프', desc: '하루 3번 방문의 중심이 되는 기본 행동입니다. 물을 부으면 영양분이 쌓이고 작물이 자라며, 물을 주면 경험치도 얻습니다. 레벨마다 필요한 물의 양을 정해 진행 속도를 조절했습니다.', media: { type: 'video', src: moaTourWater } },
        { title: '선물뽑기', desc: '상자 3개 중 하나를 골라 확률 기반으로 물 또는 비료 보상을 얻고, 영상을 보면 한 번 더 뽑을 기회가 주어집니다.', media: { type: 'video', src: moaTourGift } },
        { title: '돌려돌려 돌림판', desc: '룰렛을 돌려 무작위 보상을 받고, 카카오톡 공유로 추가 기회를 얻습니다. 보상이 미리 보이는 룰렛이라 한 번 더 돌리고 싶어지고, 공유하면 친구에게도 퍼지게 했습니다.', media: { type: 'video', src: moaTourWheel } },
        { title: '비료주기', desc: '물주기와 짝을 이루는 보상 루프입니다. 단계별로 비료를 주면 영양분이 쌓이고, 다 쓰면 아래 미션 목록이 이어서 열립니다. 비료는 물로 얻는 경험치를 늘려 주는 버프로, 일반비료 10과 고급비료 35의 영양분을 각각 채워주며, 누적 영양분 75 이상은 2배, 70 이상은 1.5배, 미만은 1배 버프가 적용되도록 설계했습니다.', media: { type: 'video', src: moaTourFertilizer } },
        { title: '미션 수행하기', desc: '광고 상품을 일정 시간 보거나 생방송을 시청하면 앱으로 자동 복귀하며 보상을 받습니다. 외부 트래픽을 끌어오면서도 적립이라는 보상으로 복귀 동선을 설계한 루프입니다. 타이머와 보상으로 행동을 이끌고, 미션을 끝내면 바로 보상을 줘서 평소처럼 쇼핑하는 것도 게임처럼 느껴지게 했습니다.', media: { type: 'video', src: moaTourMissionExt } },
      ] }] },
      { id: 'system', title: '직접 운영한 디자인 시스템', body: ['신규 작물과 이벤트가 계속 추가되는 구조라, 화면마다 성장 단계·아이콘·컴포넌트를 다시 그리지 않도록 Figma에 기준을 만들어 운영했습니다. 작물 7단계 성장 스프라이트부터 반복 아이콘 세트, variant로 쪼갠 컴포넌트 구조까지 공용 자산으로 관리해, 누구나 재사용할 수 있게 했습니다.'], blocks: [{ kind: 'cards', items: [
        { tag: 'Foundations', title: '작물 성장 단계 · 눈 유무 가이드', text: '마늘·토마토·당근·양파 등 전 작물 공통으로 7단계 성장 스프라이트시트를 만들고, 눈(표정)이 필요한 유닛과 필요 없는 유닛을 구분한 가이드를 따로 정리했습니다. 신규 작물이 추가될 때마다 같은 기준으로 그렸습니다.' },
        { tag: 'Components', title: 'Variant 속성 · 중첩 인스턴스', text: '상자·트럭처럼 반복되는 요소는 Property와 Nested instances로 쪼개 variant로 관리했습니다. 분수대 같은 배경 요소도 낮/밤, 기본/숏컷 같은 속성으로 노출해 화면마다 다시 그리지 않게 했습니다.' },
        { tag: 'Characters', title: '작물 · 보상 · 배송 아이콘 세트', text: '작물·수확물, 보상 상자, 배송 트럭 아이콘을 세트로 만들어 신규 이벤트나 협찬 작물이 추가돼도 같은 톤으로 빠르게 조합할 수 있게 했습니다.' },
      ] }], images: [{ src: moaDsCropStages, alt: '작물 성장 단계 스프라이트시트: 마늘·토마토·당근·양파의 레벨별 상태' }, { src: moaDsAssetBoard, alt: '작물별 성장 에셋 보드: 사과·방울토마토·고구마·커피 등 14종의 단계별 리소스' }, { src: moaDsEyeStages, alt: '눈(표정) 필요 단계와 필요 없는 단계를 구분한 캐릭터 가이드' }, { src: moaDsFigmaProps1, alt: 'Figma 컴포넌트 속성 캡처: 분수대(Fountain) variant 구조' }, { src: moaDsIconsCrops, alt: '작물·수확물 아이콘 세트' }, { src: moaDsIconsTrucks, alt: '배송 트럭 아이콘 세트' }, { src: moaDsIconsRewards, alt: '보상·결제 아이콘 세트' }] },
      { id: 'mission-tab', title: '미션 탭', body: ['물주기·비료주기 루프 바깥에서 보상을 채워 주는 장치들입니다. 미션 탭에는 무료미션 목록 전체를 둘러보는 흐름과, 그 중 상품을 평가하고 알림을 설정하는 유료미션형 하나를 담았습니다. 그 밖에 거북이가 매일 조금씩 물을 채워 주는 장치와, 낙엽을 주워 양분을 얻고 친구를 초대해 레벨을 올리는 장치도 같은 축에서 운영했습니다.'], blocks: [{ kind: 'tour', items: [
        { title: '미션함 둘러보기', desc: '하루 3회 참여를 유도하는 일별 방문 미션, SDK로 연동한 광고 참여 미션, 홈쇼핑모아 쇼핑 관련 미션을 한 목록에 합쳐 담았고, 유료미션은 노출 순위를 높여 배치했습니다. 방문 미션으로 들어온 사용자가 물·비료를 더 얻으려 유료미션까지 수행하게 만드는 구조입니다.', media: { type: 'video', src: moaTourMissionList } },
        { title: '매일 알림 설정 미션 · 상품 평가', desc: '알림을 설정하고 제시된 상품 중 마음에 드는 것을 고르면 미션이 완료되며 물을 받습니다. 광고주 상품 노출과 알림 수신 동의를 함께 얻는 유료미션형 구조입니다.', media: { type: 'video', src: moaTourDailySurvey } },
        { title: '거북이 약수터', desc: '작물 옆의 거북이를 클릭하면 매일 신선한 물을 조금씩 채워 줍니다. 접속하지 않아도 보상이 쌓이게 해 복귀 동기를 만든 장치이고, 약수터를 레벨업하면 채워지는 양도 늘어납니다.', media: { type: 'video', src: moaTourTurtleSpring } },
        { title: '낙엽 줍기 · 친구 초대', desc: '떨어진 낙엽을 주우면 양분을 얻어 낙엽의 등급을 올릴 수 있습니다. 다음 단계로 올리려면 친구 초대가 필요해, 양분 수집과 초대를 함께 유도하는 구조입니다.', media: { type: 'video', src: moaTourLeafCollecting } },
        { title: '펠리컨의 선물가게 · 친구에게 물 선물하기', desc: '내 물을 덜어 친구에게 선물할 수 있는 기능입니다. 보낼 양을 직접 정하되 최소 발송량 아래로는 보낼 수 없게 막아, 소액으로 쪼개 반복 전송하는 어뷰징을 막았습니다.', media: { type: 'video', src: moaTourFriendGift } },
      ] }] },
      { id: 'result', title: '결과', blocks: [{ kind: 'cards', items: [
        { title: '검증 질문', text: '홈쇼핑 앱 안에 리워드형 농장 게임을 얹었을 때 사용자가 받아들일지' },
        { title: '가설 통과 기준', text: '프리토타이핑 페이지의 농장 오픈 알림 신청 400명·전환 10%' },
        { title: 'MVP에서 바로 뺀 기능', text: '럭키드로우 이벤트. 반응이 잔존·구매로 이어지지 않아 접음' },
      ] }], body: ['검증 단계에서 확인된 수치는 알림 설정 400명(10% 전환)입니다.'] },
      { id: 'learned', title: '배운 점과 한계', body: [
        '가설을 빠르게 접는 결정이 중요했습니다. 럭키드로우 이벤트는 반응이 잔존·구매로 이어지지 않는 것을 확인하자마자 접고, 농장 쪽으로 방향을 옮겼습니다.',
        '레벨 4~5, 6~7처럼 이탈이 몰리는 구간을 미리 짚어 둔 것이 이후 리텐션 설계의 출발점이 됐습니다.',
      ], blocks: [{ kind: 'callout', label: '한계', text: '검증 단계의 수치는 알림 설정 참여(400명·10% 전환)와 론칭 초기 재방문율(80%, 코호트 리텐션 아님) 중심이라, 매출이나 장기 리텐션까지 이 단계에서 확인한 것은 아닙니다.' }] },
    ],
  },
  {
    id: 'moa-ad-inventory',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: moaThumbWaterMissions,
    title: '광고 인벤토리 확장으로 농장 월 직접매출 4.18배',
    summary: '단순 체류형 보상을 30~90초 행동 미션으로 바꾸고, 쇼핑라이브와 운세 앱 점신 같은 새 수익원을 더해 광고주가 살 수 있는 상품을 늘렸습니다.',
    role: '문제 정의, 광고 정책·UX 설계, 미션탭 운영 기준 표준화, 신규 수익원 제안, 쇼핑라이브 구축과 개선, 모니터링',
    roleScope: 'PM 단독',
    teamSize: 4,
    team: 'PM 1 · PD 1 · FE 1 · BE 1',
    period: '2024.09 – 2024.12',
    tags: ['광고 수익화', '미션 UX', '쇼핑라이브'],
    metrics: [
      { label: '농장 전체 직접매출 · 2,683만 → 1억 1,204만 원', value: '4.18배' },
      { label: '보상 신설 구좌가 활용된 광고', value: '약 234개' },
      { label: '쇼핑라이브 3개월 집행 · 매출 7,860만 원', value: '139건' },
    ],
    note: '비교 기준: 2024년 1월 대비 11월 월 직접매출(쿠팡·직접 입점·AdMob·점신·외부 광고 네트워크 코비(Covi) 합산). 쇼핑라이브는 30초 미션·보상 이벤트·UX 개선이 함께 적용됐습니다.',
    sections: [
      { id: 'overview', title: '한눈에 보기', blocks: [{"kind": "stats", "items": [{"value": "2024.09 – 12", "label": "기간"}, {"value": "4명", "label": "PM 1 · PD 1 · FE 1 · BE 1"}, {"value": "3개", "label": "KPI", "sub": "광고 미션 트래픽 · CTR · 농장 광고 기여 매출"}]}], body: ['홈쇼핑모아 앱 안의 리워드형 미니게임 모아농장(매일 물을 줘서 무료 과일을 수확하는 구조) 사례입니다.', '광고팀, 엔지니어링, 비즈니스와 함께 진행했습니다.'] },
      { id: 'problem', title: '문제', blocks: [{"kind": "stats", "items": [{"value": "80%", "label": "농장 미션탭 진입률", "sub": "트래픽은 충분"}, {"value": "20+개", "label": "광고 선택지", "sub": "탐색 비용이 높음"}]}, {"kind": "cards", "items": [{"title": "메인 노출 구좌 부족", "text": "광고를 사려는 쪽이 원하는 메인 자리가 모자랐습니다.", "tag": "원인 1"}, {"title": "행동 가치 제한", "text": "내부 광고와 배너, 단순 체류형 미션이 중심이었습니다.", "tag": "원인 2"}, {"title": "판매 가능한 상품 제한", "text": "광고주가 사는 상품의 종류가 한정돼 있었습니다.", "tag": "원인 3"}]}], body: ['트래픽은 충분했지만 광고주가 살 만한 상품이 부족했습니다.'] },
      { id: 'goal', title: '목표와 제약', blocks: [{"kind": "callout", "label": "가설", "text": "트래픽이 같아도 메인 구좌를 만들고, 실제로 보고 움직여야 끝나는 미션과 팔 수 있는 광고 상품을 늘리면 매출이 오를 것이라고 봤습니다."}, {"kind": "cards", "items": [{"title": "수익 구조", "text": "내부 광고와 체류형 미션, 배너 중심이었습니다.", "tag": "제약 1"}, {"title": "점신", "text": "높은 수수료 때문에 내부에 우려가 있었습니다.", "tag": "제약 2"}]}], body: ['같은 트래픽에서 판매할 수 있는 인벤토리를 늘리는 것이 목표였습니다.', '운세 앱 점신(포춘쿠키형 미션 제휴)을 포함한 신규 제휴 후보를 함께 검토했습니다.'] },
      { id: 'approach', title: '접근', blocks: [{"kind": "steps", "items": [{"title": "인벤토리 확장", "text": "쇼핑라이브 생방송 시청형, 영상 20초 브랜드형, 이미지 배너형을 두고 광고 진입 → 30·60·90초 행동 → 완료 확인 → 보상 수령 순서로 맞췄습니다."}, {"title": "노출 우선순위", "text": "계약 조건, 예상 수익, 보장 노출, 운영 비용 기준으로 직접 광고를 먼저 쓰고, 없으면 코비 네트워크(CPM 1,500원)를 채웠습니다."}, {"title": "운영 기준 표준화", "text": "광고팀 설정 기준, 광고주 세팅 가이드, 사용자 장애 보상 기준을 만들어 캠페인마다 따로 대응하던 일을 반복해서 팔 수 있는 상품으로 바꿨습니다."}]}, {"kind": "compare", "before": {"title": "이전", "items": ["단순 체류형 보상", "배너 중심의 수익 구조", "광고 선택지 20개 이상"]}, "after": {"title": "이후", "items": ["30~90초 행동 미션", "4종 광고 상품 카드(이미지 배너형·영상 20초 브랜드형·포춘쿠키 미션·쇼핑라이브 전용)", "노출 우선순위 규칙과 운영 기준"]}}, {"kind": "cards", "items": [{"title": "점신", "text": "온·오프 이벤트가 커뮤니티 반응 2위인 것을 확인하고 포춘쿠키 미션을 더해 정식 제휴 계약으로 이어졌습니다.", "tag": "사례 1"}, {"title": "쇼핑라이브 전용 상품", "text": "이벤트 브릿지 페이지로 전용 광고 상품을 만들었습니다.", "tag": "사례 2"}, {"title": "생방송 2배 알림", "text": "알림 설정과 생방송 시청을 필수 조건으로 묶었습니다.", "tag": "사례 3"}]}], body: ['세 단계로 인벤토리, 노출 순서, 운영 기준을 차례로 바꿨습니다.'], images: [fig(p09, 9, '광고 상품 재설계 3단계'), fig(p10, 10, '신규 광고·제휴 수익원 발굴')] },
      { id: 'design', title: '제가 디자인한 화면', blocks: [{"kind": "cards", "items": [{"title": "행동 미션 흐름", "text": "광고 진입, 30·60·90초 행동, 완료 확인, 보상 수령 흐름과 4종 광고 상품 카드."}, {"title": "이미지 배너형 구좌", "text": "체류형 노출 중심의 배너 구좌입니다. 계약 조건과 예상 수익 기준에서 우선순위가 밀리면 코비 네트워크(CPM 1,500원)로 채워지는 기본 구좌로 운영했습니다."}, {"title": "영상 20초 브랜드형 구좌", "text": "20초 분량의 브랜드 영상을 끝까지 보면 완료되는 행동형 구좌입니다. 배너보다 체류 시간이 길어 직접 광고 계약의 우선 노출 대상으로 삼았습니다."}, {"title": "포춘쿠키 미션 카드", "text": "점신 제휴용 미션 구좌 화면."}, {"title": "쇼핑라이브 전용 페이지", "text": "이벤트 브릿지 페이지와 생방송 2배 알림 이벤트 화면."}, {"title": "운영 문서", "text": "광고팀 설정 기준, 광고주 세팅 가이드, 노출 우선순위 규칙."}]}, {"kind": "tour", "items": [{"title": "쇼핑라이브 생방송 시청형", "desc": "예정 방송에 알림을 설정하면 완료 보상을 주고, 생방송 중 시청하면 2배 보상을 추가로 받습니다. 알림 유지와 실시청을 함께 유도하도록 설계했습니다.", "media": {"type": "video", "src": moaTourLiveAd}}]}], body: ['만든 화면과 정리한 문서입니다.'], images: [
        { src: moaAdMissionTab, alt: '광고 인벤토리·쇼핑라이브 실제 화면 · 물 받기 미션탭(케이뱅크·홈플러스·쇼핑라이브 X2 목록)', group: 'ad-live' },
        { src: moaAdLive30g, alt: '광고 인벤토리·쇼핑라이브 실제 화면 · 쇼핑라이브 LIVE 방송 보고 물 30g 획득', group: 'ad-live' },
        { src: moaAdLive2x, alt: '광고 인벤토리·쇼핑라이브 실제 화면 · 쇼핑라이브 생방송 물 2배 추가 획득', group: 'ad-live' },
      ] },
      { id: 'result', title: '결과', charts: [{ kind: 'grouped', title: '농장 전체 직접매출', unit: '만 원', series: ['2024년 1월', '2024년 11월'], groups: [{ label: '월 직접매출', values: [2683, 11204] }], note: '4.18배. 광고 UX 단독 효과가 아니라 광고, 제휴, 커머스 수익화 전체의 결과입니다.' }], blocks: [{"kind": "stats", "items": [{"value": "약 234개", "label": "보상 신설 구좌가 쓰인 광고"}, {"value": "139건", "label": "쇼핑라이브 3개월 집행", "sub": "매출 7,860만 원"}, {"value": "+14% · +6%", "label": "알림 설정 · 생방송 시청"}, {"value": "최대 46%", "label": "점신이 차지한 분기 광고 매출 비중", "sub": "포춘쿠키 미션 도입 직후 일 수익 +31%"}]}, {"kind": "callout", "label": "해석", "text": "쇼핑라이브 지표는 30초 미션, 보상 이벤트, UX 개선이 함께 적용돼 개별로 집계되지 않았습니다."}], body: [] },
      { id: 'learned', title: '배운 점', blocks: [{"kind": "cards", "items": [{"title": "판매 가능한 행동", "text": "단순 체류형 보상보다, 끝까지 완료해야 끝나는 30~90초 행동 미션이 광고주에게 더 잘 팔렸습니다."}, {"title": "보상 설계", "text": "포춘쿠키 미션처럼 조건을 걸어야 완료되는 상품이, 단순 노출형 배너보다 수익 기여가 컸습니다(도입 직후 일 수익 +31%)."}, {"title": "출시 뒤까지 지켜보기", "text": "4.18배라는 결과도 광고 UX만의 효과가 아니라, 출시 이후 제휴·커머스까지 함께 바뀐 결과였습니다."}]}], body: [] },
    ],
  },
  {
    id: 'moa-friend-invite',
    company: 'buzzni',
    status: 'published',
    category: 'crm',
    thumb: moaThumbStampRewards,
    title: '친구초대 +57%와 이를 지탱한 자동 CRM 25종',
    summary: '초대한 사람과 초대받은 사람이 함께 출석할수록 보상이 커지도록 바꾸고, 행동 상태별 트리거 25종으로 자동 CRM을 운영해 친구초대와 재방문을 함께 끌어올렸습니다.',
    role: '문제 정의, 정책 설계, CRM 시나리오·트리거 조건 설계, UX 요구사항, 성과 모니터링 (PM과 PD 겸업)',
    roleScope: 'PM·PD 겸업, CRM 자동화',
    teamSize: 3,
    team: 'PM·PD 겸업 1 · FE 1 · BE 1',
    period: '2024.01 – 2025.09',
    tags: ['친구초대', '리텐션', 'CRM 자동화'],
    metrics: [
      { label: '적용 전 대비 친구초대 건수 · 일평균 70명 → 110명', value: '+57%' },
      { label: '농장 최초 시작 사용자의 7일 이후 방문율', value: '약 48%' },
      { label: '자동 CRM 25종 합산 평균 CTR · 608일 운영 로그', value: '8.36%' },
    ],
    note: '친구초대 일평균 유입(70→110명)과 최초 시작 후 7일 이후 방문율(약 48%)은 유료 유입이 병행된 운영 지표입니다. 자동 CRM 25종 CTR은 푸시를 눌러 앱으로 실제 유입된 클릭 ÷ 수신 기준(608일 운영 로그)입니다.',
    sections: [
      { id: 'overview', title: '한눈에 보기', blocks: [{"kind": "stats", "items": [{"value": "2024.01 – 2025.09", "label": "기간", "sub": "친구초대 설계 2024.05–08, CRM 25종 608일 운영 로그"}, {"value": "3명", "label": "PM·PD 겸업 1 · FE 1 · BE 1", "sub": "엔지니어링, 마케팅과 협업"}, {"value": "2개", "label": "KPI", "sub": "신규 초대 유입 수 · 신규 사용자 7일 이후 방문율"}]}], body: ['홈쇼핑모아 앱 안의 리워드형 미니게임 모아농장(매일 물을 줘서 무료 과일을 수확하는 구조) 사례입니다. PO의 OKR 목표 아래 친구초대 구조를 설계하고, 행동 상태별 자동 CRM 25종으로 확장했습니다.'] },
      { id: 'problem', title: '문제', blocks: [{"kind": "stats", "items": [{"value": "1,000원", "label": "신규 사용자 CAC"}, {"value": "68~79%", "label": "레벨 1~5 이탈률"}, {"value": "22.27%", "label": "정착률"}, {"value": "약 4,490원", "label": "정착 사용자 CAC"}]}, {"kind": "cards", "items": [{"title": "초기 정착 구조 부족", "text": "레벨 6까지 가려면 최소 3일의 성장 구간 활동이 필요했습니다.", "tag": "원인 1"}, {"title": "관계 기반 재방문이 약함", "text": "친구초대로 들어온 신규 사용자의 40%가 지인이었습니다.", "tag": "원인 2"}, {"title": "단발성 보상", "text": "초대 한 번으로 끝나는 보상이라 다음 방문을 만들지 못했습니다.", "tag": "원인 3"}]}], body: ['초대로 들어온 사용자가 초기 성장 구간에서 많이 떠났습니다.'] },
      { id: 'goal', title: '목표와 제약', blocks: [{"kind": "callout", "label": "가설", "text": "같은 초대 유입 → 초기 활성화 ↑ + 재방문 ↑ → 정착률 ↑ → 정착 CAC ↓"}, {"kind": "cards", "items": [{"title": "비용 기준", "text": "신규 사용자 CAC를 1,000원 미만으로 지켜야 했습니다.", "tag": "제약 1"}, {"title": "분석 한계", "text": "친구초대 참여자와 비참여자를 나눈 대조군 분석은 하지 못했습니다.", "tag": "제약 2"}]}], body: ['같은 초대 유입에서 정착 사용자 한 명당 비용을 낮추는 것이 목표였습니다.'] },
      { id: 'approach', title: '접근', blocks: [{"kind": "steps", "items": [{"title": "선택 기준", "text": "참여 난이도, 투입 비용, 재방문 가능 여부를 기준으로 후보를 골랐습니다."}, {"title": "행동 레버와 성과 지표", "text": "레버는 연속 출석, 성과 지표는 7일 재방문율과 신규 초대 수였습니다."}, {"title": "단계형 보상", "text": "D+1부터 D+10까지 출석이 쌓일수록 보상이 커지도록 표로 설계했습니다."}, {"title": "CRM 시나리오", "text": "초대자와 신규 사용자에게 서로 다른 푸시 시나리오를 보냈습니다."}]}, {"kind": "flow", "items": ["초대", "물 5번 주기", "D+N 출석", "양쪽 보상"]}], body: ['선택 기준을 먼저 정하고, 연속 출석을 행동 레버로 삼았습니다.'], images: [fig(p14, 14, '출석 기반 양방향 보상과 CRM')] },
      {
        id: 'design',
        title: '제가 디자인한 화면',
        blocks: [
          {"kind": "cards", "items": [{"title": "초대 팝업", "text": "10일 출석 보상을 보여 주는 초대 화면입니다."}, {"title": "이번 달 출석 보상 그리드", "text": "출석이 쌓이는 정도를 한눈에 보이게 했습니다."}, {"title": "깜짝선물 화면", "text": "출석 중간에 받는 보상 화면입니다."}, {"title": "둘이 함께 받는 선물", "text": "초대자와 신규 사용자가 같이 받는 보상 화면입니다."}, {"title": "D+1~D+10 보상 표", "text": "단계별 보상량을 정리한 표입니다."}, {"title": "CRM 푸시 정책 시트", "text": "초대자와 신규 사용자별 시나리오를 정리한 시트입니다."}]},
          { kind: 'steps', items: [
            { title: '문구 심리 유형 비교', text: '같은 타깃(모아농장 미접속 사용자)에게 사회적 증거, 구체적 보상+기한, 추상적 선물 세 유형의 문구를 돌려 발송하며 반응을 비교했습니다.' },
            { title: '발송 시점 비교', text: '같은 농장소식을 1일 후에 보낼 때와 3일 후에 보낼 때의 반응 차이를 확인해 발송 타이밍을 조정했습니다.' },
            { title: '혜택 명시형 문구로 교체', text: '쇼핑라이브 구매인증 유도 문구를 일반 공지형에서 구체적 혜택을 수치로 보여주는 형태로 바꿨습니다.' },
          ] },
          { kind: 'stats', items: [
            { value: '56,674,277건', label: '25종 합산 발송', sub: '수신 24,983,526건 · 유입 2,089,602건, 608일' },
            { value: '8.36%', label: '평균 CTR', sub: '일괄 공지 0.36% 대비' },
            { value: '28.31%', label: '스친초(친구출첵) CTR', sub: '484회, 2024.05.14–2025.09.13, 매일 10:30 자동 발송' },
            { value: '21.85% · 29.02%', label: '물병회수 · 리뷰유도 CTR', sub: '물병회수 585일 운영' },
          ] },
          { kind: 'stats', items: [
            { value: '7.06% vs 6.76% vs 3.58%', label: '문구 심리 유형 비교', sub: '사회적 증거 vs 구체적 보상+기한 vs 추상적 선물, 모아농장_미접속 타깃 548일(2024.03.05–2025.09.13)' },
            { value: '10.08% vs 6.16%', label: '농장소식 발송 시점 비교', sub: '1일 후 vs 3일 후, 2024.09.09–2025.02.22 동일 기간' },
            { value: '6.57% vs 1.1~1.7%', label: '쇼핑라이브 구매인증 문구', sub: '혜택 명시형 vs 일반 공지형, 2024.12–2025.01' },
          ] },
          { kind: 'callout', label: '한계', text: '지표는 홈쇼핑모아 전체가 아니라 모아농장 트리거 25종으로 범위를 한정했습니다. 발송량이 적은 일부 트리거(연속 출석 등)는 표본이 작아 이 집계에서 제외했습니다.' },
        ],
        body: ['화면과 CRM 정책을 직접 설계했습니다. 개발과 지표 집계는 팀이 맡았습니다.', '친구초대의 CRM 시나리오에서 출발해, 행동 상태별 조건을 건 자동 트리거 25종으로 운영 범위를 넓혔습니다. 물병 미회수, 친구 출석 알림, 리뷰 미작성처럼 사용자의 행동 상태를 조건으로 잡아 발송 시점을 정하고, 상태마다 문구를 따로 써서 운영했습니다. 그중 스페셜 친구초대(스친초: 함께 출석할수록 보상이 커지는 이벤트) 트리거는 초대자 기준으로 당일 물을 5회 이상 준 친구가 1명 이상 있으면 매일 10:30에 자동 발송되도록 만들어, 친구초대 구조와 직접 이어집니다.'],
        images: [
          { src: moaCheckinShot, alt: '모아농장 특별 출석체크 화면' },
          { src: moaInviteAttendance, alt: '친구초대 양방향 보상·출석 화면 · 이번 달 출석하면 선물(1~11번째 출석 도장판)', group: 'invite' },
          { src: moaInviteBidirectional, alt: '친구초대 양방향 보상·출석 화면 · 새로 데려온 친구가 10일 동안 물을 주면 받는 양방향 보상과 참여 방법', group: 'invite' },
          { src: moaInviteTogetherTable, alt: '친구초대 양방향 보상·출석 화면 · 둘이함께선물 D+1~D+10 보상표(신규 초대 선물 물 3,000g·고급 15개)', group: 'invite' },
        ],
      },
      {
        id: 'push-copy',
        title: '실제 발송 문구',
        body: ['친구와 함께 출석하는 이벤트(스친초) 알림과, 비교 대상으로 삼은 다른 자동 알림의 실제 발송 문구입니다.'],
        blocks: [
          { kind: 'cards', items: [
            { title: '친구가 출석했을 때 · 초대한 사람에게', text: '[🎁선물확인] 오늘 출석체크한 친구가 있어요! / ✅오늘 출석한 친구의 선물을 확인해보세요', tag: 'CTR 28.31% · 수신 6.4만 건 · 484회' },
            { title: '출석 이벤트 첫날 · 아직 출석 전', text: '오늘부터 초강력 출석체크를 진행할 수 있어요🎁 / 🍎무료과일의 첫시작! 총 물 100g과 고급비료 5개를 전부 받아가세요', tag: 'CTR 15.66% · 수신 2.0만 건' },
            { title: '출석 이벤트 마감 5시간 전', text: '[⏳마감임박] 5시간 뒤 초강력 출석체크 종료! / 공짜 물 1,000g + 고급 비료 1개가 사라져요!', tag: 'CTR 7.83% · 수신 3.2만 건' },
            { title: '출석 이벤트 중간 · 절반 남았을 때', text: '[🎁선물] OO일째 공짜 출석 선물 받으세요! 💧물 5번만 주면 OOg과 OO개를 받아요 / [🍎무료과일] 출석체크가 절반밖에 안남았어요🥹 남은 5일간 출석하면 물 3500g과 고급비료 8개를 받아요', tag: 'CTR 5.88% / 4.55%' },
          ] },
          { kind: 'cards', items: [
            { title: '모은 물을 안 받아 갔을 때 · 손실 회피', text: '🌳 어제 모은 물 받으세요~ / 물이 증발하기 시작했어요. OOg에서 증발 중😭', tag: 'CTR 21.85% · 수신 469만 건' },
            { title: '농장에 안 들어올 때 · 다른 사람 수확 소식', text: '😭농부님 보고 싶어요! 맛있는 무료 과일로 보답할게요. / 🎉벌써?! OO명이 무료로 수확했어요.', tag: 'CTR 7.06% · 수신 81만 건' },
            { title: '농장에 안 들어올 때 · 보상과 기한 명시', text: '🌳 물 1,000g + 고급비료 5개 바로 받아주세요(제한기간 14일) / OO님 돌아와 주세요😭 복귀선물 준비했어요', tag: 'CTR 6.76%' },
            { title: '농장에 안 들어올 때 · 막연한 선물 안내', text: '🎁 OO님을 위해 선물을 준비했어요! / [100% 당첨] 선물뽑고 무료 과일 키워보세요!✨', tag: 'CTR 3.58% · 수신 29만 건' },
          ] },
        ],
      },
      { id: 'result', title: '결과', charts: [{ kind: 'grouped', title: '친구초대 일평균 신규 초대 수', unit: '명', series: ['적용 전', '적용 후'], groups: [{ label: '일평균', values: [70, 110] }], note: '약 +57%. 같은 기간 유료 유입이 병행됐고 대조군은 없습니다.' }, { kind: 'hbars', title: '기존 대비 방문율 지표 변화 (참고: 각기 다른 기준)', max: 100, rows: [{ label: '문제 정의 시점의 정착률', value: 22.27, display: '22.27%' }, { label: '농장 최초 시작 사용자의 7일 이후 방문율', value: 48, display: '약 48%' }], note: '측정 기준이 레벨 6~7 도달률에서 최초 시작 후 7일 이후 방문율로 바뀌었습니다.' }], blocks: [{"kind": "stats", "items": [{"value": "+57%", "label": "친구초대 건수", "sub": "일평균 70명 → 110명"}, {"value": "약 48%", "label": "농장 최초 시작 사용자 7일 이후 방문율"}, {"value": "1.6만 → 2.1만", "label": "같은 기간 DAU", "sub": "유료 유입 병행"}, {"value": "8.36%", "label": "자동 CRM 25종 평균 CTR", "sub": "일괄 공지 0.36% 대비"}]}], body: ['친구초대를 거친 사용자의 7일 이후 방문율을 약 48%로 끌어올렸고, 자동 CRM 25종은 평균 CTR 8.36%를 유지했습니다.'] },
      { id: 'learned', title: '배운 점과 한계', blocks: [{"kind": "cards", "items": [{"title": "행동 구조가 금액보다 중요", "text": "일괄 공지(CTR 0.36%)보다, 상태별로 다르게 보낸 자동 CRM 25종(평균 8.36%)이 훨씬 많이 열렸습니다."}, {"title": "초대만으로는 한계", "text": "친구초대 효과(+57%)는 유료 유입도 함께 있었던 기간의 관찰값이라, 이 수치만으로 전체 성장을 설명할 수 없습니다."}, {"title": "측정을 먼저 정의", "text": "방문율 측정 기준을 레벨 도달률에서 7일 이후 방문율로 바꾼 뒤에야 비교가 맞아, 측정 방법부터 먼저 정의해야 했습니다."}, {"title": "조건이 먼저, 문구는 그다음", "text": "같은 문구라도 보낼 상태 조건을 좁힐수록 반응이 좋았습니다."}, {"title": "추상적 표현보다 구체적 수치", "text": "막연한 보상 표현보다 구체적인 보상과 기한을 밝히는 쪽이 꾸준히 반응이 높았습니다."}]}], body: ['한계: 친구초대 지표는 유료 유입이 병행된 관찰값이라 대조군 비교를 하지 못했고, 방문율 측정 기준이 레벨 도달률에서 7일 이후 방문율로 바뀌었습니다. CRM 25종의 CTR도 트리거마다 집계 기간이 달라 서로 비교하지 않습니다.'] },
    ],
  },
  {
    id: 'moa-entry',
    company: 'buzzni',
    status: 'published',
    category: 'growth',
    thumb: moaEntryShot,
    title: '작물 선택 전 이탈을 줄인 첫 진입 개선',
    summary: '로그인·작물 선택 단계에서 거의 절반이 멈추는 문제를, 리뷰, 다른 사람의 수확 현황, 작물 정보를 보여 줘서 줄였습니다.',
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
        blocks: [{ kind: 'stats', items: [{ value: '2024.03', label: '기간' }, { value: '3명', label: 'PM 1 · PD 1(본인) · FE 1 · BE 1', sub: '디자인 스프린트로 협업' }, { value: '가설 수립, 기획, 디자인', label: '본인 역할' }] }],
        body: ['홈쇼핑모아 앱 안의 리워드형 미니게임 모아농장(매일 물을 줘서 무료 과일을 수확하는 구조) 사례입니다.', '로그인·작물 선택 단계에서 거의 절반이 멈추던 모아농장 첫 진입 퍼널을 개선해, 작물 선택 화면 진입률을 47.62%→53.60%로, 작물 클릭률과 로그인 완료율을 각각 +8%p, +7%p 끌어올렸습니다.'],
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
          { title: '로그인 단계의 방향 제시', text: '이탈이 가장 큰 로그인 퍼널에서, 게임으로 무료 과일을 받을 수 있다는 방향과 짧은 시간 안에 로그인을 끝낼 수 있다는 점을 분명히 보여 주면 끝까지 마칠 것이라고 봤습니다.' },
          { title: '작물 정보 안내 보강', text: '작물 선택 화면의 정보 순서를 정리하고, 작물별 이점을 뱃지와 참여자 수로 안내하면 클릭률이 오를 것이라고 봤습니다.' },
        ] }],
        body: ['세 가설을 순서대로 적용했습니다. 리뷰는 솔직한 응답을 유도하기 위해 이모지 평점(1~5점 척도)으로 받았고, 품질이 낮은 저평점 리뷰(이미지 없음, 비속어, 무관한 불만)는 노출에서 제외했습니다. 작물별 난이도 표시는 작물마다 필요 경험치가 달라 일정한 기준 없이 쉬움·보통·어려움으로 나누면 오히려 객관적이지 않은 정보가 될 수 있어 넣지 않았습니다.'],
        images: [{ src: moaEntryShot, alt: '모아농장 첫 진입 화면의 개선 전과 개선 후 비교' }, { src: moaCropShot, alt: '모아농장 작물 선택 화면의 개선 전과 개선 후, 바꾼 점 세 가지' }, { src: moaCropChangeMethod, alt: '작물 변경 방법 선택 팝업 (물 5,000g 또는 신규 친구 1명 초대)' }],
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
