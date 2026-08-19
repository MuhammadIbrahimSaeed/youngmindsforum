import { db } from "./db";
import { programs, events, partners, teamMembers, impactStats } from "@shared/schema";
import { sql, eq } from "drizzle-orm";

const defaultPrograms = [
  {
    name: "AI Summer Camp",
    description: "Hands-on AI learning for students and teens. Explore machine learning, automation, and real-world AI tools in an intensive, project-based environment.",
    audience: "Students & Teens",
    date: "Coming Soon",
    status: "planned",
    category: "students",
    sortOrder: 1,
    duration: "2 Weeks",
    format: "In-Person",
    location: "Islamabad",
    price: "TBA",
    highlights: [
      "Build and demo your own AI project",
      "Learn from industry practitioners and mentors",
      "Explore machine learning, computer vision, and NLP",
      "Certificate of completion from YMF",
      "Networking with peers from across Pakistan",
    ],
    curriculum: [
      "Introduction to AI and Machine Learning",
      "Python for AI — tools and libraries",
      "Supervised vs. Unsupervised Learning",
      "Computer Vision and Image Recognition",
      "Natural Language Processing basics",
      "Building AI-powered apps",
      "Demo Day and project showcase",
    ],
  },
  {
    name: "AI Bootcamp",
    description: "Practical AI upskilling for students, freelancers, and professionals. Learn to build, deploy, and monetise AI-powered workflows and agentic systems.",
    audience: "Students, Freelancers & Professionals",
    date: "Batch 01 — Open",
    status: "open",
    category: "professionals",
    sortOrder: 2,
    duration: "6 Weeks",
    format: "Hybrid",
    location: "Islamabad",
    price: "PKR 15,000",
    highlights: [
      "Live sessions with hands-on labs every week",
      "Build and deploy real AI-powered workflows",
      "Learn agentic AI systems and automation pipelines",
      "Access to YMF community and alumni network",
      "Certificate issued on completion",
    ],
    curriculum: [
      "Foundations of AI and LLMs",
      "Prompt engineering and advanced prompting",
      "AI APIs — OpenAI, Anthropic, Gemini",
      "Building agentic workflows with tools",
      "Automation with n8n and Zapier",
      "Deploying AI apps (Replit, Vercel, Railway)",
      "Freelancing and monetising AI skills",
      "Capstone project",
    ],
  },
  {
    name: "YMF Buildathon",
    description: "A hands-on challenge where builders create real AI-powered projects. Compete, collaborate, and showcase your work to industry partners.",
    audience: "Builders & Developers",
    date: "Coming Soon",
    status: "planned",
    category: "all",
    sortOrder: 3,
    duration: "48 Hours",
    format: "In-Person",
    location: "Islamabad",
    price: "Free",
    highlights: [
      "Build a working AI product in 48 hours",
      "Prizes and recognition from industry judges",
      "Mentorship from YMF advisors during the event",
      "Demo your project to ecosystem partners",
      "Open to all skill levels — solo or team entry",
    ],
    curriculum: [
      "Opening keynote and problem briefs",
      "Team formation and ideation workshop",
      "Build sprint — 36 hours of hacking",
      "Mentor check-in sessions",
      "Final presentations and demo pitches",
      "Awards and closing ceremony",
    ],
  },
  {
    name: "YMF Launchpad",
    description: "Support for early-stage founders and project teams moving from idea to execution. Mentorship, resources, and community access included.",
    audience: "Founders & Early-Stage Teams",
    date: "Coming Soon",
    status: "planned",
    category: "founders",
    sortOrder: 4,
    duration: "8 Weeks",
    format: "Hybrid",
    location: "Islamabad",
    price: "TBA",
    highlights: [
      "1-on-1 mentorship from experienced founders",
      "Access to YMF partner network and resources",
      "Structured curriculum from idea to first customers",
      "Pitch practice and investor introductions",
      "Ongoing community support post-program",
    ],
    curriculum: [
      "Idea validation and problem-solution fit",
      "Customer discovery interviews",
      "Building an MVP on a budget",
      "Go-to-market strategy and early traction",
      "Founder storytelling and pitching",
      "Financial basics for founders",
      "Demo Day preparation",
    ],
  },
  {
    name: "Corporate AI Training",
    description: "Customised AI awareness sessions and tools training for teams and organisations. Build AI literacy across your workforce.",
    audience: "Teams & Organisations",
    date: "On Request",
    status: "open",
    category: "corporate",
    sortOrder: 5,
    duration: "Custom",
    format: "On Request",
    location: "On-site or Online",
    price: "Custom Pricing",
    highlights: [
      "Tailored curriculum for your team's specific needs",
      "Delivered by YMF AI practitioners",
      "Half-day, full-day, or multi-session formats available",
      "Practical tools your team can use immediately",
      "Follow-up resources and implementation support",
    ],
    curriculum: [
      "AI landscape — what's real, what's hype",
      "AI tools for productivity and workflows",
      "ChatGPT, Copilot, and LLM-powered tools",
      "Automating repetitive tasks with AI",
      "Data privacy and responsible AI use",
      "Use-case discovery for your organisation",
    ],
  },
  {
    name: "University Innovation Program",
    description: "Structured AI and innovation programs for universities and educational institutions, including workshops, buildathons, and club enablement.",
    audience: "Universities & Institutions",
    date: "On Request",
    status: "open",
    category: "corporate",
    sortOrder: 6,
    duration: "Custom",
    format: "In-Person",
    location: "On-campus",
    price: "Custom Pricing",
    highlights: [
      "End-to-end program design and delivery",
      "Speaker sessions, workshops, and buildathons",
      "AI club setup and enablement support",
      "Co-branding and certification opportunities",
      "Ongoing partnership with YMF community",
    ],
    curriculum: [
      "AI fundamentals and emerging technologies",
      "Innovation and entrepreneurship mindsets",
      "Project-based learning workshops",
      "Campus Buildathon or Hackathon",
      "Industry guest sessions and panels",
      "Club leadership and sustainability",
    ],
  },
];

const defaultEvents = [
  { name: "AI & Automation Meetup", description: "A casual networking session for AI enthusiasts, builders, and professionals in Islamabad.", type: "meetup", date: "Coming Soon", location: "Islamabad", status: "upcoming", recap: null, images: null, sortOrder: 1 },
  { name: "YMF Buildathon 2025", description: "Teams compete to build AI-powered solutions for real-world challenges, judged by industry mentors.", type: "buildathon", date: "Coming Soon", location: "Islamabad", status: "upcoming", recap: null, images: null, sortOrder: 2 },
  { name: "AI Tools Workshop", description: "A practical hands-on session exploring the latest AI tools for productivity, business automation, and creative work.", type: "workshop", date: "April 2025", location: "Islamabad", status: "past", recap: "Over 60 participants learned to use AI tools for real-world productivity and business use cases.", images: [
    "https://picsum.photos/seed/ymf-workshop-1/800/600",
    "https://picsum.photos/seed/ymf-workshop-2/800/600",
    "https://picsum.photos/seed/ymf-workshop-3/800/600",
    "https://picsum.photos/seed/ymf-workshop-4/800/600",
    "https://picsum.photos/seed/ymf-workshop-5/800/600",
    "https://picsum.photos/seed/ymf-workshop-6/800/600",
  ], sortOrder: 3 },
  { name: "Young Founders Networking Night", description: "An evening bringing together student founders, startup teams, and ecosystem partners.", type: "networking", date: "March 2025", location: "Based Coworking, Islamabad", status: "past", recap: "40+ founders and builders connected with investors, mentors, and ecosystem partners.", images: [
    "https://picsum.photos/seed/ymf-founders-1/800/600",
    "https://picsum.photos/seed/ymf-founders-2/800/600",
    "https://picsum.photos/seed/ymf-founders-3/800/600",
    "https://picsum.photos/seed/ymf-founders-4/800/600",
  ], sortOrder: 4 },
];

const defaultPartners = [
  { name: "Replit", category: "technology", url: null, sortOrder: 1 },
  { name: "Vyro", category: "technology", url: null, sortOrder: 2 },
  { name: "Based Coworking", category: "venue", url: null, sortOrder: 3 },
  { name: "Labourites Coworking", category: "venue", url: null, sortOrder: 4 },
  { name: "Society Circle", category: "community", url: null, sortOrder: 5 },
  { name: "Zindigi Prize", category: "ecosystem", url: null, sortOrder: 6 },
  { name: "Arfa Karim Fellowship Program", category: "ecosystem", url: null, sortOrder: 7 },
  { name: "Elements Interactive", category: "community", url: null, sortOrder: 8 },
  { name: "Grey Factor", category: "media", url: null, sortOrder: 9 },
  { name: "Islamabad Women Chamber of Commerce and Industries", category: "corporate", url: null, sortOrder: 10 },
  { name: "Markaz Technologies", category: "technology", url: null, sortOrder: 11 },
];

const defaultTeam = [
  { name: "Muhammad Ibrahim Saeed", role: "Founder & CEO", bio: null, image: null, linkedin: null, memberType: "team", sortOrder: 1 },
  { name: "Yousaf Ahmed Malik", role: "CTO", bio: null, image: null, linkedin: null, memberType: "team", sortOrder: 2 },
  { name: "Ateeb Ahmed", role: "Engineering Lead", bio: null, image: null, linkedin: null, memberType: "team", sortOrder: 3 },
  { name: "Abdullah Tariq", role: "Data Community Lead", bio: null, image: null, linkedin: null, memberType: "team", sortOrder: 4 },
  { name: "Ajmal Khan", role: "Data Community Co-Lead", bio: null, image: null, linkedin: null, memberType: "team", sortOrder: 5 },
  { name: "Saif Ur Rehman", role: "AI Community Lead", bio: null, image: null, linkedin: null, memberType: "team", sortOrder: 6 },
  { name: "Arsalan Akram", role: "Cyber Security Community Lead", bio: null, image: null, linkedin: null, memberType: "team", sortOrder: 7 },
  { name: "Ibtisam Babar", role: "Focal Person on Fintech — Prime Minister's Youth Program", bio: null, image: null, linkedin: null, memberType: "advisor", sortOrder: 101 },
  { name: "Hamza Ayub", role: "Replit Ambassador", bio: null, image: null, linkedin: null, memberType: "advisor", sortOrder: 102 },
];

const defaultStats = [
  { value: "20+", label: "Events Hosted", sortOrder: 1 },
  { value: "1,000+", label: "Community Members", sortOrder: 2 },
  { value: "8+", label: "Partners & Collaborators", sortOrder: 3 },
  { value: "Multiple", label: "Programs Delivered", sortOrder: 4 },
];

export async function seedIfEmpty() {
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(programs);
  if (count > 0) {
    await syncTeam();
    await syncProgramDetails();
    await syncEventImages();
    return;
  }

  console.log("[seed] Tables empty — seeding default content…");
  await db.insert(programs).values(defaultPrograms);
  await db.insert(events).values(defaultEvents);
  await db.insert(partners).values(defaultPartners);
  await db.insert(teamMembers).values(defaultTeam);
  await db.insert(impactStats).values(defaultStats);
  console.log("[seed] Done.");
}

async function syncProgramDetails() {
  const existing = await db.select().from(programs);
  const needsUpdate = existing.some((p) => p.highlights === null || p.highlights === undefined);
  if (!needsUpdate) return;

  console.log("[seed] Enriching programs with detail content…");
  for (const seed of defaultPrograms) {
    const match = existing.find((p) => p.name === seed.name);
    if (match && (match.highlights === null || match.highlights === undefined)) {
      await db
        .update(programs)
        .set({
          duration: seed.duration ?? null,
          format: seed.format ?? null,
          location: seed.location ?? null,
          price: seed.price ?? null,
          highlights: seed.highlights ?? null,
          curriculum: seed.curriculum ?? null,
        })
        .where(eq(programs.id, match.id));
    }
  }
  console.log("[seed] Programs enriched.");
}

async function syncEventImages() {
  const existing = await db.select().from(events);
  const needsUpdate = existing.some((e) => e.images === null || e.images === undefined);
  if (!needsUpdate) return;

  console.log("[seed] Adding placeholder images to past events…");
  for (const seed of defaultEvents) {
    if (!seed.images) continue;
    const match = existing.find((e) => e.name === seed.name);
    if (match && (match.images === null || match.images === undefined)) {
      await db
        .update(events)
        .set({ images: seed.images })
        .where(eq(events.id, match.id));
    }
  }
  console.log("[seed] Event images synced.");
}

async function syncTeam() {
  const [{ teamCount }] = await db.select({ teamCount: sql<number>`count(*)::int` }).from(teamMembers);
  const hasPlaceholder = await db.select().from(teamMembers).where(eq(teamMembers.name, "YMF Team")).limit(1);
  if (hasPlaceholder.length > 0 || teamCount === 0) {
    console.log("[seed] Replacing placeholder team with real members…");
    await db.delete(teamMembers);
    await db.insert(teamMembers).values(defaultTeam);
    console.log("[seed] Team synced.");
  }
}
