import { createJobAgentIcon } from "@/lib/job-agent/icon-image";

export const runtime = "edge";

export function GET() {
  return createJobAgentIcon(180);
}
