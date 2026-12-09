"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "@/shared/i18n/provider";
import { cn } from "@/shared/lib/cn";

/*
 * Layout-matched loading states for every admin route.
 * Each skeleton is built from the same wrappers, paddings and type sizes as the real page
 * (a "&nbsp;" in the real text style keeps every line box the exact same height), so when
 * data arrives the content lands where the placeholders were and nothing shifts.
 */

const Bone = ({ className }: { className?: string }) => <span aria-hidden className={cn("skeleton inline-block align-middle", className)} />;

/** One line of text at the given type size: same height as the real line, bone inside. */
const Line = ({ text = "text-sm", w = "w-24", className }: { text?: string; w?: string; className?: string }) => (
  <span className={cn("flex items-center", text, className)}>&nbsp;<Bone className={cn("h-[0.7em]", w)} /></span>
);

// ───────────────────────── Pieces ─────────────────────────

function Header({ back, desc, actions = 0, titleW = "w-28 sm:w-44", descW = "w-32 sm:w-64", compact }: {
  back?: boolean; desc?: boolean; actions?: number; titleW?: string; descW?: string; compact?: boolean;
}) {
  return (
    <div className="mb-8">
      {/* Same inline-flex box as the real back link, so its line box matches exactly. */}
      {back && <span className="mb-3 inline-flex items-center gap-1 text-sm">&nbsp;<Bone className="h-[0.7em] w-20" /></span>}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <Line text="text-2xl font-bold tracking-tight sm:text-[1.65rem]" w={titleW} />
          {desc && <Line w={descW} className="mt-1.5" />}
        </div>
        {actions > 0 && (
          <div className="flex items-center gap-2">
            {Array.from({ length: actions }, (_, i) => (
              <span key={i} className={cn("inline-flex items-center rounded-lg bg-slate-100 px-4 text-sm", compact ? "py-2" : "py-2.5")}>&nbsp;<Bone className={cn("h-[0.7em] opacity-0", compact ? "w-10" : "w-20")} /></span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

type Col = { w: string; kind?: "thumb" | "two" | "clamp" | "badges" | "icon"; className?: string };

function Table({ cols, rows = 7, actions = 2 }: { cols: Col[]; rows?: number; actions?: number }) {
  return (
    <div className="surface overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b border-gray-900/[0.06] bg-gray-50/70 text-xs">
          <tr>
            {cols.map((c, i) => (
              <th key={i} className={cn("px-4 py-3 font-medium first:ps-5", c.className)}>
                {c.kind === "thumb" || c.kind === "icon" ? <>&nbsp;</> : <Line text="text-xs" w="w-12" />}
              </th>
            ))}
            <th className="w-1 px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-900/[0.05]">
          {Array.from({ length: rows }, (_, r) => (
            <tr key={r}>
              {cols.map((c, i) => (
                <td key={i} className={cn("px-4 py-3.5 align-middle first:ps-5", c.className)}>
                  {c.kind === "thumb" ? <Bone className="block size-11 rounded-xl" />
                    : c.kind === "icon" ? <Bone className="block size-5 rounded-md" />
                    : c.kind === "two" ? <><Line w={c.w} /><Line text="text-xs" w="w-20" /></>
                    : c.kind === "clamp" ? <><Line w={c.w} /><Line w="w-2/3" /></>
                    : c.kind === "badges" ? <span className="flex gap-1"><Bone className="h-5 w-12 rounded-full" /><Bone className="h-5 w-10 rounded-full" /></span>
                    : <Line w={c.w} />}
                </td>
              ))}
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  {Array.from({ length: actions }, (_, i) => (
                    <span key={i} className="inline-flex items-center px-2.5 py-1.5 text-xs">&nbsp;<Bone className="h-[0.8em] w-10" /></span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Filters() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {["w-6", "w-10", "w-12", "w-10", "w-12", "w-10"].map((w, i) => (
        <span key={i} className="rounded-full border border-slate-200 px-3 py-1 text-xs">&nbsp;<Bone className={cn("h-[0.75em]", w)} /></span>
      ))}
      <span className="ms-auto form-input !w-56 !py-2">&nbsp;</span>
    </div>
  );
}

function FormSection({ fields = 4, area = false, title = true }: { fields?: number; area?: boolean; title?: boolean }) {
  return (
    <section className="surface p-5 sm:p-7">
      {title && <div className="mb-6 border-b border-gray-900/[0.06] pb-4"><Line text="text-[0.95rem] font-semibold" w="w-32" /></div>}
      <div className="grid gap-5 sm:grid-cols-2">
        {Array.from({ length: fields }, (_, i) => (
          <div key={i}>
            <Line w="w-20" className="mb-2" />
            <span className="form-input block">&nbsp;</span>
          </div>
        ))}
        {area && (
          <div className="sm:col-span-2">
            <Line w="w-24" className="mb-2" />
            <span className="form-input block h-[6.75rem]" />
          </div>
        )}
      </div>
    </section>
  );
}

function CardGrid({ count }: { count: number }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="card flex items-center gap-4 p-5">
          <div className="flex-1">
            <Line text="text-base font-bold" w="w-32" />
            <Line text="text-xs" w="w-20" />
          </div>
          <Bone className="size-4 rounded" />
        </div>
      ))}
    </div>
  );
}

// ───────────────────────── Pages ─────────────────────────

function Dashboard() {
  return (
    <>
      <Header desc titleW="w-28 sm:w-36" />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className="card flex h-full min-h-[7.25rem] flex-col justify-between gap-4 rounded-2xl p-4 sm:min-h-[8.5rem] sm:gap-5 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <Line text="text-[13px] leading-5 sm:text-sm" w="w-20" />
              <span className="size-8 shrink-0 rounded-lg bg-white ring-1 ring-slate-200 sm:size-9" />
            </div>
            <div>
              <span className="flex items-center text-2xl leading-none font-semibold sm:text-3xl">&nbsp;<Bone className="h-[0.8em] w-10" /></span>
              <Line text="text-[11px] sm:text-xs" w="w-24" className="mt-1.5 sm:mt-2" />
            </div>
          </li>
        ))}
      </ul>
      <section className="mt-8 rounded-2xl bg-slate-50 p-1.5 ring-1 ring-inset ring-slate-200">
        <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-3.5">
          <Line text="text-[0.95rem] font-semibold" w="w-24" />
          <Line w="w-16" />
        </div>
        <div className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
          <ul className="divide-y divide-slate-100">
            {Array.from({ length: 3 }, (_, i) => (
              <li key={i} className="flex items-center gap-3 px-4 py-3.5 sm:gap-4">
                <Bone className="size-9 shrink-0 rounded-full" />
                <span className="min-w-0 flex-1"><Line w="w-32" /><Line w="w-3/4" className="mt-0.5" /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function Messages() {
  return (
    <>
      <Header desc titleW="w-40 sm:w-56" />
      <ul className="divide-y divide-gray-900/[0.05] overflow-hidden surface">
        {Array.from({ length: 5 }, (_, i) => (
          <li key={i} className="flex items-center gap-4 px-5 py-4">
            <Bone className="size-2 shrink-0 rounded-full" />
            <span className="min-w-0 flex-1"><Line text="text-base" w="w-32" /><Line w="w-3/4" /></span>
            <Line text="text-xs" w="w-24" className="hidden sm:flex" />
          </li>
        ))}
      </ul>
    </>
  );
}

function MessageDetail() {
  return (
    <>
      <Header back actions={2} titleW="w-40 sm:w-52" />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <div className="divide-y divide-gray-900/[0.05] surface">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex gap-4 px-5 py-3 text-sm"><Line w="w-12" className="w-20 shrink-0" /><Line w="w-28" /></div>
          ))}
        </div>
        <div className="surface space-y-3 p-6 leading-8"><Line text="text-base leading-8" w="w-full" /><Line text="text-base leading-8" w="w-5/6" /><Line text="text-base leading-8" w="w-2/3" /></div>
      </div>
    </>
  );
}

/** Form pages: same header, then the section layout of that kind of form. */
function Form({ back = true, desc = false, actions = 0, sections = [{ fields: 4, area: true }, { fields: 2 }] }: {
  back?: boolean; desc?: boolean; actions?: number; sections?: { fields: number; area?: boolean }[];
}) {
  return (
    <>
      <Header back={back} desc={desc} actions={actions} compact />
      <div className="space-y-6">
        {sections.map((sec, i) => <FormSection key={i} {...sec} />)}
      </div>
    </>
  );
}

const SINGLE = [{ fields: 4 }];
const TALL = [{ fields: 10, area: true }];

// ───────────────────────── Route map ─────────────────────────

const TABLES: Record<string, { cols: Col[]; desc?: boolean; descW?: string; action?: boolean; filters?: boolean; rows?: number; actions?: number; back?: boolean }> = {
  products: { desc: true, action: true, filters: true, cols: [{ w: "", kind: "thumb", className: "w-16" }, { w: "w-24", kind: "two" }, { w: "w-14" }, { w: "", kind: "badges" }, { w: "w-4", className: "w-20" }] },
  categories: { desc: true, action: true, rows: 6, cols: [{ w: "w-20" }, { w: "w-24" }, { w: "w-6" }, { w: "w-4", className: "w-20" }] },
  services: { desc: true, action: true, rows: 4, cols: [{ w: "", kind: "thumb", className: "w-16" }, { w: "w-28" }, { w: "w-full", kind: "clamp" }, { w: "w-4", className: "w-20" }] },
  certificates: { action: true, rows: 3, cols: [{ w: "w-24" }, { w: "w-28" }, { w: "w-20" }, { w: "w-6" }] },
  legal: { rows: 3, actions: 1, cols: [{ w: "w-32" }, { w: "w-20" }, { w: "w-20" }] },
  content: { desc: true, action: true, back: true, rows: 5, actions: 3, cols: [{ w: "w-28" }, { w: "w-16" }, { w: "w-40" }] },
};

export function AdminRouteSkeleton({ textsCount = 8, contentCount = 8, path }: { textsCount?: number; contentCount?: number; path?: string }) {
  const loadingLabel = useI18n().m.admin.common.loading;
  const pathname = usePathname();
  const seg = (path ?? pathname).replace(/^\/admin\/?/, "").split("/").filter(Boolean);
  const [section, a, b] = seg;

  let body: React.ReactNode;
  if (!section) body = <Dashboard />;
  else if (section === "messages") body = a ? <MessageDetail /> : <Messages />;
  else if (section === "texts") body = a ? <Form back={a !== "general"} desc sections={TALL} /> : <><Header desc /><CardGrid count={textsCount} /></>;
  else if (section === "content" && !a) body = <><Header desc /><CardGrid count={contentCount} /></>;
  else if (section === "content" && b) body = <Form sections={SINGLE} />;
  else if (section === "legal" && a) body = <Form sections={TALL} />;
  else if (a && section !== "content") body = <Form actions={a === "new" || section === "categories" ? 0 : 2} sections={section === "categories" ? SINGLE : undefined} />;
  else {
    const t = TABLES[section] ?? TABLES.categories;
    body = (
      <>
        <Header back={t.back} desc={t.desc} descW={t.descW} actions={t.action ? 1 : 0} />
        {t.filters && <Filters />}
        <Table cols={t.cols} rows={t.rows} actions={t.actions} />
      </>
    );
  }

  return (
    <div data-skeleton aria-busy="true">
      <span className="sr-only" role="status">{loadingLabel}</span>
      {body}
    </div>
  );
}
