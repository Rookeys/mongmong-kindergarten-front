"use client"

import { notFound } from "next/navigation"
import { useItemFindAll } from "@/apis/generated/items/items"
import LoadingScreen from "@/components/LoadingScreen"
import ItemForm from "../ItemForm"

/** 아이템 단건 조회 API가 없어 목록에서 찾는다 */
export default function EditItemScreen({ itemId }: { itemId: string }) {
  const { data: items } = useItemFindAll()

  if (!items) return <LoadingScreen />

  const item = items.find(({ id }) => id === itemId)
  if (!item) notFound()
  return <ItemForm item={item} />
}
