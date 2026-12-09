import { Eye, Target } from "lucide-react";
import { getMessages } from "@/shared/i18n/server";


export async function MissionVision({ mission, vision }: { mission: string; vision: string }) {
  const { site: { about: a } } = await getMessages();
  return (
    <div id="mission" className="grid scroll-mt-28 gap-6 md:grid-cols-2">
      {[{ t: a.mission, d: mission, Icon: Target }, { t: a.vision, d: vision, Icon: Eye }].map(({ t, d, Icon }) => (
        <article key={t} className="rounded-lg bg-primary-950 p-10 text-white">
          <Icon className="size-8 text-secondary-400" />
          <h2 className="mt-6 text-2xl font-bold">{t}</h2>
          <p className="mt-4 leading-8 text-white/70">{d}</p>
        </article>
      ))}
    </div>
  );
}
