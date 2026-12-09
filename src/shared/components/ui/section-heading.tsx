import { cn } from "@/shared/lib/cn";

export function SectionHeading({
  label,
  title,
  description,
  light = false,
  className,
  children,
}: {
  label?: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="max-w-2xl">
        {label && <span className={cn("section-label", light && "section-label-light")}>{label}</span>}
        <h2 className={cn("text-3xl font-bold leading-tight md:text-4xl", light ? "text-white" : "text-gray-900")}>
          {title}
        </h2>
        {description && (
          <p className={cn("mt-5 text-base leading-8 md:text-lg", light ? "text-white/70" : "text-gray-600")}>
            {description}
          </p>
        )}
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </div>
  );
}
