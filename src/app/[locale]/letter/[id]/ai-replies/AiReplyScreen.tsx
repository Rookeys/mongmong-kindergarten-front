"use client"

import { useEffect } from "react"
import { useFormatter, useTranslations } from "next-intl"
import { useAiReplyMarkAsRead } from "@/apis/generated/ai-replies/ai-replies"
import { useCharacterFindMine } from "@/apis/generated/characters/characters"
import { useLetterFindAiReplies, useLetterFindOne } from "@/apis/generated/letters/letters"
import BackTopNavigation from "@/components/BackTopNavigation"
import CharacterFace from "@/components/CharacterFace"
import LoadingScreen from "@/components/LoadingScreen"

/** 캐릭터가 쓴 답장. 아직 답장을 만드는 기능이 없어서 지금은 항상 빈 화면이 보인다 (TODO.md "AI 답장") */
export default function AiReplyScreen({ letterId }: { letterId: string }) {
  const t = useTranslations("aiReply")
  const format = useFormatter()
  const { data: character } = useCharacterFindMine()
  const { data: letter } = useLetterFindOne(letterId)
  const { data: replies } = useLetterFindAiReplies(letterId)
  const { mutate: markAsRead } = useAiReplyMarkAsRead()

  // 화면을 열면 읽은 것으로 표시한다
  useEffect(() => {
    replies?.filter((reply) => !reply.isRead).forEach((reply) => markAsRead({ id: reply.id }))
  }, [replies, markAsRead])

  if (!character || !letter || !replies) return <LoadingScreen />

  const name = character.characterType.name

  return (
    <main className="bg-gradient-letter flex min-h-dvh flex-col">
      <BackTopNavigation title={t("title", { name })} />
      <section className="flex flex-1 flex-col gap-[16px] px-[20px] py-[20px]">
        <article className="bg-card border-border-brand-weak flex flex-col gap-[8px] rounded-[8px] border p-[16px]">
          <p className="text-caption-lg text-text-inverse-secondary">{t("myLetter")}</p>
          <p className="text-body-md text-text-inverse-primary whitespace-pre-line">{letter.answer}</p>
        </article>

        {replies.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-[16px]">
            <CharacterFace size={100} />
            <p className="text-body-md text-text-primary text-center whitespace-pre-line">{t("empty", { name })}</p>
          </div>
        ) : (
          replies.map((reply) => (
            <article
              key={reply.id}
              className="bg-letter-paper border-border-brand-weak rounded-bottom-sheet flex flex-col gap-[12px] border p-[24px]"
            >
              <p className="text-body-md text-text-inverse-primary whitespace-pre-line">{reply.content}</p>
              <div className="flex items-center justify-between">
                <span className="text-caption-lg text-text-inverse-secondary">
                  {format.dateTime(new Date(reply.createdDate), { dateStyle: "long" })}
                </span>
                <span className="text-subtitle-lg text-text-inverse-primary">{t("from", { name })}</span>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  )
}
