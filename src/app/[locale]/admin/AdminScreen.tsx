"use client"

import { ListRow } from "@kojaem/mongmong"
import { useLetterReportFindAll } from "@/apis/generated/letter-reports/letter-reports"
import { LetterReportStatus } from "@/apis/generated/model"
import BackTopNavigation from "@/components/BackTopNavigation"
import LoadingScreen from "@/components/LoadingScreen"
import { Link } from "@/i18n/navigation"
import { REPORTS_TAKE } from "./constants"

const MENUS = [
  { title: "정지한 사용자", href: "/admin/users" },
  { title: "공지", href: "/admin/notices" },
  { title: "아이템", href: "/admin/items" },
  { title: "질문", href: "/admin/questions" }
]

export default function AdminScreen() {
  const { data: pendingReports } = useLetterReportFindAll({ status: LetterReportStatus.pending, take: REPORTS_TAKE })

  if (!pendingReports) return <LoadingScreen />

  const pendingCount = pendingReports.length === REPORTS_TAKE ? `${REPORTS_TAKE}건 이상` : `${pendingReports.length}건`

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title="관리자" />
      <Link href="/admin/reports" className="block">
        <ListRow
          padding="l"
          title="신고"
          description={`처리할 신고 ${pendingCount}`}
          trailingAccessory={<span aria-hidden>›</span>}
        />
      </Link>
      {MENUS.map((menu) => (
        <Link key={menu.href} href={menu.href} className="block">
          <ListRow padding="l" title={menu.title} trailingAccessory={<span aria-hidden>›</span>} />
        </Link>
      ))}
    </main>
  )
}
