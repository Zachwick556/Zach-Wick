import { NextResponse } from "next/server";
import { isJobAgentAvailable, jobAgentDisabledMessage } from "@/lib/job-agent/access";
import { isRequestAuthenticated } from "@/lib/job-agent/auth";
import { updateMatchStatus } from "@/lib/job-agent/storage";
import type { MatchStatus } from "@/lib/job-agent/types";

export const runtime = "nodejs";

const allowed: MatchStatus[] = ["approved", "rejected", "submitted", "needs-info"];

export async function POST(request: Request) {
  if (!isJobAgentAvailable()) {
    return NextResponse.json({ ok: false, error: jobAgentDisabledMessage() }, { status: 403 });
  }
  if (!isRequestAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { matchId?: string; status?: MatchStatus };
    if (!body.matchId || !body.status || !allowed.includes(body.status)) {
      return NextResponse.json({ ok: false, error: "Invalid decision request" }, { status: 400 });
    }

    const match = await updateMatchStatus(body.matchId, body.status);
    return NextResponse.json({ ok: true, match });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : "Unexpected decision failure";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
