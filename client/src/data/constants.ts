export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Community", href: "/community" },
  { label: "For Organisations", href: "/for-organisations" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export type Program = {
  name: string;
  description: string;
  audience: string;
  date: string;
  status: "upcoming" | "open" | "past" | "planned";
  category: "students" | "professionals" | "founders" | "corporate" | "all";
};

export const programs: Program[] = [
  {
    name: "AI Summer Camp",
    description:
      "Hands-on AI learning for students and teens. Explore machine learning, automation, and real-world AI tools in an intensive, project-based environment.",
    audience: "Students & Teens",
    date: "Coming Soon",
    status: "planned",
    category: "students",
  },
  {
    name: "AI Bootcamp",
    description:
      "Practical AI upskilling for students, freelancers, and professionals. Learn to build, deploy, and monetise AI-powered workflows and agentic systems.",
    audience: "Students, Freelancers & Professionals",
    date: "Batch 01 — Open",
    status: "open",
    category: "professionals",
  },
  {
    name: "YMF Buildathon",
    description:
      "A hands-on challenge where builders create real AI-powered projects. Compete, collaborate, and showcase your work to industry partners.",
    audience: "Builders & Developers",
    date: "Coming Soon",
    status: "planned",
    category: "all",
  },
  {
    name: "YMF Launchpad",
    description:
      "Support for early-stage founders and project teams moving from idea to execution. Mentorship, resources, and community access included.",
    audience: "Founders & Early-Stage Teams",
    date: "Coming Soon",
    status: "planned",
    category: "founders",
  },
  {
    name: "Corporate AI Training",
    description:
      "Customised AI awareness sessions and tools training for teams and organisations. Build AI literacy across your workforce.",
    audience: "Teams & Organisations",
    date: "On Request",
    status: "open",
    category: "corporate",
  },
  {
    name: "University Innovation Program",
    description:
      "Structured AI and innovation programs for universities and educational institutions, including workshops, buildathons, and club enablement.",
    audience: "Universities & Institutions",
    date: "On Request",
    status: "open",
    category: "corporate",
  },
];

export type Event = {
  name: string;
  description: string;
  type: "workshop" | "meetup" | "bootcamp" | "buildathon" | "summit" | "networking" | "other";
  date: string;
  location: string;
  status: "upcoming" | "past";
  recap?: string;
};

export const events: Event[] = [
  {
    name: "AI & Automation Meetup",
    description:
      "A casual networking session for AI enthusiasts, builders, and professionals in Islamabad.",
    type: "meetup",
    date: "Coming Soon",
    location: "Islamabad",
    status: "upcoming",
  },
  {
    name: "YMF Buildathon 2025",
    description:
      "Teams compete to build AI-powered solutions for real-world challenges, judged by industry mentors.",
    type: "buildathon",
    date: "Coming Soon",
    location: "DHA-2, Islamabad",
    status: "upcoming",
  },
  {
    name: "AI Tools Workshop",
    description:
      "A practical hands-on session exploring the latest AI tools for productivity, business automation, and creative work.",
    type: "workshop",
    date: "April 2025",
    location: "Islamabad",
    status: "past",
    recap: "Over 60 participants learned to use AI tools for real-world productivity and business use cases.",
  },
  {
    name: "Young Founders Networking Night",
    description:
      "An evening bringing together student founders, startup teams, and ecosystem partners.",
    type: "networking",
    date: "March 2025",
    location: "Based Coworking, Islamabad",
    status: "past",
    recap: "40+ founders and builders connected with investors, mentors, and ecosystem partners.",
  },
];

export type Partner = {
  name: string;
  category:
    | "technology"
    | "venue"
    | "community"
    | "university"
    | "corporate"
    | "media"
    | "ecosystem";
  url?: string;
};

export const partners: Partner[] = [
  { name: "Replit", category: "technology" },
  { name: "Vyro", category: "technology" },
  { name: "Based Coworking", category: "venue" },
  { name: "Labourites Coworking", category: "venue" },
  { name: "Society Circle", category: "community" },
  { name: "Zindigi Prize", category: "ecosystem" },
  { name: "Arfa Karim Fellowship Program", category: "ecosystem" },
  { name: "Elements Interactive", category: "community" },
  { name: "Grey Factor", category: "media" },
  {
    name: "Islamabad Women Chamber of Commerce and Industries",
    category: "corporate",
  },
  { name: "Markaz Technologies", category: "technology" },
];

export type ImpactStat = {
  value: string;
  label: string;
};

export const impactStats: ImpactStat[] = [
  { value: "20+", label: "Events Hosted" },
  { value: "1,000+", label: "Community Members" },
  { value: "8+", label: "Partners & Collaborators" },
  { value: "Multiple", label: "Programs Delivered" },
];

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  image?: string;
  linkedin?: string;
  memberType?: string;
};

export const teamMembers: TeamMember[] = [
  { name: "Muhammad Ibrahim Saeed", role: "Founder & CEO", bio: "Leading YMF's mission to build Pakistan's next generation of AI builders, professionals, and founders.", memberType: "team" },
  { name: "Yousaf Ahmed Malik", role: "CTO", bio: "Driving the technical vision and infrastructure behind YMF's platforms and programs.", memberType: "team" },
  { name: "Ateeb Ahmed", role: "Engineering Lead", bio: "Building and maintaining the tools and systems that power YMF's operations and community.", memberType: "team" },
  { name: "Abdullah Tariq", role: "Data Community Lead", bio: "Cultivating YMF's data community and connecting members with opportunities in data and analytics.", memberType: "team" },
  { name: "Ajmal Khan", role: "Data Community Co-Lead", bio: "Supporting the growth of YMF's data community through events, resources, and peer learning.", memberType: "team" },
  { name: "Saif Ur Rehman", role: "AI Community Lead", bio: "Driving YMF's AI community initiatives and helping members navigate the AI landscape.", memberType: "team" },
  { name: "Arsalan Akram", role: "Cyber Security Community Lead", bio: "Leading YMF's cyber security community and raising awareness of digital security across Pakistan.", memberType: "team" },
  { name: "Ibtisam Babar", role: "Focal Person on Fintech — Prime Minister's Youth Program", bio: "Bridging YMF with Pakistan's national fintech and youth policy agenda.", memberType: "advisor" },
  { name: "Hamza Ayub", role: "Replit Ambassador", bio: "Connecting YMF with the global builder ecosystem through Replit's ambassador network.", memberType: "advisor" },
];

export const membershipBenefits = [
  "Access to the YMF community",
  "Curated jobs and opportunities",
  "Discounts with partner vendors",
  "Discounted access to events, workshops, and bootcamps",
  "Priority access to annual summits",
];

export const membershipFee = "$20";

export const organisationServices = [
  "AI awareness sessions",
  "AI tools training",
  "AI bootcamps",
  "Buildathon execution",
  "University innovation programs",
  "Youth engagement campaigns",
  "Corporate training and consultancy",
];
