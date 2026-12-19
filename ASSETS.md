# 에셋 출처

| 에셋 | 출처 | 사용 조건 |
| --- | --- | --- |
| 서체 Pretendard (Regular, Medium, SemiBold, Bold) | npm 패키지 `pretendard@1.3.9` (https://github.com/orioncactus/pretendard) | SIL Open Font License 1.1. 쓰는 굵기 네 가지만 `public/fonts/`에 넣었습니다. |
| 아이콘 19종 | 이 프로젝트에서 새로 그림 (`src/components/ui.tsx`) | 이 저장소의 일부 |
| 등각 투영 일러스트 3종 (`src/assets/ill-*.svg`) | 이 프로젝트에서 새로 그림. 상자를 등각 투영해 만든 SVG | 이 저장소의 일부 |
| 광고 소재 예시 | 이미지 없이 CSS와 토큰으로 그림 | 이 저장소의 일부 |
| 3D 썸네일 6종 (`src/assets/thumb-*.webp`) | Figma AI 이미지 생성(라이트는 gpt-image-2.5-flare, 다크는 gemini-3.1-flash-image)으로 2026-12-19에 생성. 전용 Figma 파일(`j780CMkKkEnuH6cjZKEjIz`, "포트폴리오 에셋 — 썸네일")에서 만들었고, 같은 날 파일에 남아 있는 원본 생성 이미지를 화면 스크린샷(최대 1536px)으로 다시 받아 배경만 잘라내 교체했습니다(초기 버전은 256px 미리보기를 업스케일해 썼던 것을 바로잡음). | 확인 필요. 생성 이미지의 사용 조건은 Figma의 AI 약관과 사용 중인 플랜을 따릅니다. 공개 배포 전에 확인하세요. |
| 사진, 외부 이미지 | 없음 | - |

## 참고한 디자인 시스템

규칙만 참고했고 에셋과 화면은 가져오지 않았습니다.

- Google Material Design 3 (https://m3.material.io/): 역할 기반 색 이름, 폭 구간별 열 수
- 당근 SEED Design (https://seed-design.io/): 하나의 토큰을 여러 화면에 쓰는 구조
- KRDS (https://www.krds.go.kr/): 접근성 점검 항목
- Apple Human Interface Guidelines (https://developer.apple.com/design/human-interface-guidelines): 위계와 일관성 원칙
- 토스 TDS: 사용 조건이 앱인토스 서비스 범위로 한정되어 있어 사용하지 않았습니다.

## 확인이 필요한 것

- 인터랙션 참고작(단계 목록, 카드 셔플)은 동작 방식만 참고해 새로 구현했습니다. 참고작의 문구, 아이콘, 배색은 쓰지 않았습니다.
- 이 저장소 자체의 라이선스는 정하지 않았습니다. 공개 저장소로 올리기 전에 정하세요.

## 도구 로고

- 출처: [Simple Icons](https://simpleicons.org) npm 패키지 `simple-icons` (아이콘 파일 라이선스 CC0-1.0).
- 사용한 로고: Figma, Redash, Kibana, Google AdMob, Google Sheets, Notion, GitHub, Claude.
- 각 로고의 상표권은 해당 회사에 있습니다. 사용 도구를 가리키는 용도로만 쓰고, 모양을 바꾸지 않습니다. 회사별 브랜드 가이드는 개별로 확인하지 않았습니다. [확인 필요]
- Simple Icons에 없는 것: Amplitude, Airbridge, Slack. SQL은 특정 회사 제품이 아닙니다. 이 넷은 일반 아이콘으로 표시합니다.

## 대표 프로젝트 어두운 썸네일

- `src/assets/thumb-dark-{growth,creative,crm}.webp` (800×600). Figma AI(gemini-3.1-flash-image)로 2026-12-19에 생성했습니다.
- Figma AI 생성 이미지의 사용 조건은 확인하지 않았습니다. [확인 필요]
- 파일에 남은 원본 생성 이미지를 화면 스크린샷(최대 1536px)으로 다시 받아 배경만 잘라냈습니다. 원본 해상도 그대로이며 업스케일하지 않았습니다.

## 성장 과정 이미지 (src/assets/story)

- 사용자가 직접 올린 본인 작업 이미지 8장을 WebP로 줄여 넣었습니다(가로 최대 1400px).
- 검토 필요: `03-moa-entry`에는 실제 사용자 리뷰의 닉네임이, `07-moa-game-ui`와 `08-moa-light-dark`에는 프로필 자리에 인물 사진이, `03`·`04`에는 타사 음료 브랜드 로고가 보입니다. 공개 전에 가리거나 바꿀지 확인이 필요합니다. [확인 필요]
- 모아농장 화면은 버즈니 재직 중 작업물입니다. 회사 작업물의 공개 범위는 사용자가 확인합니다. [확인 필요]

## SeSAC 부트캠프 사진 (src/assets/career) — 공개 전 검토 필요
- sesac-presentation: 발표 장면. 화면에 보이는 이메일(dtb04293@gmail.com)이 사이트 연락처와 다릅니다.
- sesac-team-cafe, sesac-team-toast: 팀원 얼굴이 나옵니다. 공개 전 동의를 받거나 얼굴을 가리고, 어렵다면 제외하세요.

## 웍스피어 사진 (src/assets/career/worx-*) — 공개 전 검토 필요
- worx-booth: 행사장 안내 데스크. 멀리 사람들이 작게 보입니다.
- worx-session, worx-ads: 발표자 얼굴과 교육장이 보입니다. 본인 동의 확인이 필요합니다. worx-ads는 와이파이 안내판과 칠판 글씨, 화면의 광고 수치를 흐리게 처리했습니다(원본은 흐림 없음).
- worx-knewdeal: 공공 사업 안내 화면과 청중 뒷모습입니다.
- 사진 설명(alt)은 보이는 내용만 적었습니다. 어떤 활동이었는지 알려 주시면 한 줄로 정리합니다.

## 웍스피어 만화 초안, 모아농장 화면 (src/assets/career/comic-draft, moa-*) — 공개 전 검토 필요
- comic-draft: 말풍선이 비어 있는 4컷 만화 초안입니다. 캐릭터(주황 고양이 모자, 파란 오리)의 출처와 권리를 확인하세요.
- moa-*: 재직 중 서비스 화면입니다. 회사 공개 허용 범위를 확인하세요. 상단 상태 표시줄은 잘라 냈습니다.
- moa-water-missions: 신세계(SSG), 포춘쿠키 등 제휴사 로고가 보입니다. 광고 배너는 잘라 냈습니다.
