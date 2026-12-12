"use client"

import { slide } from "@/animations/slide"
import { sleep } from "@/utils/sleep"
import { motion } from "motion/react"
import { useEffect } from "react"
import { CHARACTER_SIZE, OnboardingCenter, TEXT_BOX } from "./OnboardingLayout"

type Props = {
  step: string
  currentStep: string
  stringValue: string
  delay: number
  onNext: () => void
}

export default function Slide({ step, currentStep, stringValue, delay, onNext }: Props) {
  useEffect(() => {
    if (step !== currentStep) return

    const run = async () => {
      await sleep(delay)
      onNext()
    }
    run()
  }, [step, currentStep, delay, onNext])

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
    </motion.div>
  )
}
