import { Mail, Phone } from "lucide-react";
import { LanguageSwitcher } from "@/shared/i18n/language-switcher";
import { telHref } from "@/shared/lib/phone";

export function TopBar({ phone, email }: { phone: string; email: string }) {
  return (
    <div className="hidden bg-primary-950 text-xs text-white/70 lg:block">
      <div className="container-x flex h-9 items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={telHref(phone)} className="flex items-center gap-1.5 transition-colors hover:text-white" dir="ltr">
            <Phone className="size-3.5" /> {phone}
          </a>
          <a href={`mailto:${email}`} className="flex items-center gap-1.5 transition-colors hover:text-white">
            <Mail className="size-3.5" /> {email}
          </a>
        </div>
        <LanguageSwitcher />
      </div>
    </div>
  );
}
