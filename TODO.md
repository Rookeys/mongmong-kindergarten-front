# TODO

몽몽유치원 전체(프론트·백엔드·디자인시스템)의 할 일은 이 파일 하나로 관리한다. 2026-11-29에 정리했고 2026-12-25에 최신화했다.

- 다른 PC나 새 세션에서 이어 할 때: `docs/handoff.md`
- 정책: 백엔드 `docs/policy.md` / 배포: `docs/deploy.md`, 백엔드 `docs/deploy.md` / 디자인 요청: `docs/designer-request.md`

## 정한 것

- 출시: 웹 + PWA(iPhone 포함) + 안드로이드 앱. iOS 앱스토어는 하지 않는다.
- 프론트는 Cloudflare Workers(무료 플랜으로 시작, 2026-12-12 Vercel에서 바꿈), 백엔드와 DB는 온프레미스.
- Figma에 있는 기능은 모두 넣는다. 디자인이 없는 것은 임시로 만들고 `docs/designer-request.md`에 적는다.
- 그림은 지금 임시 그림 그대로 쓴다. 배포 전에 전체 화면을 확인하면서 고친다.
- 글꼴 MonaS12는 상업적으로 쓸 수 있다.
- 질문 365개는 실제 질문으로 넣었다(백엔드 `deploy/questions`). 영어·일본어·중국어는 번역본이다. 일곱 주제가 7일마다 한 번씩 나오게 섞었다. 앱은 한/영/일만 지원하고 중국어는 지원하지 않는다(파일만 있음).
- 만 14세 이상만 가입, 탈퇴하면 바로 모두 삭제, 로그인은 카카오만. 카카오 앱 ID는 1387847.
- 머지는 모두 PR 링크(제목·본문 포함)로 한다. 슬랙에는 링크만 코드 블록으로 보낸다. 배포 위자드와 배포 문서 수정은 PR 없이 `dev`에 바로 올린다.
- 릴리즈: 프론트·백엔드는 `main`에 머지될 때마다 GitHub 릴리즈를 자동 게시한다(첫 릴리즈 `v1.0.0`은 2026-12-25. PR 라벨은 브랜치 이름으로 자동, dev → main PR은 `release`, 노트에서 뺄 PR은 직접 `skip-release-tag`). 디자인시스템은 changesets가 패키지별로 만든다.
- 도메인: 프론트 `mongmong.today`, API `api.mongmong.today`. 2026-12-12에 구매했고 DNS는 Cloudflare에서 관리한다.
- 문의 이메일은 운영자 이메일 하나로 쓴다(`src/constants/service.ts`). 원장실 "의견 보내기", 약관, 개인정보 처리방침에 들어간다.
- 디자이너는 정했다. 요청 목록은 `docs/designer-request.md`.

## 보류

- **AI 답장**: 읽기 화면(`/letter/[id]/ai-replies`)만 있고 답장을 만드는 기능이 없다. 답장 쓰기 화면의 "○○의 답장 보기" 버튼은 숨겼다(문구 `letterWrite.characterReply`는 남김). 다시 시작할 때 생성 주기, 비용 한도, 실패 처리, 꿈조각 5개 차감을 정한다
- **명언**: 질문 시트의 명언은 보여 줄 화면이 없어 넣지 않았다. 출처를 알 수 없는 것이 섞여 있어 쓰기 전에 확인한다

## 1. 배포까지 내가 할 일

끝난 것 (2026-12-13~14):

- [x] 도메인 `mongmong.today` 구매(hosting.kr), 네임서버 Cloudflare로 변경, 주차용 레코드(`@`·`www`) 삭제
- [x] 카카오 개발자 콘솔: 운영 리다이렉트 URI, 클라이언트 시크릿 활성화
- [x] Cloudflare Worker `mongmong-front`: 실행 변수 5개, 레포 연결(Production branch `main`), Build·Deploy command, 빌드 변수 4개 (`pnpm cf:setup`, `docs/deploy.md`)
- [x] 디자인시스템 0.0.12 배포, 프론트 반영
- [x] 프론트 릴리즈 자동 게시 설정 (#16)
- [x] 백엔드 릴리즈 설정, 백엔드 `dev` → `main` 머지(#13): test·image 성공, 릴리즈 `v1.0.0` (2026-12-25)
- [x] 프론트 `dev` → `main` 머지(#17): `https://mongmong.today` 배포, `assetlinks.json` 확인, 릴리즈 `v1.0.0` (2026-12-25)
- [x] Always Use HTTPS, `www.mongmong.today` → `mongmong.today` 301 (DNS `www` AAAA `100::` Proxied + Redirect Rule, 2026-12-25)

남은 것 (순서대로):

- [ ] **온프레미스 서버 정하기**: 기기, OS, 이 Mac에서 SSH 접속 여부. 공인 IP가 고정인지(아니면 DDNS), 공유기·방화벽 80·443
- [ ] **서버 실행**: Docker 설치, `deploy/.env` 채우고 실행, 질문 넣기, Caddy로 HTTPS (백엔드 `docs/deploy.md`)
- [ ] **DNS `api` A 레코드**: 서버 공인 IP, DNS only(회색 구름). 넣은 뒤 `pnpm cf:setup check`로 API health 확인. 그 전까지 `mongmong.today`는 화면만 열리고 로그인·데이터는 안 된다
- [ ] **알림 설정**: 푸시 키, 슬랙 Incoming Webhook, 외부 서버 감시 (백엔드 `docs/deploy.md`)
- [ ] (선택) Cloudflare → `mongmong-front` → Settings → Builds의 **Previews Base** 탭에서 미리보기 빌드 끄기. 켜져 있으면 `dev`·기능 브랜치 푸시마다 실패하는 미리보기 빌드가 생긴다
- [ ] **약관 읽어 보기**: `src/constants/legal.ts`. 시행일 2026-12-06, 문의처는 운영자 이메일. 운영 중인 다른 서비스 방침을 참고했고 법률 검토를 받은 문서는 아니다. 고치면 시행일도 바꾼다
- [ ] **전체 화면 확인**: 모든 화면을 보고 그림·문구를 고친다 (iPhone SE 크기 캡처는 2026-12-12에 확인함). 볼 화면: `/auth/sign-in`(온보딩), `/auth/sign-up`(이름·동의·초대 코드), `/guest`, `/`(답장 전·후, 편지 도착), `/letter`, `/letter/write`(기분·날짜·공개·지난 날짜), `/questions`, `/diary`, `/lounge`(신고·차단), `/decorate`(구매·입기·꿈조각 부족), `/office`, `/rewards`(출석·초대), `/rewards/history`, `/graduation`, `/office/album`, `/office/settings`(알림·언어·탈퇴), `/office/settings/blocks`, `/office/notices`, `/terms`, `/privacy`, 없는 주소, `/admin`, `/en`·`/ja`(잘리거나 어색한 문구)
- [ ] **질문 번역 훑어보기**: 백엔드 `deploy/questions/en.csv`, `ja.csv`. 원어민 검수를 받은 번역은 아니다
- [ ] **푸시 알림 문구·시각 정하기**: 지금은 "오늘의 편지가 기다리고 있어요. 답장을 써 볼까요?", 매일 20시(KST), 그날 답장하지 않은 사람에게만 (백엔드 `push.constants.ts`)
- [ ] **실제 카카오 계정으로 확인**: 가입 → 이름 → 홈 → 답장 → 로그아웃 → 다시 로그인 → 탈퇴 → 재가입. iPhone은 Safari에서 홈 화면에 추가한 뒤 로그인과 알림 켜기, 안드로이드는 Chrome에서 알림 켜기. 답장하지 않은 날 20시 알림이 오는지, 다음 날에도 로그인이 유지되는지
- [ ] **관리자 지정과 백업 복구 연습** 1회, 백업 파일을 다른 장비로도 복사. 관리자는 한 번 로그인한 뒤 DB에서 지정하고 다시 로그인한다 (백엔드 `docs/deploy.md` "운영 작업")
- [ ] **공개 전에 정하기**: 임시 그림과 임시 꾸미기 아이템 4개로 공개할지. 아이템은 DB 데이터라 공개 뒤에 바꾸면 이미 산 아이템을 정리하는 작업이 따로 필요하다
- [ ] **안드로이드 앱 올리기**: 업로드 키 만들기 → `bundleRelease` → Play Console에 올리기 → 서명 키 지문을 Cloudflare 실행 변수 `ANDROID_CERT_SHA256`에 넣기 (`android/README.md`)

나중에 줄 것: 디자인 결과물, Play Console 개발자 계정(스토어 설명·스크린샷·개인정보 처리방침 주소 `https://mongmong.today/privacy`를 같이 채운다), AdMob 계정.

## 2. Claude가 할 일

모두 다른 것이 정해져야 시작할 수 있다.

- [x] 안드로이드 앱(TWA): `android/`. 패키지 `today.mongmong.app`. 나중에 AdMob을 붙일 때 Capacitor로 바꾸며 같은 패키지 이름·서명 키를 쓴다
- [ ] 백엔드 서버 위자드: 서버가 정해지고 SSH로 접속되면 Docker 확인, `.env` 비밀값 생성, 실행, 질문 넣기, health 확인을 한 번에
- [ ] 슬랙 DM에 남은 비밀값 zip 두 개 지우기: 봇에 `files:read`가 생겼다. 목록을 보여 주고 확인받은 뒤 지운다 (`docs/handoff.md`)
- [ ] 디자인 반영: `docs/designer-request.md`
- [ ] AdMob과 광고 보상 서버 검증(SSV): 계정이 생기면. 끝나면 `POST /rewards/ad-view` 차단을 푼다

## 3. 출시 후

- 푸시 알림은 웹 푸시다. 새 답장 도착 같은 다른 알림은 없다. 알림 문구와 시각(20시)은 임시값
- 금칙어 필터는 단어 목록 방식이라 변형을 다 막지 못한다. 신고가 많아지면 외부 필터를 붙인다
- 화면 오류 수집(Sentry 등)은 없다. 서버 오류는 슬랙으로 알린다
- 졸업 카드 단건 조회 API (지금은 목록에서 찾는다)
- 서버를 여러 대로 늘리면: 요청 제한 저장소를 Redis로, 마이그레이션과 매일 알림을 별도 작업으로
- Google·Naver 로그인: 백엔드 API가 생기면 `src/auth.ts`의 provider와 연결
- 졸업 카드 이미지: 다른 도메인 그림을 쓰면 그 서버가 CORS를 허용해야 저장된다
