"use client"

import { useNoticeFindOne } from "@/apis/generated/notices/notices"
import LoadingScreen from "@/components/LoadingScreen"
import NoticeForm from "../NoticeForm"

export default function EditNoticeScreen({ noticeId }: { noticeId: string }) {
  const { data: notice } = useNoticeFindOne(noticeId)

  if (!notice) return <LoadingScreen />
  return <NoticeForm notice={notice} />
}
