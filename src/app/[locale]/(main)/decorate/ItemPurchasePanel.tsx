import { useTranslations } from "next-intl"
import { Button, TopNavigation } from "@kojaem/mongmong"
import type { GetItemResponseDto } from "@/apis/generated/model"
import ItemImage from "@/components/ItemImage"

interface Props {
  item: GetItemResponseDto
  isPurchasing: boolean
  onBack: () => void
  onBuy: () => void
}

/** 아직 안 산 아이템을 눌렀을 때 보이는 구매 화면 */
export default function ItemPurchasePanel({ item, isPurchasing, onBack, onBuy }: Props) {
  const t = useTranslations("decorate")
  return (
    // Figma 꾸미기 구매: 시트 안 상단바(뒤로) → 아이템 → 구매 버튼
    <div className="flex flex-col">
      <TopNavigation onBack={onBack} />
      <div className="mt-[8px] flex flex-col items-center gap-[8px] px-[24px] pb-[8px]">
        <ItemImage src={item.imageUrl} size={100} />
        <p className="text-subtitle-lg text-text-inverse-secondary">{item.name}</p>
      </div>
      <div className="pt-[20px]">
        <Button size="xl" color="brand" variant="fill" isFullWidth disabled={isPurchasing} onClick={onBuy}>
          {t("buy", { cost: item.cost })}
        </Button>
      </div>
    </div>
  )
}
