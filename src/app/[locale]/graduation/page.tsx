import { requireSession } from "@/utils/session"
import GraduationScreen from "./GraduationScreen"

/** 졸업 연출. TODO: Figma 화면이 없어 임시 구현 (docs/designer-request.md) */
export default async function GraduationPage() {
  await requireSession()
  return <GraduationScreen />
}
