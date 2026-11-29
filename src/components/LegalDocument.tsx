import { useTranslations } from "next-intl"
import BackTopNavigation from "@/components/BackTopNavigation"
import type { LegalSection } from "@/constants/legal"
import { CONTACT_EMAIL } from "@/constants/service"

/** 이용약관·개인정보 처리방침 화면 */
export default function LegalDocument({ title, sections }: { title: string; sections: LegalSection[] }) {
  const t = useTranslations("legal")
  return (
    <main className="bg-home-header flex min-h-dvh flex-col">
      <BackTopNavigation title={title} />
      <div lang="ko" className="flex flex-col gap-[24px] px-[20px] py-[20px]">
        {sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-[8px]">
            <h2 className="text-subtitle-lg text-text-primary">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body-md text-text-secondary">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        {CONTACT_EMAIL && (
          <p className="text-body-md text-text-secondary">
            {t("contact")}: {CONTACT_EMAIL}
          </p>
        )}
      </div>
    </main>
  )
}
