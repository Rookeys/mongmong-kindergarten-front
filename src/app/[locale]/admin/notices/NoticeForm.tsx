"use client"

import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { Button, Checkbox, Chip, TextArea, TextField } from "@kojaem/mongmong"
import {
  getNoticeFindAllQueryKey,
  getNoticeFindOneQueryKey,
  useNoticeCreate,
  useNoticeRemove,
  useNoticeUpdate
} from "@/apis/generated/notices/notices"
import { NoticeType, type GetNoticeResponseDto } from "@/apis/generated/model"
import BackTopNavigation from "@/components/BackTopNavigation"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { useRouter } from "@/i18n/navigation"
import { noticeSchema, type NoticeFormValues } from "@/validations/adminSchema"
import { NOTICE_TYPE_LABELS } from "../constants"

/** 공지 쓰기. notice가 있으면 수정한다 */
export default function NoticeForm({ notice }: { notice?: GetNoticeResponseDto }) {
  const getErrorMessage = useErrorMessage()
  const router = useRouter()
  const queryClient = useQueryClient()
  const createNotice = useNoticeCreate()
  const updateNotice = useNoticeUpdate()
  const removeNotice = useNoticeRemove()
  const {
    control,
    register,
    handleSubmit,
    formState: { isValid }
  } = useForm<NoticeFormValues>({
    resolver: zodResolver(noticeSchema),
    mode: "onChange",
    defaultValues: {
      type: notice?.type ?? NoticeType.notice,
      title: notice?.title ?? "",
      content: notice?.content ?? "",
      isPublished: notice?.isPublished ?? false
    }
  })

  const isPending = createNotice.isPending || updateNotice.isPending || removeNotice.isPending
  const error = createNotice.error ?? updateNotice.error ?? removeNotice.error

  const goToList = () => {
    queryClient.invalidateQueries({ queryKey: getNoticeFindAllQueryKey() })
    router.replace("/admin/notices")
  }

  const onSubmit = (values: NoticeFormValues) => {
    if (!notice) {
      createNotice.mutate({ data: values }, { onSuccess: goToList })
      return
    }
    updateNotice.mutate(
      { id: notice.id, data: values },
      {
        onSuccess: (savedNotice) => {
          queryClient.setQueryData(getNoticeFindOneQueryKey(notice.id), savedNotice)
          goToList()
        }
      }
    )
  }

  const handleRemove = () => {
    if (!notice || !confirm("이 공지를 삭제할까요? 되돌릴 수 없습니다.")) return
    removeNotice.mutate({ id: notice.id }, { onSuccess: goToList })
  }

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title={notice ? "공지 수정" : "새 공지"} />
      <form className="flex flex-col gap-[16px] px-[20px] py-[12px]" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <div className="flex gap-[6px]">
              {Object.values(NoticeType).map((type) => (
                <Chip
                  key={type}
                  type="button"
                  kind="select"
                  size="s"
                  selected={field.value === type}
                  onClick={() => field.onChange(type)}
                >
                  {NOTICE_TYPE_LABELS[type]}
                </Chip>
              ))}
            </div>
          )}
        />
        <TextField {...register("title")} label="제목" maxLength={200} />
        <TextArea {...register("content")} label="본문" rows={10} />
        <label className="text-body-md text-text-primary flex items-center gap-[8px]">
          <Checkbox size="s" {...register("isPublished")} />
          게시하기 (끄면 관리자만 보여요)
        </label>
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
        {notice && (
          <Button
            type="button"
            size="xl"
            color="brand"
            variant="weak"
            className="w-full"
            disabled={isPending}
            onClick={handleRemove}
          >
            삭제
          </Button>
        )}
      </form>
    </main>
  )
}
