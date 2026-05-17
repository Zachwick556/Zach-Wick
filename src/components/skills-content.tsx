import { iconMap } from "@/components/icons";
import { careerSignals, skills } from "@/data/portfolio";

function SkillCard({ skill }: { skill: (typeof skills)[number] }) {
  const Icon = iconMap[skill.icon];

  return (
    <article className="machine-card rounded-lg p-5">
      <span className="mechanical-icon grid size-11 place-items-center rounded-lg">
        <Icon size={20} aria-hidden="true" />
      </span>
      <h2 className="relative mt-5 text-xl font-semibold text-white">{skill.group}</h2>
      <div className="relative mt-4 flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-xs font-semibold text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

export function SkillsContent() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase text-zinc-400">Skills</p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Marketing leadership with a technical operator edge.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-400">
            Pulled from 9+ years of work across marketing, CRM, analytics, automation,
            websites, AI, sales support, and business operations.
          </p>
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {careerSignals.map((signal) => (
            <div key={signal.label} className="machine-card rounded-lg p-5">
              <p className="relative font-mono text-2xl font-semibold text-white">
                {signal.value}
              </p>
              <h3 className="relative mt-2 text-sm font-semibold uppercase text-zinc-300">
                {signal.label}
              </h3>
              <p className="relative mt-3 text-sm leading-6 text-slate-400">{signal.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.group} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
