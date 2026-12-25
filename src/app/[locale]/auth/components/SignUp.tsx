"use client"

import { useLocale, useTranslations } from "next-intl"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import InputNickname from "@/app/[locale]/auth/components/InputNickname"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { cn } from "@/utils/cn"
import { Button } from "@kojaem/mongmong"
import Slide from "./Slide"
import SlideWithButton from "./SlideWithButton"
import { CHARACTER_SIZE, TEXT_BOX } from "./OnboardingLayout"

const SCREEN_MS = 2500

const imageTransition = {
  type: "spring" as const,
  stiffness: 100,
  damping: 34
}

export default function SignUp() {
  const t = useTranslations("sign-up")
  const locale = useLocale()
  const router = useRouter()
  const [step, setStep] = useState<"question" | "inputNicknmae" | "goodName" | "bridge">("question")
  // 이름 작성에서 저장한 닉네임 (세션에 반영된 값)
  const { data: session } = useSession()
  const nickname = session?.user.nickname ?? ""

  return (
    <div className="bg-background-default">
      <div className="text-title-sm text-text-primary bg-night-sky relative min-h-dvh w-full overflow-hidden">
        {/* 이름 입력 때만 캐릭터가 작아져 위로 올라간다. 나머지는 OnboardingCenter와 같은 자리 */}
        <div
          className={cn(
            "absolute inset-x-0 top-0 bottom-[140px] flex flex-col items-center",
            step === "inputNicknmae" ? "justify-start pt-[56px]" : "justify-center"
          )}
        >
          <motion.img
            layout
            src="/onboarding.gif"
            alt=""
            className={step === "inputNicknmae" ? "size-[100px]" : CHARACTER_SIZE}
            transition={imageTransition}
          />
          {step !== "inputNicknmae" && <div className={TEXT_BOX} aria-hidden />}
        </div>
        <AnimatePresence mode="wait">
          {step === "question" && (
            <Slide
              key="question"
              step="question"
              currentStep={step}
              stringValue={t("question")}
              delay={SCREEN_MS}
              onNext={() => setStep("inputNicknmae")}
            />
          )}
          {step === "inputNicknmae" && <InputNickname key="inputNicknmae" onComplete={() => setStep("goodName")} />}
          {step === "goodName" && (
            <SlideWithButton
              key="goodName"
              step="goodName"
              currentStep={step}
              stringValue={t("goodName", { name: nickname })}
              buttonEl={
                <Button
                  type="button"
                  onClick={() => setStep("bridge")}
                  size="xl"
                  color="brand"
                  variant="fill"
                  disabled={false}
                  isFullWidth={true}
                >
                  {t("confirmButton")}
                </Button>
              }
            />
          )}
          {step === "bridge" && (
            <Slide
              key="bridge"
              step="bridge"
              currentStep={step}
              stringValue={t("bridge", { name: nickname })}
              delay={SCREEN_MS}
              onNext={() => router.replace(`/${locale}`)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
