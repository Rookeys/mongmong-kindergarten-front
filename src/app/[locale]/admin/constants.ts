import { ItemType, LetterReportStatus, NoticeType } from "@/apis/generated/model"

/** 신고는 오래된 것부터 한 번에 이만큼 본다 (백엔드 최대값). 처리하면 다음 신고가 나온다 */
export const REPORTS_TAKE = 100

export const REPORT_STATUS_LABELS: Record<LetterReportStatus, string> = {
  pending: "대기",
  reviewing: "검토 중",
  resolved: "내림",
  rejected: "문제 없음"
}

export const NOTICE_TYPE_LABELS: Record<NoticeType, string> = {
  notice: "공지",
  event: "이벤트",
  update: "업데이트"
}

export const ITEM_TYPE_LABELS: Record<ItemType, string> = {
  clothes: "옷",
  face: "얼굴",
  background: "배경"
}
