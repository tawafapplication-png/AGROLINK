"use client";

import { usePathname } from "next/navigation";

/**
 * Re-mounts the main content per route so it can enter with a short fade + 5px rise
 * (see `.admin-page` in globals.css). The sidebar and header live outside this and
 * never move. Search-param changes (filters) keep the same instance and update in place.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div key={pathname} className="admin-page">{children}</div>;
}
