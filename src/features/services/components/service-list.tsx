import { DynamicIcon } from "@/shared/components/dynamic-icon";
import type { Service } from "../types";

/** قائمة مرقّمة مختصرة (للصفحة الرئيسية) */
export function ServiceList({ services }: { services: Service[] }) {
  return (
    <ol className="divide-y divide-gray-200 border-y border-gray-200">
      {services.map((s, i) => (
        <li key={s.id} className="flex gap-6 py-7">
          <span className="text-sm font-bold text-primary-600/60">{String(i + 1).padStart(2, "0")}</span>
          <div className="flex-1">
            <h3 className="flex items-center gap-3 text-lg font-bold">
              <DynamicIcon name={s.icon} className="size-5 text-primary-700" /> {s.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-gray-600">{s.summary}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
