import { cn } from "@/shared/lib/cn";

export type Stat = { id?: number; title: string; text: string };

export function StatsGrid({ stats, light = false, className }: { stats: Stat[]; light?: boolean; className?: string }) {
  if (!stats.length) return null;
  return (
    <dl className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4", className)}>
      {stats.map((s, i) => (
        <div
          key={s.id ?? s.text}
          style={{ animationDelay: `${120 + i * 70}ms` }}
          className={cn(
            "animate-fade-up rounded-2xl px-5 py-6 sm:px-6 sm:py-7",
            light ? "glass" : "surface",
          )}
        >
          <dt className="sr-only">{s.text}</dt>
          <dd>
            <span className={cn("block text-3xl font-bold tracking-tight tabular-nums md:text-4xl", light ? "text-secondary-300" : "text-primary-700")}>{s.title}</span>
            <span className={cn("mt-1.5 block text-sm", light ? "text-white/65" : "text-gray-500")}>{s.text}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
