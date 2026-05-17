/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { personal } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume | Zach Wick",
  description:
    "Resume for Zach Wick, focused on revenue operations, growth systems, CRM, automation, analytics, and AI-enabled business operations.",
};

const resumePages = [
  {
    src: "/resume-preview/page-1.png",
    alt: "Page 1 of Zach Wick's resume",
  },
  {
    src: "/resume-preview/page-2.png",
    alt: "Page 2 of Zach Wick's resume",
  },
];

export default function ResumePage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-zinc-100 px-4 py-8 text-zinc-950 sm:px-6 lg:px-8">
        <section className="mx-auto grid w-full max-w-6xl gap-8">
          <div className="flex flex-col gap-5 border-b border-zinc-300 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
                Resume
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                {personal.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
                Revenue Operations & Growth Systems Leader
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800"
              >
                <Download size={16} aria-hidden="true" />
                Download PDF
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-zinc-50"
              >
                <ExternalLink size={16} aria-hidden="true" />
                Open PDF
              </a>
            </div>
          </div>

          <div className="grid gap-8">
            {resumePages.map((page, index) => (
              <figure key={page.src} className="grid gap-3">
                <div className="overflow-hidden rounded-lg border border-zinc-300 bg-white shadow-2xl shadow-zinc-400/30">
                  <img
                  src={page.src}
                  alt={page.alt}
                  width={1224}
                  height={1584}
                    className="block w-full"
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                />
                </div>
                <figcaption className="text-center text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                  Page {index + 1}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
