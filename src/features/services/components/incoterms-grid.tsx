import type { ContentItem } from "@/features/site-content/server/queries";

export function IncotermsGrid({ items }: { items: ContentItem[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t) => (
        <article key={t.id} className="card p-7">
          <p className="text-3xl font-extrabold text-primary-700" dir="ltr">{t.title}</p>
          <p className="mt-1 text-xs font-semibold text-gray-400" dir="ltr">{t.extra}</p>
          <p className="mt-4 text-sm leading-7 text-gray-600">{t.text}</p>
        </article>
      ))}
    </div>
  );
}
