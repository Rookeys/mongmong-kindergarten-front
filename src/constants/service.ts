/** 문의 이메일. 정해지면 Vercel 환경변수로 넣는다. 비어 있으면 "의견 보내기"는 준비 중 안내만 띄운다 */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL

/** 서비스 주소 (공유 미리보기 등에 쓴다) */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
