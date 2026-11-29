import type { Metadata, Viewport } from "next"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getLocale } from "next-intl/server"
import { getServerSession } from "next-auth"
import { readOnlyAuthOptions } from "@/auth"
import { SITE_URL } from "@/constants/service"
import { ModalRoot } from "@/components/modal/ModalRoot"
import NextAuthSessionProvider from "@/lib/providers/NextAuthSessionProvider"
import ReactQueryProvider from "@/lib/providers/ReactQueryProvider"
import "@/app/globals.css"
import "@kojaem/mongmong/styles.css"

const TITLE = "몽몽유치원"
const DESCRIPTION = "하루 한 질문에 답하며 캐릭터를 키우는 편지 일지"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, siteName: TITLE, images: ["/icons/icon-512.png"] },
  // iPhone에서 홈 화면에 추가하면 주소창 없이 열린다
  appleWebApp: { capable: true, title: TITLE, statusBarStyle: "black-translucent" },
  icons: { apple: "/icons/apple-touch-icon.png" }
}

export const viewport: Viewport = {
  themeColor: "#150f62"
}

export default async function LocaleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale()
  const messages = await getMessages()
  const session = await getServerSession(readOnlyAuthOptions)

  return (
    // Figma 화면이 디자인시스템 Dark 색 모드 기준이라 Dark 테마로 고정한다
    <html lang={locale} data-theme="dark">
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          <NextAuthSessionProvider session={session}>
            <ReactQueryProvider>
              {children}
              <div id="portal" />
              <ModalRoot />
            </ReactQueryProvider>
          </NextAuthSessionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
