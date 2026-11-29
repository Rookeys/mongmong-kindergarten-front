import { requireSession } from "@/utils/session"
import AdminItemsScreen from "./AdminItemsScreen"

export default async function AdminItemsPage() {
  await requireSession()
  return <AdminItemsScreen />
}
