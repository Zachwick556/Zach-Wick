import { AlertTriangle, BriefcaseBusiness, CheckCircle2, CircleDollarSign, Clock3, MapPin } from "lucide-react";
import { redirect } from "next/navigation";
import { ApplicationDraftEditor, MatchActions, RunScanButton } from "@/components/job-agent-controls";
import { isJobAgentAvailable, jobAgentDisabledMessage } from "@/lib/job-agent/access";
import { isCurrentUserAuthenticated } from "@/lib/job-agent/auth";
import { formatSalary } from "@/lib/job-agent/salary";
import { getDashboardData } from "@/lib/job-agent/storage";
import type { JobMatch } from "@/lib/job-agent/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function statusClass(status: JobMatch["status"]) {
  if (status === "approved") return "border-emerald-300/30 bg-emerald-400/10 text-emerald-100";
  if (status === "submitted") return "border-sky-300/30 bg-sky-400/10 text-sky-100";
  if (status === "rejected") return "border-red-300/30 bg-red-500/10 text-red-100";
  if (status === "needs-info") return "border-amber-300/30 bg-amber-400/10 text-amber-100";
  return "border-white/15 bg-white/5 text-slate-100";
}

function scoreClass(score: number) {
  if (score >= 82) return "text-emerald-200";
  if (score >= 68) return "text-sky-200";
  return "text-amber-200";
}

export default async function JobAgentPage() {
  if (!isJobAgentAvailable()) {
    return (
      <main className="grid min-h-screen place-items-center px-4 py-8">
        <section className="w-full max-w-xl rounded-lg border border-white/10 bg-white/[0.04] p-8 text-center">
          <BriefcaseBusiness className="mx-auto text-slate-400" size={34} />
          <h1 className="mt-4 text-2xl font-semibold text-white">Job Agent Locked</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">{jobAgentDisabledMessage()}</p>
        </section>
      </main>
    );
  }

  if (!(await isCurrentUserAuthenticated())) {
    redirect("/job-agent/login");
  }

  const data = await getDashboardData();

  return (
    <main className="job-agent-shell min-h-screen px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8">
        <section className="grid gap-5 border-b border-white/10 pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
              Private Job Agent
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Quality-first Growth/RevOps applications
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              {data.profile.name} · remote preferred · $110k+ · Newport Beach · Lake Havasu · Boise
            </p>
          </div>
          <RunScanButton />
        </section>

        <section className="install-hint rounded-lg border border-sky-300/20 bg-sky-400/10 p-4 text-sm leading-6 text-sky-100">
          On iPhone, open this page in Safari, tap Share, then choose Add to Home Screen.
        </section>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Matches", data.stats.totalMatches],
            ["Drafted", data.stats.drafted],
            ["Needs Zach", data.stats.needsInfo],
            ["Approved", data.stats.approved],
            ["Submitted", data.stats.submitted],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </section>

        {data.latestRun ? (
          <section className="flex flex-wrap items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
            <Clock3 size={16} className="text-slate-400" />
            <span>Last run: {new Date(data.latestRun.finishedAt).toLocaleString()}</span>
            <span className="text-slate-600">/</span>
            <span>{data.latestRun.listingCount} listings</span>
            <span className="text-slate-600">/</span>
            <span>{data.latestRun.matchCount} matches</span>
            {data.latestRun.errors.length > 0 ? (
              <>
                <span className="text-slate-600">/</span>
                <span className="text-amber-200">{data.latestRun.errors.length} source notes</span>
              </>
            ) : null}
          </section>
        ) : null}

        <section className="grid gap-5">
          {data.matches.length === 0 ? (
            <div className="rounded-lg border border-dashed border-white/20 bg-white/[0.03] p-8 text-center">
              <BriefcaseBusiness className="mx-auto text-slate-400" size={34} />
              <h2 className="mt-4 text-xl font-semibold text-white">No matches yet</h2>
              <p className="mt-2 text-sm text-slate-400">Run the first scan to populate the review queue.</p>
            </div>
          ) : null}

          {data.matches.map(({ listing, match, draft }) => (
            <article key={match.id} className="rounded-lg border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/25 sm:p-5">
              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClass(match.status)}`}>
                      {match.status}
                    </span>
                    <span className="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-xs font-semibold text-slate-300">
                      {listing.sourceType}
                    </span>
                    <span className={`text-sm font-semibold ${scoreClass(match.score)}`}>
                      {match.score}/100 · {match.tier}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">{listing.title}</h2>
                  <p className="mt-1 text-base text-slate-300">{listing.company}</p>

                  <div className="mt-4 grid gap-2 text-sm text-slate-300 sm:flex sm:flex-wrap sm:gap-3">
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={15} className="text-slate-500" />
                      {listing.location}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CircleDollarSign size={15} className="text-slate-500" />
                      {formatSalary(listing.salary)}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-slate-500" />
                      {listing.remoteStatus}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 text-sm leading-6 text-slate-300">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-100">Why It Matches</h3>
                      <ul className="mt-2 grid gap-1">
                        {match.reasons.map((reason) => (
                          <li key={reason}>{reason}</li>
                        ))}
                      </ul>
                    </div>

                    {match.concerns.length > 0 ? (
                      <div>
                        <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-amber-100">
                          <AlertTriangle size={15} />
                          Review
                        </h3>
                        <ul className="mt-2 grid gap-1 text-amber-100/90">
                          {match.concerns.map((concern) => (
                            <li key={concern}>{concern}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div>
                      <h3 className="text-sm font-semibold text-slate-100">Evidence</h3>
                      <ul className="mt-2 grid gap-2">
                        {match.evidence.map((item) => (
                          <li key={item} className="border-l border-white/15 pl-3">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <aside className="grid content-start gap-4">
                  <div className="rounded-lg border border-white/10 bg-black/20 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Next Action</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{match.nextAction}</p>
                  </div>
                  <MatchActions
                    matchId={match.id}
                    applyUrl={listing.applyUrl}
                    status={match.status}
                    hasNeedsInfo={draft?.questions.some((question) => question.status === "needs-zach") ?? false}
                  />
                </aside>
              </div>

              <details className="mt-6 border-t border-white/10 pt-5">
                <summary className="cursor-pointer rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10">
                  Edit cover letter and answers
                </summary>
                <div className="mt-5">
                  <ApplicationDraftEditor matchId={match.id} draft={draft} />
                </div>
              </details>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
