import { ToolLoopAgent, stepCountIs, tool } from "ai";
import { z } from "zod";
import { runJobAgentScan } from "./pipeline";
import { getApplicationDraft, getDashboardData, updateMatchStatus } from "./storage";

export const jobApplicationAgent = new ToolLoopAgent({
  model: "openai/gpt-5.4" as never,
  instructions: [
    "You are Zach Wick's quality-first job application agent.",
    "Prioritize Growth/RevOps, marketing operations, CRM, automation, AI systems, analytics, and operations-heavy growth roles.",
    "Do not scrape LinkedIn or Indeed, do not mass apply, and do not submit anything without Zach's approval.",
    "If profile facts are missing, mark them Needs Zach instead of guessing.",
  ].join("\n"),
  stopWhen: stepCountIs(6),
  tools: {
    findQualityJobs: tool({
      description: "Fetch quality job listings, score them, draft application materials, and store matches.",
      inputSchema: z.object({}),
      execute: async () => runJobAgentScan(),
    }),
    reviewMatches: tool({
      description: "Read the current stored job matches and application status.",
      inputSchema: z.object({}),
      execute: async () => getDashboardData(),
    }),
    getApplicationDraft: tool({
      description: "Read a prepared cover letter and answer draft for a specific job match.",
      inputSchema: z.object({
        matchId: z.string(),
      }),
      execute: async ({ matchId }) => getApplicationDraft(matchId),
    }),
    prepareApprovedApplication: tool({
      description:
        "Mark an application as approved/prepared after Zach approves it. This does not submit to the employer.",
      inputSchema: z.object({
        matchId: z.string(),
      }),
      needsApproval: true,
      execute: async ({ matchId }) => updateMatchStatus(matchId, "approved"),
    }),
  },
});
