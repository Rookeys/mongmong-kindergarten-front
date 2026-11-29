import { authRefresh } from "@/apis/generated/auth/auth"
import type { AuthTokenResponseDto } from "@/apis/generated/model"

/*
 * 여러 요청이 같은 Refresh Token으로 동시에 갱신하면 진행 중인 요청을 같이 쓴다(백엔드 호출 줄이기).
 * 서버가 여러 대라 여기서 겹침을 못 막아도 괜찮다. 백엔드가 쓴 토큰을 60초 동안 더 받아준다.
 */
const KEEP_RESULT_MS = 10_000
const pendingRefreshes: Record<string, Promise<AuthTokenResponseDto>> = {}

export function refreshAccessToken(refreshToken: string): Promise<AuthTokenResponseDto> {
  if (!pendingRefreshes[refreshToken]) {
    const request = authRefresh({ refreshToken })
    pendingRefreshes[refreshToken] = request
    request.finally(() => setTimeout(() => delete pendingRefreshes[refreshToken], KEEP_RESULT_MS)).catch(() => {})
  }
  return pendingRefreshes[refreshToken]
}
