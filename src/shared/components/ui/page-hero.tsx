import { AppImage } from "@/shared/components/app-image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getMessages } from "@/shared/i18n/server";


export async function PageHero({
  title,
  label,
  description,
  image,
  crumbs = [],
}: {
  title: string;
  label?: string;
  description?: string;
  image: string;
  crumbs?: { label: string; href?: string }[];
}) {
  const { site: { common } } = await getMessages();
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-24 md:pt-24 md:pb-28">
      <AppImage src={image} alt="" fill priority className="-z-10 object-cover" sizes="100vw" />
      <div className="absolute inset-0 -z-10 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-primary-950/95 via-primary-950/80 to-primary-950/45" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-primary-950/40 to-transparent" />
      <div className="container-x">
        <nav aria-label={common.breadcrumb} className="glass mb-10 inline-flex flex-wrap items-center gap-2 rounded-full px-4 py-1.5 text-xs text-white/70">
          <Link href="/" className="transition-colors hover:text-white">{common.home}</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <ChevronLeft className="size-3 opacity-60 ltr:-scale-x-100" />
              {c.href ? <Link href={c.href} className="transition-colors hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <div className="animate-fade-up">
          {label && <span className="section-label section-label-light">{label}</span>}
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">{description}</p>}
        </div>
      </div>
    </section>
  );
}
