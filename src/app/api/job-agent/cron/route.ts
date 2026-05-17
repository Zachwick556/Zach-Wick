import { NextResponse } from "next/server";
import { isJobAgentAvailable, jobAgentDisabledMessage } from "@/lib/job-agent/access";
import { runJobAgentScan } from "@/lib/job-agent/pipeline";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isJobAgentAvailable()) {
    return NextResponse.json({ ok: false, error: jobAgentDisabledMessage() }, { status: 403 });
  }

  const expected = process.env.CRON_SECRET;
  const authorization = request.headers.get("authorization");
  if (!expected || authorization !== `Bearer ${expected}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const summary = await runJobAgentScan();
    return NextResponse.json({ ok: true, summary });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : "Unexpected cron scan failure";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
