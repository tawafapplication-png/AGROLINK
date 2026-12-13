"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { cn } from "@/shared/lib/cn";
import type { NavGroup } from "../data/navigation";
import { LanguageSwitcher } from "@/shared/i18n/language-switcher";
import { useI18n } from "@/shared/i18n/provider";
import { isActiveNav, useNavPath } from "./site-navigation";

export function MobileMenu({ nav, name, phone, email, catalogUrl }: { nav: NavGroup[]; name: string; phone: string; email: string; catalogUrl: string }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const path = useNavPath();
  const { m } = useI18n();

  useEffect(() => setMounted(true), []);

  useEffect(() => setOpen(false), [pathname]);
  const close = useCallback(() => setOpen(false), []);
  useOverlay(open, close);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open) closeRef.current?.focus(); }, [open]);

  return (
    <>
      <button type="button" aria-label={m.site.common.openMenu} aria-expanded={open} onClick={() => setOpen(true)}
        className="pressable grid size-[40px] place-items-center rounded-xl text-gray-700 hover:bg-gray-900/[0.05] lg:hidden">
        <Menu className="size-6" />
      </button>

      {mounted && createPortal(<>
      <div className={cn("fixed inset-0 z-50 bg-primary-950/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden", open ? "opacity-100" : "pointer-events-none opacity-0")}
        onClick={close} />

      <aside className={cn("fixed inset-y-0 end-0 z-50 flex w-[86%] max-w-sm flex-col rounded-s-3xl bg-white shadow-xl transition-transform duration-500 lg:hidden",
        open ? "translate-x-0" : "ltr:translate-x-full rtl:-translate-x-full")}
        role="dialog" aria-modal="true" aria-label={name} inert={!open}>
        <div className="flex items-center justify-between border-b border-gray-900/5 px-5 py-4">
          <span className="font-bold text-primary-800">{name}</span>
          <button ref={closeRef} type="button" aria-label={m.site.common.closeMenu} onClick={close} className="pressable grid size-10 place-items-center rounded-xl text-gray-500 hover:bg-gray-900/[0.05] hover:text-gray-900">
            <X className="size-6" />
          </button>
        </div>
        {/* Any link closes the panel at once, so the press is felt before the next page arrives. */}
        <nav className="flex-1 overflow-y-auto p-4" onClick={(e) => { if ((e.target as Element).closest("a")) close(); }}>
          <ul className="space-y-1">
            {nav.map((item) => {
              const active = isActiveNav(path, item.href);
              return (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button type="button" onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                      aria-expanded={expanded === item.label}
                      className={cn("flex w-full items-center justify-between rounded-xl px-3 py-3 font-semibold transition-[color,background-color,transform] duration-200 active:scale-[0.98]",
                        active ? "bg-primary-50 text-primary-800 active:bg-primary-100" : "text-gray-800 hover:bg-gray-900/[0.04] active:bg-gray-900/[0.07]")}>
                      {item.label}
                      <ChevronDown className={cn("size-4 text-gray-400 transition-transform duration-300", expanded === item.label && "rotate-180 text-primary-700")} />
                    </button>
                    <div className={cn("grid transition-[grid-template-rows,opacity] duration-300", expanded === item.label ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                      <ul className="ms-4 overflow-hidden border-s border-primary-100 ps-3" inert={expanded !== item.label}>
                        {item.children.map((c) => (
                          <li key={c.href}><Link href={c.href} className="block rounded-lg px-2 py-2 text-sm text-gray-600 transition-colors hover:bg-primary-50 hover:text-primary-700 active:bg-primary-100 active:text-primary-800">{c.label}</Link></li>
                        ))}
                        {item.footer && (
                          <li><Link href={item.footer.href} className="block rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 transition-colors active:bg-primary-100">{item.footer.label}</Link></li>
                        )}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link href={item.href} aria-current={active ? "page" : undefined}
                    className={cn("flex items-center justify-between rounded-xl px-3 py-3 font-semibold transition-[color,background-color,transform] duration-200 active:scale-[0.98]",
                      active ? "bg-primary-50 text-primary-800 active:bg-primary-100" : "text-gray-800 hover:bg-gray-900/[0.04] active:bg-gray-900/[0.07]")}>
                    {item.label}
                    {active && <span aria-hidden className="size-1.5 rounded-full bg-primary-600" />}
                  </Link>
                )}
              </li>
              );
            })}
          </ul>
        </nav>
        <div className="space-y-3 border-t border-gray-900/5 bg-canvas/60 p-5 text-sm text-gray-600">
          <a href={catalogUrl} className="block font-semibold text-primary-700">{m.site.common.catalog}</a>
          <a href={`tel:${phone.replace(/\s/g, "")}`} dir="ltr" className="block text-end">{phone}</a>
          <a href={`mailto:${email}`} className="block">{email}</a>
          <LanguageSwitcher variant="light" className="justify-end" />
        </div>
      </aside>
      </>, document.body)}
    </>
  );
}
