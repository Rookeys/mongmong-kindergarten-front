import { useTranslations } from "next-intl"
import LegalDocument from "@/components/LegalDocument"
import { PRIVACY_SECTIONS } from "@/constants/legal"

/** 개인정보 처리방침 (로그인 없이 볼 수 있다) */
export default function PrivacyPage() {
  const t = useTranslations("legal")
  return <LegalDocument title={t("privacy")} sections={PRIVACY_SECTIONS} />
}
