import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatusScreen } from "@/components/status-screen";
import { getI18n } from "@/lib/i18n/server";

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <StatusScreen code="404" title={t.notFound.title} body={t.notFound.body}>
      <Button asChild size="lg">
        <Link href="/">{t.notFound.home}</Link>
      </Button>
    </StatusScreen>
  );
}
