/* eslint-disable @next/next/no-img-element */
export function Thumb({ src }: { src: string }) {
  return src
    ? <img src={src} alt="" className="size-11 rounded-xl object-cover ring-1 ring-gray-900/5" />
    : <span className="block size-11 rounded-xl bg-gray-100 ring-1 ring-gray-900/5" />;
}

export function Badge({ children, tone = "gray" }: { children: React.ReactNode; tone?: "gray" | "green" | "lime" | "red" }) {
  const t = {
    gray: "bg-gray-100 text-gray-600 ring-gray-500/10",
    green: "bg-primary-50 text-primary-700 ring-primary-600/15",
    lime: "bg-secondary-100 text-secondary-800 ring-secondary-600/20",
    red: "bg-red-50 text-red-700 ring-red-600/10",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${t}`}>{children}</span>;
}
