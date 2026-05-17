"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { CheckCircle2, ExternalLink, Loader2, Play, Save, Send, XCircle } from "lucide-react";
import type { AnswerStatus, ApplicationDraft, MatchStatus } from "@/lib/job-agent/types";

type DecisionButtonProps = {
  matchId: string;
  status: Extract<MatchStatus, "approved" | "rejected" | "submitted">;
  children: React.ReactNode;
  variant: "primary" | "quiet" | "danger";
};

const variants = {
  primary:
    "border-white/30 bg-white text-black hover:bg-zinc-200",
  quiet:
    "border-white/15 bg-white/5 text-slate-100 hover:bg-white/10",
  danger:
    "border-red-300/30 bg-red-500/10 text-red-100 hover:bg-red-500/20",
};

export function RunScanButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function runScan() {
    setMessage(null);
    startTransition(async () => {
      const response = await fetch("/api/job-agent/run", { method: "POST" });
      const data = (await response.json()) as {
        ok: boolean;
        summary?: { listingCount: number; matchCount: number };
        error?: string;
      };

      if (!data.ok) {
        setMessage(data.error ?? "Scan failed.");
        return;
      }

      setMessage(
        `Scanned ${data.summary?.listingCount ?? 0} jobs and prepared ${
          data.summary?.matchCount ?? 0
        } matches.`,
      );
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={runScan}
        disabled={isPending}
        className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/30 bg-white px-4 text-sm font-semibold text-black shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isPending ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
        Run quality scan
      </button>
      {message ? <p className="text-sm text-slate-300">{message}</p> : null}
    </div>
  );
}

export function DecisionButton({ matchId, status, children, variant }: DecisionButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function decide() {
    startTransition(async () => {
      await fetch("/api/job-agent/decision", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ matchId, status }),
      });
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={decide}
      disabled={isPending}
      className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${variants[variant]}`}
    >
      {isPending ? <Loader2 size={15} className="animate-spin" /> : null}
      {children}
    </button>
  );
}

export function MatchActions({
  matchId,
  applyUrl,
  status,
  hasNeedsInfo = false,
}: {
  matchId: string;
  applyUrl: string;
  status: MatchStatus;
  hasNeedsInfo?: boolean;
}) {
  return (
    <div className="sticky bottom-3 z-20 flex flex-wrap gap-2 rounded-lg border border-white/10 bg-slate-950/90 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl sm:static sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
      {hasNeedsInfo ? (
        <button
          type="button"
          disabled
          title="Save the Needs Zach answers before approving."
          className="inline-flex h-9 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-amber-300/30 bg-amber-400/10 px-3 text-sm font-semibold text-amber-100 opacity-80"
        >
          <CheckCircle2 size={15} />
          Answer first
        </button>
      ) : (
        <DecisionButton matchId={matchId} status="approved" variant="primary">
          <CheckCircle2 size={15} />
          Approve
        </DecisionButton>
      )}
      <a
        href={applyUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
      >
        <ExternalLink size={15} />
        Apply link
      </a>
      <DecisionButton matchId={matchId} status="submitted" variant="quiet">
        <Send size={15} />
        Mark submitted
      </DecisionButton>
      {status !== "rejected" ? (
        <DecisionButton matchId={matchId} status="rejected" variant="danger">
          <XCircle size={15} />
          Reject
        </DecisionButton>
      ) : null}
    </div>
  );
}

export function ApplicationDraftEditor({
  matchId,
  draft,
}: {
  matchId: string;
  draft: ApplicationDraft | null;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [coverLetter, setCoverLetter] = useState(draft?.coverLetter ?? "");
  const [questions, setQuestions] = useState(draft?.questions ?? []);

  if (!draft) {
    return <p className="text-sm text-slate-400">No draft yet.</p>;
  }

  function updateQuestion(questionId: string, answer: string) {
    setQuestions((current) =>
      current.map((question) => (question.id === questionId ? { ...question, answer } : question)),
    );
  }

  function updateQuestionStatus(questionId: string, status: AnswerStatus) {
    setQuestions((current) =>
      current.map((question) => (question.id === questionId ? { ...question, status } : question)),
    );
  }

  function saveDraft() {
    setMessage(null);
    startTransition(async () => {
      const response = await fetch("/api/job-agent/draft", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ matchId, coverLetter, questions }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!data.ok) {
        setMessage(data.error ?? "Draft save failed.");
        return;
      }

      setMessage("Saved. Reusable answers will be used in future drafts.");
      router.refresh();
    });
  }

  return (
    <div className="grid gap-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-100">Cover Letter</h3>
          <button
            type="button"
            onClick={saveDraft}
            disabled={isPending}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white px-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            Save edits
          </button>
        </div>
        <textarea
          value={coverLetter}
          onChange={(event) => setCoverLetter(event.target.value)}
          className="mt-3 min-h-80 w-full resize-y rounded-lg border border-white/10 bg-black/25 p-4 font-sans text-sm leading-6 text-slate-100 outline-none transition focus:border-sky-300/60 focus:ring-2 focus:ring-sky-400/20"
        />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-100">Application Answers</h3>
        <p className="mt-1 text-sm text-slate-400">
          Save a recurring answer once and the agent will reuse it on future drafts.
        </p>
        <div className="mt-3 grid gap-4">
          {questions.map((question) => {
            const needsZach =
              question.status === "needs-zach" ||
              question.answer.trim().length === 0 ||
              question.answer.toLowerCase().startsWith("needs zach");
            const canApproveAnswer =
              question.answer.trim().length > 0 &&
              !question.answer.toLowerCase().startsWith("needs zach");

            return (
              <div key={question.id} className="border-l border-white/15 pl-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor={`${draft.id}-${question.id}`} className="text-sm font-medium text-slate-100">
                    {question.question}
                  </label>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                      needsZach
                        ? "border-amber-300/30 bg-amber-400/10 text-amber-100"
                        : "border-emerald-300/30 bg-emerald-400/10 text-emerald-100"
                    }`}
                  >
                    {needsZach ? "Needs Zach" : "Approved"}
                  </span>
                  </div>
                  <div className="flex rounded-lg border border-white/10 bg-black/20 p-1">
                    <button
                      type="button"
                      onClick={() => updateQuestionStatus(question.id, "needs-zach")}
                      className={`h-7 rounded-md px-2 text-xs font-semibold transition ${
                        needsZach ? "bg-amber-400/15 text-amber-100" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Needs Zach
                    </button>
                    <button
                      type="button"
                      onClick={() => updateQuestionStatus(question.id, "ready")}
                      disabled={!canApproveAnswer}
                      title={canApproveAnswer ? "Mark this answer approved." : "Replace the Needs Zach text first."}
                      className={`h-7 rounded-md px-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        !needsZach ? "bg-emerald-400/15 text-emerald-100" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Approve
                    </button>
                  </div>
                </div>
                <textarea
                  id={`${draft.id}-${question.id}`}
                  value={question.answer}
                  onChange={(event) => updateQuestion(question.id, event.target.value)}
                  className="mt-2 min-h-24 w-full resize-y rounded-lg border border-white/10 bg-black/25 p-3 text-sm leading-6 text-slate-100 outline-none transition focus:border-sky-300/60 focus:ring-2 focus:ring-sky-400/20"
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={saveDraft}
          disabled={isPending}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white px-4 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          Save draft and answers
        </button>
        {message ? <p className="text-sm text-slate-300">{message}</p> : null}
      </div>
    </div>
  );
}
