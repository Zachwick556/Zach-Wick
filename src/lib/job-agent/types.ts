export type SourceType =
  | "greenhouse"
  | "lever"
  | "ashby"
  | "workable"
  | "remotive"
  | "manual";

export type RemoteStatus = "remote" | "hybrid" | "onsite" | "unknown";

export type MatchStatus =
  | "new"
  | "drafted"
  | "approved"
  | "rejected"
  | "submitted"
  | "needs-info";

export type AnswerStatus = "ready" | "needs-zach" | "not-applicable";

export type CandidateProfile = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  linkedInUrl: string;
  portfolioUrl: string;
  resumePath: string;
  targetTitles: string[];
  targetKeywords: string[];
  salaryFloor: number;
  preferredLocations: string[];
  remotePreference: "preferred";
  workAuthorization: string | null;
  sponsorship: string | null;
  relocation: string;
  answerSnippets: Record<string, string>;
  proofPoints: string[];
};

export type Salary = {
  min: number | null;
  max: number | null;
  currency: "USD" | "unknown";
  period: "year" | "hour" | "unknown";
  raw: string | null;
};

export type JobListing = {
  id: string;
  source: string;
  sourceType: SourceType;
  externalId: string;
  company: string;
  title: string;
  location: string;
  remoteStatus: RemoteStatus;
  salary: Salary;
  url: string;
  applyUrl: string;
  description: string;
  postedAt: string | null;
  discoveredAt: string;
};

export type JobMatch = {
  id: string;
  listingId: string;
  score: number;
  tier: "excellent" | "strong" | "possible";
  reasons: string[];
  concerns: string[];
  evidence: string[];
  status: MatchStatus;
  nextAction: string;
  createdAt: string;
  updatedAt: string;
};

export type ApplicationQuestion = {
  id: string;
  question: string;
  answer: string;
  status: AnswerStatus;
  confidence: number;
  evidence: string | null;
};

export type ApplicationDraft = {
  id: string;
  matchId: string;
  coverLetter: string;
  questions: ApplicationQuestion[];
  createdAt: string;
  updatedAt: string;
};

export type ApplicationDecision = {
  id: string;
  matchId: string;
  decision: MatchStatus;
  notes: string | null;
  createdAt: string;
};

export type SubmissionLog = {
  id: string;
  matchId: string;
  method: "manual" | "official-api" | "prepared";
  status: "prepared" | "submitted" | "blocked" | "failed";
  details: string;
  createdAt: string;
};

export type AgentRunSummary = {
  id: string;
  startedAt: string;
  finishedAt: string;
  sourceCount: number;
  listingCount: number;
  matchCount: number;
  draftedCount: number;
  errors: string[];
};

export type DashboardMatch = {
  listing: JobListing;
  match: JobMatch;
  draft: ApplicationDraft | null;
};

export type DashboardData = {
  profile: CandidateProfile;
  matches: DashboardMatch[];
  latestRun: AgentRunSummary | null;
  stats: {
    totalMatches: number;
    drafted: number;
    approved: number;
    submitted: number;
    needsInfo: number;
  };
};

export type JobSourceConfig = {
  id: string;
  label: string;
  type: SourceType;
  enabled: boolean;
  boardToken?: string;
  companySlug?: string;
  jobBoardName?: string;
  query?: string;
};
