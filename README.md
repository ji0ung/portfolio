# 포트폴리오 · 그로스 마케터 + 디자이너

실험 설계와 광고 소재 제작을 함께 하는 사람의 인터랙티브 웹 포트폴리오입니다.
"포트폴리오 디자인 시스템"의 토큰과 컴포넌트로 만들었고, 정적 사이트라 GitHub Pages에 그대로 올릴 수 있습니다.

> 프로젝트 세 가지는 모두 콘셉트 프로젝트입니다. 실제 회사, 사용자 조사, 성과 수치를 담고 있지 않습니다.

## 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 타입 검사 후 dist/ 에 빌드
npm run preview  # 빌드 결과 확인
```

## 내 내용으로 바꾸기

내용은 모두 `src/data.ts` 한 파일에 있습니다.

- `profile`: 이름, 한 줄 소개, 이메일, 링크. 이메일과 링크는 비어 있으면 화면에 "입력 필요"로 표시되고, 채우면 복사 버튼과 링크가 나타납니다.
- `projects`: 프로젝트 목록. `metrics`에는 지표 이름만 있고 값은 비어 있습니다. 실제 사례로 바꿀 때 `value`를 추가해 넣으세요.
- 대괄호(`[이름]`, `[기간]`)는 자리 표시입니다.

## 배포 (GitHub Pages)

1. GitHub에 저장소를 만들고 이 폴더를 `main` 브랜치로 올립니다.
2. 저장소의 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 바꿉니다.
3. `main`에 push하면 `.github/workflows/deploy.yml`이 빌드하고 배포합니다.

경로 설정은 따로 필요 없습니다. `vite.config.ts`의 `base: './'` 덕분에 `https://<사용자>.github.io/<저장소>/` 같은 하위 경로에서도 에셋이 깨지지 않고, 해시 라우팅(`#/work`)을 써서 새로고침해도 404가 나지 않습니다.

## 구조

```
src/
  data.ts              내용 (프로필, 프로젝트)
  styles/tokens.css    디자인 토큰 (색, 글자, 간격, 모서리, 레이아웃, 모션)
  styles/app.css       컴포넌트와 페이지 스타일
  lib/router.tsx       해시 라우터
  lib/motion.ts        시간 값, 자동 시연 규칙, 스크롤 등장
  lib/glow.ts          누를 때 테두리에 빛이 번지는 효과 (class="glow")
  components/          Button, Chip, Tabs, Toast, HeroVisual, StageList, CardDeck(ShuffleDeck), InstaDeck ...
  assets/              프로젝트 분류별 등각 투영 일러스트 (SVG)
  lib/sections.ts      한 페이지 안의 섹션 이동
  pages/               Home(한 페이지 전체), About·Work·System·Contact(섹션), CaseStudy(사례 페이지)
public/fonts/          Pretendard (400, 500, 600, 700)
```

## 페이지

| 경로 | 내용 |
| --- | --- |
| `#/` | 한 페이지에 모든 내용이 순서대로 있습니다: 첫 화면(어두운 배경, 유리 카드 키비주얼), 일하는 순서, 목차, 소개, 프로젝트(회사별 타임라인), 디자인 시스템, 연락처 |
| `#/about`, `#/work`, `#/system`, `#/contact` | 같은 페이지의 해당 섹션으로 바로 이동하는 주소. 상단 메뉴가 이 주소로 스크롤합니다 |
| `#/work/<id>` | 프로젝트 사례 페이지. 따로 열리는 유일한 페이지입니다 |

## 인터랙션 규칙

- 자동 시연은 화면마다 한 번만 재생하고, 입력이 들어오면 즉시 멈춥니다.
- 움직임의 기준은 Apple Human Interface Guidelines입니다. 짧고, 튕기지 않고, 카드는 끄는 대로 따라옵니다.
- 페이지 이동은 빠른 교차 페이드이고, 목차 카드와 광고 소재 변주는 카드 묶음으로 넘깁니다.
- 페이지 안의 섹션은 화면에 들어올 때 한 번만 아래에서 올라오며 나타납니다.
- `prefers-reduced-motion`을 켜면 시연과 전환 효과를 모두 끕니다.

## 에셋과 라이선스

`ASSETS.md`를 보세요.
