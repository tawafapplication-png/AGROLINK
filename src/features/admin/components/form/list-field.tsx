"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { useI18n } from "@/shared/i18n/provider";
import { cn } from "@/shared/lib/cn";
import { useFieldError } from "./admin-form";
import { LangBadge, useSlots, type Slot } from "./fields";

const move = <T,>(arr: T[], i: number, d: number) => {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const c = [...arr];
  [c[i], c[j]] = [c[j], c[i]];
  return c;
};

/** A translated list arrives as a JSON string in the row's `i18n`. */
const parseList = <T,>(raw: string | undefined, fallback: T[]): T[] => {
  if (!raw) return fallback;
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? (v as T[]) : fallback;
  } catch {
    return fallback;
  }
};

function RowControls({ onUp, onDown, onRemove }: { onUp: () => void; onDown: () => void; onRemove: () => void }) {
  const { m } = useI18n();
  const b = "grid size-8 place-items-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700";
  return (
    <div className="flex shrink-0 items-start gap-0.5">
      <button type="button" onClick={onUp} className={b} aria-label={m.admin.common.up}><ArrowUp className="size-4" /></button>
      <button type="button" onClick={onDown} className={b} aria-label={m.admin.common.down}><ArrowDown className="size-4" /></button>
      <button type="button" onClick={onRemove} className={`${b} hover:!bg-red-50 hover:!text-red-600`} aria-label={m.admin.common.delete}><Trash2 className="size-4" /></button>
    </div>
  );
}

function Wrapper({ slot, label, children, onAdd }: { slot: Slot; label: string; children: React.ReactNode; onAdd: () => void }) {
  const { m } = useI18n();
  const error = useFieldError(slot.name);
  return (
    <div className={cn("sm:col-span-2", slot.hidden && "hidden")} dir={slot.dir}>
      <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-gray-700">{label}{slot.badge && <LangBadge lang={slot.badge} />}</span>
      <div className="space-y-2">{children}</div>
      <button type="button" onClick={onAdd} className="mt-2 inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold text-primary-700 hover:bg-primary-50">
        <Plus className="size-4" /> {m.admin.common.add}
      </button>
      {slot.badge && slot.lang !== "ar" && <span className="mt-1 block text-xs text-gray-400">{m.admin.lang.fallback}</span>}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </div>
  );
}

type ListProps = { name: string; label: string; defaultValue?: string[]; placeholder?: string; localized?: boolean };

/** قائمة نصوص ← JSON string[] */
export function ListField({ localized, ...p }: ListProps) {
  return useSlots(p.name, localized).map((s) => (
    <ListSlot key={s.lang} slot={s} {...p} defaultValue={s.lang === "ar" ? p.defaultValue ?? [] : parseList<string>(s.value, [])} />
  ));
}

function ListSlot({ slot, label, defaultValue = [], placeholder }: ListProps & { slot: Slot }) {
  const [items, setItems] = useState(defaultValue.length ? defaultValue : [""]);
  return (
    <Wrapper slot={slot} label={label} onAdd={() => setItems([...items, ""])}>
      <input type="hidden" name={slot.name} value={JSON.stringify(items.map((s) => s.trim()).filter(Boolean))} />
      {items.map((v, i) => (
        <div key={i} className="flex gap-2">
          <input value={v} placeholder={placeholder} onChange={(e) => setItems(items.map((x, j) => (j === i ? e.target.value : x)))} className="form-input" />
          <RowControls onUp={() => setItems(move(items, i, -1))} onDown={() => setItems(move(items, i, 1))} onRemove={() => setItems(items.filter((_, j) => j !== i))} />
        </div>
      ))}
    </Wrapper>
  );
}

type PairsProps = { name: string; label: string; defaultValue?: [string, string][]; keyLabel?: string; valueLabel?: string; localized?: boolean };

/** أزواج مفتاح/قيمة ← JSON [string,string][] */
export function PairsField({ localized, ...p }: PairsProps) {
  return useSlots(p.name, localized).map((s) => (
    <PairsSlot key={s.lang} slot={s} {...p} defaultValue={s.lang === "ar" ? p.defaultValue ?? [] : parseList<[string, string]>(s.value, [])} />
  ));
}

function PairsSlot({ slot, label, defaultValue = [], keyLabel, valueLabel }: PairsProps & { slot: Slot }) {
  const { m } = useI18n();
  const [rows, setRows] = useState<[string, string][]>(defaultValue.length ? defaultValue : [["", ""]]);
  const set = (i: number, k: 0 | 1, v: string) => setRows(rows.map((r, j) => (j === i ? (k === 0 ? [v, r[1]] : [r[0], v]) : r)));
  return (
    <Wrapper slot={slot} label={label} onAdd={() => setRows([...rows, ["", ""]])}>
      <input type="hidden" name={slot.name} value={JSON.stringify(rows.map(([a, b]) => [a.trim(), b.trim()]).filter(([a, b]) => a && b))} />
      {rows.map(([k, v], i) => (
        <div key={i} className="flex gap-2">
          <input value={k} placeholder={keyLabel ?? m.admin.list.key} onChange={(e) => set(i, 0, e.target.value)} className="form-input" />
          <input value={v} placeholder={valueLabel ?? m.admin.list.value} onChange={(e) => set(i, 1, e.target.value)} className="form-input" />
          <RowControls onUp={() => setRows(move(rows, i, -1))} onDown={() => setRows(move(rows, i, 1))} onRemove={() => setRows(rows.filter((_, j) => j !== i))} />
        </div>
      ))}
    </Wrapper>
  );
}

type Section = { title: string; body: string[] };
type SectionsProps = { name: string; label: string; defaultValue?: Section[]; localized?: boolean };

/** أقسام نصية (عنوان + فقرات) ← JSON [{title, body: string[]}] */
export function SectionsField({ localized, ...p }: SectionsProps) {
  return useSlots(p.name, localized).map((s) => (
    <SectionsSlot key={s.lang} slot={s} {...p} defaultValue={s.lang === "ar" ? p.defaultValue ?? [] : parseList<Section>(s.value, [])} />
  ));
}

function SectionsSlot({ slot, label, defaultValue = [] }: SectionsProps & { slot: Slot }) {
  const { m } = useI18n();
  const [rows, setRows] = useState(defaultValue.map((s) => ({ title: s.title, body: s.body.join("\n\n") })));
  const json = rows.filter((r) => r.title.trim()).map((r) => ({ title: r.title.trim(), body: r.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) }));
  return (
    <Wrapper slot={slot} label={label} onAdd={() => setRows([...rows, { title: "", body: "" }])}>
      <input type="hidden" name={slot.name} value={JSON.stringify(json)} />
      {rows.map((r, i) => (
        <div key={i} className="flex gap-2 rounded-lg border border-gray-200 p-3">
          <span className="pt-2.5 text-sm font-bold text-gray-300">{String(i + 1).padStart(2, "0")}</span>
          <div className="flex-1 space-y-2">
            <input value={r.title} placeholder={m.admin.legal.form.sectionTitle} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, title: e.target.value } : x)))} className="form-input font-semibold" />
            <textarea value={r.body} rows={4} placeholder={m.admin.legal.form.sectionBody} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, body: e.target.value } : x)))} className="form-input resize-y leading-7" />
          </div>
          <RowControls onUp={() => setRows(move(rows, i, -1))} onDown={() => setRows(move(rows, i, 1))} onRemove={() => setRows(rows.filter((_, j) => j !== i))} />
        </div>
      ))}
    </Wrapper>
  );
}
