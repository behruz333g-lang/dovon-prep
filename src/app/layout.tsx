import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BRAND } from "@/lib/brand";
import { getSiteUrl } from "@/lib/env";
import { I18nProvider } from "@/lib/i18n/provider";
import { getI18n } from "@/lib/i18n/server";
import "./globals.css";

const fontSerif = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const numeric = JetBrains_Mono({ subsets: ["latin"], variable: "--font-numeric" });

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: `${BRAND.name} — SAT, IELTS & Multilevel Prep`,
      template: `%s · ${BRAND.name}`,
    },
    description: t.meta.description,
    applicationName: BRAND.name,
    openGraph: {
      siteName: BRAND.name,
      title: `${BRAND.name} — SAT, IELTS & Multilevel Prep`,
      description: t.meta.description,
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#F5F1E8",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale } = await getI18n();
  return (
    <html lang={locale} className={`${fontSans.variable} ${fontSerif.variable} ${numeric.variable}`}>
      <body className="min-h-dvh bg-[#F5F1E8] text-[#141D2B]">
        <I18nProvider locale={locale}>
          <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
          <Toaster position="top-right" offset={72} richColors closeButton />
        </I18nProvider>
      </body>
    </html>
  );
}
