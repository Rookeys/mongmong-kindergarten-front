"use client"

import { ListRow } from "@kojaem/mongmong"
import { LocaleType } from "@/apis/generated/model"
import { useQuestionFindAll } from "@/apis/generated/questions/questions"
import BackTopNavigation from "@/components/BackTopNavigation"
import LoadingScreen from "@/components/LoadingScreen"
import { Link } from "@/i18n/navigation"
import { getDateOfQuestionOrder } from "@/utils/date"

/** 질문 문구 고치기. 365개를 한 번에 넣을 때는 백엔드의 pnpm import:questions를 쓴다 */
export default function AdminQuestionsScreen() {
  const { data: questions } = useQuestionFindAll({ locale: LocaleType.ko })

  if (!questions) return <LoadingScreen />

  const year = new Date().getFullYear()

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title="질문" />
      <ol>
        {questions.map((question) => (
          <li key={question.id}>
            <Link href={`/admin/questions/${question.orderNum}`} className="block">
              <ListRow
                padding="l"
                title={question.content}
                description={getDateOfQuestionOrder(year, question.orderNum).slice(5).replace("-", ".")}
                trailingAccessory={<span aria-hidden>›</span>}
              />
            </Link>
          </li>
        ))}
      </ol>
    </main>
  )
}
