"use client";

import { useTransition } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useI18n } from "@/shared/i18n/provider";
import { moveContentItem } from "./actions";

export function MoveButtons({ id }: { id: number }) {
  const [pending, start] = useTransition();
  const { m } = useI18n();
  const b = "grid size-7 place-items-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40";
  return (
    <span className="inline-flex">
      <button type="button" disabled={pending} aria-label={m.admin.common.up} className={b} onClick={() => start(() => moveContentItem(id, "up"))}><ArrowUp className="size-4" /></button>
      <button type="button" disabled={pending} aria-label={m.admin.common.down} className={b} onClick={() => start(() => moveContentItem(id, "down"))}><ArrowDown className="size-4" /></button>
    </span>
  );
}
