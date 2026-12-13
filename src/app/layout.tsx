import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { dirOf } from "@/shared/i18n/config";
import { I18nProvider } from "@/shared/i18n/provider";
import { getLocale, getMessages } from "@/shared/i18n/server";
import "./globals.css";

// Every page depends on the visitor's language cookie, so nothing is prerendered at build time
// (the build then never needs the database).
export const dynamic = "force-dynamic";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMessages();
  return { title: { default: m.site.meta.tagline, template: "%s" } };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);
  return (
    <html lang={locale} dir={dirOf(locale)} className={inter.variable}>
      <body>
        <I18nProvider locale={locale} messages={messages}>{children}</I18nProvider>
      </body>
    </html>
  );
}
