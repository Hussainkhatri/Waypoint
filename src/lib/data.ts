/* ------------------------------------------------------------------ */
/*  Central content for the Waypoint prototype.                        */
/*  Everything here is easy to edit as the organization evolves.       */
/*  Nothing below is a claim about live product state.                 */
/* ------------------------------------------------------------------ */

export const ORG = {
  name: "Waypoint",
  note: "working name",
  email: "desk.waypoint@gmail.com",
  status: "Early-stage · building in public",
};

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "For Students", href: "#students" },
  { label: "For Startups", href: "#startups" },
  { label: "Opportunities", href: "#ecosystem" },
  { label: "About", href: "#belief" },
];

export const HERO_ROUTE = [
  { id: "goal", label: "Student goal", sub: "what you're aiming at", x: 110, y: 90 },
  { id: "roadmap", label: "Roadmap", sub: "what to do next", x: 336, y: 128 },
  { id: "opps", label: "Opportunities", sub: "filtered to you", x: 142, y: 216 },
  { id: "projects", label: "Projects", sub: "real constraints", x: 356, y: 296 },
  { id: "experience", label: "Experience", sub: "work that teaches", x: 128, y: 384 },
  { id: "proof", label: "Proof", sub: "evidence of ability", x: 348, y: 462 },
  { id: "next", label: "Next opportunity", sub: "the loop repeats", x: 196, y: 544 },
];

export const TICKER_ITEMS = [
  "Internships",
  "Scholarships",
  "Competitions",
  "Hackathons",
  "Research",
  "Events",
  "Fellowships",
  "Mentorship",
  "Startup projects",
  "Real-world challenges",
];

export const STUDENT_VOICES = [
  "I want to get into a great university.",
  "I want to build something real.",
  "I want research experience.",
  "I want an internship.",
  "I want to compete at something.",
  "I want to meet people doing serious work.",
];

export const FRAGMENTS = [
  { title: "47 open tabs", body: "Opportunities scattered across sites, group chats and PDFs." },
  { title: "A spreadsheet of maybes", body: "Deadlines without context, filters, or a sense of what fits." },
  { title: "\u201CJust network more\u201D", body: "Advice with no starting point and no map." },
  { title: "\u201CRequires prior experience\u201D", body: "The entry-level paradox, applied to students." },
  { title: "Luck-based access", body: "Who you know still decides too much of what you get to try." },
];

export const PILLARS = [
  {
    num: "01",
    name: "Discover",
    desc: "Opportunities matched to your goals — internships, competitions, research, scholarships, projects — instead of a firehose of links.",
    status: "In research",
  },
  {
    num: "02",
    name: "Act",
    desc: "Clear next steps for each path: what to prepare, what's actually worth doing, and how to start without prior experience.",
    status: "In design",
  },
  {
    num: "03",
    name: "Prove",
    desc: "Real work — with startups and on real challenges — that becomes evidence of what you can do.",
    status: "Coming later",
  },
];

export const STEPS = [
  { num: "01", title: "Tell us your goals", body: "Interests, stage, and what you're aiming for. Two minutes — no essay." },
  { num: "02", title: "Discover what fits you", body: "Opportunities and paths filtered to your goals — not a generic list." },
  { num: "03", title: "Take action", body: "Apply, build, compete, research. We point you to the starting line." },
  { num: "04", title: "Build real experience", body: "Projects and real-world work that teach you more than any tutorial." },
  { num: "05", title: "Keep progressing", body: "Your work stacks into proof. Proof opens better opportunities. Repeat." },
];

export const CATEGORIES = [
  { icon: "briefcase", name: "Internships", desc: "Real roles inside small, serious teams." },
  { icon: "award", name: "Scholarships", desc: "Funding you're actually eligible for." },
  { icon: "trophy", name: "Competitions", desc: "From olympiads to case challenges." },
  { icon: "braces", name: "Hackathons", desc: "Ship something in a weekend." },
  { icon: "flask", name: "Research", desc: "Assist real projects. Learn how knowledge is made." },
  { icon: "calendar", name: "Events", desc: "Talks, summits and meetups worth your weekend." },
  { icon: "pennant", name: "Fellowships", desc: "Funded programs that accelerate a path." },
  { icon: "compass", name: "Mentorship", desc: "People a few steps ahead — not gurus." },
  { icon: "rocket", name: "Startup projects", desc: "Scoped problems from real companies." },
  { icon: "target", name: "Real-world challenges", desc: "Open problems that need new hands." },
] as const;

export const PIPELINE = [
  "A startup has a problem",
  "The opportunity is defined",
  "Relevant students discover it",
  "Students do the work",
  "The startup reviews the outcome",
  "The student gains real experience",
];

export const STUDENT_BENEFITS = [
  "Find opportunities relevant to your goals — not noise",
  "Discover things you didn't know existed",
  "Understand what to do next at your exact stage",
  "Build meaningful projects with real constraints",
  "Gain experience without already having experience",
  "Connect with mentors and ambitious peers",
  "Build evidence of what you can actually do",
];

/* Clearly labelled example content — not live listings */
export const MOCK_FEED = [
  {
    title: "Research assistant — computational biology lab",
    meta: "Remote · 6 hrs/week",
    matches: ["Biology", "Python"],
  },
  {
    title: "48h climate hackathon",
    meta: "Berlin + online · this spring",
    matches: ["Design", "ML"],
  },
  {
    title: "Startup project — onboarding flow audit",
    meta: "3 weeks · scoped brief",
    matches: ["Product", "Frontend"],
  },
];

export const STARTUP_STANDARDS = [
  "Legitimate opportunities only — reviewed as the system develops",
  "Clear expectations and a defined scope of work",
  "Students treated fairly, with terms stated upfront",
  "Compensation or exchange made explicit — no vague promises",
  "Every submission checked by our team before it reaches students",
];

export const STARTUP_FLOW = [
  "Submit a real problem or scoped project",
  "We match it to relevant students",
  "You review the outcome",
  "You meet emerging talent — early",
];

export const STUDENT_FLOW = [
  "Discover projects that fit your skills",
  "Do real work, with real feedback",
  "Ship something you can point to",
  "Turn the outcome into proof",
];

/* ---------------- student onboarding (prototype) ---------------- */

export const ONBOARDING = {
  interests: ["Technology", "Science & research", "Business & startups", "Design", "Writing & media", "Social impact", "Finance", "Engineering", "Arts", "Not sure yet"],
  goals: [
    "Get into a competitive university",
    "Become excellent in a specific field",
    "Build meaningful projects",
    "Gain real-world experience",
    "Do research",
    "Find an internship",
    "Compete — hackathons & competitions",
    "Find scholarships & funding",
  ],
  years: ["High school — early years", "High school — final years", "University — first half", "University — second half", "Gap year / other"],
  skills: ["Programming", "Design", "Writing", "Data analysis", "Public speaking", "Video editing", "Math", "Biology / lab work", "Marketing", "Leadership"],
  opportunities: ["Internships", "Scholarships", "Competitions", "Hackathons", "Research", "Events", "Fellowships", "Mentorship", "Startup projects"],
  time: ["Under 2 hrs / week", "2–5 hrs / week", "5–10 hrs / week", "10+ hrs / week"],
};

/* ---------------- startup onboarding (prototype) ---------------- */

export const STARTUP_FORM_OPTIONS = {
  durations: ["Under 2 weeks", "2–6 weeks", "1–3 months", "3–6 months", "Ongoing / flexible"],
  projectTypes: ["Scoped project", "Internship", "Open challenge", "Research collaboration", "Other"],
  terms: ["Paid", "Stipend", "Prize / reward", "Unpaid — with mentorship & credit", "To be discussed"],
};
