import type { JobSourceConfig } from "./types";

export const defaultJobSources: JobSourceConfig[] = [
  {
    id: "remotive-growth",
    label: "Remotive Growth/Operations",
    type: "remotive",
    enabled: true,
    query: "marketing operations revenue operations growth operations salesforce automation",
  },
  {
    id: "greenhouse-configurable",
    label: "Greenhouse boards",
    type: "greenhouse",
    enabled: false,
    boardToken: "",
  },
  {
    id: "lever-configurable",
    label: "Lever company boards",
    type: "lever",
    enabled: false,
    companySlug: "",
  },
  {
    id: "ashby-configurable",
    label: "Ashby company boards",
    type: "ashby",
    enabled: false,
    jobBoardName: "",
  },
  {
    id: "workable-manual",
    label: "Workable career links",
    type: "workable",
    enabled: false,
  },
];
