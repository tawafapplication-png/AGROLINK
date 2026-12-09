"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard, Package, FolderTree, Briefcase, Award, ListChecks, Type, Scale, Mail, Settings,
} from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { useI18n } from "@/shared/i18n/provider";
import { isActivePath } from "../lib/links";
import { useNavPath } from "./navigation/nav-store";

// Labels/titles are keys of the admin `nav` messages.
const groups = [
  { title: "", items: [{ href: "/admin", label: "dashboard", Icon: LayoutDashboard, exact: true }] },
  { title: "catalog", items: [
    { href: "/admin/products", label: "products", Icon: Package },
    { href: "/admin/categories", label: "categories", Icon: FolderTree },
  ] },
  { title: "contentGroup", items: [
    { href: "/admin/services", label: "services", Icon: Briefcase },
    { href: "/admin/certificates", label: "certificates", Icon: Award },
    { href: "/admin/content", label: "content", Icon: ListChecks },
    { href: "/admin/texts", label: "texts", Icon: Type },
    { href: "/admin/legal", label: "legal", Icon: Scale },
  ] },
  { title: "", items: [
    { href: "/admin/messages", label: "messages", Icon: Mail, badge: true },
    { href: "/admin/texts/general", label: "settings", Icon: Settings, exact: true },
  ] },
] as const;

/** Active highlight + edge bar, shared by the static (pre-hydration) item style and the sliding indicator. */
const HIGHLIGHT = "bg-slate-100 before:opacity-100";
const BAR = "before:absolute before:inset-y-1.5 before:-start-4 before:w-[3px] before:rounded-e-full before:bg-slate-900";

export function AdminNav({ unread, onNavigate }: { unread: number; onNavigate?: () => void }) {
  // Follows the link being opened right away, not only once the new page has loaded.
  const path = useNavPath();
  const nav = useI18n().m.admin.nav;
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  // Until measured, the active item paints its own highlight (server HTML); afterwards one
  // shared indicator slides between items. Both look identical, so the hand-off is invisible.
  const [sliding, setSliding] = useState(false);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const ind = indicatorRef.current;
    if (!nav || !ind) return;
    const place = (animate: boolean) => {
      const a = nav.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!animate) ind.style.transition = "none";
      if (a) {
        const top = a.getBoundingClientRect().top - nav.getBoundingClientRect().top;
        ind.style.height = `${a.offsetHeight}px`;
        ind.style.transform = `translate3d(0, ${top}px, 0)`;
        ind.style.opacity = "1";
      } else {
        ind.style.opacity = "0";
      }
      if (!animate) {
        void ind.offsetHeight; // commit the jump before re-enabling transitions
        ind.style.transition = "";
      }
    };
    place(sliding);
    if (!sliding) setSliding(true);
    const ro = new ResizeObserver(() => place(false));
    ro.observe(nav);
    return () => ro.disconnect();
  }, [path, sliding]);

  return (
    <nav ref={navRef} className="relative space-y-5">
      <span
        ref={indicatorRef}
        aria-hidden
        style={{ opacity: 0 }}
        className={cn("pointer-events-none absolute inset-x-0 top-0 rounded-lg will-change-transform",
          "transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]", HIGHLIGHT, BAR, !sliding && "invisible")}
      />
      {groups.map((g, gi) => (
        <div key={gi}>
          {g.title && <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-wide text-slate-400">{nav[g.title]}</p>}
          <ul className="space-y-0.5">
            {g.items.map(({ href, label, Icon, ...rest }) => {
              const active = isActivePath(path, href, "exact" in rest ? rest.exact : false);
              return (
                <li key={href}>
                  <Link href={href} onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn("relative z-[1] flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-150 ease-out",
                      BAR, "before:opacity-0",
                      active ? cn("font-semibold text-slate-900", !sliding && HIGHLIGHT) : "text-slate-600 hover:bg-slate-50 hover:text-slate-900")}>
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1">{nav[label]}</span>
                    {"badge" in rest && unread > 0 && <span className="min-w-5 rounded-full bg-slate-900 px-1.5 text-center text-[11px] leading-5 font-semibold text-white tabular-nums">{unread}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
