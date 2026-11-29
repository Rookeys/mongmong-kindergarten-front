import { requireSession } from "@/utils/session"
import AdminScreen from "./AdminScreen"

export default async function AdminPage() {
  await requireSession()
  return <AdminScreen />
}
