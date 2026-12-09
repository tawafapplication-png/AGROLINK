import { Check } from "lucide-react";
import { DynamicIcon } from "@/shared/components/dynamic-icon";
import type { Service } from "../types";

/** شبكة بطاقات (لصفحة الخدمات) */
export function ServicesDetailed({ services }: { services: Service[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {services.map((s, i) => (
        <article key={s.id} className="card p-8">
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-lg bg-primary-50 text-primary-700"><DynamicIcon name={s.icon} className="size-6" /></span>
            <span className="text-3xl font-bold text-gray-100">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h2 className="mt-6 text-xl font-bold">{s.title}</h2>
          <p className="mt-3 text-sm leading-7 text-gray-600">{s.summary}</p>
          <ul className="mt-5 space-y-2">
            {s.details.map((d) => (
              <li key={d} className="flex items-center gap-2 text-sm text-gray-700"><Check className="size-4 text-secondary-600" />{d}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
