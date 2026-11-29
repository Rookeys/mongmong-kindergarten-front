import { requireSession } from "@/utils/session"
import NoticeForm from "../NoticeForm"

export default async function NewNoticePage() {
  await requireSession()
  return <NoticeForm />
}
