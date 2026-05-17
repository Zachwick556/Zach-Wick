import assert from "node:assert/strict";
import test from "node:test";
import { createApplicationDraft } from "../drafting";
import { getCandidateProfile } from "../profile";
import type { JobListing, JobMatch } from "../types";

const listing: JobListing = {
  id: "job_1",
  source: "Test",
  sourceType: "manual",
  externalId: "1",
  company: "Acme",
  title: "Marketing Operations Manager",
  location: "Remote, United States",
  remoteStatus: "remote",
  salary: { min: 120000, max: 145000, currency: "USD", period: "year", raw: "$120k - $145k" },
  url: "https://example.com/job",
  applyUrl: "https://example.com/apply",
  description: "Marketing operations, Salesforce, automation, and analytics.",
  postedAt: null,
  discoveredAt: new Date().toISOString(),
};

const match: JobMatch = {
  id: "match_job_1",
  listingId: "job_1",
  score: 86,
  tier: "excellent",
  reasons: ["Remote role aligns with preference.", "Experience match: salesforce, automation."],
  concerns: [],
  evidence: ["Marketing and Technology Director: Manage CRM, automation, analytics dashboards, AI integration."],
  status: "drafted",
  nextAction: "Review draft and approve before applying.",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

test("draft includes tailored cover letter and prepared answers", () => {
  const draft = createApplicationDraft(listing, match, getCandidateProfile());

  assert.match(draft.coverLetter, /Acme/);
  assert.match(draft.coverLetter, /Marketing Operations Manager/);
  assert.match(draft.coverLetter, /portfolio website/i);
  assert.ok(draft.questions.some((question) => question.status === "ready"));
});

test("draft includes a reusable portfolio note for optional notes fields", () => {
  const draft = createApplicationDraft(listing, match, getCandidateProfile());
  const additionalInfo = draft.questions.find((question) => question.id === "additional-information");

  assert.equal(additionalInfo?.status, "ready");
  assert.match(additionalInfo?.answer ?? "", /portfolio website/i);
});

test("unknown sensitive answers are marked Needs Zach", () => {
  const draft = createApplicationDraft(listing, match, getCandidateProfile());
  const workAuth = draft.questions.find((question) => question.id === "work-authorization");
  const sensitive = draft.questions.find((question) => question.id === "sensitive-voluntary");

  assert.equal(workAuth?.status, "needs-zach");
  assert.equal(sensitive?.status, "needs-zach");
  assert.match(workAuth?.answer ?? "", /Needs Zach/);
});
