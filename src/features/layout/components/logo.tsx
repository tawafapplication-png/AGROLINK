import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";

import { fmt } from "@/shared/i18n/config";

export function Logo({ name, nameLatin, label, light = false }: { name: string; nameLatin: string; label: string; light?: boolean }) {
  return (
    <Link href="/" aria-label={fmt(label, { name })} className="flex items-center gap-2.5">
      <Image src="/logo.png" alt="" width={52} height={52} priority className="size-12 shrink-0 object-contain md:size-[52px]" />
      <span className="flex flex-col leading-none" dir="ltr">
        <span className={cn("text-xl font-extrabold tracking-wide", light ? "text-white" : "text-primary-800")}>{nameLatin}</span>
        <span className={cn("mt-1 text-[9px] font-semibold tracking-[0.3em]", light ? "text-white/60" : "text-secondary-600")}>TRADE · IMPORT</span>
      </span>
    </Link>
  );
}
