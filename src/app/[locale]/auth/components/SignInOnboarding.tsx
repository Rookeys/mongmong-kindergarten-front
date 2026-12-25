"use client"

import { useTranslations, useLocale } from "next-intl"
import { useState } from "react"
import { AnimatePresence } from "motion/react"
import { signIn } from "next-auth/react"
import { Button } from "@kojaem/mongmong"
import { Link } from "@/i18n/navigation"
import Slide from "@/app/[locale]/auth/components/Slide"
import SlideWithButton from "@/app/[locale]/auth/components/SlideWithButton"
import { CHARACTER_SIZE, OnboardingCenter, TEXT_BOX } from "@/app/[locale]/auth/components/OnboardingLayout"

const SCREEN_MS = 2500

export default function OnboardingPage() {
  const t = useTranslations("login.onboarding")
  const tLogin = useTranslations("login")
  const locale = useLocale()
  const [step, setStep] = useState<
    | "introduceCharacter"
    | "dailyLetterIntro"
    | "letterExampleIntro"
    | "rewardCustomizationIntro"
    | "replyChanceIntro"
    | "loginMemoryIntro"
  >("introduceCharacter")

  return (
    <div className="text-title-sm text-text-primary bg-night-sky relative min-h-dvh w-full overflow-hidden">
      <OnboardingCenter>
        <img src="/onboarding.gif" alt="" className={CHARACTER_SIZE} />
        <div className={TEXT_BOX} aria-hidden />
      </OnboardingCenter>
      <AnimatePresence mode="wait">
        {step === "introduceCharacter" && (
          <SlideWithButton
            key={step}
            step={"introduceCharacter"}
            currentStep={step}
            stringValue={t("introduceCharacter", { character: t("placeholderCharacter") })}
            buttonEl={
              <Button
                type="button"
                onClick={() => setStep("dailyLetterIntro")}
                size="xl"
                color="brand"
                variant="fill"
                isFullWidth={true}
              >
                {t("helloMessage")}
              </Button>
            }
          />
        )}
        {step === "dailyLetterIntro" && (
          <Slide
            key={step}
            step={"dailyLetterIntro"}
            currentStep={step}
            stringValue={t("dailyLetterIntro")}
            delay={SCREEN_MS}
            onNext={() => setStep("letterExampleIntro")}
          />
        )}
        {step === "letterExampleIntro" && (
          <Slide
            key={step}
            step={"letterExampleIntro"}
            currentStep={step}
            stringValue={t("letterExampleIntro")}
            delay={SCREEN_MS}
            onNext={() => setStep("rewardCustomizationIntro")}
          />
        )}
        {step === "rewardCustomizationIntro" && (
          <Slide
            key={step}
            step={"rewardCustomizationIntro"}
            currentStep={step}
            stringValue={t("rewardCustomizationIntro", { reward: t("placeholderReward") })}
            delay={SCREEN_MS}
            onNext={() => setStep("replyChanceIntro")}
          />
        )}
        {step === "replyChanceIntro" && (
          <Slide
            key={step}
            step={"replyChanceIntro"}
            currentStep={step}
            stringValue={t("replyChanceIntro")}
            delay={SCREEN_MS}
            onNext={() => setStep("loginMemoryIntro")}
          />
        )}
        {step === "loginMemoryIntro" && (
          <SlideWithButton
            key={step}
            step={"loginMemoryIntro"}
            currentStep={step}
            stringValue={t("loginMemoryIntro")}
            buttonEl={
              <div className="flex flex-col gap-[8px] px-[20px]">
                <button
                  className="text-subtitle-lg rounded-button-xl flex min-h-[56px] w-full items-center justify-center bg-[#FEE500] px-[24px] text-[#262200]"
                  onClick={() => signIn("kakao", { callbackUrl: `/${locale}/auth/sign-in` })}
                >
                  <img src="/signIn-logo-kakao.png" alt="" className="mr-[8px] w-[20px]" />
                  {tLogin("oauthTitle", { serviceName: "Kakao" })}
                </button>
                {/* 비회원은 오늘 질문만 볼 수 있다 (답장은 로그인 필요) */}
                <Link
                  href="/guest"
                  className="text-subtitle-lg rounded-button-xl bg-fill-brand text-text-strong flex min-h-[56px] w-full items-center justify-center px-[24px]"
                >
                  {tLogin("startGuest")}
                </Link>
              </div>
            }
          />
        )}
      </AnimatePresence>
    </div>
  )
}
