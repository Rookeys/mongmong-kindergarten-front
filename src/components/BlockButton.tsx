"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { useQueryClient } from "@tanstack/react-query"
import { BottomSheet, Button, Toast } from "@kojaem/mongmong"
import { getLetterFindPublicQueryKey, useLetterBlockAuthor } from "@/apis/generated/letters/letters"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { useToast } from "@/hooks/useToast"

/** 답장을 쓴 사람 차단. 차단하면 그 사람의 답장이 목록에서 사라진다. (TODO: Figma에 없는 임시 화면) */
export default function BlockButton({ letterId }: { letterId: string }) {
  const t = useTranslations("lounge")
  const getErrorMessage = useErrorMessage()
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(false)
  const blockAuthor = useLetterBlockAuthor()
  const { toastMessage, showToast } = useToast()

  const handleBlock = () => {
    blockAuthor.mutate(
      { id: letterId },
      {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: getLetterFindPublicQueryKey() }),
        onError: (error) => showToast(getErrorMessage(error)),
        onSettled: () => setIsOpen(false)
      }
    )
  }

  return (
    <>
      <button type="button" className="text-subtitle-sm text-text-brand" onClick={() => setIsOpen(true)}>
        {t("block")}
      </button>
      {toastMessage && <Toast className="fixed bottom-[112px] left-1/2 z-10 -translate-x-1/2">{toastMessage}</Toast>}
      <BottomSheet
        open={isOpen}
        onOpenChange={setIsOpen}
        title={t("blockTitle")}
        description={t("blockDescription")}
        buttons={
          <>
            <Button size="xl" color="brand" variant="weak" isFullWidth onClick={() => setIsOpen(false)}>
              {t("reportCancel")}
            </Button>
            <Button
              size="xl"
              color="brand"
              variant="fill"
              isFullWidth
              disabled={blockAuthor.isPending}
              onClick={handleBlock}
            >
              {t("block")}
            </Button>
          </>
        }
      />
    </>
  )
}
