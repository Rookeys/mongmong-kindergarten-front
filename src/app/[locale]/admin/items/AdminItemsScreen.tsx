"use client"

import { Button, ListRow, Result } from "@kojaem/mongmong"
import { useItemFindAll } from "@/apis/generated/items/items"
import BackTopNavigation from "@/components/BackTopNavigation"
import ItemImage from "@/components/ItemImage"
import LoadingScreen from "@/components/LoadingScreen"
import { Link } from "@/i18n/navigation"
import { ITEM_TYPE_LABELS } from "../constants"

export default function AdminItemsScreen() {
  const { data: items } = useItemFindAll()

  if (!items) return <LoadingScreen />

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title="아이템" />
      <div className="px-[20px] py-[12px]">
        <Button asChild size="l" color="brand" variant="fill" isFullWidth>
          <Link href="/admin/items/new">새 아이템</Link>
        </Button>
      </div>
      {items.length === 0 ? (
        <Result className="mt-[80px]" title="아이템이 없어요" />
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <Link href={`/admin/items/${item.id}`} className="block">
                <ListRow
                  padding="l"
                  leadingAsset={<ItemImage src={item.imageUrl} size={40} />}
                  title={item.name}
                  description={`${item.isOnSale ? "판매 중" : "판매 중지"} · ${ITEM_TYPE_LABELS[item.itemType]} · 꿈조각 ${item.cost}개`}
                  trailingAccessory={<span aria-hidden>›</span>}
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
