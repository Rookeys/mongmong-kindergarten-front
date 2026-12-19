import { requireSession } from "@/utils/session"
import ReportsScreen from "./ReportsScreen"

export default async function AdminReportsPage() {
  await requireSession()
  return <ReportsScreen />
}
