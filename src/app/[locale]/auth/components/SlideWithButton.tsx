"use client"

import { slide } from "@/animations/slide"
import { motion } from "motion/react"
import { ReactNode } from "react"
import { CHARACTER_SIZE, OnboardingButtons, OnboardingCenter, TEXT_BOX } from "./OnboardingLayout"

type Props = {
  step:
    | "introduceCharacter"
    | "dailyLetterIntro"
    | "letterExampleIntro"
    | "rewardCustomizationIntro"
    | "replyChanceIntro"
    | "loginMemoryIntro"
    | "question"
    | "inputNicknmae"
    | "goodName"
  currentStep:
    | "introduceCharacter"
    | "dailyLetterIntro"
    | "letterExampleIntro"
    | "rewardCustomizationIntro"
    | "replyChanceIntro"
    | "loginMemoryIntro"
    | "question"
    | "inputNicknmae"
    | "goodName"
  stringValue: string
  buttonEl: ReactNode
}

export default function SlideWithButton({ step, currentStep, stringValue, buttonEl }: Props) {
  return (
    <motion.div
      className="absolute inset-0 w-full"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1, transition: slide.transition }}
    >
      <OnboardingCenter>
        <div className={CHARACTER_SIZE} aria-hidden />
        <motion.p
          className={`text-title-sm text-text-primary whitespace-pre-line ${TEXT_BOX}`}
          initial={slide.initial}
          animate={slide.animate}
          exit={slide.exit}
          transition={slide.transition}
        >
          {stringValue}
        </motion.p>
      </OnboardingCenter>
      {step === currentStep && <OnboardingButtons>{buttonEl}</OnboardingButtons>}
    </motion.div>
  )
}
