# 작업 이어하기 (다른 PC, 새 세션용)

새 세션은 이 파일과 `TODO.md`를 먼저 읽는다. 2026-12-08에 정리했고 2026-12-19에 최신화했다.

## 레포

| 레포         | GitHub                                       | 기본 브랜치    | 상태 (2026-12-19)                                                    |
| ------------ | -------------------------------------------- | -------------- | -------------------------------------------------------------------- |
| 프론트       | `Rookeys/mongmong-kindergarten-front`        | `dev`          | Cloudflare Workers 배포 준비 끝. `main`은 첫 커밋 그대로 (배포 전)   |
| 백엔드       | `Rookeys/mongmong-kindergarten-back`         | `dev`          | `main` 머지와 서버 준비 전. 릴리즈 설정 PR(`ci/release-notes`) 대기  |
| 디자인시스템 | `KoJaem/mongmong-kindergarten-design-system` | `dev` → `main` | 0.0.12 배포됨 (GridList 칸 너비, 2026-12-12). 프론트가 0.0.12를 쓴다 |

- Figma 파일 키 `26IWfhgnKSWLXfzNLwn8Gw`, MVP 화면은 "03. 1차 MVP" 페이지(2:24). 앱은 Dark 모드만 쓴다.
- 할 일은 이 레포 `TODO.md` 하나로 관리한다. 레포마다 TODO를 따로 만들지 않는다.

## 작업 규칙

### 커밋과 PR

- 커밋 메시지와 PR 본문에 Claude, Anthropic, `Co-Authored-By`를 쓰지 않는다.
- 묻지 말고 작업 단위로 진행하고, 작업마다 기능 브랜치에 커밋하고 푸시한다. 애매한 것은 합리적으로 정하고 `TODO.md`에 적는다.
- PR은 직접 만들지 않는다(`gh pr create` 금지). compare URL(`https://github.com/<owner>/<repo>/compare/<base>...<head>?quick_pull=1&title=...&body=...`)에 한국어 제목과 본문을 URL 인코딩해 넣어 링크로 준다. 사용자가 열어서 만들고 Merge commit으로 머지한다.
- 링크에는 본문 전체를 넣는다. 줄이거나 `.md` 파일로 빼지 않는다.
- PR 링크는 슬랙으로 링크만, 코드 블록으로 보낸다(`~/.config/slack-send/send-text.sh --code "<링크>"`, 봇에 `chat:write` 필요). PR마다 메시지를 따로 보내고, 본문 `.md` 파일은 보내지 않는다.
- 배포 위자드(`scripts/cloudflare-setup.sh`)와 배포 문서 수정은 PR 없이 `dev`에 바로 올린다.
- **`dev` → `main` 링크는 사용자가 요청할 때만 준다.** 백엔드를 먼저, 프론트를 다음에 머지한다.
- 디자인시스템 commitlint: 제목을 대문자로 시작하는 단어로 시작하면 거부된다(예: "Figma ..."). 소문자로 시작한다.
- 디자인시스템 배포: feature → `dev` → `main`, `main`에서 "Version Packages" PR을 머지하면 GitHub Packages에 올라간다. 배포가 끝난 뒤에 프론트에서 버전을 올린다.

### 프론트 코드

- API 코드는 orval이 `openapi.json`으로 `src/apis/generated`에 만든다. 손으로 API 호출을 쓰거나 생성 파일을 고치지 않는다(`pnpm api:sync`, `pnpm api:generate`).
- 화면: `page.tsx`(서버)는 `requireSession()`만 하고 `XxxScreen.tsx`(클라이언트)를 그린다. 데이터는 생성된 `useXxx` 훅, `if (!data) return <LoadingScreen />`.
- 폼은 react-hook-form + zod(`src/validations`), 입력은 디자인시스템 컴포넌트. 폼 값이나 쿼리로 알 수 있는 값을 useState로 들지 않는다.
- 디자인시스템 컴포넌트를 그대로 쓰고 색을 덮어쓰지 않는다. 부족한 것은 `TODO.md`나 디자인시스템에서 고친다.
- 이름 붙은 핸들러(`handleBuy`), 작은 이름 붙은 컴포넌트. `Map`/`Set`이나 영리한 헬퍼보다 평범한 배열 메서드.
- Tailwind 크기·간격은 px 임의값(`w-[36px]`, `px-[20px]`). 0, 분수, 디자인 토큰은 그대로.
- prettier는 바꾼 파일에만 돌린다.

### 기타

- 개발 서버는 포트로 끈다: `kill $(lsof -tiTCP:<포트> -sTCP:LISTEN)`.
- zsh에서는 glob(`--include='*.ts'`)과 `?`가 있는 URL을 따옴표로 감싼다.
- 로컬 테스트 데이터(테스트 계정, DB)는 지우지 않는다.
- 사용자에게 주는 문서는 노션에 붙여 넣는다. 표로 쉽게 쓰고, 디자이너용 문서에는 코드를 넣지 않고 상황 중심으로 쓴다.
- 답변은 한국어로 한다.

## 정한 것 (요약)

자세한 것은 `TODO.md` "정한 것"과 백엔드 `docs/policy.md`.

- 출시: 웹 + PWA(iPhone) + 안드로이드 앱(TWA, `android/`, 패키지 `today.mongmong.app`). iOS 앱스토어는 하지 않는다.
- 도메인: 프론트 `mongmong.today`(Cloudflare Workers), API `api.mongmong.today`(온프레미스, Docker Compose). 2026-12-12에 도메인을 샀고 DNS는 Cloudflare에서 관리한다.
- 로그인은 카카오만(앱 ID 1387847). Google·Naver provider 코드는 지우지 않는다.
- 만 14세 이상, 탈퇴하면 바로 모두 삭제.
- 약관·개인정보 처리방침: 시행일 2026-12-06, 문의 이메일은 `src/constants/service.ts`의 `CONTACT_EMAIL` 하나.
- 질문 365개는 백엔드 `deploy/questions`(순서 섞음, 앱은 한/영/일). 명언과 AI 답장은 보류.
- 임시 그림은 디자인이 올 때까지 그대로 쓴다. 꾸미기 아이템과 캐릭터 종류는 DB 초기 데이터라 디자인이 오면 데이터도 바꿔야 한다(공개 전에 바꾸는 편이 깔끔하다).
- 광고 보상(`POST /rewards/ad-view`)은 운영에서 막혀 있다. AdMob 서버 검증(SSV)을 붙인 뒤 연다.
- 푸시 알림: 매일 20시, 그날 답장하지 않은 사람에게 웹 푸시(문구·시각 임시).

## 지금 상태와 다음 단계

끝남: 도메인·Cloudflare 네임서버, 카카오 콘솔, Cloudflare Worker(`mongmong-front`) 실행 변수·레포 연결·빌드 변수, 디자인시스템 0.0.12, 프론트 릴리즈 자동 게시.

남은 순서 (자세한 것은 `TODO.md` "남은 것"):

1. 백엔드 릴리즈 설정 PR 머지 → 백엔드 `dev` → `main` 머지 (이미지가 자동으로 올라감)
2. 온프레미스 서버 정하기와 실행, `api` A 레코드(DNS only)
3. 프론트 `dev` → `main` 머지 (Cloudflare가 빌드·배포하고 도메인을 붙임), `pnpm cf:setup check`
4. 실제 기기 테스트 후 공개 출시. 안드로이드 앱은 `android/README.md` 순서로 올린다.

받으면 할 일:

| 받을 것             | 할 일                                                            |
| ------------------- | ---------------------------------------------------------------- |
| `dev` → `main` 요청 | 백엔드, 프론트 순서로 PR 링크                                    |
| 배포 후 문제        | 원인을 찾아 고침                                                 |
| 화면 확인 결과      | 그림·문구 수정                                                   |
| 디자인 결과물       | `docs/designer-request.md` 순서로 화면, 그림, 아이템 데이터 교체 |
| Play Console 계정   | 스토어 등록 정보                                                 |
| AdMob 계정          | 광고와 광고 보상 서버 검증, `ad-view` 차단 해제                  |

아직 실제 환경에서 확인하지 못한 것: 실제 카카오 로그인, Docker Compose 구성, 20시 알림, 슬랙 오류 알림, iPhone 홈 화면 앱의 로그인과 알림, 안드로이드 앱 주소창 제거(assetlinks).

## 새 PC 준비

| 무엇                     | 방법                                                                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Node 24, pnpm 10         | 이 PC: Node 24.14.1, pnpm 10.28.2                                                                                                      |
| 디자인시스템 패키지 설치 | 프론트 `cp .npmrc.example .npmrc`, 환경변수 `GH_PACKAGES_TOKEN`에 `read:packages` 토큰                                                 |
| 프론트 환경변수          | `cp .env.example .env`, `NEXT_PUBLIC_API_ROOT=http://localhost:4000`, 카카오 키 등. 이전 PC의 `.env`를 옮기면 가장 빠르다              |
| 백엔드 환경변수          | `.env/development.env` (git에 없음). 이전 PC에서 옮기거나 `.env/.env.example`로 새로 만든다                                            |
| 로컬 DB                  | PostgreSQL, 백엔드 README "시작하기" 순서(`pnpm seed`, `pnpm import:questions 1 deploy/questions/import.csv`)                          |
| 안드로이드 빌드          | JDK 17, Android SDK(`android/local.properties`의 `sdk.dir`). 업로드 키(`upload.jks`, `keystore.properties`)는 git에 없으니 따로 옮긴다 |
| 슬랙 보내기              | 이전 PC의 `~/.claude/skills/slack-send`, `~/.claude/skills/pr-url`, `~/.config/slack-send/`(봇 토큰, 권한 600)를 같은 경로로 옮긴다    |

`next dev`를 처음 돌리면 프론트에 `AGENTS.md`가 생긴다. 커밋하지 않는다.

## 새 PC 준비가 끝나면

- 슬랙 DM에 비밀값이 든 zip(`몽몽유치원-로컬파일.zip`, `몽몽유치원-새PC.zip`)이 남아 있다. 사용자는 봇이 올린 파일을 지울 수 없다.
- 봇 권한은 `files:write`, `im:write`뿐이라 파일 목록을 볼 수 없다. 사용자가 Slack 앱 "Claude Bot"에 `files:read`를 추가하고 다시 설치하면, `files.list`로 두 파일을 찾아 목록을 보여 주고 확인받은 뒤 `files.delete`로 지운다.
- 원하면 비밀값을 새로 바꾼다: GitHub Packages 토큰, 카카오 Client Secret, `AUTH_SECRET`, 백엔드 `JWT_SECRET`. 운영 `production.env`는 서버를 처음 띄울 때 새로 만든다.
