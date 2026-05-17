import assert from "node:assert/strict";
import test from "node:test";
import { getCandidateProfile } from "../profile";
import { scoreJob } from "../scoring";
import type { JobListing } from "../types";

const baseListing: JobListing = {
  id: "job_1",
  source: "Test",
  sourceType: "manual",
  externalId: "1",
  company: "Acme",
  title: "Revenue Operations Manager",
  location: "Remote, United States",
  remoteStatus: "remote",
  salary: {
    min: 125000,
    max: 150000,
    currency: "USD",
    period: "year",
    raw: "$125k - $150k",
  },
  url: "https://example.com/job",
  applyUrl: "https://example.com/apply",
  description:
    "Own Salesforce, marketing operations, automation, analytics, lead generation, CRM hygiene, and GTM reporting.",
  postedAt: null,
  discoveredAt: new Date().toISOString(),
};

test("scores high-fit remote Growth/RevOps roles", () => {
  const match = scoreJob(baseListing, getCandidateProfile());

  assert.ok(match);
  assert.ok(match.score >= 80);
  assert.equal(match.status, "drafted");
  assert.ok(match.reasons.some((reason) => reason.toLowerCase().includes("remote")));
});

test("rejects explicit salary below target", () => {
  const match = scoreJob(
    {
      ...baseListing,
      salary: { ...baseListing.salary, min: 80000, max: 95000, raw: "$80k - $95k" },
    },
    getCandidateProfile(),
  );

  assert.equal(match, null);
});

test("keeps strong unknown-salary roles but flags concern", () => {
  const match = scoreJob(
    {
      ...baseListing,
      salary: { min: null, max: null, currency: "unknown", period: "unknown", raw: null },
    },
    getCandidateProfile(),
  );

  assert.ok(match);
  assert.ok(match.concerns.some((concern) => concern.toLowerCase().includes("salary")));
});
