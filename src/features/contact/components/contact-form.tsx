"use client";

import { startTransition, useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useI18n } from "@/shared/i18n/provider";
import { sendMessage, type ContactState } from "../actions/send-message";

const initial: ContactState = { status: "idle" };

export function ContactForm({ products, defaultProduct }: { products: { slug: string; name: string }[]; defaultProduct?: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const f = useI18n().m.site.contact.form;

  if (state.status === "success") {
    return (
      <div className="card flex flex-col items-center p-12 text-center">
        <CheckCircle2 className="size-14 text-primary-600" />
        <p className="mt-4 text-lg font-bold">{state.message}</p>
      </div>
    );
  }

  const err = state.errors ?? {};
  return (
    <form className="card grid gap-5 p-8 sm:grid-cols-2" noValidate
      onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => action(fd)); }}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Field label={f.name} error={err.name}><input name="name" className="form-input" autoComplete="name" /></Field>
      <Field label={f.company}><input name="company" className="form-input" autoComplete="organization" /></Field>
      <Field label={f.email} error={err.email}><input name="email" type="email" className="form-input" dir="ltr" autoComplete="email" /></Field>
      <Field label={f.phone}><input name="phone" type="tel" className="form-input" dir="ltr" autoComplete="tel" /></Field>
      <Field label={f.product} className="sm:col-span-2">
        <select name="product" defaultValue={defaultProduct ?? ""} className="form-input">
          <option value="">{f.chooseProduct}</option>
          {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
        </select>
      </Field>
      <Field label={f.message} error={err.message} className="sm:col-span-2">
        <textarea name="message" rows={5} className="form-input resize-y" placeholder={f.placeholder} />
      </Field>
      {state.status === "error" && <p className="text-sm text-red-600 sm:col-span-2">{state.message}</p>}
      <button type="submit" disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-primary-800 disabled:opacity-60 sm:col-span-2 sm:justify-self-start">
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        {f.submit}
      </button>
    </form>
  );
}

function Field({ label, error, className = "", children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
