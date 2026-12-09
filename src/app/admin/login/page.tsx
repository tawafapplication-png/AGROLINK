import { redirect } from "next/navigation";
import { Sprout } from "lucide-react";
import { LoginForm } from "@/features/auth";
import { getSession } from "@/features/auth/server/session";
import { LanguageSwitcher } from "@/shared/i18n/language-switcher";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.login.meta };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ from?: string }> }) {
  if (await getSession()) redirect("/admin");
  const [{ from }, { admin: a }] = await Promise.all([searchParams, getMessages()]);
  return (
    <div className="relative grid min-h-screen place-items-center bg-slate-50 p-4">
      <LanguageSwitcher variant="admin" order={["ar", "en", "tr"]} className="absolute top-4 end-4" />
      <div className="w-full max-w-sm animate-fade-up rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 [animation-duration:300ms] sm:p-9">
        <div className="mb-8 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-xl bg-slate-900 text-white"><Sprout className="size-5" /></span>
          <h1 className="mt-5 text-xl font-bold tracking-tight text-slate-900">{a.brand}</h1>
          <p className="mt-1.5 text-sm text-slate-500">{a.login.subtitle}</p>
        </div>
        <LoginForm from={from} />
      </div>
    </div>
  );
}
