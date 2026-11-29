import { requireSession } from "@/utils/session"
import EditItemScreen from "./EditItemScreen"

export default async function EditItemPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession()
  const { id } = await params
  return <EditItemScreen itemId={id} />
}
