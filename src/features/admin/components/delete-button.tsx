"use client";

import { useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { useI18n } from "@/shared/i18n/provider";

export function DeleteButton({ action, id, label, confirmText }: {
  action: (id: number | string) => Promise<{ error?: string } | void>; id: number | string; label?: string; confirmText?: string;
}) {
  const [pending, start] = useTransition();
  const c = useI18n().m.admin.common;
  return (
    <button type="button" disabled={pending}
      onClick={() => {
        if (!confirm(confirmText ?? c.deleteConfirm)) return;
        start(async () => {
          const r = await action(id);
          if (r && "error" in r && r.error) alert(r.error);
        });
      }}
      className="pressable inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50">
      {pending ? <Loader2 className="size-3.5 animate-spin" /> : <Trash2 className="size-3.5" />} {label ?? c.delete}
    </button>
  );
}
