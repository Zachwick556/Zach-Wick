import { createAgentUIStreamResponse } from "ai";
import { NextResponse } from "next/server";
import { isJobAgentAvailable, jobAgentDisabledMessage } from "@/lib/job-agent/access";
import { isRequestAuthenticated } from "@/lib/job-agent/auth";
import { jobApplicationAgent } from "@/lib/job-agent/ai-agent";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isJobAgentAvailable()) {
    return NextResponse.json({ ok: false, error: jobAgentDisabledMessage() }, { status: 403 });
  }
  if (!isRequestAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { messages } = (await request.json()) as { messages: unknown[] };

  return createAgentUIStreamResponse({
    agent: jobApplicationAgent,
    uiMessages: messages,
    timeout: { totalMs: 120000 },
  });
}
