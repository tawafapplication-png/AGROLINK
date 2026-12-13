import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/lib/cn";

import { fmt } from "@/shared/i18n/config";

export function Logo({ name, nameLatin, label, light = false }: { name: string; nameLatin: string; label: string; light?: boolean }) {
  return (
    <Link href="/" aria-label={fmt(label, { name })} className="flex min-w-0 items-center gap-2 sm:gap-2.5">
      <Image src="/logo.png" alt="" width={52} height={52} priority className="size-[40px] shrink-0 object-contain sm:size-12 md:size-[52px]" />
      <span className="flex min-w-0 flex-col overflow-hidden whitespace-nowrap leading-none" dir="ltr">
        <span className={cn("text-[clamp(14px,4.6vw,18px)] font-extrabold tracking-wide sm:text-xl", light ? "text-white" : "text-primary-800")}>{nameLatin}</span>
        <span className={cn("mt-1 text-[clamp(7px,2.1vw,8px)] font-semibold tracking-[0.25em] sm:text-[9px] sm:tracking-[0.3em]", light ? "text-white/60" : "text-secondary-600")}>TRADE · IMPORT</span>
      </span>
    </Link>
  );
}
