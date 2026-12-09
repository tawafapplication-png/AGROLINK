"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpLeft, Award, Briefcase, CornerDownLeft, ExternalLink, FolderTree, LayoutDashboard, ListChecks,
  Mail, Package, Plus, Scale, Search, SearchX, Settings, Type, X, type LucideIcon,
} from "lucide-react";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { cn } from "@/shared/lib/cn";
import { PrefetchKind } from "next/dist/client/components/router-reducer/router-reducer-types";
import { fmt } from "@/shared/i18n/config";
import { useI18n } from "@/shared/i18n/provider";
import { adminPages, quickActions, type AdminIcon, type SearchGroup, type SearchItem } from "../../lib/links";
import { navStore } from "../navigation/nav-store";

export const ADMIN_ICONS: Record<AdminIcon, LucideIcon> = {
  dashboard: LayoutDashboard, product: Package, category: FolderTree, service: Briefcase, certificate: Award,
  content: ListChecks, text: Type, legal: Scale, message: Mail, settings: Settings, plus: Plus, external: ExternalLink,
};

const GROUP_ORDER: SearchGroup[] = ["actions", "pages", "products", "categories", "services", "certificates", "sections"];
const PER_GROUP = 6;

/**
 * Lower-case, strip tashkeel/tatweel and unify letter variants so "اضافه" finds "إضافة";
 * Latin accents are dropped too, so "urun" finds "Ürün".
 */
function normalize(s: string) {
  return s
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .replace(/[ً-ٰٟـ]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

function rank(item: SearchItem, tokens: string[]): number | null {
  const label = normalize(item.label);
  const all = `${label} ${normalize(item.hint ?? "")} ${normalize(item.keywords ?? "")}`;
  if (!tokens.every((t) => all.includes(t))) return null;
  const q = tokens.join(" ");
  if (label.startsWith(q)) return 0;
  if (label.split(" ").some((w) => w.startsWith(tokens[0]))) return 1;
  if (label.includes(q)) return 2;
  return 3;
}

function runSearch(index: SearchItem[], fixed: SearchItem[], query: string): SearchItem[] {
  const q = normalize(query);
  if (!q) return fixed;
  const tokens = q.split(" ");
  const scored = [...fixed, ...index]
    .map((item) => ({ item, score: rank(item, tokens) }))
    .filter((r): r is { item: SearchItem; score: number } => r.score !== null);
  const out: SearchItem[] = [];
  for (const group of GROUP_ORDER) {
    out.push(...scored.filter((r) => r.item.group === group).sort((a, b) => a.score - b.score).slice(0, PER_GROUP).map((r) => r.item));
  }
  return out;
}

const isEditable = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

export function AdminSearch({ index }: { index: SearchItem[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false); // desktop popover
  const [sheet, setSheet] = useState(false); // mobile sheet
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const desktopInput = useRef<HTMLInputElement>(null);
  const mobileInput = useRef<HTMLInputElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const { m: { admin: a } } = useI18n();
  const s = a.search;
  const fixed = useMemo(() => [...quickActions(a), ...adminPages(a)], [a]);

  const results = useMemo(() => runSearch(index, fixed, query), [index, fixed, query]);

  useEffect(() => {
    setMounted(true);
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);
  useEffect(() => setActive(0), [query]);

  // Warm the highlighted result so Enter lands instantly (never message pages: opening marks them read).
  const activeItem = (open || sheet) ? results[active] : undefined;
  useEffect(() => {
    if (!activeItem || activeItem.external || /^\/admin\/messages\/[^/]+$/.test(activeItem.href)) return;
    const t = window.setTimeout(() => router.prefetch(activeItem.href, { kind: PrefetchKind.FULL }), 80);
    return () => window.clearTimeout(t);
  }, [activeItem, router]);

  const closeAll = useCallback(() => {
    setOpen(false);
    setSheet(false);
  }, []);
  // Leaving the page (any navigation) closes the search.
  useEffect(() => closeAll(), [pathname, closeAll]);
  useOverlay(sheet, closeAll);

  // Ctrl/⌘+K anywhere, or "/" when not typing, opens the search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const combo = (e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey);
      const slash = e.key === "/" && !isEditable(e.target);
      if (!combo && !slash) return;
      e.preventDefault();
      if (window.matchMedia("(min-width: 768px)").matches) {
        desktopInput.current?.focus();
        desktopInput.current?.select();
        setOpen(true);
      } else {
        setSheet(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Click outside closes the desktop popover.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!container.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (sheet) requestAnimationFrame(() => mobileInput.current?.focus());
  }, [sheet]);

  const go = (item: SearchItem) => {
    closeAll();
    setQuery("");
    desktopInput.current?.blur();
    if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
    else {
      if (item.href !== window.location.pathname) navStore.start(item.href);
      router.push(item.href);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const n = results.length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setOpen(true);
        if (n) setActive((a) => (a + 1) % n);
        break;
      case "ArrowUp":
        e.preventDefault();
        setOpen(true);
        if (n) setActive((a) => (a - 1 + n) % n);
        break;
      case "Home":
        if (open && n) { e.preventDefault(); setActive(0); }
        break;
      case "End":
        if (open && n) { e.preventDefault(); setActive(n - 1); }
        break;
      case "Enter":
        if (results[active]) { e.preventDefault(); go(results[active]); }
        break;
      case "Escape":
        e.preventDefault();
        if (query) setQuery("");
        else { closeAll(); e.currentTarget.blur(); }
        break;
    }
  };

  const kbd = isMac ? "⌘K" : "Ctrl K";

  const field = (variant: "desktop" | "mobile") => {
    const listId = `${baseId}-${variant}-list`;
    const expanded = variant === "desktop" ? open : sheet;
    return (
      <div className="relative">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-slate-400" />
        <input
          ref={variant === "desktop" ? desktopInput : mobileInput}
          type="search"
          role="combobox"
          aria-label={s.label}
          aria-expanded={expanded}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={expanded && results[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder={s.placeholder}
          value={query}
          onChange={(e) => { setQuery(e.target.value); if (variant === "desktop") setOpen(true); }}
          onFocus={() => variant === "desktop" && setOpen(true)}
          onKeyDown={onKeyDown}
          className={cn(
            "h-10 w-full rounded-lg border border-slate-200 bg-slate-50 ps-9 text-sm text-slate-900 placeholder:text-slate-400",
            "transition-[background-color,border-color,box-shadow] duration-150 ease-out [&::-webkit-search-cancel-button]:hidden",
            "hover:border-slate-300 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-slate-900/5",
            variant === "desktop" ? "pe-20" : "pe-10",
          )}
        />
        <div className="absolute top-1/2 end-2 flex -translate-y-1/2 items-center">
          {query ? (
            <button type="button" aria-label={s.clear}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => { setQuery(""); (variant === "desktop" ? desktopInput : mobileInput).current?.focus(); }}
              className="grid size-6 place-items-center rounded-md text-slate-400 transition-colors duration-150 ease-out hover:bg-slate-200/70 hover:text-slate-700">
              <X className="size-3.5" />
            </button>
          ) : variant === "desktop" && (
            <kbd dir="ltr" className="pointer-events-none rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[11px] font-medium text-slate-500 shadow-xs">{kbd}</kbd>
          )}
        </div>
      </div>
    );
  };

  const list = (variant: "desktop" | "mobile") => {
    const listId = `${baseId}-${variant}-list`;
    if (!results.length) {
      return (
        <div id={listId} role="listbox" aria-label={s.results} className="flex flex-col items-center gap-2 px-6 py-10 text-center">
          <span className="grid size-10 place-items-center rounded-xl bg-slate-50 text-slate-400 ring-1 ring-slate-200"><SearchX className="size-5" /></span>
          <p className="text-sm font-medium text-slate-700">{fmt(s.noResults, { q: query.trim() })}</p>
          <p className="text-xs text-slate-400">{s.tryHint}</p>
        </div>
      );
    }
    let i = -1;
    const groups = GROUP_ORDER.map((g) => ({ g, items: results.filter((r) => r.group === g) })).filter((x) => x.items.length);
    return (
      <ul id={listId} role="listbox" aria-label={s.results} className="space-y-1 p-1.5">
        {groups.map(({ g, items }) => (
          <li key={g} role="presentation">
            <p className="px-2.5 pt-2 pb-1 text-[11px] font-semibold text-slate-400">{s.groups[g]}</p>
            <ul role="presentation">
              {items.map((item) => {
                i += 1;
                const idx = i;
                const Icon = ADMIN_ICONS[item.icon];
                const selected = idx === active;
                return (
                  <li
                    key={item.id}
                    id={`${listId}-${idx}`}
                    role="option"
                    aria-selected={selected}
                    data-index={idx}
                    onMouseMove={() => !selected && setActive(idx)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => go(item)}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors duration-100 ease-out",
                      selected ? "bg-slate-100 text-slate-900" : "text-slate-700",
                    )}
                  >
                    <span className={cn("grid size-7 shrink-0 place-items-center rounded-md ring-1 transition-colors duration-100",
                      selected ? "bg-white text-slate-900 ring-slate-300" : "bg-slate-50 text-slate-500 ring-slate-200")}>
                      <Icon className="size-3.5" />
                    </span>
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.hint && <span className="hidden shrink-0 truncate text-xs text-slate-400 sm:block">{item.hint}</span>}
                    {selected && (item.external
                      ? <ArrowUpLeft aria-hidden className="size-3.5 shrink-0 text-slate-400 ltr:-scale-x-100" />
                      : <CornerDownLeft aria-hidden className="size-3.5 shrink-0 text-slate-400 rtl:-scale-x-100" />)}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    );
  };

  // Keep the highlighted option visible while moving with the keyboard.
  useEffect(() => {
    document.querySelectorAll(`[id^="${CSS.escape(baseId)}-"][role="listbox"] [data-index="${active}"]`)
      .forEach((el) => el.scrollIntoView({ block: "nearest" }));
  }, [active, baseId, open, sheet]);

  return (
    <>
      {/* Desktop / tablet: inline field + popover */}
      <div ref={container} className="relative hidden w-full max-w-md md:block">
        {field("desktop")}
        {open && (
          <div className="absolute top-full start-0 z-40 mt-2 w-full min-w-[24rem] origin-top animate-fade-in overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg [animation-duration:150ms]">
            <div className="max-h-[min(26rem,65vh)] overflow-y-auto overscroll-contain">{list("desktop")}</div>
            <div className="flex items-center gap-4 border-t border-slate-100 bg-slate-50/70 px-3 py-2 text-[11px] text-slate-500">
              <span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> {s.navigate}</span>
              <span className="flex items-center gap-1"><Kbd>Enter</Kbd> {s.open}</span>
              <span className="flex items-center gap-1"><Kbd>Esc</Kbd> {s.close}</span>
            </div>
          </div>
        )}
      </div>

      {/* Mobile: icon button → full-width sheet */}
      <button type="button" aria-label={s.button} aria-haspopup="dialog" onClick={() => setSheet(true)}
        className="grid size-9 place-items-center rounded-lg text-slate-600 transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-slate-900 md:hidden">
        <Search className="size-[18px]" />
      </button>
      {mounted && sheet && createPortal(
        <div className="admin-theme fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label={s.button}>
          <div className="absolute inset-0 animate-fade-in bg-slate-900/30 backdrop-blur-[2px] [animation-duration:150ms]" onClick={closeAll} />
          <div className="relative flex max-h-[85svh] animate-fade-in flex-col rounded-b-2xl border-b border-slate-200 bg-white shadow-xl [animation-duration:180ms]">
            <div className="flex items-center gap-2 p-3">
              <div className="flex-1">{field("mobile")}</div>
              <button type="button" onClick={closeAll} className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors duration-150 ease-out hover:bg-slate-100">{s.cancel}</button>
            </div>
            <div className="overflow-y-auto overscroll-contain border-t border-slate-100">{list("mobile")}</div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd dir="ltr" className="rounded border border-slate-200 bg-white px-1 font-sans text-[10px] font-medium text-slate-500">{children}</kbd>;
}
