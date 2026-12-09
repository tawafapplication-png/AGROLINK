import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "white" | "ghost-light";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-primary-600 to-primary-700 text-white shadow-[0_1px_0_0_rgb(255_255_255/0.15)_inset,0_1px_2px_0_rgb(8_39_21/0.2)] ring-1 ring-primary-800/40 hover:from-primary-700 hover:to-primary-800 hover:shadow-md",
  secondary:
    "bg-gradient-to-b from-secondary-400 to-secondary-500 text-primary-950 shadow-[0_1px_0_0_rgb(255_255_255/0.35)_inset,0_1px_2px_0_rgb(8_39_21/0.2)] ring-1 ring-secondary-600/40 hover:from-secondary-500 hover:to-secondary-600 hover:shadow-lg hover:shadow-secondary-500/25",
  outline: "bg-white text-primary-700 ring-1 ring-primary-700/25 shadow-xs hover:bg-primary-50 hover:ring-primary-700/40",
  white: "bg-white text-primary-800 shadow-sm ring-1 ring-black/5 hover:bg-primary-50 hover:shadow-md",
  "ghost-light": "bg-white/10 text-white ring-1 ring-white/25 backdrop-blur-md hover:bg-white/20 hover:ring-white/40",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "pressable group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold hover:-translate-y-px",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && <ArrowLeft className="size-4 transition-transform duration-300 ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />}
    </Link>
  );
}
