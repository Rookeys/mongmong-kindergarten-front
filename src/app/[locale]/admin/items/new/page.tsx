import { requireSession } from "@/utils/session"
import ItemForm from "../ItemForm"

export default async function NewItemPage() {
  await requireSession()
  return <ItemForm />
}
