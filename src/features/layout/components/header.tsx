import Link from "next/link";
import { MessageSquareText } from "lucide-react";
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
      <header className="sticky top-0 z-40 border-b border-gray-900/[0.06] bg-white/75 shadow-[0_1px_12px_-6px_rgb(23_41_5/0.08)] backdrop-blur-xl backdrop-saturate-150">
        <div className="container-x flex h-16 items-center justify-between gap-3 sm:h-[72px] sm:gap-6">
          <Logo label={m.site.common.logoHome} name={t["site.name"]} nameLatin={t["site.nameLatin"]} />
          <DesktopNav nav={nav} label={m.site.common.mainMenu} />
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Phones: a compact icon button, so the logo keeps its room; wider screens get the full button. */}
            <Link href="/contact" aria-label={m.site.common.contactUs}
              className="pressable grid size-[40px] place-items-center rounded-xl bg-gradient-to-b from-primary-600 to-primary-700 text-white ring-1 ring-primary-800/40 sm:hidden">
              <MessageSquareText className="size-[20px]" />
            </Link>
            <span className="hidden sm:block">
              <ButtonLink href="/contact" className="whitespace-nowrap px-5 py-2.5">{m.site.common.contactUs}</ButtonLink>
            </span>
            <MobileMenu nav={nav} name={t["site.name"]} phone={t["contact.phone"]} email={t["contact.email"]} catalogUrl={t["site.catalogUrl"]} />
          </div>
        </div>
      </header>
    </>
  );
}
