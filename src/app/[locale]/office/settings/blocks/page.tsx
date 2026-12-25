import { requireSession } from "@/utils/session"
import BlocksScreen from "./BlocksScreen"

/** 차단 관리. TODO: Figma 화면이 없어 임시 구현 (docs/designer-request.md) */
export default async function BlocksPage() {
  await requireSession()
  return <BlocksScreen />
}
