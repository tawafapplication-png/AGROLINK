"use client";

import { useState } from "react";
import { DynamicIcon, ICON_NAMES } from "@/shared/components/dynamic-icon";
import { cn } from "@/shared/lib/cn";
import { useI18n } from "@/shared/i18n/provider";
import { Field } from "./fields";

export function IconField({ name = "icon", label, defaultValue = "" }: { name?: string; label?: string; defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue);
  const { m } = useI18n();
  return (
    <Field name={name} label={label ?? m.admin.common.icon} full>
      <input type="hidden" name={name} value={value} />
      <div className="flex flex-wrap gap-2">
        {ICON_NAMES.map((n) => (
          <button key={n} type="button" title={n} aria-label={n} aria-pressed={value === n} onClick={() => setValue(n)}
            className={cn("grid size-10 place-items-center rounded-lg border", value === n ? "border-primary-700 bg-primary-50 text-primary-700" : "border-gray-200 text-gray-500 hover:border-gray-400")}>
            <DynamicIcon name={n} className="size-5" />
          </button>
        ))}
      </div>
    </Field>
  );
}
