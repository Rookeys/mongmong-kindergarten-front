# 프론트 배포 (Cloudflare Workers)

백엔드 배포는 백엔드 레포 `docs/deploy.md`.

도메인: 프론트 `mongmong.today`, API `api.mongmong.today`. Next.js 서버를 OpenNext(`@opennextjs/cloudflare`)로 Workers에 올린다. 설정은 `wrangler.jsonc`, `open-next.config.ts`.

## 처음 한 번

`pnpm cf:setup`을 터미널에서 실행하면 아래 순서를 단계별로 진행한다(로그인, 네임서버·API 레코드 확인, 카카오 콘솔 안내, 실행 변수 넣기, 레포 연결 안내, 확인). 몇 번을 다시 실행해도 되고, `pnpm cf:setup check`는 상태만 확인한다. 아래는 같은 내용을 손으로 할 때의 설명이다.

1. **도메인을 Cloudflare에 넣는다.** Cloudflare에서 `mongmong.today`를 추가하고, 도메인을 산 곳에서 네임서버를 Cloudflare가 알려 주는 두 개로 바꾼다.
2. **API 레코드**: DNS에 `api` A 레코드를 서버 공인 IP로 넣고 **DNS only(회색 구름)** 로 둔다. 프록시(주황 구름)를 켜면 백엔드 `TRUST_PROXY_HOPS`를 `2`로 바꿔야 하고, 답장이 Cloudflare를 거치므로 개인정보 처리방침도 고쳐야 한다.
3. **Worker 만들기**: Workers & Pages → Create → GitHub에서 이 레포를 고른다. 이름은 `wrangler.jsonc`의 `name`과 같은 `mongmong-front`로 한다.

   | 설정              | 값                                                                                                    |
   | ----------------- | ----------------------------------------------------------------------------------------------------- |
   | Production branch | `main`                                                                                                |
   | Build command     | `cp .npmrc.example .npmrc && pnpm install --frozen-lockfile && pnpm exec opennextjs-cloudflare build` |
   | Deploy command    | `pnpm exec opennextjs-cloudflare deploy -- --keep-vars`                                               |

4. **빌드 변수** (Settings → Build → Build variables and secrets). 빌드할 때만 쓴다.

   | 이름                      | 값                                                                 |
   | ------------------------- | ------------------------------------------------------------------ |
   | `SKIP_DEPENDENCY_INSTALL` | `1` (설치는 Build command에서 `.npmrc`를 만든 뒤 한다)             |
   | `GH_PACKAGES_TOKEN`       | `read:packages` 권한의 GitHub 토큰. 디자인시스템 설치에 필요(비밀) |
   | `NEXT_PUBLIC_API_ROOT`    | `https://api.mongmong.today` (`/api/v1` 없이)                      |
   | `NEXT_PUBLIC_SITE_URL`    | `https://mongmong.today`                                           |

5. **실행 변수** (Settings → Variables and Secrets). 서버가 돌 때 쓴다. 모두 Secret으로 넣는다.

   | 이름                                     | 값                                                                                           |
   | ---------------------------------------- | -------------------------------------------------------------------------------------------- |
   | `NEXTAUTH_URL`                           | `https://mongmong.today`                                                                     |
   | `AUTH_SECRET`, `NEXTAUTH_SECRET`         | 같은 값, `openssl rand -hex 32`                                                              |
   | `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET` | 카카오 REST API 키와 클라이언트 시크릿                                                       |
   | `ANDROID_CERT_SHA256`                    | 안드로이드 앱 서명 키 SHA-256 지문(콤마로 구분). 앱을 올린 뒤에 넣는다 (`android/README.md`) |

6. **도메인 연결**: `wrangler.jsonc`의 `routes`에 `mongmong.today`가 Custom domain으로 들어 있어서 `main`이 처음 배포될 때 자동으로 붙는다. DNS 레코드와 인증서도 Cloudflare가 만든다. 그 전에 DNS에 `mongmong.today` A·CNAME 레코드가 있으면 지운다.
   - **http → https**: SSL/TLS → Edge Certificates → Always Use HTTPS를 켠다.
   - **www → 본 주소**: DNS에 `AAAA` `www` `100::` 레코드를 **Proxied(주황 구름)** 로 넣고(주소는 쓰지 않는 자리 표시용), Rules → Redirect Rules에서 Hostname이 `www.mongmong.today`이면 `concat("https://mongmong.today", http.request.uri.path)`로 301, Preserve query string 켜기.
7. 카카오 개발자 콘솔(2025-12 바뀐 메뉴): **[앱] > [플랫폼 키] > [REST API 키]**에서 리다이렉트 URI에 `https://mongmong.today/api/auth/callback/kakao`를 추가하고, 같은 화면의 클라이언트 시크릿을 생성·활성화한다. 이 화면의 REST API 키와 클라이언트 시크릿 코드가 `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET`이다. 사이트 도메인은 넣지 않아도 된다(JavaScript SDK와 공유 링크를 쓰지 않는다).
8. 백엔드 `deploy/.env`의 `CORS_ORIGIN`이 `https://mongmong.today`인지 확인한다.

`main`에 머지하면 자동으로 빌드하고 배포한다. `NEXT_PUBLIC_` 값은 빌드할 때 들어가므로 바꾸면 다시 배포해야 한다. 실행 변수는 바꾸면 바로 적용된다. 미리보기 주소는 `CORS_ORIGIN`과 카카오 Redirect URI에 없어서 로그인이 되지 않는다.

## 로컬에서 Workers로 돌려 보기

```bash
pnpm preview   # .env를 읽고 3000번으로 뜬다(카카오 로그인 Redirect URI와 같은 포트)
```

`pnpm dev`는 평소처럼 Node로 돈다. 배포 전에 Workers에서만 생기는 문제를 볼 때 `pnpm preview`를 쓴다.

## 무료 플랜 한도

요청 하루 100,000(JS·그림 같은 정적 파일은 세지 않음), 요청당 CPU 10ms. 로그에 CPU 초과(1102 오류)가 자주 보이면 Workers Paid(월 $5)로 올린다. 로그는 Worker → Observability에서 본다.
