import { BriefcaseBusiness } from "lucide-react";
import { redirect } from "next/navigation";
import { JobAgentLoginForm } from "@/components/job-agent-login-form";
import { isCurrentUserAuthenticated } from "@/lib/job-agent/auth";
import { isJobAgentAvailable, jobAgentDisabledMessage } from "@/lib/job-agent/access";

export const dynamic = "force-dynamic";

export default async function JobAgentLoginPage() {
  if (!isJobAgentAvailable()) {
    return (
      <main className="job-agent-shell grid min-h-screen place-items-center px-4 py-8">
        <section className="w-full max-w-md rounded-lg border border-white/10 bg-white/[0.04] p-8 text-center">
          <BriefcaseBusiness className="mx-auto text-slate-400" size={34} />
          <h1 className="mt-4 text-2xl font-semibold text-white">Job Agent Locked</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">{jobAgentDisabledMessage()}</p>
        </section>
      </main>
    );
  }

  if (await isCurrentUserAuthenticated()) {
    redirect("/job-agent");
  }

  return (
    <main className="job-agent-shell grid min-h-screen place-items-center px-4 py-8">
      <section className="w-full max-w-md rounded-lg border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/30">
        <BriefcaseBusiness className="text-slate-400" size={34} />
        <h1 className="mt-4 text-2xl font-semibold text-white">Job Agent</h1>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Sign in to review private job matches, drafts, and application actions.
        </p>
        <JobAgentLoginForm />
      </section>
    </main>
  );
}
