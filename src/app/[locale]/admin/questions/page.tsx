import { requireSession } from "@/utils/session"
import AdminQuestionsScreen from "./AdminQuestionsScreen"

export default async function AdminQuestionsPage() {
  await requireSession()
  return <AdminQuestionsScreen />
}
