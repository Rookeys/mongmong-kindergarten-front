#!/usr/bin/env bash
# 프론트 Cloudflare 배포 준비를 단계별로 진행한다. 몇 번을 다시 실행해도 된다.
#
#   pnpm cf:setup          # 처음부터 차례로
#   pnpm cf:setup check    # 지금 상태만 확인
#
# 명령으로 할 수 있는 일(로그인, 실행 변수 넣기, 확인)은 스크립트가 하고,
# 화면에서만 되는 일(GitHub 레포 연결, DNS 레코드, 카카오 콘솔)은 넣을 값을 보여 준다.
# 자세한 설명은 docs/deploy.md
set -euo pipefail
cd "$(dirname "$0")/.."

DOMAIN="mongmong.today"
API_DOMAIN="api.mongmong.today"
WORKER="mongmong-front"
SITE_URL="https://$DOMAIN"

bold() { printf '\n\033[1m%s\033[0m\n' "$1"; }
ok() { printf '  \033[32m✓\033[0m %s\n' "$1"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$1"; }
ask() { local answer; read -r -p "  $1 " answer </dev/tty; echo "$answer"; }
ask_secret() { local answer; read -r -s -p "  $1 " answer </dev/tty; echo >&2; echo "$answer"; }
# 화면에서 할 일을 기다린다. $1: 끝내고 넘어갈 다음 단계 설명
pause() {
  echo
  echo "  → 위 내용을 브라우저 화면에서 설정해 주세요."
  read -r -p "  설정을 마쳤으면 이 터미널에서 Enter를 누르세요. $1 " _ </dev/tty
}
wrangler() { pnpm exec wrangler "$@"; }

step_login() {
  bold "1. Cloudflare 로그인"
  if wrangler whoami 2>/dev/null | grep -q "associated with the email"; then
    ok "로그인되어 있어요"
  else
    warn "로그인이 필요해요. 브라우저가 열리면 허용을 눌러 주세요"
    wrangler login
  fi
}

step_nameservers() {
  bold "2. 도메인 네임서버"
  local ns
  ns=$(dig +short NS "$DOMAIN" @1.1.1.1 | tr '\n' ' ')
  if [[ "$ns" == *"ns.cloudflare.com"* ]]; then
    ok "$DOMAIN 네임서버가 Cloudflare예요 ($ns)"
  else
    warn "$DOMAIN 네임서버가 아직 Cloudflare가 아니에요: ${ns:-없음}"
    warn "도메인을 산 곳에서 Cloudflare가 알려 준 네임서버 두 개로 바꿔 주세요"
  fi
}

step_api_record() {
  bold "3. API 주소 ($API_DOMAIN → 온프레미스 서버)"
  local ip
  ip=$(dig +short A "$API_DOMAIN" @1.1.1.1 | head -1)
  if [[ -n "$ip" ]]; then
    ok "$API_DOMAIN → $ip"
    return
  fi
  warn "$API_DOMAIN 레코드가 없어요. 서버 공인 IP가 정해졌으면 Cloudflare > $DOMAIN > DNS > Records > Add record:"
  echo "      Type: A   Name: api   IPv4 address: <서버 공인 IP>   Proxy status: 끔 (DNS only, 회색 구름)"
  echo "      (서버가 아직이면 건너뛰고 나중에 다시 실행해요)"
}

step_secrets() {
  bold "5. 실행 변수 (Worker ${WORKER}의 Secret)"
  local existing
  existing=$(wrangler secret list --name "$WORKER" 2>/dev/null || true)
  if [[ "$existing" == *"KAKAO_CLIENT_SECRET"* ]]; then
    ok "이미 들어가 있어요"
    [[ "$(ask '다시 넣을까요? AUTH_SECRET이 바뀌면 모든 사용자가 다시 로그인해야 해요 (y/N)')" == "y" ]] || return 0
  fi

  local kakao_id kakao_secret auth_secret android
  kakao_id=$(ask "카카오 REST API 키 ([앱] > [플랫폼 키] > [REST API 키]):")
  kakao_secret=$(ask_secret "카카오 클라이언트 시크릿 코드 (같은 화면, 입력이 보이지 않아요):")
  android=$(ask "안드로이드 서명 키 SHA-256 지문 (콤마로 구분, 아직 없으면 Enter):")
  auth_secret=$(openssl rand -hex 32)
  if [[ -z "$kakao_id" || -z "$kakao_secret" ]]; then
    warn "카카오 키가 비어 있어서 건너뛰어요. 다시 실행해 주세요"
    return 0
  fi

  # 값은 파일에 남기지 않고 바로 넘긴다
  KAKAO_ID="$kakao_id" KAKAO_SECRET="$kakao_secret" AUTH="$auth_secret" ANDROID="$android" SITE="$SITE_URL" node -e '
    const secrets = {
      NEXTAUTH_URL: process.env.SITE,
      AUTH_SECRET: process.env.AUTH,
      NEXTAUTH_SECRET: process.env.AUTH,
      KAKAO_CLIENT_ID: process.env.KAKAO_ID,
      KAKAO_CLIENT_SECRET: process.env.KAKAO_SECRET
    }
    if (process.env.ANDROID) secrets.ANDROID_CERT_SHA256 = process.env.ANDROID
    process.stdout.write(JSON.stringify(secrets))
  ' | wrangler secret bulk --name "$WORKER"
  ok "넣었어요 (Worker가 없으면 빈 Worker를 먼저 만들어요)"
}

step_builds() {
  bold "6. GitHub 레포 연결 (Workers Builds, 화면에서 한 번)"
  echo "  Cloudflare > Workers & Pages > $WORKER > Settings > Build > Connect"
  echo "  레포: Rookeys/mongmong-kindergarten-front"
  echo
  echo "  Production branch : main"
  echo "  Build command     : cp .npmrc.example .npmrc && pnpm install --frozen-lockfile && pnpm exec opennextjs-cloudflare build"
  echo "  Deploy command    : pnpm exec opennextjs-cloudflare deploy -- --keep-vars"
  echo
  echo "  Build variables and secrets (Settings > Build 안에 있는 칸이에요."
  echo "  Settings > Variables and Secrets는 실행 변수 칸이라 여기에 넣으면 빌드에 전달되지 않아요):"
  echo "    SKIP_DEPENDENCY_INSTALL = 1"
  echo "    GH_PACKAGES_TOKEN       = <read:packages 권한 GitHub 토큰> (Secret으로)"
  echo "    NEXT_PUBLIC_API_ROOT    = https://$API_DOMAIN"
  echo "    NEXT_PUBLIC_SITE_URL    = $SITE_URL"
  echo
  echo "  도메인($DOMAIN)은 wrangler.jsonc의 routes에 있어서 main이 처음 배포될 때 자동으로 붙어요"
  [[ "$(ask '화면을 열까요? (Y/n)')" == "n" ]] || open "https://dash.cloudflare.com/?to=/:account/workers/services/view/$WORKER/production/settings"
  pause "(다음: 접속 확인)"
}

step_kakao() {
  bold "4. 카카오 개발자 콘솔 (앱 ID 1387847, 2025-12 바뀐 메뉴 기준)"
  echo "  [앱] > [플랫폼 키] > [REST API 키] 에서:"
  echo "    리다이렉트 URI     : $SITE_URL/api/auth/callback/kakao 추가"
  echo "                         (개발용 http://localhost:3000/api/auth/callback/kakao 는 그대로 둔다)"
  echo "    클라이언트 시크릿  : 코드가 없으면 생성, 활성화 ON"
  echo "    REST API 키 값과 클라이언트 시크릿 코드는 다음 단계에서 붙여 넣는다"
  echo "  [카카오 로그인] : 사용 설정 ON, 동의항목에서 이메일(선택)"
  echo "  사이트 도메인은 필요 없다 (JavaScript SDK·공유 링크를 쓰지 않고 서버에서 REST로 로그인한다)"
  [[ "$(ask '화면을 열까요? (Y/n)')" == "n" ]] || open "https://developers.kakao.com/console/app/1387847"
  pause "(다음: 방금 확인한 REST API 키와 클라이언트 시크릿을 입력받아요)"
}

step_check() {
  bold "확인"
  step_nameservers
  local code
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://$API_DOMAIN/api/v1/health" || true)
  [[ "$code" == "200" ]] && ok "API health 200" || warn "API health: ${code:-연결 안 됨} (서버 설정 전이면 정상)"
  code=$(curl -s -o /dev/null -w "%{http_code}" "$SITE_URL/auth/sign-in" || true)
  [[ "$code" == "200" ]] && ok "프론트 $SITE_URL 열림" || warn "프론트: ${code:-연결 안 됨} (main이 아직 배포 전이면 정상)"
  code=$(curl -s -o /dev/null -w "%{redirect_url}" "http://$DOMAIN/" || true)
  [[ "$code" == https://* ]] && ok "http → https 넘어감" || warn "http가 https로 넘어가지 않아요: SSL/TLS > Edge Certificates > Always Use HTTPS 켜기"
  code=$(curl -s -o /dev/null -w "%{redirect_url}" "https://www.$DOMAIN/" || true)
  [[ "$code" == "$SITE_URL/"* ]] && ok "www → $DOMAIN 넘어감" || warn "www가 본 주소로 넘어가지 않아요 (docs/deploy.md 도메인 연결)"
  code=$(curl -s "$SITE_URL/.well-known/assetlinks.json" | grep -c "today.mongmong.app" || true)
  [[ "$code" == "1" ]] && ok "assetlinks.json 있음" || warn "assetlinks.json 없음 (프론트 배포 전이면 정상)"
}

if [[ "${1:-}" == "check" ]]; then
  step_check
  exit 0
fi

step_login
step_nameservers
step_api_record
step_kakao
step_secrets
step_builds
step_check
bold "남은 일: 백엔드 main 머지·서버 실행 → 프론트 dev → main 머지 (docs/deploy.md)"
