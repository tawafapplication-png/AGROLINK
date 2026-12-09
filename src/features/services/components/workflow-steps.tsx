import type { ContentItem } from "@/features/site-content/server/queries";

export function WorkflowSteps({ items }: { items: ContentItem[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((w, i) => (
        <li key={w.id} className="bg-primary-950 p-7">
          <span className="grid size-10 place-items-center rounded-full border border-secondary-400 text-sm font-bold text-secondary-400">{i + 1}</span>
          <h3 className="mt-5 font-bold text-white">{w.title}</h3>
          <p className="mt-2 text-sm leading-7 text-white/60">{w.text}</p>
        </li>
      ))}
    </ol>
  );
}
