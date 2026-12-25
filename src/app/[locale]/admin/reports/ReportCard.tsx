"use client"

import { useTranslations } from "next-intl"
import { useQueryClient } from "@tanstack/react-query"
import { Button } from "@kojaem/mongmong"
import {
  getLetterReportFindAllQueryKey,
  useLetterReportUpdateStatus
} from "@/apis/generated/letter-reports/letter-reports"
import { LetterReportStatus, UserStatus, type GetAdminLetterReportResponseDto } from "@/apis/generated/model"
import { getUserFindAllQueryKey, useUserUpdate } from "@/apis/generated/users/users"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { formatDotDate } from "@/utils/date"
import { REPORT_STATUS_LABELS } from "../constants"

/** 상태마다 바꿀 수 있는 다음 상태 */
const NEXT_STATUSES: Record<LetterReportStatus, { status: LetterReportStatus; label: string }[]> = {
  pending: [
    { status: LetterReportStatus.rejected, label: "문제 없음" },
    { status: LetterReportStatus.resolved, label: "글 내리기" }
  ],
  reviewing: [
    { status: LetterReportStatus.rejected, label: "문제 없음" },
    { status: LetterReportStatus.resolved, label: "글 내리기" }
  ],
  resolved: [{ status: LetterReportStatus.pending, label: "되돌리기" }],
  rejected: [{ status: LetterReportStatus.pending, label: "되돌리기" }]
}

export default function ReportCard({ report }: { report: GetAdminLetterReportResponseDto }) {
  const tLounge = useTranslations("lounge")
  const getErrorMessage = useErrorMessage()
  const queryClient = useQueryClient()
  const updateStatus = useLetterReportUpdateStatus()
  const updateUser = useUserUpdate()

  const isSuspended = report.authorStatus === UserStatus.inactive
  const isPending = updateStatus.isPending || updateUser.isPending
  const error = updateStatus.error ?? updateUser.error

  const refreshReports = () => queryClient.invalidateQueries({ queryKey: getLetterReportFindAllQueryKey() })

  const handleStatus = (status: LetterReportStatus) => {
    updateStatus.mutate({ id: report.id, data: { status } }, { onSuccess: refreshReports })
  }

  const handleSuspend = () => {
    const question = isSuspended
      ? "정지를 해제할까요?"
      : "이 글을 쓴 사람을 정지할까요? 로그인이 막히고 모든 글이 휴게실에서 빠집니다."
    if (!confirm(question)) return
    updateUser.mutate(
      { id: report.authorUserId, data: { status: isSuspended ? UserStatus.active : UserStatus.inactive } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getUserFindAllQueryKey() })
          refreshReports()
        }
      }
    )
  }

  return (
    <article className="bg-card border-border-brand-weak text-text-inverse-primary flex flex-col gap-[12px] rounded-[8px] border p-[16px]">
      <p className="text-caption-lg">
        {formatDotDate(report.createdDate)} · {REPORT_STATUS_LABELS[report.status]} ·{" "}
        {report.reasonType ? tLounge(`reason.${report.reasonType}`) : "사유 없음"}
      </p>
      {report.reasonDetail && <p className="text-caption-lg">{report.reasonDetail}</p>}
      <p className="text-body-md break-words whitespace-pre-line">{report.answer}</p>
      <p className="text-caption-lg">
        작성자 {report.authorNickname ?? "이름 없음"} (ID {report.authorUserId}){isSuspended && " · 정지됨"}
      </p>
      {error && <p className="text-caption-lg text-text-danger">{getErrorMessage(error)}</p>}
      <div className="flex gap-[8px]">
        {NEXT_STATUSES[report.status].map((next) => (
          <Button
            key={next.status}
            size="s"
            color="brand"
            variant="fill"
            disabled={isPending}
            onClick={() => handleStatus(next.status)}
          >
            {next.label}
          </Button>
        ))}
        <Button size="s" color="brand" variant="weak" disabled={isPending} onClick={handleSuspend}>
          {isSuspended ? "정지 해제" : "작성자 정지"}
        </Button>
      </div>
    </article>
  )
}
