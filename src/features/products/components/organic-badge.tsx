import { Leaf } from "lucide-react";
import { getMessages } from "@/shared/i18n/server";


export async function OrganicBadge() {
  const m = await getMessages();
  return (
    <span className="inline-flex items-center gap-1 rounded-sm bg-secondary-500 px-2 py-1 text-[10px] font-bold text-gray-900">
      <Leaf className="size-3" />
      {m.site.common.organicCertified}
    </span>
  );
}
