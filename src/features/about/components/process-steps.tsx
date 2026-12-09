import type { ContentItem } from "@/features/site-content/server/queries";

export function ProcessSteps({ items }: { items: ContentItem[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-lg border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.id} className="bg-white p-7">
          <span className="text-sm font-bold text-secondary-600">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
          <p className="mt-3 text-sm leading-7 text-gray-600">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
