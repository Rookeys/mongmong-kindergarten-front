import { useTranslations } from "next-intl"
import { Button, Result } from "@kojaem/mongmong"
import { Link } from "@/i18n/navigation"

export default function NotFoundPage() {
  const t = useTranslations("common")
  return (
    <main className="bg-night-sky flex min-h-dvh items-center justify-center">
      <Result
        title={t("notFoundTitle")}
        action={
          <Button asChild size="m" color="brand" variant="fill">
            <Link href="/">{t("goHome")}</Link>
          </Button>
        }
      />
    </main>
  )
}
