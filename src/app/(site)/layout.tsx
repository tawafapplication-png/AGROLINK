import type { Metadata } from "next";
import { Footer, Header } from "@/features/layout";
import { SiteNavigationProgress } from "@/features/layout/components/site-navigation";
import { getTexts } from "@/features/site-content/server/queries";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const [t, m] = await Promise.all([getTexts(), getMessages()]);
  return {
    title: { default: `${t["site.name"]} – ${m.site.meta.tagline}`, template: `%s – ${t["site.name"]}` },
    description: t["site.description"],
  };
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const m = await getMessages();
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        {m.site.common.skipToContent}
      </a>
      <SiteNavigationProgress />
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
