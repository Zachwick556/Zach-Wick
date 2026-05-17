import { createHash } from "node:crypto";
import { parseSalary } from "./salary";
import { detectRemoteStatus } from "./scoring";
import type { JobListing, JobSourceConfig, SourceType } from "./types";

type FetchResult = {
  listings: JobListing[];
  errors: string[];
};

function textFromHtml(value: unknown) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function stableId(sourceType: SourceType, source: string, externalId: string) {
  return createHash("sha1")
    .update(`${sourceType}:${source}:${externalId}`)
    .digest("hex")
    .slice(0, 16);
}

function normalizeListing(input: {
  source: string;
  sourceType: SourceType;
  externalId: string;
  company: string;
  title: string;
  location: string;
  salaryText?: string | null;
  url: string;
  applyUrl?: string;
  description: string;
  postedAt?: string | null;
}): JobListing {
  const description = textFromHtml(input.description);
  const location = textFromHtml(input.location || "Remote");
  const remoteStatus = detectRemoteStatus(`${input.title} ${location} ${description}`);

  return {
    id: stableId(input.sourceType, input.source, input.externalId || input.url),
    source: input.source,
    sourceType: input.sourceType,
    externalId: input.externalId || input.url,
    company: textFromHtml(input.company),
    title: textFromHtml(input.title),
    location,
    remoteStatus,
    salary: parseSalary(input.salaryText ?? description),
    url: input.url,
    applyUrl: input.applyUrl ?? input.url,
    description,
    postedAt: input.postedAt ?? null,
    discoveredAt: new Date().toISOString(),
  };
}

async function getJson(url: string) {
  const response = await fetch(url, {
    headers: {
      accept: "application/json",
      "user-agent": "ZachWickJobAgent/1.0 quality-first private job review tool",
    },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}

async function fetchRemotive(config: JobSourceConfig): Promise<FetchResult> {
  const query = encodeURIComponent(config.query ?? "marketing operations");
  const data = await getJson(`https://remotive.com/api/remote-jobs?search=${query}`);
  const jobs = Array.isArray(data?.jobs) ? data.jobs : [];

  return {
    listings: jobs.map((job: Record<string, unknown>) =>
      normalizeListing({
        source: config.label,
        sourceType: "remotive",
        externalId: String(job.id ?? job.url),
        company: String(job.company_name ?? "Unknown company"),
        title: String(job.title ?? "Untitled role"),
        location: String(job.candidate_required_location ?? "Remote"),
        salaryText: String(job.salary ?? ""),
        url: String(job.url ?? ""),
        applyUrl: String(job.url ?? ""),
        description: String(job.description ?? ""),
        postedAt: String(job.publication_date ?? "") || null,
      }),
    ),
    errors: [],
  };
}

async function fetchGreenhouse(config: JobSourceConfig): Promise<FetchResult> {
  if (!config.boardToken) return { listings: [], errors: [`${config.label}: missing board token`] };
  const data = await getJson(
    `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(config.boardToken)}/jobs?content=true`,
  );
  const jobs = Array.isArray(data?.jobs) ? data.jobs : [];

  return {
    listings: jobs.map((job: Record<string, unknown>) => {
      const offices = Array.isArray(job.offices) ? job.offices : [];
      const departments = Array.isArray(job.departments) ? job.departments : [];
      const officeText = offices
        .map((office) => (office && typeof office === "object" ? (office as { name?: string }).name : ""))
        .filter(Boolean)
        .join(", ");
      const departmentText = departments
        .map((department) =>
          department && typeof department === "object" ? (department as { name?: string }).name : "",
        )
        .filter(Boolean)
        .join(", ");

      return normalizeListing({
        source: config.label,
        sourceType: "greenhouse",
        externalId: String(job.id ?? job.absolute_url),
        company: config.boardToken ?? "Greenhouse company",
        title: String(job.title ?? "Untitled role"),
        location: officeText || "Unknown",
        url: String(job.absolute_url ?? ""),
        applyUrl: String(job.absolute_url ?? ""),
        description: `${departmentText}\n${String(job.content ?? "")}`,
        postedAt: String(job.updated_at ?? "") || null,
      });
    }),
    errors: [],
  };
}

async function fetchLever(config: JobSourceConfig): Promise<FetchResult> {
  if (!config.companySlug) return { listings: [], errors: [`${config.label}: missing company slug`] };
  const data = await getJson(
    `https://api.lever.co/v0/postings/${encodeURIComponent(config.companySlug)}?mode=json`,
  );
  const jobs = Array.isArray(data) ? data : [];

  return {
    listings: jobs.map((job: Record<string, unknown>) => {
      const categories =
        job.categories && typeof job.categories === "object"
          ? (job.categories as Record<string, unknown>)
          : {};
      const lists = Array.isArray(job.lists) ? job.lists : [];
      const listText = lists
        .map((list) => {
          if (!list || typeof list !== "object") return "";
          const typed = list as { text?: string; content?: string };
          return `${typed.text ?? ""}\n${typed.content ?? ""}`;
        })
        .join("\n");

      return normalizeListing({
        source: config.label,
        sourceType: "lever",
        externalId: String(job.id ?? job.hostedUrl),
        company: config.companySlug ?? "Lever company",
        title: String(job.text ?? "Untitled role"),
        location: String(categories.location ?? "Unknown"),
        url: String(job.hostedUrl ?? ""),
        applyUrl: String(job.applyUrl ?? job.hostedUrl ?? ""),
        description: `${String(job.descriptionPlain ?? "")}\n${listText}`,
        postedAt: null,
      });
    }),
    errors: [],
  };
}

async function fetchAshby(config: JobSourceConfig): Promise<FetchResult> {
  if (!config.jobBoardName) return { listings: [], errors: [`${config.label}: missing job board name`] };
  const data = await getJson(
    `https://api.ashbyhq.com/posting-api/job-board/${encodeURIComponent(config.jobBoardName)}?includeCompensation=true`,
  );
  const jobs = Array.isArray(data?.jobs) ? data.jobs : [];

  return {
    listings: jobs.map((job: Record<string, unknown>) => {
      const location =
        job.location && typeof job.location === "object"
          ? (job.location as { name?: string }).name
          : job.location;
      const compensation =
        job.compensation && typeof job.compensation === "object"
          ? JSON.stringify(job.compensation)
          : "";

      return normalizeListing({
        source: config.label,
        sourceType: "ashby",
        externalId: String(job.id ?? job.jobUrl),
        company: config.jobBoardName ?? "Ashby company",
        title: String(job.title ?? "Untitled role"),
        location: String(location ?? "Unknown"),
        salaryText: compensation,
        url: String(job.jobUrl ?? ""),
        applyUrl: String(job.applyUrl ?? job.jobUrl ?? ""),
        description: `${String(job.descriptionHtml ?? job.descriptionPlain ?? "")}\n${compensation}`,
        postedAt: String(job.publishedDate ?? "") || null,
      });
    }),
    errors: [],
  };
}

export async function fetchJobsFromSources(configs: JobSourceConfig[]): Promise<FetchResult> {
  const enabled = configs.filter((config) => config.enabled);
  const settled = await Promise.allSettled(
    enabled.map(async (config) => {
      if (config.type === "remotive") return fetchRemotive(config);
      if (config.type === "greenhouse") return fetchGreenhouse(config);
      if (config.type === "lever") return fetchLever(config);
      if (config.type === "ashby") return fetchAshby(config);
      return {
        listings: [],
        errors: [`${config.label}: Workable and manual sources require explicit employer URLs for v1.`],
      };
    }),
  );

  const listings: JobListing[] = [];
  const errors: string[] = [];

  for (const result of settled) {
    if (result.status === "fulfilled") {
      listings.push(...result.value.listings);
      errors.push(...result.value.errors);
    } else {
      errors.push(result.reason instanceof Error ? result.reason.message : "Unknown source fetch error");
    }
  }

  const unique = new Map<string, JobListing>();
  for (const listing of listings) {
    if (listing.url) unique.set(listing.id, listing);
  }

  return { listings: [...unique.values()], errors };
}
