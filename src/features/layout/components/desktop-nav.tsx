"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import type { NavGroup } from "../data/navigation";
import { isActiveNav, useNavPath } from "./site-navigation";

export function DesktopNav({ nav, label }: { nav: NavGroup[]; label: string }) {
  const path = useNavPath();
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {nav.filter((i) => i.href !== "/contact").map((item) => {
          const active = isActiveNav(path, item.href);
          return (
          <li key={item.label} className="group relative py-4">
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-[color,background-color,transform] duration-200 active:scale-95",
                active
                  ? "bg-primary-50 text-primary-800 hover:bg-primary-100"
                  : "text-gray-600 hover:bg-gray-900/[0.04] hover:text-gray-900 active:bg-gray-900/[0.08] group-focus-within:text-gray-900",
              )}
            >
              {item.label}
              {item.children && <ChevronDown className="size-3.5 opacity-60 transition-transform duration-300 group-hover:rotate-180" />}
            </Link>
            {item.children && (
              <div className="invisible absolute top-full start-0 w-64 translate-y-1.5 scale-[0.98] pt-1 opacity-0 transition-[opacity,transform,visibility] duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 origin-top-right ltr:origin-top-left">
                <ul className="glass-light overflow-hidden rounded-2xl p-1.5 shadow-xl ring-1 ring-gray-900/5">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="block rounded-xl px-3.5 py-2.5 text-sm text-gray-600 transition-colors hover:bg-primary-50 hover:text-primary-800 active:bg-primary-100">{c.label}</Link>
                    </li>
                  ))}
                  {item.footer && (
                    <li className="mt-1 border-t border-gray-900/5 pt-1">
                      <Link href={item.footer.href} className="block rounded-xl px-3.5 py-2.5 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50 active:bg-primary-100">{item.footer.label} <span aria-hidden className="inline-block ltr:rotate-180">←</span></Link>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </li>
          );
        })}
      </ul>
    </nav>
  );
}
