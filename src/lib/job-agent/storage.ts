import { createHash, randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { getCandidateProfile } from "./profile";
import type {
  ApplicationDraft,
  CandidateProfile,
  DashboardData,
  JobListing,
  JobMatch,
  MatchStatus,
  AgentRunSummary,
} from "./types";

type DatabaseStatement = {
  all: (...params: unknown[]) => unknown[];
  get: (...params: unknown[]) => unknown;
  run: (...params: unknown[]) => unknown;
};

type DatabaseLike = {
  exec: (sql: string) => void;
  prepare: (sql: string) => DatabaseStatement;
};

type SqliteModule = {
  DatabaseSync: new (filename: string) => DatabaseLike;
};

let database: DatabaseLike | null = null;

function getDb() {
  if (database) return database;

  const dataDir = process.env.VERCEL ? os.tmpdir() : path.join(process.cwd(), ".data");
  mkdirSync(dataDir, { recursive: true });

  const getBuiltinModule = process.getBuiltinModule as
    | undefined
    | ((id: string) => unknown);
  const sqlite = getBuiltinModule?.("node:sqlite") as SqliteModule | undefined;

  if (!sqlite) {
    throw new Error("Node SQLite is unavailable. Use Node 24+ or swap storage to Neon Postgres.");
  }

  const { DatabaseSync } = sqlite;
  database = new DatabaseSync(path.join(dataDir, "job-agent.sqlite"));
  database.exec(`
    CREATE TABLE IF NOT EXISTS job_listings (
      id TEXT PRIMARY KEY,
      data TEXT NOT NULL,
      discovered_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS job_matches (
      id TEXT PRIMARY KEY,
      listing_id TEXT NOT NULL,
      score INTEGER NOT NULL,
      status TEXT NOT NULL,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS application_drafts (
      id TEXT PRIMARY KEY,
      match_id TEXT NOT NULL UNIQUE,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS application_decisions (
      id TEXT PRIMARY KEY,
      match_id TEXT NOT NULL,
      decision TEXT NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS submission_logs (
      id TEXT PRIMARY KEY,
      match_id TEXT NOT NULL,
      method TEXT NOT NULL,
      status TEXT NOT NULL,
      details TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS run_logs (
      id TEXT PRIMARY KEY,
      data TEXT NOT NULL,
      finished_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS saved_answers (
      id TEXT PRIMARY KEY,
      answer TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  return database;
}

function rowData<T>(row: unknown): T | null {
  if (!row || typeof row !== "object" || !("data" in row)) return null;
  return JSON.parse(String(row.data)) as T;
}

function contentHash(value: unknown) {
  return createHash("sha1").update(JSON.stringify(value)).digest("hex").slice(0, 12);
}

function isReusableAnswer(question: ApplicationDraft["questions"][number]) {
  return (
    question.status === "ready" &&
    question.answer.trim().length > 0 &&
    !question.answer.toLowerCase().startsWith("needs zach") &&
    question.id !== "sensitive-voluntary"
  );
}

function saveReusableAnswer(question: ApplicationDraft["questions"][number]) {
  if (!isReusableAnswer(question)) return;

  getDb()
    .prepare(`INSERT INTO saved_answers (id, answer, updated_at)
       VALUES (?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         answer = excluded.answer,
         updated_at = excluded.updated_at`)
    .run(question.id, question.answer.trim(), new Date().toISOString());
}

export function getSavedAnswers() {
  const rows = getDb().prepare("SELECT id, answer FROM saved_answers").all();

  return Object.fromEntries(
    rows
      .filter((row): row is { id: string; answer: string } => Boolean(row && typeof row === "object"))
      .map((row) => [row.id, row.answer]),
  );
}

export function getCandidateProfileWithSavedAnswers(): CandidateProfile {
  const profile = getCandidateProfile();
  const saved = getSavedAnswers();

  return {
    ...profile,
    workAuthorization: saved["work-authorization"] ?? profile.workAuthorization,
    sponsorship: saved.sponsorship ?? profile.sponsorship,
    answerSnippets: {
      ...profile.answerSnippets,
      relevantExperience: saved["relevant-experience"] ?? profile.answerSnippets.relevantExperience,
      whyGrowthRevOps: saved["why-this-role"] ?? profile.answerSnippets.whyGrowthRevOps,
      salaryExpectation: saved["salary-expectation"] ?? profile.answerSnippets.salaryExpectation,
      remotePreference: saved["location-preference"] ?? profile.answerSnippets.remotePreference,
      portfolioNote: saved["additional-information"] ?? profile.answerSnippets.portfolioNote,
    },
  };
}

export function saveJobListing(listing: JobListing) {
  getDb()
    .prepare(`
    INSERT INTO job_listings (id, data, discovered_at)
    VALUES (?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      data = excluded.data,
      discovered_at = excluded.discovered_at
  `)
    .run(listing.id, JSON.stringify(listing), listing.discoveredAt);
}

export function saveJobMatch(match: JobMatch) {
  const existing = getJobMatch(match.id);
  const merged = existing
    ? {
        ...match,
        status: existing.status,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString(),
      }
    : match;

  getDb()
    .prepare(`
    INSERT INTO job_matches (id, listing_id, score, status, data, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      listing_id = excluded.listing_id,
      score = excluded.score,
      status = excluded.status,
      data = excluded.data,
      updated_at = excluded.updated_at
  `)
    .run(merged.id, merged.listingId, merged.score, merged.status, JSON.stringify(merged), merged.updatedAt);
}

export function saveApplicationDraft(draft: ApplicationDraft) {
  getDb()
    .prepare(`
    INSERT INTO application_drafts (id, match_id, data, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(match_id) DO UPDATE SET
      data = excluded.data,
      updated_at = excluded.updated_at
  `)
    .run(draft.id, draft.matchId, JSON.stringify(draft), draft.updatedAt);
}

export function updateApplicationDraft(input: {
  matchId: string;
  coverLetter: string;
  questions: ApplicationDraft["questions"];
}) {
  const draft = getApplicationDraft(input.matchId);
  if (!draft) throw new Error("Draft not found");

  const updated: ApplicationDraft = {
    ...draft,
    coverLetter: input.coverLetter.trim(),
    questions: input.questions.map((question) => {
      const answer = question.answer.trim();
      const hasUsableAnswer = answer.length > 0 && !answer.toLowerCase().startsWith("needs zach");
      const requestedReady = question.status === "ready";

      return {
        ...question,
        answer,
        status: requestedReady && hasUsableAnswer ? "ready" : "needs-zach",
        confidence: requestedReady && hasUsableAnswer ? 0.95 : 0,
      };
    }),
    updatedAt: new Date().toISOString(),
  };

  saveApplicationDraft(updated);
  updated.questions.forEach(saveReusableAnswer);
  return updated;
}

export function saveRunSummary(summary: AgentRunSummary) {
  getDb()
    .prepare(`
    INSERT INTO run_logs (id, data, finished_at)
    VALUES (?, ?, ?)
  `)
    .run(summary.id, JSON.stringify(summary), summary.finishedAt);
}

export function getJobListing(id: string) {
  const row = getDb().prepare("SELECT data FROM job_listings WHERE id = ?").get(id);
  return rowData<JobListing>(row);
}

export function getJobMatch(id: string) {
  const row = getDb().prepare("SELECT data FROM job_matches WHERE id = ?").get(id);
  return rowData<JobMatch>(row);
}

export function getApplicationDraft(matchId: string) {
  const row = getDb().prepare("SELECT data FROM application_drafts WHERE match_id = ?").get(matchId);
  return rowData<ApplicationDraft>(row);
}

export function getLatestRunSummary() {
  const row = getDb().prepare("SELECT data FROM run_logs ORDER BY finished_at DESC LIMIT 1").get();
  return rowData<AgentRunSummary>(row);
}

export function updateMatchStatus(matchId: string, status: MatchStatus) {
  const match = getJobMatch(matchId);
  if (!match) throw new Error("Match not found");

  const updated: JobMatch = {
    ...match,
    status,
    updatedAt: new Date().toISOString(),
    nextAction:
      status === "approved"
        ? "Open the apply link, review prepared answers, and submit manually."
        : status === "submitted"
          ? "Application marked as submitted."
          : status === "rejected"
            ? "Rejected by Zach."
            : match.nextAction,
  };

  getDb()
    .prepare("UPDATE job_matches SET status = ?, data = ?, updated_at = ? WHERE id = ?")
    .run(updated.status, JSON.stringify(updated), updated.updatedAt, updated.id);

  const decision = {
    id: `decision_${contentHash({ matchId, status, at: updated.updatedAt })}`,
    matchId,
    decision: status,
    notes: null,
    createdAt: updated.updatedAt,
  };

  getDb()
    .prepare("INSERT INTO application_decisions (id, match_id, decision, notes, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(decision.id, decision.matchId, decision.decision, decision.notes, decision.createdAt);

  if (status === "approved") {
    const log = {
      id: `submission_${randomUUID()}`,
      matchId,
      method: "prepared",
      status: "prepared",
      details:
        "Prepared after Zach approval. Manual final submission is required for v1 to avoid spammy or platform-risky automation.",
      createdAt: updated.updatedAt,
    };

    getDb()
      .prepare("INSERT INTO submission_logs (id, match_id, method, status, details, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .run(log.id, log.matchId, log.method, log.status, log.details, log.createdAt);
  }

  return updated;
}

export function getDashboardData(): DashboardData {
  const profile = getCandidateProfileWithSavedAnswers();
  const matchRows = getDb().prepare("SELECT data FROM job_matches ORDER BY score DESC, updated_at DESC LIMIT 40").all();
  const matches = matchRows
    .map((row) => rowData<JobMatch>(row))
    .filter((match): match is JobMatch => Boolean(match))
    .filter((match) => match.score >= 68)
    .map((match) => {
      const listing = getJobListing(match.listingId);
      if (!listing) return null;
      return {
        listing,
        match,
        draft: getApplicationDraft(match.id),
      };
    })
    .filter((match): match is DashboardData["matches"][number] => Boolean(match));

  return {
    profile,
    matches,
    latestRun: getLatestRunSummary(),
    stats: {
      totalMatches: matches.length,
      drafted: matches.filter(({ match }) => match.status === "drafted").length,
      approved: matches.filter(({ match }) => match.status === "approved").length,
      submitted: matches.filter(({ match }) => match.status === "submitted").length,
      needsInfo: matches.filter(({ draft }) => draft?.questions.some((question) => question.status === "needs-zach")).length,
    },
  };
}
