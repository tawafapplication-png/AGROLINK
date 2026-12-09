import type { ContentItem } from "@/features/site-content/server/queries";

export function ValuesGrid({ items }: { items: ContentItem[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((v, i) => (
        <article key={v.id} className="card p-7">
          <span className="text-3xl font-bold text-primary-100">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
          <p className="mt-3 text-sm leading-7 text-gray-600">{v.text}</p>
        </article>
      ))}
    </div>
  );
}
