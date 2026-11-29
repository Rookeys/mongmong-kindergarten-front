"use client"

import { notFound } from "next/navigation"
import { LocaleType, type GetQuestionResponseDto } from "@/apis/generated/model"
import { useQuestionFindAll, useQuestionFindAllSeries } from "@/apis/generated/questions/questions"
import LoadingScreen from "@/components/LoadingScreen"
import QuestionForm from "./QuestionForm"

/** 그 언어의 문구가 없으면 백엔드가 한국어로 대신 주므로, 실제 언어가 같을 때만 쓴다 */
function getContent(questions: GetQuestionResponseDto[], orderNum: number, locale: LocaleType) {
  const question = questions.find((item) => item.orderNum === orderNum && item.localeType === locale)
  return question?.content ?? ""
}

export default function EditQuestionScreen({ orderNum }: { orderNum: number }) {
  const { data: series } = useQuestionFindAllSeries()
  const { data: koQuestions } = useQuestionFindAll({ locale: LocaleType.ko })
  const { data: enQuestions } = useQuestionFindAll({ locale: LocaleType.en })
  const { data: jaQuestions } = useQuestionFindAll({ locale: LocaleType.ja })

  if (!series || !koQuestions || !enQuestions || !jaQuestions) return <LoadingScreen />
  if (!koQuestions.some((question) => question.orderNum === orderNum)) notFound()

  return (
    <QuestionForm
      // 가장 먼저 만든 시리즈가 모두에게 보이는 기본 시리즈다
      seriesId={series[0].id}
      orderNum={orderNum}
      defaultValues={{
        ko: getContent(koQuestions, orderNum, LocaleType.ko),
        en: getContent(enQuestions, orderNum, LocaleType.en),
        ja: getContent(jaQuestions, orderNum, LocaleType.ja)
      }}
    />
  )
}
