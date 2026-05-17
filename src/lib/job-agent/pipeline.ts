import { randomUUID } from "node:crypto";
import { createApplicationDraft } from "./drafting";
import { scoreJob } from "./scoring";
import { defaultJobSources } from "./source-config";
import { fetchJobsFromSources } from "./sources";
import {
  saveApplicationDraft,
  getCandidateProfileWithSavedAnswers,
  saveJobListing,
  saveJobMatch,
  saveRunSummary,
} from "./storage";
import type { AgentRunSummary, JobSourceConfig } from "./types";

export async function runJobAgentScan(configs: JobSourceConfig[] = defaultJobSources) {
  const startedAt = new Date().toISOString();
  const profile = await getCandidateProfileWithSavedAnswers();
  const { listings, errors } = await fetchJobsFromSources(configs);
  const matches = [];
  let draftedCount = 0;

  for (const listing of listings) {
    await saveJobListing(listing);
    const match = scoreJob(listing, profile);
    if (!match) continue;

    const draft = createApplicationDraft(listing, match, profile);
    await saveJobMatch(match);
    await saveApplicationDraft(draft);
    matches.push(match);
    draftedCount += 1;
  }

  const summary: AgentRunSummary = {
    id: `run_${randomUUID()}`,
    startedAt,
    finishedAt: new Date().toISOString(),
    sourceCount: configs.filter((config) => config.enabled).length,
    listingCount: listings.length,
    matchCount: matches.length,
    draftedCount,
    errors,
  };

  await saveRunSummary(summary);
  return summary;
}
