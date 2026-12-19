import { requireSession } from "@/utils/session"
import EditNoticeScreen from "./EditNoticeScreen"

export default async function EditNoticePage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession()
  const { id } = await params
  return <EditNoticeScreen noticeId={id} />
}
