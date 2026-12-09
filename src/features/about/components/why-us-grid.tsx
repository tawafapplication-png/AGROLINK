import type { ContentItem } from "@/features/site-content/server/queries";
import { DynamicIcon } from "@/shared/components/dynamic-icon";

export function WhyUsGrid({ items }: { items: ContentItem[] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((r) => (
        <article key={r.id} className="bg-primary-950 p-8 transition-colors hover:bg-primary-900">
          <DynamicIcon name={r.icon} className="size-6 text-secondary-400" />
          <h3 className="mt-6 text-lg font-bold text-white">{r.title}</h3>
          <p className="mt-3 text-sm leading-7 text-white/60">{r.text}</p>
        </article>
      ))}
    </div>
  );
}
