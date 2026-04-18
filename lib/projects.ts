export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  outcome: string;
  role: string;
  year: string;
  team: string;
  tags: ReadonlyArray<"UX Research" | "UI Design" | "Fintech" | "Consumer" | "Gaming" | "Ed-tech" | "Startup">;
  featured?: boolean;
  content?: CaseStudyContent;
};

export type CaseStudyContent = {
  context: string;
  goals: ReadonlyArray<string>;
  problems: ReadonlyArray<string>;
  decisions: ReadonlyArray<{ title: string; body: string }>;
  process: ReadonlyArray<string>;
  result: string;
  learnings: ReadonlyArray<string>;
};

export const projects: ReadonlyArray<Project> = [
  {
    slug: "revolut-banking",
    title: "Making digital banking fun",
    subtitle: "Research-led redesign across four banking products",
    summary:
      "Handling four products in parallel with product, engineering, and stakeholders to reshape how first-time users meet a digital bank.",
    outcome: "10,000+ first-month downloads after launch",
    role: "Lead UX Researcher",
    year: "2024",
    team: "4 designers, 6 engineers, 2 PMs",
    tags: ["UX Research", "UI Design", "Fintech"],
    featured: true,
    content: {
      context:
        "Four banking products — SME, Buyer, Trade, Youth — shipped on parallel tracks. User feedback was scattered across support tickets, app store reviews, and one-off interviews. No single source of truth.",
      goals: [
        "Centralise user research across four product teams",
        "Set a baseline on activation and completion rates",
        "Give engineering a feedback loop they would actually use",
      ],
      problems: [
        "Feedback lived in three tools; nobody owned it.",
        "No shared definition of activation across products.",
        "Research synthesis ran two weeks behind release cycles.",
      ],
      decisions: [
        {
          title: "One research hub",
          body: "Built a central Notion database tagged by product, severity, and journey stage. Every interview, ticket, and store review landed in the same place.",
        },
        {
          title: "Weekly insight digest",
          body: "Replaced ad-hoc Slack dumps with a one-page Monday digest. Read by design, product, and engineering leads.",
        },
        {
          title: "Shared activation metric",
          body: "Aligned the four teams on a single activation event per product, tied to dashboard reporting.",
        },
      ],
      process: [
        "Discovery across four products: 32 interviews in three weeks.",
        "Stakeholder mapping with each PM to identify decision owners.",
        "Synthesis workshops with design + engineering, not just design.",
        "Closed the loop: shipped changes referenced the interview ID they came from.",
      ],
      result:
        "The first product relaunched mid-quarter and reached 10,000 downloads in month one. More importantly, the research hub became how the org talks about users — still in use across four teams today.",
      learnings: [
        "Research only lands if engineering reads it. Build for them first.",
        "A shared metric beats a better one every time.",
        "One page beats ten slides for cross-functional updates.",
      ],
    },
  },
  {
    slug: "findmyfood",
    title: "FindMyFood — never miss home",
    subtitle: "Helping international students find food that tastes like home",
    summary:
      "A discovery app for students abroad who struggle to find authentic cuisine from their home country in unfamiliar cities.",
    outcome: "Capstone project · 94% task success in usability tests",
    role: "UI Designer",
    year: "2023",
    team: "Solo",
    tags: ["UI Design", "Consumer"],
    featured: true,
  },
  {
    slug: "scaleflow",
    title: "ScaleFlow — content creation platform",
    subtitle: "Organising work for freelancers, creators, and agencies",
    summary:
      "A platform that brings briefs, projects, and deadlines together so small creative teams stop losing work between tools.",
    outcome: "Design handed to dev · shipped in private beta",
    role: "UI Designer",
    year: "2024",
    team: "2 designers, 3 engineers",
    tags: ["UI Design", "Startup"],
    featured: true,
  },
  {
    slug: "wellness-app",
    title: "A calmer lifestyle app",
    subtitle: "Sustainability, wellbeing, and less noise",
    summary:
      "A lifestyle companion designed around restraint — small daily actions, no streak pressure, no dopamine loops.",
    outcome: "Concept shipped to prototype testing",
    role: "UI Designer",
    year: "2023",
    team: "Solo",
    tags: ["UI Design", "Consumer"],
  },
  {
    slug: "ed-tech-game",
    title: "Teaching kids emotional intelligence",
    subtitle: "An ed-tech game built around a cultural vocabulary",
    summary:
      "Research-led game design using a custom database of words and emotions, validated with kids, parents, and teachers.",
    outcome: "Playable prototype · tested with 40+ children",
    role: "UX Researcher",
    year: "2023",
    team: "3 designers, 2 educators",
    tags: ["UX Research", "Ed-tech", "Gaming"],
  },
  {
    slug: "sports-betting",
    title: "Gamifying sports betting",
    subtitle: "Prioritising what matters in a noisy product",
    summary:
      "Competitor teardown and user interviews to cut features, surface the essentials, and make the product feel lighter.",
    outcome: "Reduced core flow from 7 to 4 steps",
    role: "UX Researcher",
    year: "2023",
    team: "2 researchers, 1 PM",
    tags: ["UX Research", "Consumer"],
  },
  {
    slug: "startup-research-system",
    title: "The stairs to users' hearts",
    subtitle: "Setting up a research system for an early-stage startup",
    summary:
      "Built a repeatable research practice from zero: inbound customer feedback, scheduled interviews, and a shared insights channel.",
    outcome: "Research cadence shipped · adopted org-wide",
    role: "UX Researcher",
    year: "2022",
    team: "Solo, reporting to CEO",
    tags: ["UX Research", "Startup"],
  },
  {
    slug: "consumer-tech-ux",
    title: "The impact of UX on consumer tech",
    subtitle: "From content intern to lead UX researcher",
    summary:
      "A personal study of how small UX choices shape trust, retention, and everyday use across the apps people live inside.",
    outcome: "Published internal report · adopted in onboarding",
    role: "UX Researcher",
    year: "2022",
    team: "Solo",
    tags: ["UX Research", "Consumer"],
  },
  {
    slug: "heineken",
    title: "Heineken — consumer research",
    subtitle: "Behavioural study across bars and off-trade",
    summary:
      "Mixed-method research on how consumers choose between brands in environments where the brand has seconds to matter.",
    outcome: "Findings informed Q4 campaign brief",
    role: "UX Researcher",
    year: "2022",
    team: "3 researchers",
    tags: ["UX Research", "Consumer"],
  },
  {
    slug: "games-from-scratch",
    title: "Games from scratch",
    subtitle: "Concept validation for a new studio",
    summary:
      "Game psychology, market scan, and player interviews to validate two early concepts before a single frame was drawn.",
    outcome: "One concept greenlit · one cut before prototype",
    role: "UX Researcher",
    year: "2023",
    team: "2 researchers, 1 creative director",
    tags: ["UX Research", "Gaming"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects(): ReadonlyArray<Project> {
  return projects.filter((p) => p.featured);
}
