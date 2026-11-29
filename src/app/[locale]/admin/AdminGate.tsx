"use client"

import { notFound } from "next/navigation"
import { useAuthGetMe } from "@/apis/generated/auth/auth"
import { UserRole } from "@/apis/generated/model"
import LoadingScreen from "@/components/LoadingScreen"

/** 관리자가 아니면 없는 화면으로 보여준다. 실제 권한은 백엔드가 API마다 확인한다 */
export default function AdminGate({ children }: { children: React.ReactNode }) {
  const { data: me } = useAuthGetMe()

  if (!me) return <LoadingScreen />
  if (me.role !== UserRole.admin) notFound()
  return children
}
