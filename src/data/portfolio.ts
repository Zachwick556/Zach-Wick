export type IconName =
  | "ai"
  | "automation"
  | "briefcase"
  | "chart"
  | "checkout"
  | "crm"
  | "efficiency"
  | "growth"
  | "marketing"
  | "partnership"
  | "profit"
  | "salesforce"
  | "strategy"
  | "systems"
  | "website";

// Update personal details, contact links, and resume path here as they become final.
// Add the actual PDF at public/resume.pdf so the /resume.pdf link downloads correctly.
export const personal = {
  name: "Zach Wick",
  initials: "ZW",
  headline: "AI-Powered Business Growth, Marketing & Operational Systems",
  subheadline:
    "I help businesses generate more leads, improve operational efficiency, automate repetitive work, and increase net profit through AI systems, marketing infrastructure, CRM workflows, websites, and automation.",
  email: "zachwick@gmail.com",
  linkedInLabel: "linkedin.com/in/zachwick",
  linkedInUrl: "https://linkedin.com/in/zachwick",
  location: "Boise, Idaho / Salt Lake City, Utah",
  resumeHref: "/resume",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about-me" },
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Resume", href: personal.resumeHref },
  { label: "Contact", href: `mailto:${personal.email}` },
];

// Update this section with specific personality details, hobbies, and notes
// you want hiring teams to know beyond the resume.
export const personalAbout = {
  eyebrow: "About Me",
  title: "Positive attitude, builder, clear communicator, always learning.",
  description:
    "I enjoy learning how a business operates and working with leadership to create and execute goals and key KPIs. I am drawn to teams that value ownership, honest communication, and steady execution over unnecessary complexity.",
  cardHeadline: "About Me Personally",
  groups: [
    {
      title: "Personality",
      items: [
        "Positive attitude and team player",
        "Curious, direct, and business-minded",
        "Calm when the work gets complex",
        "Focused on making useful things people actually use",
      ],
    },
    {
      title: "Hobbies",
      items: [
        "Mountain biking and boating",
        "Hanging out with family and friends",
        "Staying active and exploring new places",
      ],
    },
    {
      title: "Good To Know",
      items: [
        "I care about follow-through and clean handoffs",
        "I like turning messy ideas into organized plans",
        "I bring a practical operator mindset to technical work",
      ],
    },
  ],
};

// Replace placeholder metrics with verified numbers when project outcomes are final.
export const heroMetrics = [
  {
    label: "New leads",
    value: "1,000+",
    detail: "leads generated",
    icon: "growth",
  },
  {
    label: "Pipeline value",
    value: "$500K+",
    detail: "revenue influenced",
    icon: "chart",
  },
  {
    label: "Net profit impact",
    value: "35%+",
    detail: "efficiency improvement",
    icon: "profit",
  },
  {
    label: "Projects managed",
    value: "Multi-million",
    detail: "in project scope",
    icon: "briefcase",
  },
] satisfies Array<{
  label: string;
  value: string;
  detail: string;
  icon: IconName;
}>;

export const heroLabels = [
  { label: "AI Integration", icon: "ai" },
  { label: "Automation", icon: "automation" },
  { label: "CRM & Salesforce", icon: "salesforce" },
  { label: "Marketing Systems", icon: "marketing" },
] satisfies Array<{ label: string; icon: IconName }>;

// Edit these to turn examples into fuller case studies as project outcomes become final.
export const caseStudyAreas = [
  {
    id: "ai-integration",
    title: "AI Integration",
    icon: "ai",
    description:
      "Practical AI systems that help teams move faster, improve follow-up, reduce repetitive work, and make better decisions without adding complexity.",
    examples: [
      "AI-assisted lead qualification that summarizes new inquiries and flags the best follow-up path.",
      "Sales scripts and objection-handling prompts built around real customer questions.",
      "Automated content planning workflows for local SEO, paid ads, email, and landing pages.",
      "Internal AI assistants for process documentation, SOP creation, and team training.",
      "Customer support response drafts that keep tone consistent while reducing response time.",
      "AI-generated reporting summaries that explain what changed, why it matters, and what to do next.",
      "Prompt libraries for repeatable marketing, operations, and customer communication tasks.",
      "AI workflows that turn meeting notes into action items, owners, and follow-up messages.",
      "Research workflows for competitor analysis, market launches, and partnership opportunities.",
      "AI-assisted project planning that breaks large goals into milestones, dependencies, and execution steps.",
    ],
  },
  {
    id: "automation",
    title: "Automation",
    icon: "automation",
    description:
      "Automation workflows that remove manual handoffs, tighten operations, and help teams spend more time on work that creates revenue.",
    examples: [
      "Lead capture workflows that route form submissions into the right CRM pipeline stage.",
      "Automated follow-up reminders for sales teams when high-intent prospects go quiet.",
      "Reservation and checkout flows that reduce phone calls and manual customer setup.",
      "Operational checklists that standardize repeated work across locations or teams.",
      "Status notifications that keep customers informed without manual updates.",
      "Reporting automations that compile key numbers into weekly operator-friendly summaries.",
      "Internal workflow triggers for task assignments, approvals, and customer handoffs.",
      "Data cleanup routines that improve record quality and reduce reporting noise.",
      "Marketing campaign workflows that connect forms, emails, CRM records, and next steps.",
      "Process documentation systems that make repeatable work easier to train and scale.",
    ],
  },
  {
    id: "crm-salesforce",
    title: "CRM & Salesforce",
    icon: "salesforce",
    description:
      "CRM structures that make sales, inventory, customer assignments, and reporting easier to see, manage, and improve.",
    examples: [
      "Custom Salesforce objects for floorplans, inventory, assignments, and customer relationships.",
      "Pipeline views that show where revenue is stuck and what needs follow-up.",
      "Lead tracking systems that connect source, status, owner, and conversion outcome.",
      "Dashboards for sales visibility, inventory movement, and customer activity.",
      "Workflow rules that reduce manual record updates and enforce process consistency.",
      "Customer record structures that make service, sales, and marketing history easier to understand.",
      "Reporting layouts for operators who need quick answers instead of raw data dumps.",
      "CRM cleanup projects that simplify fields, remove confusion, and improve adoption.",
      "Assignment workflows for matching customers, units, services, or opportunities to the right record.",
      "Sales handoff systems that keep every prospect moving through a clear next step.",
    ],
  },
  {
    id: "marketing-systems",
    title: "Marketing Systems",
    icon: "marketing",
    description:
      "Marketing infrastructure that helps businesses attract qualified demand, convert it cleanly, and connect campaigns to measurable business outcomes.",
    examples: [
      "Landing pages built around a clear offer, sharp positioning, and conversion-focused structure.",
      "Local SEO plans for service areas, city pages, search intent, and high-value keywords.",
      "Paid ad campaign structures tied to lead quality, follow-up speed, and conversion tracking.",
      "Referral and partnership programs designed to generate steady relationship-driven leads.",
      "Email campaigns for prospect nurture, reactivation, promotions, and customer communication.",
      "Website messaging that translates business value into simple customer-facing language.",
      "Launch plans for new markets, locations, offers, and local visibility pushes.",
      "Conversion audits that identify friction in forms, checkout, navigation, and calls to action.",
      "Content systems that turn customer questions into useful pages, posts, and campaign ideas.",
      "Performance reporting that connects traffic, leads, conversion, and revenue influence.",
    ],
  },
] satisfies Array<{
  id: string;
  title: string;
  icon: IconName;
  description: string;
  examples: string[];
}>;

// Add deeper proof points here as more outcomes become available.
export const featuredCaseStudies = [
  {
    id: "bluebox-lead-analytics",
    eyebrow: "BlueBox Storage",
    title: "Turning no-analytics marketing into measurable lead ROI.",
    icon: "chart",
    summary:
      "BlueBox had marketing activity and incoming leads, but no clear analytics system connecting lead sources, paid ad campaigns, and business outcomes. I helped move the operation from guessing to tracking by building lead visibility into a dashboard tied to campaign performance.",
    metrics: [
      {
        label: "Lead visibility",
        value: "Tracked",
        detail: "Inbound leads connected to source and campaign data.",
      },
      {
        label: "Paid ads ROI",
        value: "Measured",
        detail: "Campaign performance tied back to lead generation.",
      },
      {
        label: "Decision making",
        value: "Clearer",
        detail: "Marketing spend can be reviewed against real lead activity.",
      },
    ],
    challenge: [
      "There was no reliable analytics foundation for understanding where leads were coming from.",
      "Paid ad campaigns were running without a clean way to connect spend to lead performance.",
      "The team needed a practical dashboard that made ROI visible without adding extra manual reporting work.",
    ],
    solution: [
      "Created a lead tracking structure so inquiries could be captured, organized, and reviewed by source.",
      "Connected lead data to paid ads campaign performance so marketing results could be measured more clearly.",
      "Built dashboard views that made campaign activity, lead flow, and ROI easier to monitor in one place.",
    ],
    impact: [
      "Turned marketing from a loose collection of activity into a measurable growth system.",
      "Gave the business better visibility into which campaigns were producing demand.",
      "Helped create a repeatable foundation for improving ad spend, follow-up, and conversion decisions.",
    ],
    tags: ["Analytics", "Paid Ads", "Lead Tracking", "ROI Dashboard"],
  },
  {
    id: "skyline-high-ticket-launch",
    eyebrow: "Skyline",
    title: "Helping build a high-ticket sales engine from scratch.",
    icon: "growth",
    summary:
      "I helped Skyline move from an early-stage idea into a functioning business with the systems, messaging, and execution needed to support high-ticket sales. In the first year, the business reached 100+ high-ticket sales.",
    metrics: [
      {
        label: "Launch stage",
        value: "0 to 1",
        detail: "Helped start and shape the business from scratch.",
      },
      {
        label: "First-year sales",
        value: "100+",
        detail: "High-ticket sales supported in year one.",
      },
      {
        label: "Growth foundation",
        value: "Built",
        detail: "Sales, marketing, follow-up, and operating systems.",
      },
    ],
    challenge: [
      "The business needed to go from concept to real sales activity quickly.",
      "High-ticket offers require trust, clear positioning, consistent follow-up, and a strong customer journey.",
      "Early operations needed structure so growth did not depend on scattered manual effort.",
    ],
    solution: [
      "Helped build the early sales and marketing foundation, including positioning, lead flow, and customer follow-up.",
      "Supported the systems needed to manage prospects, track opportunities, and move buyers through the sales process.",
      "Worked on the practical operating details that helped the business execute consistently during its first year.",
    ],
    impact: [
      "Helped Skyline get from scratch to 100+ high-ticket sales in the first year.",
      "Created a stronger foundation for repeatable sales execution instead of one-off wins.",
      "Supported the shift from startup chaos into a more organized growth operation.",
    ],
    tags: ["Startup Launch", "High-Ticket Sales", "Growth Systems", "Operations"],
  },
  {
    id: "izee-portfolio-systems",
    eyebrow: "iZee Management",
    title: "Owning marketing, CRM, analytics, AI, and IT across a 3-company portfolio.",
    icon: "systems",
    summary:
      "At iZee Management, I manage the marketing, technology, CRM, automation, analytics, website, phone, AI, and lead generation systems across a portfolio of three companies. The value is not one isolated campaign; it is connecting the operating pieces so leadership can see what is working and teams can execute faster.",
    metrics: [
      {
        label: "Company scope",
        value: "3",
        detail: "Companies supported through shared marketing and systems infrastructure.",
      },
      {
        label: "Systems owned",
        value: "Full stack",
        detail: "CRM, ads, automations, websites, dashboards, AI, phones, and IT support.",
      },
      {
        label: "Business focus",
        value: "Execution",
        detail: "Turns strategy, tools, and reporting into practical day-to-day operations.",
      },
    ],
    challenge: [
      "A multi-company portfolio needs shared visibility without losing the details that matter inside each business.",
      "Marketing, CRM, IT, analytics, phones, and automation can become disconnected when no one owns the full system.",
      "Leadership and employees need dashboards and workflows that help them act, not just look at data.",
    ],
    solution: [
      "Managed paid marketing, CRM administration, automations, email marketing, websites, and lead generation together.",
      "Built management and employee-facing data dashboards to make KPIs and operating activity easier to monitor.",
      "Supported AI integration, phone systems, employee device setup, software setup, and tech support to keep systems moving.",
    ],
    impact: [
      "Created stronger alignment between marketing spend, lead activity, technology, and operations.",
      "Reduced the gaps between strategy, reporting, and execution across multiple companies.",
      "Gave the business a more practical systems owner who can connect marketing performance to operational follow-through.",
    ],
    tags: ["Portfolio Systems", "CRM", "Dashboards", "AI Integration", "Operations"],
  },
  {
    id: "destination-caldwell-growth",
    eyebrow: "Destination Caldwell",
    title: "Leading multi-channel marketing with budgets, contractors, and analytics.",
    icon: "marketing",
    summary:
      "As Marketing Director for Destination Caldwell, I managed strategy, website, social media, advertising budgets, contractor relationships, creative production, and analytics. The work built disciplined marketing operations around community visibility, brand consistency, and measurable campaign execution.",
    metrics: [
      {
        label: "Role scope",
        value: "Director",
        detail: "Led strategy, budget allocation, website, social, analytics, and creative execution.",
      },
      {
        label: "Channels",
        value: "Omni",
        detail: "Digital, social, website, print, radio, local media, and campaign support.",
      },
      {
        label: "Team model",
        value: "Managed",
        detail: "Hired and coordinated contractors plus in-house creative support.",
      },
    ],
    challenge: [
      "Community-focused marketing needs clear strategy across many online and offline channels.",
      "Budgets, contractors, creative work, website updates, and social campaigns all needed coordinated direction.",
      "The organization needed marketing decisions to be informed by data, not only activity volume.",
    ],
    solution: [
      "Managed website, social media marketing, strategy creation, advertising budget allocation, and optimization.",
      "Coordinated multi-channel contractors and in-house design support to keep campaigns moving.",
      "Used analytics and campaign performance to guide budget choices and improve marketing execution.",
    ],
    impact: [
      "Built a more organized marketing operation around strategy, execution, and performance visibility.",
      "Connected creative, media, website, and budget decisions into a clearer operating system.",
      "Strengthened leadership experience across nonprofit-style community marketing and business-growth execution.",
    ],
    tags: ["Marketing Leadership", "Budgeting", "Analytics", "Local Marketing", "Creative Ops"],
  },
] satisfies Array<{
  id: string;
  eyebrow: string;
  title: string;
  icon: IconName;
  summary: string;
  metrics: Array<{ label: string; value: string; detail: string }>;
  challenge: string[];
  solution: string[];
  impact: string[];
  tags: string[];
}>;

export type StudioCaseStudy = {
  id: string;
  eyebrow: string;
  title: string;
  icon: IconName;
  subtitle: string;
  role: string;
  timeline: string;
  image: string;
  imageAlt: string;
  summary: string;
  metrics: Array<{ label: string; value: string; detail: string }>;
  challenge: string[];
  solution: string[];
  impact: string[];
  built: string[];
  lessons: string[];
  tags: string[];
};

// Case-study content imported from the portfolio studio transfer.
// Keep this section outcome-focused; avoid turning it into a technical spec dump.
export const studioCaseStudies = [
  {
    id: "bluebox-analytics",
    eyebrow: "BlueBox Analytics",
    title: "Leadership analytics for storage, sales, marketing, and customer KPIs.",
    icon: "chart",
    subtitle:
      "A leadership dashboard that turns storage, sales, marketing, and customer data into a weekly operating view.",
    role: "Product strategy, UIX, data modeling, agent workflow",
    timeline: "MVP through production-hardening plan",
    image: "/case-studies/bluebox-analytics/actual-device-mockup.svg",
    imageAlt:
      "BlueBox Analytics dashboard shown inside desktop and iPhone mockup frames",
    summary:
      "BlueBox needed a faster way to understand the business without pulling separate reports from operations, CRM, customer, and ad platforms. I designed a dashboard and data layer that centralizes KPI visibility, reporting, and plain-language business insight.",
    metrics: [
      {
        label: "Monthly time saved",
        value: "2 hours",
        detail: "Estimated reporting time saved each month through centralized KPI visibility.",
      },
    ],
    challenge: [
      "Data was spread across storage operations, CRM, marketing platforms, and local files.",
      "Weekly leadership review required slow, manual reporting and reconciliation.",
      "Leaders needed trusted KPI signals instead of raw exports from disconnected tools.",
    ],
    solution: [
      "Designed a Next.js dashboard for revenue, sales, operations, inventory, customer, and marketing views.",
      "Planned local sync agents for Stella, Salesforce, Google Ads, and Meta Ads data.",
      "Built the dashboard around KPI tiles, trend charts, insight cards, source status, and refresh signals.",
    ],
    impact: [
      "Centralizes data across operations, sales, marketing, and customer systems.",
      "Automates recurring reports so teams no longer have to pull and reconcile data manually.",
      "Creates an interactive dashboard where leaders can filter KPIs, compare trends, and drill into signals.",
      "Adds a path for an AI chatbot trained on company KPI data for plain-language business questions.",
    ],
    built: [
      "Next.js leadership dashboard",
      "Supabase-ready schema and snapshots",
      "Salesforce and ad platform sync planning",
      "OpenAI-ready KPI insight layer",
    ],
    lessons: [
      "Dashboards are more credible when every metric has a visible source path and freshness signal.",
      "The best analytics UI is not the one with the most charts; it is the one that shows what needs attention today.",
    ],
    tags: ["Analytics", "KPI Dashboards", "Salesforce", "Google Ads", "AI Insights"],
  },
  {
    id: "skyline-floorplan-widget",
    eyebrow: "Skyline Nampa",
    title: "Salesforce-powered floorplan widget replacing 100+ static pages.",
    icon: "salesforce",
    subtitle:
      "A website embed that lets sales update floorplans without website edits and gives buyers one searchable experience.",
    role: "Product strategy, website embed design, CRM workflow, UIX",
    timeline: "Public Skyline Nampa floorplan experience",
    image: "/case-studies/skyline-floorplan-widget/actual-device-mockup-v2.png",
    imageAlt:
      "Skyline Nampa searchable floorplan widget and mobile floorplan detail page shown inside desktop and iPhone mockup frames",
    summary:
      "Skyline had a large floorplan library that was hard to keep accurate as static website content. I helped create one dynamic, searchable floorplan experience connected to Salesforce, custom lead capture, saved favorites, and campaign attribution.",
    metrics: [
      {
        label: "Pricing update time saved",
        value: "8+ hours",
        detail: "Estimated time saved per full pricing update cycle.",
      },
    ],
    challenge: [
      "More than 100 separate floorplan pages created stale pricing risk and manual website work.",
      "Sales needed to update floorplans and pricing from the system they already used.",
      "The lead flow depended on Jotform instead of a CRM-connected buyer experience.",
    ],
    solution: [
      "Built a searchable website embed backed by Salesforce floorplan data.",
      "Connected detail pages and custom lead forms to the selected floorplan and campaign context.",
      "Added a saved favorites workflow so shoppers can return to plans they care about.",
    ],
    impact: [
      "Replaced more than 100 static pages with a single searchable dynamic experience.",
      "Lets sales update floorplans, pricing, and availability in Salesforce without touching the website.",
      "Reduces pricing mistakes because Salesforce becomes the source of truth.",
      "Captures floorplan intent and ad campaign data in the CRM for better follow-up.",
    ],
    built: [
      "Searchable floorplan embed",
      "Dynamic floorplan detail pages",
      "Salesforce-managed pricing workflow",
      "Custom floorplan-specific lead form",
      "Saved favorites buyer flow",
    ],
    lessons: [
      "The best website automation is often a data-model change: one trusted source removes dozens of fragile content updates.",
      "Buyer UX and sales operations improved together because search, saved favorites, and CRM context all use the same intent data.",
    ],
    tags: ["Salesforce", "CRM Lead Flow", "Website Automation", "Buyer UX"],
  },
  {
    id: "bluebox-scheduler",
    eyebrow: "BlueBox Dispatch",
    title: "Night-before dispatch optimizer saving scheduling time every day.",
    icon: "automation",
    subtitle:
      "A dispatch planning tool that turns calendar events into cleaner, safer, more fuel-efficient next-day routes.",
    role: "Product strategy, route workflow design, safety behavior, UIX",
    timeline: "Standalone MVP with production service plan",
    image: "/case-studies/bluebox-scheduler/actual-device-mockup.svg",
    imageAlt:
      "BlueBox Scheduling Optimizer screenshot shown inside desktop and iPhone mockup frames",
    summary:
      "BlueBox route planning depended on human-entered Outlook calendar text, manual sequencing, and address cleanup. I designed a route optimizer that parses calendar events, validates safety conditions, sequences stops, and preserves rollback data before publishing.",
    metrics: [
      {
        label: "Daily time saved",
        value: "1 hour",
        detail: "Estimated daily time saved for each dispatcher.",
      },
    ],
    challenge: [
      "Next-day route planning required manual review of messy calendar text.",
      "Bad addresses, priority conflicts, and unclear details created operational risk.",
      "Any automation that writes back to a business calendar needed visible safety checks and rollback.",
    ],
    solution: [
      "Designed a scheduler that parses calendar events into route-ready work.",
      "Validated constraints before publish and stored original snapshots for rollback.",
      "Created run, route, and health views so dispatch users can focus on tomorrow's work.",
    ],
    impact: [
      "Saves about 1 hour per day by reducing manual event review, address cleanup, and route sequencing.",
      "Creates more fuel-efficient routes by reducing unnecessary backtracking and drive time.",
      "Creates capacity for more deliveries per day because scheduling work is faster and routes are cleaner.",
      "Improves schedule quality before dispatch reviews the next-day route.",
    ],
    built: [
      "Outlook calendar parsing workflow",
      "Route optimization logic",
      "Safety checks before publish",
      "Run history and rollback data",
      "Demo mode for review without production credentials",
    ],
    lessons: [
      "Automation that writes back to a business calendar needs a more conservative UX than automation that only reads data.",
      "The best agent-like workflow may be mostly deterministic when a bad action would disrupt operations.",
    ],
    tags: ["Automation", "Dispatch", "Routing", "Operations", "Microsoft Graph"],
  },
  {
    id: "ai-bluebox-website",
    eyebrow: "AI BlueBox Website",
    title: "AI-assisted website workflow for faster pages, updates, and landing pages.",
    icon: "website",
    subtitle:
      "An AI-built website workflow that makes updates, landing pages, and mobile-ready pages faster and cheaper to produce.",
    role: "Website strategy, AI-assisted build workflow, conversion design, UIX",
    timeline: "Built through an AI web build workflow",
    image: "/case-studies/ai-bluebox-website/actual-device-mockup.svg",
    imageAlt:
      "BlueBox AI website homepage and mobile quote flow shown inside desktop and iPhone mockup frames",
    summary:
      "BlueBox needed a website process that could move faster than traditional design and development cycles. I created an AI-assisted workflow with reusable page sections, mobile-first layouts, static deployment, and prompt-driven updates for campaign and local landing pages.",
    metrics: [
      {
        label: "Weekly time saved",
        value: "4 hours",
        detail: "Estimated weekly time saved on website updates and landing-page work.",
      },
    ],
    challenge: [
      "Routine website changes can be slow and expensive when every update requires a designer or developer.",
      "Campaign pages, seasonal pages, and mobile fixes often get delayed by production cycles.",
      "The business needed speed while still keeping brand, pricing, and offers under human review.",
    ],
    solution: [
      "Created reusable sections AI can update, rearrange, and turn into landing pages.",
      "Built a mobile-first static site approach that reduces CMS/plugin maintenance.",
      "Kept human review in the loop for brand, pricing, service claims, and final publishing approval.",
    ],
    impact: [
      "Completes website updates faster because AI can draft page copy, layouts, and revisions from plain-language requests.",
      "Creates campaign and local landing pages without starting a new human design and development cycle every time.",
      "Keeps pages mobile optimized by default.",
      "Reduces ongoing cost by avoiding routine developer retainers, heavy CMS upkeep, and unnecessary maintenance work.",
    ],
    built: [
      "AI-assisted page generation workflow",
      "Reusable landing-page sections",
      "Mobile-first layouts",
      "Static deployment approach",
      "Prompt-driven content revisions",
    ],
    lessons: [
      "The strongest AI website benefit is not novelty; it is speed while the opportunity is still fresh.",
      "AI should reduce routine human production cycles while preserving approval for important business claims.",
    ],
    tags: ["AI Websites", "Landing Pages", "Conversion Design", "Mobile UIX"],
  },
  {
    id: "boise-mhp-acquisition",
    eyebrow: "Ada/Canyon MHP",
    title: "Acquisition pipeline for finding and working mobile home park leads.",
    icon: "strategy",
    subtitle:
      "A lead-research dashboard for finding, enriching, mapping, and working mobile home park acquisition candidates.",
    role: "Product workflow design, lead research tooling, UIX",
    timeline: "Focused MVP",
    image: "/case-studies/boise-mhp-acquisition/actual-device-mockup.svg",
    imageAlt:
      "Ada Canyon MHP acquisition pipeline screenshot shown inside desktop and iPhone mockup frames",
    summary:
      "Acquisition research required jumping between public directories, county parcel data, maps, phone sources, and manual follow-up notes. I designed a focused dashboard that turns scattered research into a qualified lead queue with evidence, map context, confidence, and next actions.",
    metrics: [
      {
        label: "Weekly research time saved",
        value: "2 hours",
        detail: "Estimated time saved each week finding owner and property information.",
      },
    ],
    challenge: [
      "Acquisition research was spread across public records, maps, directories, and manual notes.",
      "Employees needed to judge confidence and next action quickly instead of sorting raw lists.",
      "The prototype needed to show data-source limits before being trusted in production.",
    ],
    solution: [
      "Split the workflow into Find Leads and Work Leads to match real employee modes.",
      "Added confidence, missing owner fields, parcel/contact enrichment, map context, and next-action status.",
      "Documented public source limits and created a path from local storage to a shared production database.",
    ],
    impact: [
      "Helps employees work one qualified lead at a time instead of sorting raw research lists.",
      "Makes confidence, missing owner fields, and next action visible before outreach.",
      "Creates a clearer path from prototype local storage to a shared production database.",
    ],
    built: [
      "Find Leads and Work Leads dashboard modes",
      "Map and queue workflow",
      "Owner enrichment route planning",
      "Source confidence and contact confidence indicators",
      "CSV export path",
    ],
    lessons: [
      "Research tools need to show uncertainty, not hide it.",
      "A good acquisition dashboard helps the user decide the next outreach action, not just collect more leads.",
    ],
    tags: ["Lead Research", "Acquisition", "Public Records", "Workflow Design"],
  },
  {
    id: "boss-assistant",
    eyebrow: "Executive Assistant",
    title: "AI command center for attention, triage, and draft approval.",
    icon: "ai",
    subtitle:
      "A mobile-first assistant dashboard for protecting attention, triaging messages, and approving AI-drafted responses.",
    role: "Product concept, mobile UIX, workflow design, AI triage planning",
    timeline: "Clickable mockup plus production Next.js path",
    image: "/case-studies/boss-assistant/actual-device-mockup.svg",
    imageAlt:
      "Executive Assistant command center screenshot shown inside desktop and iPhone mockup frames",
    summary:
      "High-volume communication creates attention risk: urgent items compete with routine messages, context gets scattered, and response drafting becomes a bottleneck. I prototyped a mobile-first command center that classifies urgency, groups context, drafts replies, and keeps approval human-controlled.",
    metrics: [
      {
        label: "Daily time saved",
        value: "1 hour",
        detail: "Estimated daily time saved through triage, context grouping, and draft assistance.",
      },
    ],
    challenge: [
      "Urgent, important, routine, and FYI communication can all hit the same inbox.",
      "Project, travel, and message context gets scattered across tools.",
      "AI automation needed to build trust before taking action on behalf of a user.",
    ],
    solution: [
      "Designed the first screen around today's decisions instead of a generic inbox.",
      "Used explainable priority logic with clear categories and confidence.",
      "Kept draft approval visible and reversible before any future auto-send category.",
    ],
    impact: [
      "Protects executive attention by separating urgent, important, routine, and FYI items.",
      "Creates a safer AI adoption path by starting with draft approval and audit logs.",
      "Keeps communication, travel, and project context visible in one daily command center.",
    ],
    built: [
      "Priority inbox",
      "Travel mode",
      "Project tracking",
      "Approval drawer",
      "Outlook and RingCentral-ready workflow",
    ],
    lessons: [
      "Executive automation should optimize for trust before speed.",
      "AI assistants are more adoptable when the first version is draft-only and visibly explainable.",
    ],
    tags: ["AI Assistant", "Executive Workflow", "Mobile UIX", "Triage"],
  },
] satisfies StudioCaseStudy[];

export function getStudioCaseStudy(slug: string) {
  return studioCaseStudies.find((study) => study.id === slug);
}

export const businessValue = [
  {
    title: "Generate More Leads",
    description:
      "Marketing systems, SEO, paid ads, websites, funnels, and CRM strategies that attract and convert high-quality leads.",
    icon: "growth",
  },
  {
    title: "Improve Operational Efficiency",
    description:
      "Automation, AI workflows, and process improvements that reduce manual work and increase team productivity.",
    icon: "efficiency",
  },
  {
    title: "Increase Net Profit",
    description:
      "Scalable systems that reduce overhead, improve conversion rates, increase customer lifetime value, and make operations more efficient.",
    icon: "profit",
  },
  {
    title: "Modernize with AI",
    description:
      "Integrating AI tools into sales, support, marketing, and operations so businesses can work smarter and faster.",
    icon: "ai",
  },
] satisfies Array<{ title: string; description: string; icon: IconName }>;

export const results = [
  "1,000+ Leads Generated",
  "$500K+ Revenue Influenced",
  "35%+ Efficiency Improvement",
  "Multi-Million In Projects Managed",
];

export const careerSignals = [
  {
    value: "9+ years",
    label: "Marketing and technology experience",
    detail:
      "Across paid ads, websites, CRM, automation, analytics, local marketing, ecommerce, and sales support.",
  },
  {
    value: "3-company",
    label: "Portfolio systems ownership",
    detail:
      "Marketing, IT, CRM administration, automations, dashboards, websites, AI integration, phone systems, and lead generation.",
  },
  {
    value: "Certified",
    label: "Technical business foundation",
    detail:
      "Salesforce Administrator, Microsoft AZ-900, Power BI, advanced Excel, and full-stack coding training.",
  },
] satisfies Array<{ value: string; label: string; detail: string }>;

// Add specific project outcomes, links, or case-study URLs here when available.
export const projects = [
  {
    title: "BlueBox Storage Website, Checkout & Lead Analytics",
    description:
      "Built website and checkout improvements, then helped create lead tracking dashboards connected to paid ads so ROI could be measured.",
    tags: ["Websites", "Analytics", "Paid Ads", "Lead Tracking"],
    icon: "checkout",
  },
  {
    title: "Skyline High-Ticket Sales Launch",
    description:
      "Helped start Skyline from scratch and build the early sales, marketing, and operating systems that supported 100+ high-ticket sales in the first year.",
    tags: ["Startup Launch", "Sales Systems", "High-Ticket Sales"],
    icon: "growth",
  },
  {
    title: "Salesforce CRM Floorplan System",
    description:
      "Designed and implemented a custom floorplan/object system in Salesforce to streamline inventory, sales, customer assignments, and reporting.",
    tags: ["Salesforce", "CRM", "Operations"],
    icon: "salesforce",
  },
  {
    title: "Realtor Partnership Program",
    description:
      "Created and launched a partnership program designed to generate new referral business and strengthen long-term relationships.",
    tags: ["Marketing", "Partnerships", "Lead Generation"],
    icon: "partnership",
  },
  {
    title: "Bike Shop Ecommerce Platform Concept",
    description:
      "Developed an ecommerce platform concept focused on service booking, inventory management, online ordering, and growth for local bike shops.",
    tags: ["Ecommerce", "Local Business", "Strategy"],
    icon: "website",
  },
  {
    title: "Draper Utah Marketing Launch Plan",
    description:
      "Built a comprehensive marketing plan to increase brand visibility, lead generation, and local market penetration.",
    tags: ["Marketing Strategy", "SEO", "Paid Ads"],
    icon: "marketing",
  },
  {
    title: "Business Automation & Workflow Improvements",
    description:
      "Implemented automation workflows that reduced manual work and improved operational accuracy, speed, and reporting.",
    tags: ["Automation", "AI", "Operations"],
    icon: "automation",
  },
] satisfies Array<{
  title: string;
  description: string;
  tags: string[];
  icon: IconName;
}>;

export const experience = [
  {
    role: "Marketing and Systems Manager",
    dates: "February 2024 - Present",
    bullets: [
      "Manage marketing, IT, CRM, automation, websites, analytics dashboards, AI integration, phone systems, and lead generation across a portfolio of three companies.",
      "Lead paid marketing, email marketing, CRM administration, employee software setup, tech support, and business reporting systems.",
      "Helped launch Skyline Homes of Nampa from scratch by leading the marketing, CRM, and technology side of the business.",
    ],
  },
  {
    role: "Marketing Director",
    dates: "June 2022 - February 2024",
    bullets: [
      "Led social media marketing, website management, marketing strategy, advertising budget allocation, optimization, and analytics.",
      "Managed multi-channel marketing contractors and in-house graphic design support.",
      "Coordinated community-focused marketing across digital, social, website, print, local media, and campaign channels.",
    ],
  },
  {
    role: "Marketing Manager",
    dates: "August 2020 - July 2022",
    bullets: [
      "Worked with businesses large and small to create digital marketing plans based on goals, needs, and budgets.",
      "Built social media strategy, content, website development, SEO, Google Ads, Facebook Pixel, and other digital services.",
      "Served as a full-service account manager connecting strategy, execution, and client communication.",
    ],
  },
  {
    role: "Marketing & Sales Manager",
    dates: "October 2016 - June 2020",
    bullets: [
      "Managed business social media accounts, website updates, paid social campaigns, sales, and customer service.",
      "Connected local ecommerce, brand awareness, customer communication, and front-line sales experience.",
      "Built early hands-on experience across marketing execution, operations, and customer-facing revenue work.",
    ],
  },
];

export const skills = [
  {
    group: "Strategy & Leadership",
    icon: "strategy",
    items: [
      "Goal setting",
      "Budget allocation",
      "KPI planning",
      "Contractor management",
      "Team communication",
      "Executive decision support",
    ],
  },
  {
    group: "Marketing & Growth",
    icon: "marketing",
    items: [
      "Lead generation",
      "SEO",
      "Paid ads",
      "Social media strategy",
      "Content creation",
      "Email campaigns",
      "Print and local media",
      "Local marketing",
    ],
  },
  {
    group: "CRM & Automation",
    icon: "salesforce",
    items: [
      "Salesforce administration",
      "CRM creation",
      "CRM optimization",
      "Lead tracking",
      "Zapier",
      "ActiveCampaign",
    ],
  },
  {
    group: "Analytics & Business Intelligence",
    icon: "chart",
    items: [
      "KPI dashboards",
      "Power BI",
      "ROI measurement",
      "Campaign attribution",
      "Data models",
      "Management reporting",
    ],
  },
  {
    group: "Websites & Ecommerce",
    icon: "website",
    items: [
      "WordPress",
      "Shopify",
      "Squarespace",
      "Website management",
      "Online checkout",
      "Landing pages",
      "UX improvement",
    ],
  },
  {
    group: "Technical & AI Systems",
    icon: "ai",
    items: [
      "AI business integration",
      "Prompt engineering",
      "Full-stack coding foundation",
      "API familiarity",
      "Database familiarity",
      "Device and software setup",
    ],
  },
  {
    group: "Operations & Productivity",
    icon: "systems",
    items: [
      "Workflow automation",
      "Process documentation",
      "Phone systems",
      "Internal tools",
      "Dashboards",
      "Reporting systems",
      "Team efficiency",
    ],
  },
] satisfies Array<{ group: string; icon: IconName; items: string[] }>;
