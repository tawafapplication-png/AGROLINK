"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";
import { ADMIN_PAGE_HREFS, ADMIN_SHORTCUTS, isActivePath } from "../../lib/links";
import { navStore, useNavState } from "./nav-store";

/** Only show the bar for navigations that take longer than this. */
const SHOW_DELAY = 150;
/** Give up on a navigation that never lands (error, aborted, offline). */
const SAFETY_TIMEOUT = 12_000;
/** Never prefetch the full page here: rendering it marks the message as read. */
const NO_FULL_PREFETCH = /^\/admin\/messages\/[^/]+$/;

function adminUrl(raw: string | null | undefined) {
  if (!raw) return null;
  const url = new URL(raw, location.href);
  if (url.origin !== location.origin || !/^\/admin(\/|$)/.test(url.pathname) || url.pathname.startsWith("/admin/login")) return null;
  return url;
}
const isCurrent = (url: URL) => url.pathname === location.pathname && url.search === location.search;

/**
 * Delayed top progress bar + navigation signals for the admin.
 * - Marks a navigation as started on click (sidebar, header pills, tables, search, GET filters).
 * - Marks it done when the URL actually changes.
 * - Prefetches on intent (hover / focus / press) so most clicks render instantly,
 *   and quietly warms the neighbouring sections when the browser is idle.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const router = useRouter();
  const { pending, id } = useNavState();
  const barRef = useRef<HTMLDivElement>(null);
  const shown = useRef(false);
  const warmed = useRef(new Map<string, number>());

  const prefetch = useCallback((href: string, kind: PrefetchKind) => {
    const key = `${kind}:${href}`;
    const last = warmed.current.get(key);
    if (last && Date.now() - last < 25_000) return;
    warmed.current.set(key, Date.now());
    router.prefetch(href, { kind });
  }, [router]);

  // The URL changed → whatever was in flight has landed.
  useEffect(() => { navStore.done(); }, [pathname, search]);

  // Start signals + intent prefetching, delegated once at the document level.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = adminUrl(a.getAttribute("href"));
      if (url && !isCurrent(url)) navStore.start(url.pathname + url.search);
    };
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      if (form.method !== "get") return;
      const url = adminUrl(form.getAttribute("action"));
      if (!url) return;
      new FormData(form).forEach((v, k) => typeof v === "string" && v && url.searchParams.set(k, v));
      if (!isCurrent(url)) navStore.start(url.pathname + url.search);
    };
    const onIntent = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self")) return;
      const url = adminUrl(a.getAttribute("href"));
      if (!url || isCurrent(url) || NO_FULL_PREFETCH.test(url.pathname)) return;
      prefetch(url.pathname + url.search, PrefetchKind.FULL);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("pointerdown", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("pointerdown", onIntent);
      document.removeEventListener("focusin", onIntent);
    };
  }, [prefetch]);

  // Warm up neighbours while idle: every section's loading shell, plus the full
  // page of the previous/next shortcut so stepping through sections is instant.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(() => {
      for (const href of ADMIN_PAGE_HREFS) prefetch(href, PrefetchKind.AUTO);
      const i = ADMIN_SHORTCUTS.findIndex((s) => isActivePath(pathname, s.href, s.exact));
      for (const s of [ADMIN_SHORTCUTS[i - 1], ADMIN_SHORTCUTS[i + 1]]) if (s && i !== -1) prefetch(s.href, PrefetchKind.FULL);
    });
    return () => cancel(handle);
  }, [pathname, prefetch]);

  // Drive the bar with the Web Animations API: transform + opacity only.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (pending) {
      const safety = window.setTimeout(() => navStore.done(), SAFETY_TIMEOUT);
      if (shown.current) return () => window.clearTimeout(safety);
      const show = window.setTimeout(() => {
        shown.current = true;
        el.getAnimations().forEach((a) => a.cancel());
        el.style.opacity = "1";
        if (reduce) el.style.transform = "scaleX(1)";
        else el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(0.3)", offset: 0.04 }, { transform: "scaleX(0.92)" }],
          { duration: 9000, easing: "cubic-bezier(0.1, 0.65, 0.2, 1)", fill: "forwards" });
      }, SHOW_DELAY);
      return () => { window.clearTimeout(show); window.clearTimeout(safety); };
    }

    if (!shown.current) return;
    shown.current = false;
    const from = new DOMMatrixReadOnly(getComputedStyle(el).transform).a || 0;
    el.getAnimations().forEach((a) => a.cancel());
    el.style.transform = "scaleX(1)";
    el.animate([{ transform: `scaleX(${from})` }, { transform: "scaleX(1)" }], { duration: reduce ? 0 : 180, easing: "ease-out" });
    const fade = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduce ? 0 : 220, delay: reduce ? 0 : 160, easing: "ease-out", fill: "forwards" });
    fade.onfinish = () => {
      if (shown.current) return; // a new navigation already took over
      el.getAnimations().forEach((a) => a.cancel());
      el.style.opacity = "0";
      el.style.transform = "scaleX(0)";
    };
  }, [pending, id]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
      <div ref={barRef} className="h-full origin-right ltr:origin-left bg-slate-900 will-change-transform" style={{ opacity: 0, transform: "scaleX(0)" }} />
    </div>
  );
}
