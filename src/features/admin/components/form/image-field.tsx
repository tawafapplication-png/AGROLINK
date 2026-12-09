"use client";

import { useRef, useState, useTransition } from "react";
import { ImageIcon, Loader2, Upload, X } from "lucide-react";
import { useI18n } from "@/shared/i18n/provider";
import { uploadFile } from "../../actions/upload";
import { Field } from "./fields";

export function ImageField({ name, label, defaultValue = "", accept = "image/*", full = true }: {
  name: string; label: string; defaultValue?: string; accept?: string; full?: boolean;
}) {
  const [value, setValue] = useState(defaultValue);
  const u = useI18n().m.admin.upload;
  const [error, setError] = useState<string>();
  const [pending, start] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const isPdf = accept.includes("pdf");

  const onFile = (file?: File) => {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    setError(undefined);
    start(async () => {
      const r = await uploadFile(fd);
      if (r.url) setValue(r.url); else setError(r.error);
      if (fileRef.current) fileRef.current.value = "";
    });
  };

  return (
    <Field name={name} label={label} full={full}>
      <div className="flex gap-4">
        {!isPdf && (
          <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {value ? <img src={value} alt="" className="size-full object-cover" /> : <ImageIcon className="size-6 text-gray-300" />}
          </div>
        )}
        <div className="flex-1 space-y-2">
          <input name={name} value={value} onChange={(e) => setValue(e.target.value)} dir="ltr" className="form-input" placeholder={u.placeholder} />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => fileRef.current?.click()} disabled={pending}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-primary-700 hover:text-primary-700">
              {pending ? <Loader2 className="size-3.5 animate-spin" /> : <Upload className="size-3.5" />} {u.button}
            </button>
            {value && (
              <button type="button" onClick={() => setValue("")} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-gray-500 hover:bg-gray-100">
                <X className="size-3.5" /> {u.remove}
              </button>
            )}
            {error && <span className="text-xs text-red-600">{error}</span>}
          </div>
          <input ref={fileRef} type="file" accept={accept} className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
      </div>
    </Field>
  );
}
