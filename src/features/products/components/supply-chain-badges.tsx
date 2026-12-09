import { getMessages } from "@/shared/i18n/server";

export async function SupplyChainBadges() {
  const { site: { common: c } } = await getMessages();
  const steps = [c.production, c.processing, c.export];
  return (
    <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-gray-500">
      {steps.map((s) => (
        <li key={s} className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-secondary-500" />
          {s}
        </li>
      ))}
    </ul>
  );
}
