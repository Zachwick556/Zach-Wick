import type {
  ApplicationDraft,
  ApplicationQuestion,
  CandidateProfile,
  JobListing,
  JobMatch,
} from "./types";

function sentenceList(items: string[]) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

function safeEvidence(match: JobMatch, profile: CandidateProfile) {
  return match.evidence.length > 0 ? match.evidence : profile.proofPoints.slice(0, 3);
}

function question(
  id: string,
  text: string,
  answer: string,
  status: ApplicationQuestion["status"],
  confidence: number,
  evidence: string | null,
): ApplicationQuestion {
  return { id, question: text, answer, status, confidence, evidence };
}

export function createApplicationDraft(
  listing: JobListing,
  match: JobMatch,
  profile: CandidateProfile,
): ApplicationDraft {
  const evidence = safeEvidence(match, profile).slice(0, 3);
  const matchedReasons = match.reasons.map((reason) => reason.replace(/\.$/, ""));
  const firstEvidence = evidence[0] ?? profile.answerSnippets.relevantExperience;
  const secondEvidence = evidence[1] ?? profile.answerSnippets.portfolioProof;
  const thirdEvidence = evidence[2] ?? profile.answerSnippets.whyGrowthRevOps;
  const portfolioNote =
    profile.answerSnippets.portfolioNote ??
    `You can view examples of my work and project case studies on my portfolio website: ${profile.portfolioUrl}`;

  const coverLetter = [
    `Hi ${listing.company} team,`,
    `I am interested in the ${listing.title} role because it sits right at the intersection where I do my best work: ${sentenceList(matchedReasons.slice(0, 3))}. I am looking for a quality remote-first Growth/RevOps role where practical systems, CRM quality, automation, reporting, and customer acquisition all connect to measurable business outcomes.`,
    `My recent work maps closely to this role. ${firstEvidence} ${secondEvidence}`,
    `I would bring a practical operator mindset, strong marketing and CRM fluency, and hands-on experience turning messy workflows into cleaner systems teams actually use. ${thirdEvidence}`,
    `${portfolioNote}`,
    `I would welcome the chance to talk about how I could help ${listing.company} improve lead flow, reporting visibility, CRM operations, automation, and growth execution.`,
    `Best,\n${profile.name}`,
  ].join("\n\n");

  const questions: ApplicationQuestion[] = [
    question(
      "why-this-role",
      "Why are you interested in this role?",
      `This role looks aligned with my background in marketing technology, CRM, automation, analytics, lead generation, and operations. ${profile.answerSnippets.whyGrowthRevOps}`,
      "ready",
      0.92,
      "Portfolio experience and target-role preferences.",
    ),
    question(
      "relevant-experience",
      "Briefly describe your relevant experience.",
      profile.answerSnippets.relevantExperience,
      "ready",
      0.94,
      "Career signals and experience bullets in the portfolio data.",
    ),
    question(
      "salary-expectation",
      "What are your salary expectations?",
      profile.answerSnippets.salaryExpectation,
      "ready",
      0.85,
      "User-stated salary floor.",
    ),
    question(
      "location-preference",
      "What is your location or remote-work preference?",
      profile.answerSnippets.remotePreference,
      "ready",
      0.93,
      "User-stated location preferences.",
    ),
    question(
      "additional-information",
      "Is there anything else you would like us to know?",
      `${profile.answerSnippets.portfolioProof} ${portfolioNote}`,
      "ready",
      0.9,
      "Portfolio website and case-study data.",
    ),
    question(
      "work-authorization",
      "Are you legally authorized to work in the United States?",
      profile.workAuthorization ?? "Needs Zach: confirm work authorization before submitting.",
      profile.workAuthorization ? "ready" : "needs-zach",
      profile.workAuthorization ? 0.9 : 0,
      profile.workAuthorization ? "Candidate profile." : null,
    ),
    question(
      "sponsorship",
      "Will you now or in the future require visa sponsorship?",
      profile.sponsorship ?? "Needs Zach: confirm sponsorship answer before submitting.",
      profile.sponsorship ? "ready" : "needs-zach",
      profile.sponsorship ? 0.9 : 0,
      profile.sponsorship ? "Candidate profile." : null,
    ),
    question(
      "sensitive-voluntary",
      "Voluntary demographic, disability, veteran, gender, race, or ethnicity questions",
      "Needs Zach: answer directly in the employer form if you choose to disclose.",
      "needs-zach",
      0,
      null,
    ),
  ];

  return {
    id: `draft_${match.id}`,
    matchId: match.id,
    coverLetter,
    questions,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
