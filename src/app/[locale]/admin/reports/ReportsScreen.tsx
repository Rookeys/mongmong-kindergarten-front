"use client"

import { useState } from "react"
import { Chip, Result } from "@kojaem/mongmong"
import { useLetterReportFindAll } from "@/apis/generated/letter-reports/letter-reports"
import { LetterReportStatus } from "@/apis/generated/model"
import BackTopNavigation from "@/components/BackTopNavigation"
import LoadingScreen from "@/components/LoadingScreen"
import { REPORT_STATUS_LABELS, REPORTS_TAKE } from "../constants"
import ReportCard from "./ReportCard"

export default function ReportsScreen() {
  const [status, setStatus] = useState<LetterReportStatus>(LetterReportStatus.pending)
  const { data: reports } = useLetterReportFindAll({ status, take: REPORTS_TAKE })

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title="신고" />
      <div className="flex gap-[6px] px-[20px] py-[12px]">
        {Object.values(LetterReportStatus).map((option) => (
          <Chip key={option} kind="select" size="s" selected={status === option} onClick={() => setStatus(option)}>
            {REPORT_STATUS_LABELS[option]}
          </Chip>
        ))}
      </div>
      {!reports ? (
        <LoadingScreen />
      ) : reports.length === 0 ? (
        <Result className="mt-[80px]" title="신고가 없어요" />
      ) : (
        <ul className="flex flex-col gap-[16px] px-[20px] pb-[24px]">
          {reports.map((report) => (
            <li key={report.id}>
              <ReportCard report={report} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
