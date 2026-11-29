"use client"

import { useTranslations } from "next-intl"
import { useQueryClient } from "@tanstack/react-query"
import { Button } from "@kojaem/mongmong"
import { useCharacterFindMine, useCharacterGraduate } from "@/apis/generated/characters/characters"
import BackTopNavigation from "@/components/BackTopNavigation"
import CharacterImage from "@/components/CharacterImage"
import LoadingScreen from "@/components/LoadingScreen"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { Link } from "@/i18n/navigation"

/** 1년을 채운 캐릭터를 졸업시키고, 졸업 카드와 새 캐릭터로 안내한다 */
export default function GraduationScreen() {
  const t = useTranslations("graduation")
  const getErrorMessage = useErrorMessage()
  const queryClient = useQueryClient()
  const { data: character } = useCharacterFindMine()
  const graduate = useCharacterGraduate()

  const handleGraduate = () => {
    graduate.mutate(undefined, {
      // 졸업하면 캐릭터·졸업 카드·보유 아이템이 모두 바뀐다
      onSuccess: () => queryClient.invalidateQueries()
    })
  }

  if (!character) return <LoadingScreen />

  const graduationCard = graduate.data

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title={t("title")} />
      <section className="flex flex-1 flex-col items-center justify-center gap-[16px] px-[20px] text-center">
        <CharacterImage src={character.characterType.imageUrl} alt={character.characterType.name} size={160} />
        <p className="text-title-sm text-text-primary whitespace-pre-line">
          {graduationCard
            ? t("newCharacter", { graduated: graduationCard.characterName, name: character.characterType.name })
            : character.canGraduate
              ? t("ready", { name: character.characterType.name })
              : t("notReady")}
        </p>
        {graduate.error && <p className="text-caption-lg text-text-danger">{getErrorMessage(graduate.error)}</p>}
      </section>
      <div className="flex flex-col gap-[8px] px-[20px] pb-[20px]">
        {graduationCard ? (
          <>
            <Button asChild size="xl" color="brand" variant="fill" isFullWidth>
              <Link href={`/office/album/${graduationCard.id}`}>{t("viewCard")}</Link>
            </Button>
            <Button asChild size="xl" color="brand" variant="weak" isFullWidth>
              <Link href="/">{t("goHome")}</Link>
            </Button>
          </>
        ) : (
          <Button
            size="xl"
            color="brand"
            variant="fill"
            isFullWidth
            disabled={!character.canGraduate || graduate.isPending}
            onClick={handleGraduate}
          >
            {t("graduate")}
          </Button>
        )}
      </div>
    </main>
  )
}
