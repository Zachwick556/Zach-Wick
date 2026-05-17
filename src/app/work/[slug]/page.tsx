import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CaseStudyPage } from "@/components/work-case-study";
import {
  getStudioCaseStudy,
  personal,
  studioCaseStudies,
} from "@/data/portfolio";

export function generateStaticParams() {
  return studioCaseStudies.map((study) => ({
    slug: study.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudioCaseStudy(slug);

  if (!study) {
    return {
      title: "Case Study Not Found | Zach Wick",
    };
  }

  return {
    title: `${study.eyebrow} | Zach Wick`,
    description: study.summary,
    openGraph: {
      title: `${study.eyebrow} | Zach Wick`,
      description: study.summary,
      type: "article",
    },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const studyIndex = studioCaseStudies.findIndex((study) => study.id === slug);

  if (studyIndex === -1) {
    notFound();
  }

  const study = studioCaseStudies[studyIndex];

  return (
    <>
      <SiteHeader />
      <CaseStudyPage study={study} />
      <section className="border-t border-white/10 bg-slate-950/55 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-lg border border-white/10 bg-black/25 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-zinc-400">Contact</p>
            <p className="mt-2 text-lg font-semibold text-white">
              Want to talk through how this kind of system could fit your business?
            </p>
          </div>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            Contact me
          </a>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
