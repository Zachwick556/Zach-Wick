import { NextResponse } from "next/server";
import { isJobAgentAvailable, jobAgentDisabledMessage } from "@/lib/job-agent/access";
import { isRequestAuthenticated } from "@/lib/job-agent/auth";
import { updateApplicationDraft } from "@/lib/job-agent/storage";
import type { ApplicationQuestion } from "@/lib/job-agent/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isJobAgentAvailable()) {
    return NextResponse.json({ ok: false, error: jobAgentDisabledMessage() }, { status: 403 });
  }
  if (!isRequestAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      matchId?: string;
      coverLetter?: string;
      questions?: ApplicationQuestion[];
    };

    if (!body.matchId || typeof body.coverLetter !== "string" || !Array.isArray(body.questions)) {
      return NextResponse.json({ ok: false, error: "Invalid draft update request" }, { status: 400 });
    }

    const draft = await updateApplicationDraft({
      matchId: body.matchId,
      coverLetter: body.coverLetter,
      questions: body.questions,
    });

    return NextResponse.json({ ok: true, draft });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : "Unexpected draft update failure";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
