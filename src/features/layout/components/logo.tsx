import Link from "next/link";
import { Sprout } from "lucide-react";
import { cn } from "@/shared/lib/cn";

import { fmt } from "@/shared/i18n/config";

export function Logo({ name, nameLatin, label, light = false }: { name: string; nameLatin: string; label: string; light?: boolean }) {
  return (
    <Link href="/" aria-label={fmt(label, { name })} className="flex items-center gap-2.5">
      <span className={cn("grid size-11 place-items-center rounded-full", light ? "bg-white text-primary-800" : "bg-primary-800 text-secondary-400")}>
        <Sprout className="size-6" />
      </span>
      <span className="flex flex-col leading-none" dir="ltr">
        <span className={cn("text-xl font-extrabold tracking-wide", light ? "text-white" : "text-primary-800")}>{nameLatin}</span>
        <span className={cn("mt-1 text-[9px] font-semibold tracking-[0.3em]", light ? "text-white/60" : "text-secondary-600")}>AGRO · FOOD</span>
      </span>
    </Link>
  );
}
