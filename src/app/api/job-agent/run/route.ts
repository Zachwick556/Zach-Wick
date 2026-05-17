import { NextResponse } from "next/server";
import { isJobAgentAvailable, jobAgentDisabledMessage } from "@/lib/job-agent/access";
import { isRequestAuthenticated } from "@/lib/job-agent/auth";
import { runJobAgentScan } from "@/lib/job-agent/pipeline";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isJobAgentAvailable()) {
    return NextResponse.json({ ok: false, error: jobAgentDisabledMessage() }, { status: 403 });
  }
  if (!isRequestAuthenticated(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const summary = await runJobAgentScan();
    return NextResponse.json({ ok: true, summary });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : "Unexpected job-agent run failure";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
