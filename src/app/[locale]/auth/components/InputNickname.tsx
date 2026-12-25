"use client"

import { useTranslations } from "next-intl"
import { useSession } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "motion/react"
import { Button, Checkbox, TextField } from "@kojaem/mongmong"
import { useAuthUpdateMe } from "@/apis/generated/auth/auth"
import { getErrorCode } from "@/apis/instance"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { Link } from "@/i18n/navigation"
import { nicknameSchema, type NicknameFormValues } from "@/validations/nicknameSchema"
import { OnboardingButtons } from "./OnboardingLayout"

/** 회원가입: 이름(닉네임)과 친구 초대 코드 입력. 저장되면 onComplete */
export default function InputNickname({ onComplete }: { onComplete: () => void }) {
  const t = useTranslations("sign-up")
  const getErrorMessage = useErrorMessage()
  const { update: updateSession } = useSession()
  const updateMe = useAuthUpdateMe()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isValid }
  } = useForm<NicknameFormValues>({
    resolver: zodResolver(nicknameSchema(t)),
    mode: "onChange",
    defaultValues: { nickname: "", friendInviteCode: "", agreedToTerms: false }
  })

  const onSubmit = ({ nickname, friendInviteCode, agreedToTerms }: NicknameFormValues) => {
    updateMe.mutate(
      { data: { nickname, friendInviteCode: friendInviteCode || undefined, agreedToTerms } },
      {
        onSuccess: async () => {
          await updateSession({ nickname })
          onComplete()
        },
        // 초대 코드 오류(INVITE_*)는 초대 코드 칸에, 나머지는 닉네임 칸에 보여준다
        onError: (error) => {
          const field = getErrorCode(error)?.startsWith("INVITE") ? "friendInviteCode" : "nickname"
          setError(field, { message: getErrorMessage(error) })
        }
      }
    )
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="absolute inset-0 flex w-full flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mt-[56px] h-[100px] w-[100px] shrink-0" aria-hidden />
      <span className="mt-gap-m">{t("name")}</span>
      <div className="flex w-full flex-col gap-[16px] px-[20px] pt-[24px]">
        <TextField
          {...register("nickname")}
          placeholder={t("namePlaceholder")}
          error={Boolean(errors.nickname)}
          helperText={errors.nickname?.message}
        />
        {/* TODO: Figma에 없는 임시 입력칸 (docs/designer-request.md). 친구가 첫 일지를 쓰면 초대한 사람과 나 모두 꿈조각을 받는다 */}
        <TextField
          {...register("friendInviteCode")}
          label={t("inviteCodeLabel")}
          placeholder={t("inviteCodePlaceholder")}
          error={Boolean(errors.friendInviteCode)}
          helperText={errors.friendInviteCode?.message}
        />
        {/* TODO: Figma에 없는 임시 동의 영역 (docs/designer-request.md) */}
        <label className="text-body-md text-text-primary flex items-start gap-[8px] text-left">
          <Checkbox size="s" {...register("agreedToTerms")} />
          <span>
            {t.rich("agreement", {
              terms: (chunks) => (
                <Link href="/terms" target="_blank" className="underline">
                  {chunks}
                </Link>
              ),
              privacy: (chunks) => (
                <Link href="/privacy" target="_blank" className="underline">
                  {chunks}
                </Link>
              )
            })}
          </span>
        </label>
      </div>
      <OnboardingButtons>
        <Button
          type="submit"
          size="xl"
          color="brand"
          variant="fill"
          isFullWidth
          disabled={!isValid || updateMe.isPending}
        >
          {t("nextButton")}
        </Button>
      </OnboardingButtons>
    </motion.form>
  )
}
