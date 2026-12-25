import { requireSession } from "@/utils/session"
import AiReplyScreen from "./AiReplyScreen"

/** 내 편지에 캐릭터가 쓴 답장 읽기. TODO: Figma 화면이 없어 임시 구현 (docs/designer-request.md) */
export default async function AiReplyPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession()
  const { id } = await params
  return <AiReplyScreen letterId={id} />
}
