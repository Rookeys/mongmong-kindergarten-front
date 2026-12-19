import { useTranslations } from "next-intl"
import LegalDocument from "@/components/LegalDocument"
import { TERMS_SECTIONS } from "@/constants/legal"

/** 이용약관 (로그인 없이 볼 수 있다) */
export default function TermsPage() {
  const t = useTranslations("legal")
  return <LegalDocument title={t("terms")} sections={TERMS_SECTIONS} />
}
