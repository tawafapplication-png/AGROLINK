import { CheckCircle2 } from "lucide-react";
import { getMessages } from "@/shared/i18n/server";

export async function Flash({ status }: { status?: string }) {
  const flash: Record<string, string> = (await getMessages()).admin.flash;
  const msg = status && flash[status];
  if (!msg) return null;
  return (
    <p role="status" className="mb-5 flex animate-fade-in items-center gap-2.5 rounded-xl bg-primary-50 px-4 py-3 text-sm font-medium text-primary-800 ring-1 ring-primary-600/15">
      <CheckCircle2 className="size-4 text-primary-600" /> {msg}
    </p>
  );
}
