import { definePage, type SeoPage, type TeamProfile } from "@/lib/content/types";

const FUJIFENIX_DEVELOPERS_URL = "https://fujifenix.com/developers";
const SOURCE_LABEL = "FUJIFENIX developers page";

/**
 * Profiles below reproduce only details published on the FUJIFENIX developers
 * page. They are not presented as independently verified SoftwDocs employment
 * records, office locations, certifications or outcome claims.
 */
export const TEAM_MEMBERS: TeamProfile[] = [
  {
    id: "yusra-ateeq",
    name: "Yusra Ateeq",
    role: "Full-Stack Developer · Agentic AI · DevOps · WordPress Expert",
    hierarchyTier: "ENGINEERING",
    hierarchyLabel: "Full-Stack · AI · WordPress",
    focusDiscipline: "Full-Stack Development & Agentic AI",
    highlights: [
      "Full-stack TypeScript + React/Next.js platforms",
      "AI integrations: OpenAI, Gemini, Claude, RAG systems",
      "20+ production projects across web, AI and WordPress",
    ],
    summary:
      "Full-stack developer with 2+ years across modern web technologies and AI-powered applications. Combines engineering with a business background (BBA) to turn client requirements into production software, with 20+ projects delivered for 15+ clients across web, AI and WordPress.",
    location: "Karachi, Pakistan",
    image: `${FUJIFENIX_DEVELOPERS_URL}/yusra-ateeq.jpg`,
    portfolioUrl: "https://yusraateeq-portfolio.vercel.app/",
    sourceUrl: FUJIFENIX_DEVELOPERS_URL,
    sourceLabel: SOURCE_LABEL,
    education: ["University of Ziauddin", "Pak Collegiate"],
    skillGroups: [
      {
        label: "Frontend & interfaces",
        skills: [
          "JavaScript",
          "TypeScript",
          "HTML",
          "CSS",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Redux",
          "Framer Motion",
          "GSAP",
          "Three.js",
          "shadcn/ui",
        ],
      },
      {
        label: "Backend & data",
        skills: [
          "Node.js",
          "Express.js",
          "Python",
          "FastAPI",
          "REST APIs",
          "WebSockets",
          "Auth",
          "SQL",
          "MongoDB",
          "PostgreSQL",
          "Neon",
          "Firebase",
          "Redis",
        ],
      },
      {
        label: "AI & retrieval",
        skills: [
          "OpenAI",
          "Gemini",
          "Claude",
          "OpenRouter",
          "LangChain",
          "RAG",
          "AI Agents",
          "MCP",
          "Prompt Engineering",
        ],
      },
      {
        label: "Cloud & delivery",
        skills: [
          "Docker",
          "GitHub Actions",
          "Linux",
          "Nginx",
          "CI/CD",
          "AWS",
          "Google Cloud",
          "Azure",
          "Vercel",
          "Cloudflare",
          "Supabase",
          "DigitalOcean",
        ],
      },
      {
        label: "CMS & design",
        skills: [
          "Sanity",
          "WordPress",
          "Headless CMS",
          "Figma",
          "UI Design",
          "UX Design",
          "Wireframing",
          "Prototyping",
        ],
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/yusraateeq" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/yusra-ateeq-00797a2b1/",
      },
      { label: "Instagram", href: "https://www.instagram.com/ateeq.yusra" },
    ],
  },
  {
    id: "syed-mujtaba-abbas",
    name: "Syed Mujtaba Abbas",
    role: "Full-Stack Developer · Agentic AI · DevOps · Robotics AI",
    hierarchyTier: "ENGINEERING",
    hierarchyLabel: "AI Systems · DevOps · Robotics",
    focusDiscipline: "Agentic AI & Full-Stack Engineering",
    highlights: [
      "25+ shipped production systems across web and AI",
      "Sanity CMS, WhatsApp Cloud API agents, LangGraph orchestration",
      "Founder: AlphaMind, AlphaTech AI, SetupCI",
    ],
    summary:
      "AI-focused full-stack developer and founder of AlphaMind, AlphaTech AI and SetupCI, with 25+ shipped production systems. Specialises in Next.js 16 and Sanity CMS e-commerce platforms, WhatsApp Cloud API agents, Playwright automation, FastAPI and Django backends and cloud delivery.",
    location: "Karachi, Pakistan",
    image: `${FUJIFENIX_DEVELOPERS_URL}/syed-mujtaba-abbas.jpg`,
    portfolioUrl: "https://www.syedmujtabaabbas.xyz/",
    sourceUrl: FUJIFENIX_DEVELOPERS_URL,
    sourceLabel: SOURCE_LABEL,
    education: [
      "Superior University, Karachi",
      "GIAIC — Governor Sindh Initiative for AI, Web 3.0 & Metaverse",
    ],
    organizations: ["AlphaMind", "AlphaTech AI", "SetupCI"],
    skillGroups: [
      {
        label: "Frontend & mobile",
        skills: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "GSAP",
          "Framer Motion",
          "Three.js",
          "React Native",
        ],
      },
      {
        label: "Content platforms",
        skills: [
          "Sanity Headless CMS",
          "GROQ",
          "Headless storefronts",
          "Custom admin panels",
        ],
      },
      {
        label: "AI & agents",
        skills: [
          "OpenAI Agents SDK",
          "Google Gemini API",
          "OpenRouter",
          "RAG systems",
          "Realtime voice agents",
          "Multi-agent orchestration",
          "WhatsApp Cloud API",
          "Meta webhooks",
        ],
      },
      {
        label: "Automation & backend",
        skills: [
          "Playwright",
          "Google Maps lead scraping",
          "Google Sheets CRM sync",
          "Python",
          "FastAPI",
          "Django REST Framework",
          "Node.js",
          "Redis",
          "PyPI packaging",
        ],
      },
      {
        label: "Cloud & delivery",
        skills: [
          "Docker",
          "GitHub Actions",
          "CI/CD",
          "Vercel",
          "Cloud deployment",
        ],
      },
      {
        label: "Specialist interests",
        skills: [
          "Technical SEO",
          "Physical AI",
          "Humanoid robotics",
          "Embodied intelligence",
        ],
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/syed-mujtaba-stack" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mjsyed/" },
      { label: "Instagram", href: "https://www.instagram.com/m.j_syed/" },
    ],
  },
];

export const OUR_TEAM_PAGE: SeoPage = definePage({  path: "/about/our-team/",
  category: "company",
  title: "Our Team — Engineering is Human. | SoftwDocs",
  description:
    "Meet the people behind SoftwDocs — engineers working across full-stack development, agentic AI, cloud, automation and digital experiences, with their published roles and profiles.",
  h1: "Engineering is Human.",
  intent: "Meet the people behind the work",
  intro:
    "Behind every intelligent system, digital product and engineering solution is a team of people who make it happen.",
  blocks: [
    {
      heading: "How we work",
      paragraphs: [
        "We work as a close engineering team — thinking through problems together, challenging assumptions, and taking ownership from first concept to final delivery. Every system we build is shaped by practical judgment, clean craft, and a commitment to solutions that hold up in the real world.",
      ],
    },
    {
      heading: "Collective expertise",
      paragraphs: [
        "The team works across full stack development, agentic AI engineering, cloud and DevOps, automation, robotics and IoT, UI/UX and digital experiences, and SEO and web engineering.",
      ],
    },
  ],
  faqs: [
    {
      question: "Who is on the SoftwDocs team?",
      answer:
        "The team page profiles Yusra Ateeq, Full-Stack Developer, and Syed Mujtaba Abbas, AI-focused Full-Stack Engineer, with their published roles, core expertise and profile links.",
    },
    {
      question: "What disciplines does the team cover?",
      answer:
        "Full stack development, agentic AI engineering, cloud and DevOps, automation, robotics and IoT, UI/UX and digital experiences, and SEO and web engineering.",
    },
    {
      question: "Where can I see each engineer's full profile?",
      answer:
        "Each member section links to a dedicated profile page, alongside LinkedIn and portfolio links where those are published.",
    },
    {
      question: "How do I start a project with the team?",
      answer:
        "Use the contact page to share a short brief. The team will confirm the relevant capabilities and the right next step before any engagement begins.",
    },
  ],
  related: [
    "/about/",
    "/work/fujifenix/",
    "/about/our-expertise/",
    "/contact/",
  ],
  team: TEAM_MEMBERS,
});

export const YUSRA_ATEEQ_PAGE: SeoPage = definePage({
  path: "/about/our-team/yusra-ateeq/",
  category: "company",
  title: "Yusra Ateeq | Full-Stack Developer & Agentic AI Engineer — SoftwDocs",
  description:
    "Source-documented profile of Yusra Ateeq: Full-Stack Developer specialising in React, Next.js, AI integrations and WordPress, published on the FUJIFENIX developers page.",
  h1: "Yusra Ateeq — Full-Stack Developer & Agentic AI Engineer",
  intent: "Review Yusra Ateeq's engineering profile",
  intro:
    "Yusra Ateeq is a full-stack developer with 2+ years across modern web technologies and AI-powered applications. This profile reproduces details published on the FUJIFENIX developers page.",
  blocks: [
    {
      heading: "Engineering focus",
      paragraphs: [
        "Yusra combines interface engineering (React, Next.js, TypeScript) with backend services (Node.js, FastAPI, Python) and AI integrations (OpenAI, Gemini, Claude, RAG systems). WordPress and Sanity CMS delivery round out a full content-to-deployment stack.",
      ],
    },
    {
      heading: "Published background",
      paragraphs: [
        "BBA business background complements 2+ years of technical delivery: 20+ projects for 15+ clients spanning web platforms, AI-integrated tools and CMS-driven properties. Education at University of Ziauddin and Pak Collegiate.",
      ],
    },
    {
      heading: "Source and verification",
      paragraphs: [
        "All details on this page are sourced from the public FUJIFENIX developers page. They are not presented as independently verified SoftwDocs employment records or outcome claims. Visitors can follow each portfolio and social link to verify published information directly.",
      ],
    },
  ],
  faqs: [
    {
      question: "Where does this profile information come from?",
      answer:
        "From the public FUJIFENIX developers page, which names Yusra Ateeq as one of the developers behind that verified project.",
    },
    {
      question: "Is this a SoftwDocs employment record?",
      answer:
        "No. The profile reproduces published source details without recasting them as unverified SoftwDocs roles or outcome claims.",
    },
    {
      question: "How can I work with this engineer?",
      answer:
        "Use the structured brief on the contact page to describe your project. We will confirm capability fit before any direct technical conversation.",
    },
  ],
  related: ["/about/our-team/", "/work/fujifenix/", "/about/our-expertise/", "/contact/"],
  person: TEAM_MEMBERS[0],
});

export const SYED_MUJTABA_PAGE: SeoPage = definePage({
  path: "/about/our-team/syed-mujtaba-abbas/",
  category: "company",
  title: "Syed Mujtaba Abbas | Full-Stack & Agentic AI Engineer — SoftwDocs",
  description:
    "Source-documented profile of Syed Mujtaba Abbas: AI-focused full-stack developer and founder of AlphaMind and AlphaTech AI, published on the FUJIFENIX developers page.",
  h1: "Syed Mujtaba Abbas — AI-Focused Full-Stack Engineer",
  intent: "Review Syed Mujtaba Abbas's engineering profile",
  intro:
    "Syed Mujtaba Abbas is an AI-focused full-stack developer and founder of AlphaMind, AlphaTech AI and SetupCI with 25+ shipped production systems. This profile reproduces details published on the FUJIFENIX developers page.",
  blocks: [
    {
      heading: "Engineering focus",
      paragraphs: [
        "Specialises in Next.js 16 and Sanity CMS platforms, WhatsApp Cloud API agents, Playwright automation, FastAPI and Django backends, LangGraph orchestration and cloud delivery pipelines. Covers frontend interfaces through to production deployment.",
      ],
    },
    {
      heading: "Published background",
      paragraphs: [
        "Founder of AlphaMind, AlphaTech AI and SetupCI. The source profile lists 25+ shipped production systems across web applications, AI agents, browser automation and cloud infrastructure. Education at Superior University, Karachi, and GIAIC — Governor Sindh Initiative for AI, Web 3.0 and Metaverse.",
      ],
    },
    {
      heading: "Source and verification",
      paragraphs: [
        "All details on this page are sourced from the public FUJIFENIX developers page. They are not presented as independently verified SoftwDocs employment records or outcome claims. Visitors can follow each portfolio and social link to verify published information directly.",
      ],
    },
  ],
  faqs: [
    {
      question: "Where does this profile information come from?",
      answer:
        "From the public FUJIFENIX developers page, which names Syed Mujtaba Abbas as one of the developers behind that verified project.",
    },
    {
      question: "What are his specialist interests?",
      answer:
        "The source profile lists Technical SEO, Physical AI, Humanoid robotics and Embodied intelligence as specialist interest areas.",
    },
    {
      question: "How can I work with this engineer?",
      answer:
        "Use the structured brief on the contact page to describe your project. We will confirm capability fit before any direct technical conversation.",
    },
  ],
  related: ["/about/our-team/", "/work/fujifenix/", "/about/our-expertise/", "/contact/"],
  person: TEAM_MEMBERS[1],
});
