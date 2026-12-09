import Link from "next/link";
import { ChevronLeft, Plus } from "lucide-react";

export function PageHeader({ title, description, back, newHref, newLabel, children }: {
  title: string; description?: string; back?: { href: string; label: string }; newHref?: string; newLabel?: string; children?: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      {back && (
        <Link href={back.href} className="group mb-3 inline-flex items-center gap-1 rounded-full text-sm text-gray-500 transition-colors hover:text-primary-700">
          {back.label} <ChevronLeft className="size-4 transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-[1.65rem]">{title}</h1>
          {description && <p className="mt-1.5 text-sm text-gray-500">{description}</p>}
        </div>
        <div className="flex items-center gap-2">
          {children}
          {newHref && (
            <Link href={newHref} className="pressable inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 ease-out hover:bg-slate-800">
              <Plus className="size-4" /> {newLabel}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
