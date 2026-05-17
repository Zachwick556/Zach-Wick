import { ArrowRight, Download, Link, Mail, MapPin, Send } from "lucide-react";
import NextLink from "next/link";
import { iconMap } from "@/components/icons";
import { SkillsAccordion } from "@/components/skills-accordion";
import {
  businessValue,
  experience,
  heroLabels,
  personal,
  personalAbout,
  projects,
  results,
} from "@/data/portfolio";
import type { IconName } from "@/data/portfolio";

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  light = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold uppercase ${
            light ? "text-zinc-200" : "text-zinc-400"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={`text-3xl font-semibold leading-tight sm:text-4xl ${
          light ? "text-white" : "text-white"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-7 sm:text-lg ${light ? "text-zinc-200" : "text-slate-400"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

function IconTile({ icon, className = "" }: { icon: IconName; className?: string }) {
  const Icon = iconMap[icon];

  return (
    <span
      className={`mechanical-icon grid size-11 shrink-0 place-items-center rounded-lg ${className}`}
    >
      <Icon size={20} aria-hidden="true" />
    </span>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="mechanical-shell section-anchor overflow-hidden border-b border-white/10"
    >
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="soft-rise w-full">
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            <span className="block">{personal.name}</span>
            <span className="mt-3 block bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              {personal.headline}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            {personal.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-zinc-200"
            >
              Contact Me
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <NextLink
              href="/work"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 shadow-sm transition hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
            >
              View Work
              <ArrowRight size={17} aria-hidden="true" />
            </NextLink>
            <a
              href={personal.resumeHref}
              download
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 shadow-sm transition hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
            >
              <Download size={17} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroLabels.map((label) => {
              const Icon = iconMap[label.icon];
              return (
                <div
                  key={label.label}
                  className="machine-card flex min-w-0 items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-slate-200"
                >
                  <Icon size={16} className="shrink-0 text-zinc-200" aria-hidden="true" />
                  <span className="min-w-0 leading-5 break-words">{label.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PersonalAboutSection() {
  return (
    <section
      id="about-me"
      className="section-anchor border-b border-white/10 bg-black px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      aria-labelledby="personal-about-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase text-zinc-400">
              {personalAbout.eyebrow}
            </p>
            <h2
              id="personal-about-title"
              className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl"
            >
              {personalAbout.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg">
              {personalAbout.description}
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold leading-tight text-white">
              {personalAbout.cardHeadline}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {personalAbout.groups.map((group) => (
                <article key={group.title} className="machine-card rounded-lg p-5">
                  <h4 className="relative text-sm font-semibold uppercase text-zinc-200">
                    {group.title}
                  </h4>
                  <ul className="relative mt-4 grid gap-3 text-sm leading-6 text-slate-400">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-slate-400">
            Based around {personal.location}. Open to work where practical systems,
            clear communication, and measurable growth matter.
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-zinc-200"
          >
            Contact Me
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function BusinessValueSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="business-value-title">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="business-value-title"
          eyebrow="Business value"
          title="Systems that drive leads, efficiency and profit."
          description="A portfolio built around outcomes: more qualified demand, clearer operations, smarter workflows, and scalable growth systems."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {businessValue.map((item) => (
            <article
              key={item.title}
              className="machine-card rounded-lg p-6 transition hover:-translate-y-1 hover:border-white/30"
            >
              <IconTile icon={item.icon} />
              <h3 className="relative mt-5 text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="relative mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ResultsSection() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="machine-card mx-auto max-w-7xl rounded-lg px-5 py-14 sm:px-8">
        <SectionHeading
          title="Driving measurable business growth."
          description="The work is designed to connect strategy to execution, and execution to numbers that matter."
          light
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((result) => (
            <div key={result} className="relative rounded-lg border border-white/10 bg-black/25 p-5 text-white">
              <p className="font-mono text-2xl font-semibold text-white">{result.split(" ")[0]}</p>
              <p className="mt-2 text-sm font-medium text-slate-300">
                {result.replace(`${result.split(" ")[0]} `, "")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section-anchor px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase text-zinc-400">About</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Business-focused builder for practical growth systems.
          </h2>
        </div>
        <div className="machine-card rounded-lg p-6 sm:p-8">
          <p className="relative text-lg leading-8 text-slate-300">
            I combine AI, marketing, CRM, websites, Salesforce, ecommerce,
            automation, and operations to create practical systems that help
            companies grow and run more efficiently. My work sits where strategy
            becomes execution: building the infrastructure that captures demand,
            improves follow-up, reduces manual work, and gives teams clearer
            visibility into what is actually driving profit.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Lead systems", "Operational workflows", "Profit-focused execution"].map((item) => (
              <div key={item} className="relative rounded-lg border border-white/10 bg-black/20 p-4 text-sm font-semibold text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="section-anchor border-y border-white/10 bg-slate-950/55 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured projects"
          title="Real projects. Real impact."
          description="Representative work across websites, CRM systems, partnerships, ecommerce strategy, launch planning, and workflow automation."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="machine-card flex h-full flex-col rounded-lg p-5 transition hover:-translate-y-1 hover:border-white/30"
            >
              <IconTile icon={project.icon} />
              <h3 className="relative mt-5 text-xl font-semibold text-white">{project.title}</h3>
              <p className="relative mt-3 flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
              <div className="relative mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section-anchor px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline of systems, growth, and operational execution."
        />

        <div className="mt-12 space-y-5">
          {experience.map((item, index) => (
            <article key={item.role} className="machine-card relative rounded-lg p-6">
              <div className="absolute left-6 top-6 hidden h-[calc(100%+1.25rem)] w-px bg-gradient-to-b from-white to-zinc-500 sm:block" />
              <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
                <div className="relative z-10">
                  <span className="inline-flex rounded-md border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-zinc-100">
                    {item.dates}
                  </span>
                </div>
                <div className="relative">
                  <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                  <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-400">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-lg bg-white" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {index === experience.length - 1 ? <span className="sr-only">End of timeline</span> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-anchor border-y border-white/10 bg-slate-950/55 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="Grouped capabilities for growth-focused business systems."
          description="Clean skill groups instead of skill bars, with emphasis on where the work creates operational and financial value."
        />
        <div className="mt-12">
          <SkillsAccordion />
        </div>
      </div>
    </section>
  );
}

export function ResumeSection() {
  return (
    <section id="resume" className="section-anchor px-4 py-20 sm:px-6 lg:px-8">
      <div className="machine-card mx-auto max-w-5xl rounded-lg p-6 sm:p-8">
        <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-zinc-400">Resume</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Want the full picture?</h2>
            <p className="mt-3 text-lg leading-8 text-slate-400">
              Download my resume to see the complete story.
            </p>
          </div>
          <a
            href={personal.resumeHref}
            download
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-gradient-to-r from-white to-zinc-400 px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <Download size={17} aria-hidden="true" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mechanical-shell section-anchor border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase text-zinc-400">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Let&apos;s build something great.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Have a project in mind or want to learn more about how I can help a
            business grow?
          </p>
          <div className="mt-8 grid gap-3">
            <a className="machine-card flex items-center gap-3 rounded-lg p-4 text-slate-300" href={`mailto:${personal.email}`}>
              <Mail size={18} className="relative text-zinc-200" aria-hidden="true" />
              {personal.email}
            </a>
            <a className="machine-card flex items-center gap-3 rounded-lg p-4 text-slate-300" href={personal.linkedInUrl} target="_blank" rel="noreferrer">
              <Link size={18} className="relative text-zinc-200" aria-hidden="true" />
              {personal.linkedInLabel}
            </a>
            <p className="machine-card flex items-center gap-3 rounded-lg p-4 text-slate-300">
              <MapPin size={18} className="relative text-zinc-200" aria-hidden="true" />
              {personal.location}
            </p>
          </div>
        </div>

        <form className="machine-card rounded-lg p-5 sm:p-6">
          <div className="relative grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-slate-300">
              Name
              <input
                className="rounded-lg border border-white/10 bg-black/25 px-3 py-3 font-normal text-white outline-none transition placeholder:text-slate-500 focus:border-white/50 focus:ring-4 focus:ring-white/10"
                name="name"
                placeholder="Your name"
                type="text"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-300">
              Email
              <input
                className="rounded-lg border border-white/10 bg-black/25 px-3 py-3 font-normal text-white outline-none transition placeholder:text-slate-500 focus:border-white/50 focus:ring-4 focus:ring-white/10"
                name="email"
                placeholder="you@example.com"
                type="email"
              />
            </label>
          </div>
          <label className="relative mt-4 grid gap-2 text-sm font-semibold text-slate-300">
            Message
            <textarea
              className="min-h-36 resize-y rounded-lg border border-white/10 bg-black/25 px-3 py-3 font-normal text-white outline-none transition placeholder:text-slate-500 focus:border-white/50 focus:ring-4 focus:ring-white/10"
              name="message"
              placeholder="Tell me what you are building or hiring for."
            />
          </label>
          <button
            type="button"
            className="relative mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/30 bg-white px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-zinc-200 sm:w-auto"
          >
            <Send size={16} aria-hidden="true" />
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
