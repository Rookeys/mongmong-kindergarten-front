import { requireSession } from "@/utils/session"
import SuspendedUsersScreen from "./SuspendedUsersScreen"

export default async function AdminUsersPage() {
  await requireSession()
  return <SuspendedUsersScreen />
}
