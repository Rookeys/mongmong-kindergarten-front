"use client"

import { Button, ListRow, Result } from "@kojaem/mongmong"
import { useNoticeFindAll } from "@/apis/generated/notices/notices"
import BackTopNavigation from "@/components/BackTopNavigation"
import LoadingScreen from "@/components/LoadingScreen"
import { Link } from "@/i18n/navigation"
import { formatDotDate } from "@/utils/date"
import { NOTICE_TYPE_LABELS } from "../constants"

export default function AdminNoticesScreen() {
  const { data: notices } = useNoticeFindAll()

  if (!notices) return <LoadingScreen />

  return (
    <main className="bg-night-sky flex min-h-dvh flex-col">
      <BackTopNavigation title="공지" />
      <div className="px-[20px] py-[12px]">
        <Button asChild size="l" color="brand" variant="fill" isFullWidth>
          <Link href="/admin/notices/new">새 공지</Link>
        </Button>
      </div>
      {notices.length === 0 ? (
        <Result className="mt-[80px]" title="공지가 없어요" />
      ) : (
        <ul>
          {notices.map((notice) => (
            <li key={notice.id}>
              <Link href={`/admin/notices/${notice.id}`} className="block">
                <ListRow
                  padding="l"
                  title={notice.title}
                  description={`${notice.isPublished ? "게시 중" : "숨김"} · ${NOTICE_TYPE_LABELS[notice.type]} · ${formatDotDate(notice.createdDate)}`}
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
