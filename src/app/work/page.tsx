import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CaseStudyCard } from "@/components/work-case-study";
import { studioCaseStudies } from "@/data/portfolio";

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <h1 className="text-3xl font-semibold text-white sm:text-4xl">
                Recent Case Studies
              </h1>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {studioCaseStudies.map((study) => (
                <CaseStudyCard key={study.id} study={study} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
