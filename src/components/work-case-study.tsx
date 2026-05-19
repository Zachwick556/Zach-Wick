import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import NextLink from "next/link";
import type { StudioCaseStudy } from "@/data/portfolio";

function CaseStudyBulletGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/25 p-4">
      <h3 className="text-sm font-semibold uppercase text-zinc-300">{title}</h3>
      <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-400">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MockupImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-white/10 bg-black/35 ${
        className ?? ""
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: "center 26px" }}
        unoptimized
      />
    </div>
  );
}

function QuickFact({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
        {label}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-300">{value}</p>
    </div>
  );
}

export function CaseStudyCard({ study }: { study: StudioCaseStudy }) {
  const primaryMetric = study.metrics[0];

  return (
    <article className="machine-card h-full rounded-lg p-4 sm:p-5">
      <div className="relative flex h-full flex-col gap-4">
        <h2 className="text-center text-lg font-semibold leading-tight text-white sm:min-h-[6rem] sm:text-xl">
          {study.title}
        </h2>

        <MockupImage
          src={study.image}
          alt={study.imageAlt}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 90vw"
          className="aspect-[16/10]"
        />

        <div className="rounded-lg border border-white/10 bg-black/25 p-3 sm:min-h-[9rem] sm:p-4">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
            Time Saved
          </p>
          <div className="mt-3 flex flex-col justify-center">
            <p className="text-center text-2xl font-semibold text-white sm:text-3xl">
              {primaryMetric.value}
            </p>
            <p className="mt-2 text-center text-xs leading-5 text-slate-400 sm:min-h-[3.75rem]">
              {primaryMetric.detail}
            </p>
          </div>
        </div>

        <div className="sm:mt-auto">
          <NextLink
            href={`/work/${study.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
          >
            Open case study
            <ArrowRight size={16} aria-hidden="true" />
          </NextLink>
        </div>
      </div>
    </article>
  );
}

export function CaseStudyPage({
  study,
}: {
  study: StudioCaseStudy;
}) {
  const primaryMetric = study.metrics[0];
  const builtSummary =
    study.id === "bluebox-analytics"
      ? "A single leadership dashboard that pulls sales, marketing, operations, and customer numbers into one place."
      : study.id === "skyline-floorplan-widget"
        ? "A searchable floorplan experience that keeps pricing current and makes buyer interest easier to capture."
        : study.id === "bluebox-scheduler"
          ? "A dispatch planning workflow that helps the team organize routes faster with fewer manual adjustments."
          : study.id === "ai-bluebox-website"
            ? "A faster website update system for launching pages and making changes without a slow production cycle."
            : study.id === "boise-mhp-acquisition"
              ? "A research workspace that organizes property info, owner details, and next outreach steps."
              : "A command-center concept that helps sort priorities, group context, and draft responses faster.";
  const quickFacts = [
    { label: "Problem", value: study.challenge[0] },
    { label: "What Changed", value: study.impact[0] },
    { label: "Built", value: builtSummary },
  ];

  return (
    <main className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <NextLink
          href="/work"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to work
        </NextLink>

        <section className="mt-6 rounded-[1.25rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(2,6,23,0.82))] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.5fr_0.5fr] lg:items-start">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">
                {study.eyebrow}
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.02]">
                {study.title}
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">{study.subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="max-w-sm rounded-2xl border border-white/10 bg-black/25 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                  Time Saved
                </p>
                <p className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
                  {primaryMetric.value}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{primaryMetric.detail}</p>
              </div>
              <div className="rounded-[1.25rem] border border-white/10 bg-black/20 p-3 sm:p-4">
                <MockupImage
                  src={study.image}
                  alt={study.imageAlt}
                  sizes="(min-width: 1024px) 44vw, 96vw"
                  className="aspect-[16/10]"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 lg:grid-cols-3">
            {quickFacts.map((fact) => (
              <QuickFact key={fact.label} label={fact.label} value={fact.value} />
            ))}
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <CaseStudyBulletGroup title="Problem" items={study.challenge} />
          <CaseStudyBulletGroup title="What I Built" items={study.built} />
          <CaseStudyBulletGroup title="Solution" items={study.solution} />
          <CaseStudyBulletGroup title="Business Impact" items={study.impact} />
        </section>

        <section className="mt-6">
          <CaseStudyBulletGroup title="Lessons" items={study.lessons} />
        </section>
      </div>
    </main>
  );
}
