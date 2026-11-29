import { isAxiosError } from "axios"
import { NextAuthOptions, DefaultSession } from "next-auth"
import type { JWT } from "next-auth/jwt"
import GoogleProvider from "next-auth/providers/google"
import KakaoProvider from "next-auth/providers/kakao"
import NaverProvider from "next-auth/providers/naver"
import { refreshAccessToken } from "@/app/api/auth/refreshAccessToken"
import { authKakaoLogin } from "@/apis/generated/auth/auth"
import type { AuthTokenResponseDto } from "@/apis/generated/model"

declare module "next-auth" {
  interface Session {
    access_token?: string
    access_token_expires_at?: number
    // 닉네임이 없으면 이름 작성 온보딩이 필요하다
    signup_required?: boolean
    error?: "RefreshTokenExpired"
    user: DefaultSession["user"] & {
      nickname?: string | null
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    access_token?: string
    refresh_token?: string
    access_token_expires_at?: number
    signup_required?: boolean
    nickname?: string | null
    error?: "RefreshTokenExpired"
  }
}

const EXPIRY_BUFFER_MS = 60 * 1000

// 백엔드 응답에 만료 시각이 없어서 Access Token(JWT)의 exp를 읽는다
function getExpiresAt(accessToken: string) {
  const payload = JSON.parse(Buffer.from(accessToken.split(".")[1], "base64url").toString())
  return payload.exp * 1000
}

function saveTokens(token: JWT, data: AuthTokenResponseDto): JWT {
  return {
    ...token,
    access_token: data.accessToken,
    refresh_token: data.refreshToken,
    access_token_expires_at: getExpiresAt(data.accessToken),
    nickname: data.user.nickname,
    signup_required: !data.user.nickname,
    error: undefined
  }
}

/** 백엔드가 Refresh Token을 거절했는지 (만료·폐기된 토큰, 비활성·탈퇴한 계정) */
function isRefreshRejected(error: unknown) {
  return isAxiosError(error) && [400, 401, 403, 404].includes(error.response?.status ?? 0)
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/auth/sign-in"
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    }),

    KakaoProvider({
      clientId: process.env.KAKAO_CLIENT_ID!,
      clientSecret: process.env.KAKAO_CLIENT_SECRET!
    }),

    NaverProvider({
      clientId: process.env.NAVER_CLIENT_ID!,
      clientSecret: process.env.NAVER_CLIENT_SECRET!
    })
  ],

  callbacks: {
    // 백엔드는 카카오 로그인만 지원한다. Google·Naver는 백엔드 API가 생기면 연결한다 (TODO.md)
    signIn({ account }) {
      return account?.provider === "kakao"
    },

    async jwt({ token, account, trigger, session }) {
      if (account) {
        // 카카오 로그인: 없는 계정이면 백엔드가 닉네임 없이 가입시킨다
        const data = await authKakaoLogin({ kakaoAccessToken: account.access_token! })
        return saveTokens(token, data)
      }

      // 이름 작성 후 useSession().update({ nickname })
      if (trigger === "update" && session?.nickname) {
        return { ...token, nickname: session.nickname, signup_required: false }
      }

      const isExpiringSoon = Date.now() >= (token.access_token_expires_at ?? 0) - EXPIRY_BUFFER_MS
      if (!token.refresh_token || !isExpiringSoon) {
        return token
      }

      try {
        return saveTokens(token, await refreshAccessToken(token.refresh_token))
      } catch (error) {
        // 백엔드 재배포·네트워크 문제로는 로그아웃시키지 않는다. 다음 요청에서 다시 갱신한다
        if (!isRefreshRejected(error)) {
          return token
        }
        return { ...token, access_token: undefined, refresh_token: undefined, error: "RefreshTokenExpired" }
      }
    },

    async session({ session, token }) {
      session.access_token = token.access_token
      session.access_token_expires_at = token.access_token_expires_at
      session.signup_required = token.signup_required ?? false
      session.error = token.error
      session.user ??= {}
      session.user.nickname = token.nickname
      return session
    },

    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) {
        return `${baseUrl}${url}`
      }

      if (url.startsWith(baseUrl)) {
        return url
      }
      return baseUrl
    }
  },
  secret: process.env.AUTH_SECRET
}

/**
 * 서버 컴포넌트에서 세션을 읽을 때 쓴다. 서버 컴포넌트는 쿠키를 바꿀 수 없어서, 여기서 토큰을 갱신하면
 * 새 Refresh Token이 저장되지 않고 사라진다. 갱신은 /api/auth/session(브라우저의 getSession)에서만 한다.
 */
export const readOnlyAuthOptions: NextAuthOptions = {
  ...authOptions,
  callbacks: { ...authOptions.callbacks, jwt: ({ token }) => token }
}
