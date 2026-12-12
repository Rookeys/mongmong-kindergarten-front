"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { Button, TextArea } from "@kojaem/mongmong"
import { LocaleType } from "@/apis/generated/model"
import {
  getQuestionFindAllQueryKey,
  getQuestionFindDailyQueryKey,
  useQuestionUpsertQuestions
} from "@/apis/generated/questions/questions"
import BackTopNavigation from "@/components/BackTopNavigation"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { useRouter } from "@/i18n/navigation"
import { questionSchema, type QuestionFormValues } from "@/validations/adminSchema"

interface Props {
  seriesId: string
  orderNum: number
  defaultValues: QuestionFormValues
}

export default function QuestionForm({ seriesId, orderNum, defaultValues }: Props) {
  const getErrorMessage = useErrorMessage()
  const router = useRouter()
  const queryClient = useQueryClient()
  const upsertQuestions = useQuestionUpsertQuestions()
  const {
    register,
    handleSubmit,
    formState: { isValid }
  } = useForm<QuestionFormValues>({ resolver: zodResolver(questionSchema), mode: "onChange", defaultValues })

  const onSubmit = ({ ko, en, ja }: QuestionFormValues) => {
    const contents = [
      { localeType: LocaleType.ko, content: ko },
      { localeType: LocaleType.en, content: en },
      { localeType: LocaleType.ja, content: ja }
    ]
    upsertQuestions.mutate(
      { id: seriesId, data: { questions: [{ orderNum, contents }] } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getQuestionFindAllQueryKey() })
          queryClient.invalidateQueries({ queryKey: getQuestionFindDailyQueryKey() })
          router.replace("/admin/questions")
        }
      }
    )
  }

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title={`${orderNum}번 질문`} />
      <form className="flex flex-col gap-[16px] px-[20px] py-[12px]" onSubmit={handleSubmit(onSubmit)}>
        <TextArea {...register("ko")} label="한국어" rows={3} />
        <TextArea {...register("en")} label="영어" rows={3} />
        <TextArea {...register("ja")} label="일본어" rows={3} />
        {upsertQuestions.error && (
          <p className="text-caption-lg text-text-danger">{getErrorMessage(upsertQuestions.error)}</p>
        )}
        <Button
          type="submit"
          size="xl"
          color="brand"
          variant="fill"
          className="w-full"
          disabled={!isValid || upsertQuestions.isPending}
        >
          저장
        </Button>
      </form>
    </main>
  )
}
