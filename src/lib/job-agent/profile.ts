import {
  careerSignals,
  experience,
  featuredCaseStudies,
  personal,
  projects,
  skills,
  studioCaseStudies,
} from "@/data/portfolio";
import type { CandidateProfile } from "./types";

const targetKeywords = [
  "revenue operations",
  "revops",
  "growth operations",
  "marketing operations",
  "marketing technology",
  "crm",
  "salesforce",
  "automation",
  "ai",
  "analytics",
  "business intelligence",
  "lead generation",
  "paid ads",
  "demand generation",
  "operations",
  "workflow",
  "systems",
  "go-to-market",
  "gtm",
  "customer acquisition",
];

function getPortfolioUrl() {
  return (
    process.env.NEXT_PUBLIC_PORTFOLIO_URL ??
    process.env.PORTFOLIO_URL ??
    "http://localhost:3000"
  );
}

export function getCandidateProfile(): CandidateProfile {
  const skillItems = skills.flatMap((group) => group.items);
  const experienceProof = experience.flatMap((role) =>
    role.bullets.map((bullet) => `${role.role}: ${bullet}`),
  );
  const caseStudyProof = [...featuredCaseStudies, ...studioCaseStudies]
    .slice(0, 8)
    .map((study) => `${study.title}: ${study.summary}`);

  return {
    id: "zach-wick",
    name: personal.name,
    email: personal.email,
    phone: null,
    address: null,
    linkedInUrl: personal.linkedInUrl,
    portfolioUrl: getPortfolioUrl(),
    resumePath: "/resume.pdf",
    targetTitles: [
      "Revenue Operations Manager",
      "Growth Operations Manager",
      "Marketing Operations Manager",
      "Marketing Technology Manager",
      "CRM Manager",
      "Salesforce Administrator",
      "AI Operations Manager",
      "Automation Manager",
      "Demand Generation Manager",
      "Director of Marketing Operations",
      "Growth Systems Manager",
    ],
    targetKeywords,
    salaryFloor: 110000,
    preferredLocations: [
      "Remote",
      "Newport Beach, California",
      "Orange County, California",
      "Lake Havasu City, Arizona",
      "Boise, Idaho",
    ],
    remotePreference: "preferred",
    workAuthorization: null,
    sponsorship: null,
    relocation:
      "Prefers remote roles and is open to roles near Newport Beach CA, Lake Havasu AZ, or Boise ID.",
    answerSnippets: {
      relevantExperience:
        "I have 9+ years across marketing, CRM, analytics, automation, websites, paid growth, and business operations, including current portfolio-wide ownership of marketing, IT, CRM, automations, dashboards, websites, AI integration, phone systems, and lead generation across three companies.",
      whyGrowthRevOps:
        "I like roles that connect strategy to execution: lead flow, CRM quality, reporting, automation, marketing performance, and practical systems that help operators see what is working.",
      salaryExpectation:
        "Targeting roles above $110,000 per year, with flexibility based on scope, total compensation, and fit.",
      remotePreference:
        "Remote is preferred, and I am also open to roles near Newport Beach CA, Lake Havasu AZ, and Boise ID.",
      portfolioProof:
        "My portfolio includes examples of Salesforce-connected lead flows, KPI dashboards, AI-assisted websites, dispatch automation, and acquisition research tools.",
      portfolioNote:
        `You can view examples of my work and project case studies on my portfolio website: ${getPortfolioUrl()}`,
    },
    proofPoints: [
      ...careerSignals.map((signal) => `${signal.value} ${signal.label}: ${signal.detail}`),
      ...experienceProof,
      ...caseStudyProof,
      ...projects.map((project) => `${project.title}: ${project.description}`),
      `Skills: ${skillItems.join(", ")}`,
    ],
  };
}
