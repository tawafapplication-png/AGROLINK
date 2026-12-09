"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";
import { useI18n } from "@/shared/i18n/provider";
import { ADMIN_SHORTCUTS, isActivePath } from "../../lib/links";
import { ADMIN_ICONS } from "./admin-search";
import { useNavPath } from "../navigation/nav-store";

/** Quick-jump pills under the header. Scrolls inside itself on small screens; never widens the page. */
export function AdminShortcuts({ unread }: { unread: number }) {
  // Switches on click, not when the next page has finished loading.
  const pathname = useNavPath();
  const activeRef = useRef<HTMLAnchorElement>(null);
  const a = useI18n().m.admin;

  // Keep the current section's pill in view on narrow screens.
  useEffect(() => {
    const el = activeRef.current;
    const scroller = el?.closest("ul");
    if (!el || !scroller || scroller.scrollWidth <= scroller.clientWidth) return;
    // scrollIntoView handles RTL scroll coordinates natively.
    el.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [pathname]);

  return (
    <nav aria-label={a.header.quickNav} className="min-w-0">
      <ul className="no-scrollbar flex items-center gap-1 overflow-x-auto overscroll-x-contain py-2 [mask-image:linear-gradient(to_left,transparent,#000_12px,#000_calc(100%-12px),transparent)] md:[mask-image:none]">
        {ADMIN_SHORTCUTS.map(({ href, label, icon, exact, badge }) => {
          const active = isActivePath(pathname, href, exact);
          const Icon = ADMIN_ICONS[icon];
          return (
            <li key={href} className="shrink-0">
              <Link
                ref={active ? activeRef : undefined}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative isolate inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ease-out",
                  // Charcoal fill is a pseudo-layer that crossfades (opacity only) between pills.
                  "before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-slate-900 before:transition-opacity before:duration-200 before:ease-out",
                  active ? "text-white before:opacity-100" : "text-slate-600 before:opacity-0 hover:bg-slate-100 hover:text-slate-900",
                )}
              >
                <Icon className={cn("size-3.5 transition-colors duration-200 ease-out", active ? "text-white/80" : "text-slate-400")} />
                {a.nav[label]}
                {badge === "unread" && unread > 0 && (
                  <span className={cn("min-w-[1.125rem] rounded-full px-1 text-center text-[10px] leading-[1.125rem] font-semibold tabular-nums",
                    active ? "bg-white text-slate-900" : "bg-slate-900 text-white")}>{unread}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
