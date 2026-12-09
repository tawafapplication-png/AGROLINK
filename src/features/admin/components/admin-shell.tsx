import { Suspense } from "react";
import Link from "next/link";
import { ExternalLink, LogOut, Sprout } from "lucide-react";
import { logout } from "@/features/auth";
import { db } from "@/shared/db/prisma";
import { getAdminSearchIndex } from "../server/search-index";
import { AdminNav } from "./admin-nav";
import { AdminSearch } from "./header/admin-search";
import { AdminShortcuts } from "./header/admin-shortcuts";
import { MobileAdminNav } from "./mobile-admin-nav";
import { NavigationProgress } from "./navigation/navigation-progress";
import { PageTransition } from "./navigation/page-transition";
import { LanguageSwitcher } from "@/shared/i18n/language-switcher";
import { getMessages } from "@/shared/i18n/server";

export function AdminBrand({ label }: { label: string }) {
  return (
    <Link href="/admin" className="flex items-center gap-2.5 rounded-lg text-slate-900 transition-opacity duration-150 ease-out hover:opacity-80">
      <span className="grid size-9 place-items-center rounded-lg bg-slate-900 text-white"><Sprout className="size-[18px]" /></span>
      <span className="text-[0.95rem] font-bold tracking-tight">{label}</span>
    </Link>
  );
}

export async function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const [unread, searchIndex, { admin: a }] = await Promise.all([db.contactMessage.count({ where: { read: false } }), getAdminSearchIndex(), getMessages()]);
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[256px_1fr]">
      <Suspense fallback={null}><NavigationProgress /></Suspense>
      <aside className="hidden flex-col gap-8 border-e border-slate-200 bg-white px-4 py-5 lg:sticky lg:top-0 lg:flex lg:h-screen lg:overflow-y-auto">
        <div className="px-2"><AdminBrand label={a.brand} /></div>
        <AdminNav unread={unread} />
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
          <div className="flex h-16 items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-10">
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <MobileAdminNav unread={unread} />
            <AdminBrand label={a.brand} />
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-end md:justify-start">
            <AdminSearch index={searchIndex} />
          </div>
          <LanguageSwitcher variant="admin" order={["ar", "en", "tr"]} className="shrink-0" />
          <span title={email} className="hidden shrink-0 items-center gap-2.5 text-sm text-slate-500 md:flex">
            <span className="grid size-8 place-items-center rounded-full bg-slate-100 text-xs font-bold uppercase text-slate-700 ring-1 ring-slate-200">{email.slice(0, 1)}</span>
            <span className="hidden xl:inline">{email}</span>
          </span>
          <div className="flex shrink-0 items-center gap-1">
            <Link href="/" target="_blank" aria-label={a.header.viewSite} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-2 text-sm text-slate-600 transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-slate-900">
              <ExternalLink className="size-4" /> <span className="hidden sm:inline">{a.header.viewSite}</span>
            </Link>
            <form action={logout}>
              <button aria-label={a.header.logout} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-slate-600 transition-colors duration-150 ease-out hover:bg-red-50 sm:px-3 hover:text-red-700">
                <LogOut className="size-4" /> <span className="hidden sm:inline">{a.header.logout}</span>
              </button>
            </form>
          </div>
          </div>
          <div className="border-t border-slate-100 px-2 sm:px-4 lg:px-8">
            <AdminShortcuts unread={unread} />
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10"><PageTransition>{children}</PageTransition></main>
      </div>
    </div>
  );
}
