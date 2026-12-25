import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Onest, JetBrains_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BRAND } from "@/lib/brand";
import { getSiteUrl } from "@/lib/env";
import { I18nProvider } from "@/lib/i18n/provider";
import { getI18n } from "@/lib/i18n/server";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-display" });
const body = Onest({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const numeric = JetBrains_Mono({ subsets: ["latin"], variable: "--font-numeric" });

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: BRAND.name, template: `%s · ${BRAND.name}` },
    description: t.meta.description,
    applicationName: BRAND.name,
    openGraph: { siteName: BRAND.name, title: BRAND.name, description: t.meta.description, type: "website" },
  };
}

export const viewport: Viewport = {
  themeColor: "#f8f6f1",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale } = await getI18n();
  return (
    <html lang={locale} className={`${display.variable} ${body.variable} ${numeric.variable}`}>
      <body className="min-h-dvh">
        <I18nProvider locale={locale}>
          <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
          <Toaster position="top-right" offset={72} richColors closeButton />
        </I18nProvider>
      </body>
    </html>
  );
}
