import AdminGate from "./AdminGate"

/** 관리자 화면. 운영자만 쓰므로 한국어로만 만든다 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminGate>{children}</AdminGate>
}
