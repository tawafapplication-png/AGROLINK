import { getCategories } from "@/features/products/server/queries";
import { getServices } from "@/features/services/server/queries";
import { getTexts } from "@/features/site-content/server/queries";
import { ButtonLink } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";
import { buildNav } from "../data/navigation";
import { Logo } from "./logo";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";
import { TopBar } from "./top-bar";

export async function Header() {
  const [t, categories, services, m] = await Promise.all([getTexts(), getCategories(), getServices(), getMessages()]);
  const nav = buildNav(m.site.nav, categories, services);
  return (
    <>
      <TopBar phone={t["contact.phone"]} email={t["contact.email"]} />
      <header className="sticky top-0 z-40 border-b border-gray-900/[0.06] bg-white/75 shadow-[0_1px_12px_-6px_rgb(8_39_21/0.08)] backdrop-blur-xl backdrop-saturate-150">
        <div className="container-x flex h-[72px] items-center justify-between gap-6">
          <Logo label={m.site.common.logoHome} name={t["site.name"]} nameLatin={t["site.nameLatin"]} />
          <DesktopNav nav={nav} label={m.site.common.mainMenu} />
          <div className="flex items-center gap-2">
            <ButtonLink href="/contact" className="px-4 py-2.5 text-xs sm:px-5 sm:text-sm">{m.site.common.contactUs}</ButtonLink>
            <MobileMenu nav={nav} name={t["site.name"]} phone={t["contact.phone"]} email={t["contact.email"]} catalogUrl={t["site.catalogUrl"]} />
          </div>
        </div>
      </header>
    </>
  );
}
