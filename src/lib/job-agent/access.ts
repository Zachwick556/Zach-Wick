export function isJobAgentAvailable() {
  return process.env.NODE_ENV !== "production" || process.env.JOB_AGENT_ENABLED === "true";
}

export function jobAgentDisabledMessage() {
  return "Job agent is disabled in production. Set JOB_AGENT_ENABLED=true only for a private deployment.";
}
