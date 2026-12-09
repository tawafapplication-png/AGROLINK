"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { cn } from "@/shared/lib/cn";
import { useI18n } from "@/shared/i18n/provider";
import { AdminNav } from "./admin-nav";

export function MobileAdminNav({ unread }: { unread: number }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const a = useI18n().m.admin;
  const close = useCallback(() => setOpen(false), []);
  useOverlay(open, close);
  useEffect(() => setMounted(true), []);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (open) closeRef.current?.focus(); }, [open]);

  return (
    <>
      <button type="button" aria-label={a.header.menu} aria-expanded={open} onClick={() => setOpen(true)}
        className="grid size-9 place-items-center rounded-lg text-slate-700 transition-colors duration-150 ease-out hover:bg-slate-100">
        <Menu className="size-5" />
      </button>
      {mounted && createPortal(
        // Portaled to <body>, so it carries the admin theme scope itself.
        <div className={cn("admin-theme fixed inset-0 z-50 lg:hidden", !open && "pointer-events-none")} aria-hidden={!open}>
          <div onClick={close}
            className={cn("absolute inset-0 bg-slate-900/30 backdrop-blur-[2px] transition-opacity duration-200 ease-out", open ? "opacity-100" : "opacity-0")} />
          <aside role="dialog" aria-modal="true" aria-label={a.header.menuLabel} inert={!open}
            className={cn("absolute inset-y-0 start-0 flex w-72 max-w-[85%] flex-col gap-6 overflow-y-auto border-e border-slate-200 bg-white px-4 py-5 shadow-xl transition-transform duration-200 ease-out",
              open ? "translate-x-0" : "rtl:translate-x-full ltr:-translate-x-full")}>
            <div className="flex items-center justify-between px-2">
              <span className="text-[0.95rem] font-bold text-slate-900">{a.brand}</span>
              <button ref={closeRef} type="button" aria-label={a.header.close} onClick={close}
                className="grid size-9 place-items-center rounded-lg text-slate-500 transition-colors duration-150 ease-out hover:bg-slate-100 hover:text-slate-900">
                <X className="size-5" />
              </button>
            </div>
            <AdminNav unread={unread} onNavigate={close} />
          </aside>
        </div>,
        document.body,
      )}
    </>
  );
}
