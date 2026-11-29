"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { BottomSheet, Button, ListRow } from "@kojaem/mongmong"

/** 홈 화면에 앱처럼 설치하는 방법(PWA) 안내. 이미 설치해서 연 경우에는 보이지 않는다. */
export default function InstallGuide() {
  const t = useTranslations("install")
  const [isGuideOpen, setIsGuideOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="block w-full text-left [@media(display-mode:standalone)]:hidden"
        onClick={() => setIsGuideOpen(true)}
      >
        <ListRow padding="l" title={t("title")} trailingAccessory={<span aria-hidden>›</span>} />
      </button>
      <BottomSheet
        open={isGuideOpen}
        onOpenChange={setIsGuideOpen}
        title={t("guideTitle")}
        buttons={
          <Button size="xl" color="brand" variant="fill" isFullWidth onClick={() => setIsGuideOpen(false)}>
            {t("close")}
          </Button>
        }
      >
        <p className="text-body-md text-text-inverse-secondary px-[24px] whitespace-pre-line">{t("guide")}</p>
      </BottomSheet>
    </>
  )
}
