import { useTranslations } from "next-intl"
import { isAxiosError } from "axios"
import { getErrorCode } from "@/apis/instance"

/** 에러를 화면 언어의 문구로 바꾼다. 문구는 messages의 "error"에 백엔드 에러 코드별로 있다. */
export function useErrorMessage() {
  const t = useTranslations("error")

  return (error: unknown) => {
    const code = getErrorCode(error)
    if (code && t.has(code)) return t(code)
    if (isAxiosError(error) && error.response?.status === 401) return t("AUTH_LOGIN_REQUIRED")
    // 응답을 받지 못했으면 네트워크 문제다
    if (isAxiosError(error) && !error.response) return t("NETWORK")
    return t("UNKNOWN")
  }
}
