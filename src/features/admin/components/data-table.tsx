import Link from "next/link";
import { Inbox, Pencil } from "lucide-react";
import { getMessages } from "@/shared/i18n/server";

export type Column<T> = { header: string; cell: (row: T) => React.ReactNode; className?: string };

export async function DataTable<T extends { id: number | string }>({ rows, columns, editHref, actions, empty }: {
  rows: T[]; columns: Column<T>[]; editHref?: (row: T) => string; actions?: (row: T) => React.ReactNode; empty?: string;
}) {
  const { admin: a } = await getMessages();
  if (!rows.length) return <EmptyState text={empty ?? a.common.empty} />;
  return (
    <div className="surface overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b border-gray-900/[0.06] bg-gray-50/70 text-start text-xs text-gray-500">
          <tr>
            {columns.map((c) => <th key={c.header} className={`px-4 py-3 font-medium first:ps-5 ${c.className ?? ""}`}>{c.header}</th>)}
            <th className="w-1 px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-900/[0.05]">
          {rows.map((r) => (
            <tr key={r.id} className="transition-colors duration-150 hover:bg-primary-50/40">
              {columns.map((c) => <td key={c.header} className={`px-4 py-3.5 align-middle first:ps-5 ${c.className ?? ""}`}>{c.cell(r)}</td>)}
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1 whitespace-nowrap">
                  {editHref && (
                    <Link href={editHref(r)} className="pressable inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-primary-700 hover:bg-primary-50">
                      <Pencil className="size-3.5" /> {a.common.edit}
                    </Link>
                  )}
                  {actions?.(r)}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EmptyState({ text, children }: { text: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-white/60 px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-primary-50 text-primary-600 ring-1 ring-primary-600/10"><Inbox className="size-5" /></span>
      <p className="text-sm text-gray-500">{text}</p>
      {children}
    </div>
  );
}
