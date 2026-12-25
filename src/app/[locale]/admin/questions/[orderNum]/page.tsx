import { requireSession } from "@/utils/session"
import EditQuestionScreen from "./EditQuestionScreen"

export default async function EditQuestionPage({ params }: { params: Promise<{ orderNum: string }> }) {
  await requireSession()
  const { orderNum } = await params
  return <EditQuestionScreen orderNum={Number(orderNum)} />
}
