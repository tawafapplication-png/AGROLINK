import type { ContentItem } from "@/features/site-content/server/queries";

export function QualitySystem({ items }: { items: ContentItem[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((q, i) => (
        <li key={q.id} className="bg-primary-950 p-8">
          <span className="text-sm font-bold text-secondary-400">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 text-lg font-bold text-white">{q.title}</h3>
          <p className="mt-3 text-sm leading-7 text-white/60">{q.text}</p>
        </li>
      ))}
    </ol>
  );
}
