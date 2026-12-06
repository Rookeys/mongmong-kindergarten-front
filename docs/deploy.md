# 프론트 배포 (Vercel)

백엔드 배포는 백엔드 레포 `docs/deploy.md`.

## 처음 한 번

도메인: 프론트 `mongmong.today`, API `api.mongmong.today`.

1. Vercel에서 이 레포를 연결하고 Production Branch를 `main`으로 둔다. 서버 위치는 `vercel.json`(서울)을 따른다. Domains에 `mongmong.today`를 추가하고 Vercel이 알려 주는 DNS 레코드를 넣는다.
2. 환경변수를 넣는다.

   | 이름                                     | 값                                                                                                                        |
   | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
   | `NPM_RC`                                 | `.npmrc.example` 내용에서 `${GH_PACKAGES_TOKEN}` 자리에 `read:packages` 토큰을 넣은 전체 텍스트. 디자인시스템 설치에 필요 |
   | `NEXT_PUBLIC_API_ROOT`                   | `https://api.mongmong.today` (`/api/v1` 없이)                                                                             |
   | `NEXT_PUBLIC_SITE_URL`, `NEXTAUTH_URL`   | `https://mongmong.today`                                                                                                  |
   | `AUTH_SECRET`, `NEXTAUTH_SECRET`         | 같은 값, `openssl rand -hex 32`                                                                                           |
   | `KAKAO_CLIENT_ID`, `KAKAO_CLIENT_SECRET` | 카카오 REST API 키와 Client Secret                                                                                        |
   | `ANDROID_CERT_SHA256`                    | 안드로이드 앱 서명 키 SHA-256 지문(콤마로 구분). 앱을 올린 뒤에 넣는다 (`android/README.md`)                              |

3. 카카오 개발자 콘솔에서 플랫폼 > Web 사이트 도메인에 `https://mongmong.today`를, 카카오 로그인 Redirect URI에 `https://mongmong.today/api/auth/callback/kakao`를 추가한다.
4. 백엔드 `deploy/.env`의 `CORS_ORIGIN`이 `https://mongmong.today`인지 확인한다.

`NEXT_PUBLIC_` 값은 빌드할 때 들어가므로 바꾸면 다시 배포해야 한다. 미리보기 배포 주소는 `CORS_ORIGIN`과 카카오 Redirect URI에 없어서 로그인이 되지 않는다.

## 나중에 Cloudflare로 옮길 때

Vercel 전용 기능은 쓰지 않는다(`vercel.json`은 서버 위치만 정한다). `@opennextjs/cloudflare`로 빌드하고 위 환경변수와 도메인만 옮기면 된다. 개인정보 처리방침의 위탁 업체도 함께 바꾼다.
