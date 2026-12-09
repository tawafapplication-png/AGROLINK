import { Globe2 } from "lucide-react";
import type { ContentItem } from "@/features/site-content/server/queries";

export function RegionGrid({ items }: { items: ContentItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((r) => (
        <article key={r.id} className="card border-t-2 border-primary-700 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">{r.title}</h3>
            {r.extra && <span className="text-sm font-bold text-secondary-600" dir="ltr">+{r.extra}</span>}
          </div>
          <p className="mt-4 text-sm leading-7 text-gray-600">{r.text.split(/[،,]\s*/).filter(Boolean).join(" · ")}</p>
          <Globe2 className="mt-6 size-5 text-primary-200" />
        </article>
      ))}
    </div>
  );
}
