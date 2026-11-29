"use client"

import { useTranslations } from "next-intl"
import { useQueryClient } from "@tanstack/react-query"
import { Button, ListRow, Result } from "@kojaem/mongmong"
import { getAuthGetMyBlocksQueryKey, useAuthGetMyBlocks, useAuthRemoveMyBlock } from "@/apis/generated/auth/auth"
import { getLetterFindPublicQueryKey } from "@/apis/generated/letters/letters"
import BackTopNavigation from "@/components/BackTopNavigation"
import LoadingScreen from "@/components/LoadingScreen"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { formatDotDate } from "@/utils/date"

/** 휴게실이 익명이라 누구를 차단했는지는 보이지 않고 날짜만 보인다 */
export default function BlocksScreen() {
  const t = useTranslations("blocks")
  const getErrorMessage = useErrorMessage()
  const queryClient = useQueryClient()
  const { data: blocks } = useAuthGetMyBlocks()
  const removeBlock = useAuthRemoveMyBlock()

  if (!blocks) return <LoadingScreen />

  const handleUnblock = (blockId: string) => {
    removeBlock.mutate(
      { id: blockId },
      {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: getLetterFindPublicQueryKey() }),
        // 다른 기기에서 이미 해제했을 수 있어 실패해도 목록을 새로 읽는다
        onSettled: () => queryClient.invalidateQueries({ queryKey: getAuthGetMyBlocksQueryKey() })
      }
    )
  }

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title={t("title")} />
      {removeBlock.error && (
        <p className="text-caption-lg text-text-danger px-[20px]">{getErrorMessage(removeBlock.error)}</p>
      )}
      {blocks.length === 0 ? (
        <Result className="mt-[80px]" title={t("empty")} />
      ) : (
        <ul>
          {blocks.map((block) => (
            <li key={block.id}>
              <ListRow
                padding="l"
                title={t("anonymous")}
                description={t("blockedAt", { date: formatDotDate(block.createdDate) })}
                trailingAccessory={
                  <Button
                    size="s"
                    color="brand"
                    variant="weak"
                    disabled={removeBlock.isPending}
                    onClick={() => handleUnblock(block.id)}
                  >
                    {t("unblock")}
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
