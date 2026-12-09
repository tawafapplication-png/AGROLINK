import type { ContentItem } from "@/features/site-content/server/queries";

export function HistoryTimeline({ items }: { items: ContentItem[] }) {
  return (
    <ol className="relative border-s-2 border-primary-100 ps-8">
      {items.map((h) => (
        <li key={h.id} className="relative pb-10 last:pb-0">
          <span className="absolute top-1 -start-[41px] size-4 rounded-full border-4 border-white bg-primary-700 shadow" />
          <span className="text-sm font-bold text-primary-700">{h.title}</span>
          <p className="mt-1 text-gray-700">{h.text}</p>
        </li>
      ))}
    </ol>
  );
}
