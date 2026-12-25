import { z } from "zod"
import { ItemType, NoticeType } from "@/apis/generated/model"

/** 관리자: 공지 폼 */
export const noticeSchema = z.object({
  type: z.enum(NoticeType),
  title: z.string().trim().min(1).max(200),
  content: z.string().trim().min(1),
  isPublished: z.boolean()
})

/** 관리자: 아이템 폼. 이미지는 앱 안의 경로(/assets/…)나 https 주소만 받는다 */
export const itemSchema = z.object({
  name: z.string().trim().min(1).max(100),
  itemType: z.enum(ItemType),
  imageUrl: z
    .string()
    .trim()
    .max(500)
    .regex(/^(\/(?!\/)|https:\/\/)\S+$/, { message: "/ 또는 https:// 로 시작하는 주소를 넣어주세요." }),
  cost: z.number({ message: "0 이상의 숫자를 넣어주세요." }).int().min(0, { message: "0 이상의 숫자를 넣어주세요." }),
  isOnSale: z.boolean()
})

/** 관리자: 질문 폼 (한/영/일 모두 필요) */
export const questionSchema = z.object({
  ko: z.string().trim().min(1),
  en: z.string().trim().min(1),
  ja: z.string().trim().min(1)
})

export type NoticeFormValues = z.infer<typeof noticeSchema>
export type ItemFormValues = z.infer<typeof itemSchema>
export type QuestionFormValues = z.infer<typeof questionSchema>
