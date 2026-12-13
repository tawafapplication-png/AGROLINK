"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

/**
 * Navigation feedback for the public site.
 * - A link press is recorded the moment it happens, so the nav highlight moves at once
 *   and a thin progress bar shows while the server renders the next page.
 * - Pressing a link to the page you are already on scrolls back to the top
 *   (with a short bar flash) instead of silently doing nothing.
 */
type State = { pending: string | null; id: number };

let state: State = { pending: null, id: 0 };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const store = {
  start(href: string) { state = { pending: href, id: state.id + 1 }; emit(); },
  done() { if (state.pending !== null) { state = { pending: null, id: state.id }; emit(); } },
  get: () => state,
  subscribe(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; },
};
const SERVER_STATE: State = { pending: null, id: 0 };
const useNavState = () => useSyncExternalStore(store.subscribe, store.get, () => SERVER_STATE);

/** The path the visitor is on, or is heading to while a navigation is in flight. */
export function useNavPath() {
  const pathname = usePathname();
  const { pending } = useNavState();
  return pending ? pending.split(/[?#]/)[0] : pathname;
}

/** Whether a top-level nav item covers this path. */
export function isActiveNav(path: string, href: string) {
  const base = href.split(/[?#]/)[0];
  return base === "/" ? path === "/" : path === base || path.startsWith(`${base}/`);
}

const SHOW_DELAY = 120;
const SAFETY_TIMEOUT = 12_000;

export function SiteNavigationProgress() {
  const pathname = usePathname();
  const { pending, id } = useNavState();
  const barRef = useRef<HTMLDivElement>(null);
  const shown = useRef(false);

  // The page changed → the navigation landed.
  useEffect(() => { store.done(); }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname.startsWith("/admin")) return;
      const samePage = url.pathname === location.pathname && url.search === location.search;
      if (samePage && url.hash) return; // in-page anchor: the browser scrolls to it
      if (samePage) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        store.start(url.pathname);
        window.setTimeout(() => store.done(), 380);
        return;
      }
      if (url.pathname !== location.pathname) store.start(url.pathname + url.search);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Drive the bar with the Web Animations API (transform + opacity only).
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (pending) {
      const safety = window.setTimeout(() => store.done(), SAFETY_TIMEOUT);
      if (shown.current) return () => window.clearTimeout(safety);
      const show = window.setTimeout(() => {
        shown.current = true;
        el.getAnimations().forEach((a) => a.cancel());
        el.style.opacity = "1";
        if (reduce) el.style.transform = "scaleX(1)";
        else el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(0.35)", offset: 0.05 }, { transform: "scaleX(0.92)" }],
          { duration: 8000, easing: "cubic-bezier(0.1, 0.65, 0.2, 1)", fill: "forwards" });
      }, SHOW_DELAY);
      return () => { window.clearTimeout(show); window.clearTimeout(safety); };
    }

    if (!shown.current) return;
    shown.current = false;
    const from = new DOMMatrixReadOnly(getComputedStyle(el).transform).a || 0;
    el.getAnimations().forEach((a) => a.cancel());
    el.style.transform = "scaleX(1)";
    el.animate([{ transform: `scaleX(${from})` }, { transform: "scaleX(1)" }], { duration: reduce ? 0 : 180, easing: "ease-out" });
    const fade = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduce ? 0 : 240, delay: reduce ? 0 : 160, easing: "ease-out", fill: "forwards" });
    fade.onfinish = () => {
      if (shown.current) return;
      el.getAnimations().forEach((a) => a.cancel());
      el.style.opacity = "0";
      el.style.transform = "scaleX(0)";
    };
  }, [pending, id]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div ref={barRef} className="h-full origin-right bg-gradient-to-l from-secondary-400 to-primary-600 shadow-[0_0_8px_rgb(111_149_42/0.6)] will-change-transform ltr:origin-left ltr:bg-gradient-to-r"
        style={{ opacity: 0, transform: "scaleX(0)" }} />
    </div>
  );
}
