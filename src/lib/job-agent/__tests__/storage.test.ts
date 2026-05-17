import assert from "node:assert/strict";
import test from "node:test";
import {
  getApplicationDraft,
  getDashboardData,
  saveApplicationDraft,
  saveJobListing,
  saveJobMatch,
  updateApplicationDraft,
  updateMatchStatus,
} from "../storage";
import type { ApplicationDraft, JobListing, JobMatch } from "../types";

const stamp = Date.now();
const listing: JobListing = {
  id: `test_listing_${stamp}`,
  source: "Storage Test",
  sourceType: "manual",
  externalId: `test_external_${stamp}`,
  company: "Storage Co",
  title: "Revenue Operations Manager",
  location: "Remote, United States",
  remoteStatus: "remote",
  salary: { min: 120000, max: 140000, currency: "USD", period: "year", raw: "$120k - $140k" },
  url: "https://example.com/job",
  applyUrl: "https://example.com/apply",
  description: "CRM, automation, analytics, and growth operations.",
  postedAt: null,
  discoveredAt: new Date().toISOString(),
};

const match: JobMatch = {
  id: `test_match_${stamp}`,
  listingId: listing.id,
  score: 88,
  tier: "excellent",
  reasons: ["Remote role aligns with preference."],
  concerns: [],
  evidence: ["Test evidence"],
  status: "drafted",
  nextAction: "Review draft and approve before applying.",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const draft: ApplicationDraft = {
  id: `test_draft_${stamp}`,
  matchId: match.id,
  coverLetter: "Initial cover letter",
  questions: [
    {
      id: "work-authorization",
      question: "Are you legally authorized to work in the United States?",
      answer: "Yes",
      status: "ready",
      confidence: 0.95,
      evidence: null,
    },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

test("stores listings, matches, draft edits, reusable answers, and decisions", async () => {
  await saveJobListing(listing);
  await saveJobMatch(match);
  await saveApplicationDraft(draft);

  const updatedDraft = await updateApplicationDraft({
    matchId: match.id,
    coverLetter: "Updated cover letter",
    questions: draft.questions,
  });
  assert.equal(updatedDraft.coverLetter, "Updated cover letter");

  const storedDraft = await getApplicationDraft(match.id);
  assert.equal(storedDraft?.questions[0]?.status, "ready");

  const approved = await updateMatchStatus(match.id, "approved");
  assert.equal(approved.status, "approved");

  const dashboard = await getDashboardData();
  assert.ok(dashboard.matches.some((item) => item.match.id === match.id));
  assert.equal(dashboard.profile.workAuthorization, "Yes");
});
