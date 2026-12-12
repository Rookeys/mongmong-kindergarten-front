# TODO

몽몽유치원 전체(프론트·백엔드·디자인시스템)의 할 일은 이 파일 하나로 관리한다. 2026-11-29에 정리했다.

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
- 머지는 모두 PR 링크(제목·본문 포함)로 한다.
- 도메인: 프론트 `mongmong.today`, API `api.mongmong.today`. 2026-12-12에 구매했고 DNS는 Cloudflare에서 관리한다.
- 문의 이메일은 운영자 이메일 하나로 쓴다(`src/constants/service.ts`). 원장실 "의견 보내기", 약관, 개인정보 처리방침에 들어간다.
- 디자이너는 정했다. 요청 목록은 `docs/designer-request.md`.

## 보류

- **AI 답장**: 읽기 화면(`/letter/[id]/ai-replies`)만 있고 답장을 만드는 기능이 없다. 답장 쓰기 화면의 "○○의 답장 보기" 버튼은 숨겼다(문구 `letterWrite.characterReply`는 남김). 다시 시작할 때 생성 주기, 비용 한도, 실패 처리, 꿈조각 5개 차감을 정한다
- **명언**: 질문 시트의 명언은 보여 줄 화면이 없어 넣지 않았다. 출처를 알 수 없는 것이 섞여 있어 쓰기 전에 확인한다

## 1. 배포까지 내가 할 일

- [ ] **DNS**: 네임서버를 Cloudflare로 바꾸고 `api.mongmong.today` → 서버 공인 IP(DNS only). `mongmong.today`는 Worker의 Custom domain으로 붙인다 (`docs/deploy.md`)
- [ ] **카카오 개발자 콘솔**: Web 사이트 도메인과 운영 Redirect URI 추가, 카카오 로그인 활성화와 동의 항목(이메일 선택) 확인
- [ ] **온프레미스 서버**: Docker 설치, HTTPS 리버스 프록시, `deploy/.env` 채우고 실행, 질문 넣기 (백엔드 `docs/deploy.md`)
- [ ] **알림 설정**: 푸시 키, 슬랙 Incoming Webhook, 외부 서버 감시 (백엔드 `docs/deploy.md`)
- [ ] **Cloudflare Workers**: 레포 연결, 빌드 변수와 실행 변수 입력, Custom domain (`docs/deploy.md`)
- [ ] **약관 읽어 보기**: `src/constants/legal.ts`. 시행일 2026-12-06, 문의처는 운영자 이메일. 운영 중인 다른 서비스 방침을 참고했고 법률 검토를 받은 문서는 아니다. 고치면 시행일도 바꾼다
- [ ] **전체 화면 확인**: 배포 전에 모든 화면을 보고 그림·문구를 고친다
- [ ] **`dev` → `main` 머지** (백엔드 먼저, 프론트 다음)
- [ ] **실제 카카오 계정으로 확인**: 가입 → 이름 → 홈 → 답장 → 로그아웃 → 다시 로그인 → 탈퇴 → 재가입. iPhone 홈 화면에 추가한 상태에서 로그인과 알림도 확인
- [ ] **관리자 지정과 백업 복구 연습** 1회, 백업 파일을 다른 장비로도 복사
- [ ] **공개 전에 정하기**: 임시 그림과 임시 꾸미기 아이템 4개로 공개할지. 아이템은 DB 데이터라 공개 뒤에 바꾸면 이미 산 아이템을 정리하는 작업이 따로 필요하다
- [ ] **안드로이드 앱 올리기**: 업로드 키 만들기 → `bundleRelease` → Play Console에 올리기 → 서명 키 지문을 Cloudflare 실행 변수 `ANDROID_CERT_SHA256`에 넣기 (`android/README.md`)

나중에 줄 것: 디자인 결과물, Play Console 개발자 계정, AdMob 계정.

## 2. Claude가 할 일

모두 다른 것이 정해져야 시작할 수 있다.

- [x] 안드로이드 앱(TWA): `android/`. 패키지 `today.mongmong.app`. 나중에 AdMob을 붙일 때 Capacitor로 바꾸며 같은 패키지 이름·서명 키를 쓴다
- [ ] 디자인시스템 GridList 칸 너비 수정(`fix/grid-list-overflow-kojaem`)이 배포되면 버전을 올리고 꾸미기 화면 GridList의 `style`을 지운다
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
