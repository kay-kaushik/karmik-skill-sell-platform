export type Skill = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  tags: string[];
  glyph: string; // single-char mark drawn in the card
  featured?: boolean;
};

export const skills: Skill[] = [
  {
    slug: "resume-rewriter",
    name: "ResumeRewriter",
    tagline: "Turns a flat CV into an interview magnet.",
    description:
      "Feed it your resume and a job link. It rewrites bullet-by-bullet against the role, quantifies your impact, and matches the language the ATS is scanning for.",
    price: 19,
    tags: ["career", "writing"],
    glyph: "✺",
    featured: true,
  },
  {
    slug: "interview-prep-coach",
    name: "InterviewPrepCoach",
    tagline: "A mock interviewer that knows the company.",
    description:
      "Generates role-specific questions, drills your STAR answers, and gives blunt feedback on the stuff that loses offers. The skill that landed me $7k+ in interview wins.",
    price: 29,
    tags: ["career", "agent"],
    glyph: "◈",
    featured: true,
  },
  {
    slug: "job-match-agent",
    name: "JobMatchAgent",
    tagline: "Stop scrolling boards. Get matched.",
    description:
      "Reads a live feed from Indeed and Seek, scores every listing against your profile, and surfaces only the roles actually worth your time — with a fit rationale for each.",
    price: 29,
    tags: ["agent", "search"],
    glyph: "❖",
  },
  {
    slug: "cold-email-writer",
    name: "ColdEmailWriter",
    tagline: "Recruiter replies, not read-receipts.",
    description:
      "Researches the person, writes a short, human outreach email with a real hook, and drafts the follow-up cadence. Pastes straight into your inbox.",
    price: 9,
    tags: ["writing", "outreach"],
    glyph: "✶",
  },
  {
    slug: "salary-negotiator",
    name: "SalaryNegotiator",
    tagline: "Know your number. Hold the line.",
    description:
      "Benchmarks the offer against market data, scripts your counter word-for-word, and rehearses the awkward parts so you don't leave money on the table.",
    price: 19,
    tags: ["career", "strategy"],
    glyph: "✷",
  },
  {
    slug: "linkedin-storyteller",
    name: "LinkedInStoryteller",
    tagline: "Build the audience that brings the offers.",
    description:
      "Turns your week into posts that sound like you — not LinkedIn. Plans the arc, writes the hooks, and keeps you consistent without the cringe.",
    price: 19,
    tags: ["writing", "audience"],
    glyph: "❂",
  },
];
