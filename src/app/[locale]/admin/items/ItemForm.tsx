"use client"

import { Controller, useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { Button, Checkbox, Chip, TextField } from "@kojaem/mongmong"
import { getItemFindAllQueryKey, useItemCreate, useItemUpdate } from "@/apis/generated/items/items"
import { ItemType, type GetItemResponseDto } from "@/apis/generated/model"
import BackTopNavigation from "@/components/BackTopNavigation"
import ItemImage from "@/components/ItemImage"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { useRouter } from "@/i18n/navigation"
import { itemSchema, type ItemFormValues } from "@/validations/adminSchema"
import { ITEM_TYPE_LABELS } from "../constants"

/** 아이템 등록. item이 있으면 수정한다. 산 사람이 있을 수 있어 지우지 않고 판매만 멈춘다 */
export default function ItemForm({ item }: { item?: GetItemResponseDto }) {
  const getErrorMessage = useErrorMessage()
  const router = useRouter()
  const queryClient = useQueryClient()
  const createItem = useItemCreate()
  const updateItem = useItemUpdate()
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    mode: "onChange",
    defaultValues: {
      name: item?.name ?? "",
      itemType: item?.itemType ?? ItemType.clothes,
      imageUrl: item?.imageUrl ?? "",
      cost: item?.cost ?? 10,
      isOnSale: item?.isOnSale ?? true
    }
  })
  const imageUrl = useWatch({ control, name: "imageUrl" })

  const isPending = createItem.isPending || updateItem.isPending
  const error = createItem.error ?? updateItem.error

  const goToList = () => {
    queryClient.invalidateQueries({ queryKey: getItemFindAllQueryKey() })
    router.replace("/admin/items")
  }

  const onSubmit = ({ isOnSale, ...values }: ItemFormValues) => {
    if (item) {
      updateItem.mutate({ id: item.id, data: { ...values, isOnSale } }, { onSuccess: goToList })
    } else {
      // 새 아이템은 바로 판매한다 (등록 API에 판매 여부가 없다)
      createItem.mutate({ data: values }, { onSuccess: goToList })
    }
  }

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title={item ? "아이템 수정" : "새 아이템"} />
      <form className="flex flex-col gap-[16px] px-[20px] py-[12px]" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="itemType"
          control={control}
          render={({ field }) => (
            <div className="flex gap-[6px]">
              {Object.values(ItemType).map((type) => (
                <Chip
                  key={type}
                  type="button"
                  kind="select"
                  size="s"
                  selected={field.value === type}
                  onClick={() => field.onChange(type)}
                >
                  {ITEM_TYPE_LABELS[type]}
                </Chip>
              ))}
            </div>
          )}
        />
        <TextField {...register("name")} label="이름" maxLength={100} />
        <TextField
          {...register("imageUrl")}
          label="이미지 주소"
          placeholder="/assets/… 또는 https://…"
          maxLength={500}
          error={Boolean(errors.imageUrl)}
          helperText={errors.imageUrl?.message}
        />
        {imageUrl && !errors.imageUrl && <ItemImage key={imageUrl} src={imageUrl} size={80} />}
        <TextField
          {...register("cost", { valueAsNumber: true })}
          label="가격 (꿈조각)"
          type="number"
          min={0}
          error={Boolean(errors.cost)}
          helperText={errors.cost?.message}
        />
        {item && (
          <label className="text-body-md text-text-primary flex items-center gap-[8px]">
            <Checkbox size="s" {...register("isOnSale")} />
            판매하기 (끄면 상점에서 사라지고, 산 사람은 계속 갖고 있어요)
          </label>
        )}
        {error && <p className="text-caption-lg text-text-danger">{getErrorMessage(error)}</p>}
        <Button
          type="submit"
          size="xl"
          color="brand"
          variant="fill"
          className="w-full"
          disabled={!isValid || isPending}
        >
          저장
        </Button>
      </form>
    </main>
  )
}
