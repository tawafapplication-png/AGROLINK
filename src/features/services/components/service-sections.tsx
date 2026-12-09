import { Check } from "lucide-react";
import { AppImage } from "@/shared/components/app-image";
import { DynamicIcon } from "@/shared/components/dynamic-icon";
import { cn } from "@/shared/lib/cn";
import type { Service } from "../types";

/** أقسام تفصيلية متناوبة (صورة/نص) لكل خدمة */
export function ServiceSections({ services }: { services: Service[] }) {
  return (
    <>
      {services.map((s, i) => (
        <section key={s.id} id={s.slug} className={cn("section-py scroll-mt-28", i % 2 === 0 ? "bg-cream" : "bg-white")}>
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <span className="section-label">{String(i + 1).padStart(2, "0")} — {s.title}</span>
              <h2 className="flex items-center gap-3 text-3xl font-bold md:text-4xl">
                <DynamicIcon name={s.icon} className="size-8 text-primary-700" />{s.title}
              </h2>
              <p className="mt-6 leading-8 text-gray-600">{s.longText || s.summary}</p>
              <ul className="mt-6 space-y-3">
                {s.details.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-gray-800">
                    <span className="grid size-6 place-items-center rounded-full bg-primary-50"><Check className="size-3.5 text-primary-700" /></span>{d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <AppImage src={s.image} alt={s.title} fill className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
