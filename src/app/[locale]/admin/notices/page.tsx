import { requireSession } from "@/utils/session"
import AdminNoticesScreen from "./AdminNoticesScreen"

export default async function AdminNoticesPage() {
  await requireSession()
  return <AdminNoticesScreen />
}
