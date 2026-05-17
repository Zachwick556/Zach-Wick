import type { CandidateProfile, JobListing, JobMatch, RemoteStatus } from "./types";
import { isBelowSalaryFloor } from "./salary";

const titleBoosts = [
  "revenue operations",
  "revops",
  "growth operations",
  "marketing operations",
  "marketing technology",
  "crm",
  "salesforce",
  "automation",
  "ai operations",
  "demand generation",
  "business operations",
  "go-to-market",
  "gtm",
];

const negativeSignals = [
  "commission only",
  "unpaid",
  "internship",
  "door to door",
  "1099",
  "temporary",
  "contract only",
  "entry level",
];

const preferredLocations = [
  "remote",
  "united states",
  "usa",
  "u.s.",
  "newport beach",
  "orange county",
  "lake havasu",
  "boise",
  "idaho",
  "arizona",
  "california",
];

export function detectRemoteStatus(text: string): RemoteStatus {
  const lower = text.toLowerCase();
  if (lower.includes("remote")) return "remote";
  if (lower.includes("hybrid")) return "hybrid";
  if (lower.includes("on-site") || lower.includes("onsite")) return "onsite";
  return "unknown";
}

export function isLocationAcceptable(listing: JobListing) {
  const haystack = `${listing.location} ${listing.description}`.toLowerCase();
  return preferredLocations.some((location) => haystack.includes(location));
}

function countMatches(haystack: string, needles: string[]) {
  return needles.filter((needle) => haystack.includes(needle.toLowerCase()));
}

function selectEvidence(profile: CandidateProfile, matchedKeywords: string[]) {
  const evidence = profile.proofPoints.filter((point) => {
    const lower = point.toLowerCase();
    return matchedKeywords.some((keyword) => lower.includes(keyword));
  });

  return evidence.slice(0, 4);
}

export function scoreJob(listing: JobListing, profile: CandidateProfile): JobMatch | null {
  const haystack = `${listing.title} ${listing.company} ${listing.location} ${listing.description}`.toLowerCase();
  const titleHaystack = listing.title.toLowerCase();

  if (isBelowSalaryFloor(listing.salary, profile.salaryFloor)) return null;
  if (!isLocationAcceptable(listing)) return null;
  if (negativeSignals.some((signal) => haystack.includes(signal))) return null;

  const titleMatches = countMatches(titleHaystack, titleBoosts);
  const keywordMatches = countMatches(haystack, profile.targetKeywords);
  const concerns: string[] = [];
  const reasons: string[] = [];

  let score = 35;
  score += Math.min(titleMatches.length * 9, 27);
  score += Math.min(keywordMatches.length * 4, 32);

  if (listing.remoteStatus === "remote") {
    score += 12;
    reasons.push("Remote role aligns with preference.");
  } else if (listing.remoteStatus === "hybrid") {
    score += 5;
    concerns.push("Hybrid role needs commute/location review.");
  } else if (listing.remoteStatus === "unknown") {
    concerns.push("Remote status is not explicit.");
  }

  if (listing.salary.min !== null && listing.salary.min >= profile.salaryFloor) {
    score += 8;
    reasons.push("Listed salary floor meets the $110k target.");
  } else if (listing.salary.max !== null && listing.salary.max >= profile.salaryFloor) {
    score += 4;
    concerns.push("Salary range reaches target but may start below $110k.");
  } else {
    concerns.push("Salary is not listed; verify before investing time.");
    score -= 5;
  }

  if (listing.sourceType === "greenhouse" || listing.sourceType === "lever" || listing.sourceType === "ashby") {
    score += 4;
    reasons.push("Official/public ATS source is lower-friction and cleaner to review.");
  }

  if (titleMatches.length > 0) {
    reasons.push(`Title match: ${titleMatches.slice(0, 3).join(", ")}.`);
  }

  if (keywordMatches.length > 0) {
    reasons.push(`Experience match: ${keywordMatches.slice(0, 5).join(", ")}.`);
  }

  const cappedScore = Math.max(0, Math.min(100, score));
  if (cappedScore < 68) return null;

  return {
    id: `match_${listing.id}`,
    listingId: listing.id,
    score: cappedScore,
    tier: cappedScore >= 82 ? "excellent" : cappedScore >= 68 ? "strong" : "possible",
    reasons: reasons.slice(0, 5),
    concerns: concerns.slice(0, 4),
    evidence: selectEvidence(profile, [...titleMatches, ...keywordMatches]),
    status: "drafted",
    nextAction:
      concerns.length > 0
        ? "Review concerns, edit draft, then approve if still worth applying."
        : "Review draft and approve before applying.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
