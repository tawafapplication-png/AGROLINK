"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { Loader2, LogIn } from "lucide-react";
import { useI18n } from "@/shared/i18n/provider";
import { login, type LoginState } from "../actions/auth";

export function LoginForm({ from }: { from?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const t = useI18n().m.admin.login;
  const passwordRef = useRef<HTMLInputElement>(null);
  // After a failed attempt keep the email but clear the password and put the cursor back in it.
  useEffect(() => {
    if (state.error && passwordRef.current) {
      passwordRef.current.value = "";
      passwordRef.current.focus();
    }
  }, [state]);
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        // Submit manually so React 19 does not reset the fields (email) after a failed attempt.
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
    >
      <input type="hidden" name="from" value={from ?? ""} />
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-gray-700">{t.email}</span>
        <input name="email" type="email" required autoComplete="username" dir="ltr" className="form-input" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-gray-700">{t.password}</span>
        <input ref={passwordRef} name="password" type="password" required autoComplete="current-password" dir="ltr" className="form-input" />
      </label>
      {state.error && <p role="alert" className="animate-fade-in rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-700 ring-1 ring-red-600/15">{state.error}</p>}
      <button disabled={pending} className="pressable flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 ease-out hover:bg-slate-800 disabled:cursor-wait disabled:opacity-70">
        {pending ? <Loader2 className="size-4 animate-spin" /> : <LogIn className="size-4" />} {t.submit}
      </button>
    </form>
  );
}
