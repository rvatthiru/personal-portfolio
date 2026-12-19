/**
 * All copy, numbers and links live here. Components only render what they find.
 *
 * Rules (from the job-hunt workspace CLAUDE.md, which is the source of truth):
 * - Real titles only. Vibrant America = "Senior Associate Data Analyst" plus a focus line.
 * - Only canonical numbers from WORKS_INVENTORY.md and the resume masters. Never invent one.
 * - Every number carries an evidence flag that says how solid it is.
 * - No internal data: no patient, clinic or customer names, no internal row counts.
 */

import type { Flag } from "@/lib/accent";

export const profile = {
  name: "Thirunarayanan Raman",
  initials: "TR",
  role: "Senior Associate Data Analyst",
  focus: "Strategy & Operations",
  /** Positioning headline for the hero. The real HR title above stays on the job card. */
  headline: "Strategy & Operations Analyst",
  company: "Vibrant America",
  location: "San Jose, CA",
  relocation: "Open to relocation",
  email: "rvatthiru@gmail.com",
  linkedin: "https://www.linkedin.com/in/thirunarayanan-raman",
  linkedinHandle: "thirunarayanan-raman",
  resume: "https://drive.google.com/file/d/16_6ZrvXWoXIyaqSFytwp9hftk_3WHi7U/view?usp=sharing",
  /** Private Drive photo: it renders only for viewers signed in with access; everyone else sees the initials avatar. */
  photo: "https://lh3.googleusercontent.com/d/18ECZkFHFAYhSf_fsIHOaJPfECAxrlJII",
};

/** Navigation, in page order. */
export const chapters = [
  { id: "vibrant", label: "Vibrant America" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

/* ---------- Hero ---------- */

export type Stat = { value: string; label: string; flag: Flag };

export const hero = {
  pitch:
    "I turn sales, customer and operations data into the weekly numbers, growth diagnoses and account priorities that the COO and sales leaders of a $108M diagnostics lab act on.",
  credentials: [
    "4+ years in analytics",
    "M.S. Business Analytics & AI, UT Dallas, GPA 3.97",
    "Microsoft Data Analyst Associate",
    "Applied Machine Learning certification",
  ],
  stats: [
    { value: "$108M", label: "2025 revenue of the business I report on", flag: "Reported" },
    { value: "~$75M", label: "2025 revenue tracked to sales and marketing touchpoints", flag: "Tracked" },
    { value: "4.4×", label: "Lifetime value of top vs bottom early spenders, by order 10", flag: "Measured" },
    { value: "25+", label: "Colleagues using the Slack analytics assistant I built the data layer for", flag: "Live" },
  ] satisfies Stat[],
};

/* ---------- Vibrant America ---------- */

export const vibrant = {
  period: "Aug 2025 – present",
  role: profile.role,
  focus: profile.focus,
  location: "San Jose, CA",
  context: "B2B diagnostics lab serving clinics",
  bullets: [
    "Built weekly revenue and pipeline reporting in SQL and Power BI for the COO, 3 sales directors and 20 reps of a $108M B2B business",
    "Broke Q2 revenue growth (+12.4% YoY) into order, price and new-customer drivers, showing higher order values were masking a drop in signups",
    "Showed that a customer's first three orders predict lifetime value (top cohort 4.4× the bottom by order 10), which shaped HubSpot retention workflows",
    "Attributed ~$75M of tracked 2025 revenue across sales and marketing touchpoints and reported ROAS, CPA and NRR by channel",
    "Automated lab turnaround alerts with Python, Airflow and Zendesk, cutting 75th-percentile receive-to-approve time by 44 hours (20%)",
    "Built the dbt models and Cube.js metric layer behind a Slack AI analytics assistant now used by 25+ colleagues",
  ],
};

export type VibrantSceneId = "foundation" | "attribution" | "diagnosis" | "crm" | "reporting" | "slack" | "alerts";

export type VibrantScene = {
  id: VibrantSceneId;
  tab: string;
  title: string;
  situation: string;
  action: string;
  result: string;
  caveat?: string;
  metric: Stat;
  tools: string[];
};

export const vibrantScenes: VibrantScene[] = [
  {
    id: "foundation",
    tab: "Data foundation",
    title: "One set of definitions for every report",
    situation: "Commercial reporting had no shared definitions and broke whenever a source schema changed.",
    action:
      "Built Airbyte ingestion, dbt models and a Cube.js metric layer on ClickHouse and BigQuery, and co-wrote data contracts with IT that catch schema changes before they break reports.",
    result: "Fixing the legacy model logic restored visibility into $2.5M of revenue the old models had hidden.",
    caveat: "Restored visibility, not new revenue.",
    metric: { value: "$2.5M", label: "revenue visibility restored", flag: "Restored" },
    tools: ["Airbyte", "dbt", "Cube.js", "BigQuery", "ClickHouse", "Power BI"],
  },
  {
    id: "attribution",
    tab: "Attribution",
    title: "Which touchpoints led to revenue",
    situation: "Channel spend was judged on clicks, not on the revenue each touchpoint led to.",
    action:
      "Built a multi-touch attribution model in SQL and dbt that joins sales and marketing touchpoints to orders, reported in Power BI.",
    result: "About $75M of 2025 revenue now traces to observed touchpoints, and each channel is read through ROAS, CPA and NRR.",
    caveat: "Tracked revenue, not incremental revenue.",
    metric: { value: "~$75M", label: "2025 revenue tracked", flag: "Tracked" },
    tools: ["SQL", "dbt", "Power BI"],
  },
  {
    id: "diagnosis",
    tab: "Growth diagnosis",
    title: "Q2 growth came from price, not more orders",
    situation: "First-half revenue looked healthy, but nobody could say what was driving it.",
    action:
      "Split four markets into orders, average order value and new signups, then tested whether a customer's early spend predicts lifetime value.",
    result:
      "Q2 revenue grew 12.4% to $31.01M on higher order values while orders fell 4.6%. Top early spenders reach 4.4× the lifetime value of the bottom tier by order 10.",
    caveat: "Findings from analysis, not outcomes I caused.",
    metric: { value: "+12.4%", label: "Q2 revenue vs Q2 last year", flag: "Measured" },
    tools: ["SQL", "Python", "Power BI"],
  },
  {
    id: "crm",
    tab: "CRM",
    title: "Warehouse scores in the CRM reps already use",
    situation: "Customer health lived in the warehouse, out of reach of the reps who had to act on it.",
    action:
      "Built an 11-signal customer health framework in Power BI, then synced the scores and account priority tiers into HubSpot with Hightouch.",
    result: "Reps and account owners work from HubSpot fields built on warehouse definitions instead of slide decks.",
    metric: { value: "11", label: "customer health signals", flag: "Live" },
    tools: ["HubSpot", "Hightouch", "dbt", "Power BI"],
  },
  {
    id: "reporting",
    tab: "Reporting",
    title: "Every Monday, one set of numbers",
    situation:
      "Leaders got one-off spreadsheets with different baselines, and a February 2026 pricing change broke year-over-year views.",
    action:
      "Built daily, weekly and monthly revenue emails on 75th-percentile same-weekday baselines, with checks that hold a send when totals don't match the database.",
    result:
      "The COO, 3 sales directors and 20 reps plan from one picture. A reconciliation check also caught a caching bug that overstated year-to-date revenue by $575K.",
    caveat: "The $575K dashboard fix is in an open pull request.",
    metric: { value: "24", label: "leaders and reps on one cadence", flag: "Live" },
    tools: ["SQL", "Python", "Airflow", "BigQuery"],
  },
  {
    id: "slack",
    tab: "Slack AI layer",
    title: "Answers in Slack from governed definitions",
    situation: "Leaders waited on analysts for questions the warehouse could already answer.",
    action:
      "Built the dbt models and Cube.js metric layer behind Viktor AI in Slack, so it reads predefined tables, joins and metrics instead of rediscovering the schema on every question.",
    result: "About 50% fewer tokens per query, and 25+ colleagues use it.",
    metric: { value: "25+", label: "colleagues using it", flag: "Live" },
    tools: ["Cube.js", "dbt", "BigQuery", "Slack"],
  },
  {
    id: "alerts",
    tab: "Lab alerts",
    title: "Stuck samples flagged before they slip",
    situation: "Stuck samples and skipped runs in two clinical labs had no automatic alert.",
    action:
      "Built Python alerts scheduled in Airflow that email the lab managers and open a Zendesk ticket for each issue.",
    result:
      "75th-percentile receive-to-approve time fell from 221 to 177 hours, and run-to-raw-result time fell 64.6%.",
    caveat: "Before and after windows (Aug–Oct 2025 vs Nov 2025–Jan 2026), not a controlled test.",
    metric: { value: "−44h", label: "receive-to-approve, 75th percentile", flag: "Measured" },
    tools: ["Python", "Airflow", "Zendesk API"],
  },
];

/* ---------- Numbers behind each scene visual (all canonical) ---------- */

export const sceneData = {
  foundation: {
    stack: [
      { name: "Airbyte", role: "Ingest", detail: "Pulls each source system into the warehouse on a schedule." },
      { name: "ClickHouse · BigQuery", role: "Warehouse", detail: "Stores the raw data and the modeled tables reports read from." },
      { name: "dbt", role: "Models and tests", detail: "Turns raw tables into tested models, with contracts agreed with IT." },
      { name: "Cube.js", role: "Metric layer", detail: "Defines each metric once, so every report and the Slack assistant return the same number." },
      { name: "Power BI · HubSpot · Slack", role: "Where people read it", detail: "Dashboards, CRM fields and Slack answers all read from the metric layer." },
    ],
  },
  attribution: {
    total: 108,
    tracked: 75,
    metrics: [
      { k: "ROAS", line: "Revenue touched per dollar of spend", calc: "Revenue from touched orders ÷ spend on the channel" },
      { k: "CPA", line: "What it cost to win a new account", calc: "Spend on the channel ÷ new accounts it brought in" },
      { k: "NRR", line: "Did existing customers grow, after churn", calc: "Revenue now from last year's customers ÷ their revenue a year ago" },
    ],
  },
  diagnosis: {
    rows: [
      { label: "Revenue", q1: 22.0, q2: 12.4 },
      { label: "Orders", q1: 6.2, q2: -4.6 },
      { label: "Average order value", q1: 14.9, q2: 17.8 },
    ],
    signups: -36,
    ltv: 4.4,
  },
  crm: {
    flow: ["dbt", "Hightouch", "HubSpot"],
    signals: [
      "Failed to launch",
      "Bundle defector",
      "Ghosted VIP",
      "High ticket volume",
      "Slipping away",
      "Churned",
      "AOV bleed",
      "Margin bleed",
      "VA dependency",
      "Nurture",
      "Healthy",
    ],
    tiers: ["Protect", "Grow", "Re-engage"],
  },
  reporting: {
    rhythm: [
      { name: "Daily", note: "vs the 75th percentile of the same weekday" },
      { name: "Weekly", note: "week over week on the same baseline" },
      { name: "Monthly", note: "year over year, aware of the Feb 2026 pricing change" },
    ],
    audience: [
      { role: "COO", count: 1 },
      { role: "Sales directors", count: 3 },
      { role: "Reps", count: 20 },
    ],
  },
  slack: {
    tokens: { before: 100, after: 50 },
    path: ["Question in Slack", "Viktor AI", "Cube.js metrics", "BigQuery · ClickHouse"],
  },
  alerts: {
    window: "Aug–Oct 2025 vs Nov 2025–Jan 2026",
    flow: ["Detect in Airflow", "Email lab manager", "Zendesk ticket"],
    rows: [
      { label: "Receive to approve", before: 221, after: 177, delta: "−44h · −19.9%" },
      { label: "Run to raw result", before: 41, after: 14.5, delta: "−26.5h · −64.6%" },
    ],
  },
} as const;

/* ---------- Experience (most recent first) ---------- */

export type Role = {
  kind: "role" | "education";
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    kind: "role",
    period: "Jan 2025 – May 2025",
    role: "Business Intelligence Intern",
    company: "Federal Home Loan Bank of Dallas",
    location: "Irving, TX",
    bullets: [
      "Built a member-utilization dashboard in SQL and Power BI that flagged under-active accounts and surfaced $15M+ in lending opportunities",
      "Automated loan-document intake with Power Apps, Power Automate and SQL, cutting processing delays 40%",
      "Added automated eligibility checks and routing to the funding workflow, raising on-time, SLA-compliant disbursements 60%",
    ],
  },
  {
    kind: "education",
    period: "Aug 2023 – May 2025",
    role: "M.S. Business Analytics and Artificial Intelligence (STEM)",
    company: "The University of Texas at Dallas",
    location: "Richardson, TX",
    bullets: [
      "GPA 3.97 · Scholar with High Distinction · Dean's Excellence Scholarship",
      "Coursework in predictive analytics, machine learning, A/B testing and LLMs",
      "Certified Microsoft Data Analyst Associate (DA-100, 2021) and Applied Machine Learning",
    ],
  },
  {
    kind: "role",
    period: "May 2024 – Aug 2024",
    role: "Data Science Intern",
    company: "UST",
    location: "Aliso Viejo, CA",
    bullets: [
      "Built a Prophet demand forecast (RMSE 2.68 on holdout) used for FY25 revenue planning and target setting",
      "Built signal-based lead scoring and routing for SDRs and AEs, lifting conversion 6% and cutting CAC by $300 per user",
      "Partnered with marketing on A/B tests in SQL that found an 8% lift in conversion for the winning campaign variant",
      "Segmented customers into value tiers with K-means clustering to prioritize retention and expansion campaigns",
    ],
  },
  {
    kind: "role",
    period: "Apr 2022 – Jul 2023",
    role: "Associate Analyst II",
    company: "Newell Brands",
    location: "Chennai, India",
    bullets: [
      "Analyzed spend across 100+ partner accounts and refocused coverage on top partners, delivering $2.5M in annual savings",
      "Built Power BI partner scorecards for leadership reviews, raising on-time compliance 20%",
      "Automated partner onboarding requests and approvals with Power Platform, cutting cycle time 50%",
      "Ran Power BI training for 20+ employees, so managers could build and read their own reports",
    ],
  },
  {
    kind: "role",
    period: "Aug 2020 – Apr 2022",
    role: "Programmer Analyst",
    company: "Cognizant Technology Solutions",
    location: "Chennai, India",
    bullets: [
      "Analyzed pricing and consumption data for a utility client, finding 12% higher churn in underpriced regions",
      "Ran root-cause analysis on ServiceNow incidents and redesigned escalation, reducing high-priority SLA breaches 40%",
      "Automated executive reporting from Hadoop (HiveQL) into Power BI, cutting leadership time-to-insight 20%",
      "Replaced static PowerPoint packs with interactive Power BI reports, cutting report update work 90%",
    ],
  },
];

/* ---------- Projects ---------- */

export type MoreWork = { title: string; stat: string; flag: Flag; line: string };

export const moreWork: MoreWork[] = [
  {
    title: "Lab tour event ROI",
    stat: "+$4,072",
    flag: "Measured",
    line: "Typical attending clinic vs a matched lookalike over 120 days, judged on incremental revenue rather than total revenue.",
  },
  {
    title: "Premium cross-sell sizing",
    stat: "~$2.8M/mo",
    flag: "Scenario",
    line: "80% of practices order a single $500+ test. The attach opportunity is a sizing scenario, not booked revenue.",
  },
  {
    title: "HubSpot order workflows",
    stat: "Orders 1–3",
    flag: "Live",
    line: "First, second and third order and report-ready workflows in HubSpot, fed from dbt through Hightouch.",
  },
  {
    title: "Provider email strategy",
    stat: "11.3%",
    flag: "Designed",
    line: "The unsubscribe rate in the best segment led to a two-per-week send cap and six lifecycle series.",
  },
];

export const sideProjects = [
  { title: "COSMO.ai", subtitle: "Chatbot for the UT Dallas website", metric: "87% answer accuracy" },
  { title: "SMART inventory", subtitle: "Demand forecasting and inventory optimization", metric: "7.5% less excess stock" },
  { title: "Cirrhosis outcomes", subtitle: "Multi-class prediction on patient data", metric: "83% accuracy" },
];

/* ---------- Skills (literal tools only) ---------- */

export const skills = [
  { name: "Analysis", items: ["SQL", "Python (pandas)", "Excel", "Forecasting", "Cohort and LTV analysis", "Attribution"] },
  { name: "BI and reporting", items: ["Power BI", "DAX", "KPI design", "Executive dashboards", "Automated reporting"] },
  { name: "Data stack", items: ["dbt", "Airflow", "Airbyte", "BigQuery", "ClickHouse", "Cube.js", "SQL Server", "MySQL"] },
  { name: "CRM, ML and AI", items: ["HubSpot", "Hightouch", "Zendesk API", "Prophet", "K-means", "XGBoost", "Claude", "Cursor"] },
];

/**
 * Words that show a skill was used, matched against scene tools and text, and experience bullets.
 * Skills not listed here are matched on their own name.
 */
export const skillKeys: Record<string, string[]> = {
  "Python (pandas)": ["python"],
  Forecasting: ["forecast"],
  "Cohort and LTV analysis": ["lifetime value"],
  Attribution: ["attribution", "attributed"],
  "KPI design": ["scorecard", "kpi"],
  "Executive dashboards": ["dashboard", "executive reporting"],
  "Automated reporting": ["automated", "automat"],
  "Zendesk API": ["zendesk"],
  "K-means": ["k-means"],
  Claude: [],
  Cursor: [],
};
