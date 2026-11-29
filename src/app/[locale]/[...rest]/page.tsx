import { notFound } from "next/navigation"

/** 없는 주소는 언어에 맞는 404 화면(not-found.tsx)으로 보낸다 */
export default function CatchAllPage() {
  notFound()
}
