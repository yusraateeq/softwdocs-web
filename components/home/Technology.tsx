"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TECHNOLOGY_ECOSYSTEM } from "@/data/services";

type TechItem = {
  name: string;
  use: string;
  logo?: string; // simpleicons slug
  logoColor?: string;
  textMark?: string;
};

type CategoryView = {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  items: TechItem[];
};

const CATEGORY_META: Record<string, Omit<CategoryView, "items" | "description" | "title"> & { label: string; title: string; description: string }> = {
  frontend: {
    id: "frontend",
    number: "01",
    label: "Frontend Development",
    title: "Frontend Development",
    description: "We build fast, accessible interfaces that feel polished and work smoothly across devices.",
  },
  backend: {
    id: "backend",
    number: "02",
    label: "Backend Engineering",
    title: "Backend Engineering",
    description: "We engineer reliable APIs and application logic that keep products secure, stable, and ready to scale.",
  },
  "ai-intelligence": {
    id: "ai-intelligence",
    number: "03",
    label: "AI & Intelligence",
    title: "AI & Intelligence",
    description: "We use practical AI tools to add automation, reasoning, and smarter workflows where they create real value.",
  },
  infrastructure: {
    id: "infrastructure",
    number: "04",
    label: "Infrastructure & Cloud",
    title: "Infrastructure & Cloud",
    description: "We set up dependable cloud infrastructure and delivery pipelines so products launch smoothly and stay reliable.",
  },
  data: {
    id: "data",
    number: "05",
    label: "Data & Integrations",
    title: "Data & Integrations",
    description: "We structure data and integrations so information stays consistent, connected, and useful across your systems.",
  },
};

const ITEM_DETAILS: Record<string, TechItem> = {
  React: { name: "React", use: "Building interactive user interfaces with reusable components.", logo: "react", logoColor: "61DAFB" },
  "Next.js": { name: "Next.js", use: "Creating fast web apps with modern routing and rendering.", logo: "nextdotjs", logoColor: "FFFFFF" },
  TypeScript: { name: "TypeScript", use: "Adding type safety to keep code reliable and maintainable.", logo: "typescript", logoColor: "3178C6" },
  "Tailwind CSS": { name: "Tailwind CSS", use: "Styling interfaces quickly with a consistent design system.", logo: "tailwindcss", logoColor: "06B6D4" },
  "Node.js": { name: "Node.js", use: "Running backend services and APIs with JavaScript.", logo: "nodedotjs", logoColor: "5FA04E" },
  Python: { name: "Python", use: "Powering backend logic, automation, and AI workflows.", logo: "python", logoColor: "3776AB" },
  FastAPI: { name: "FastAPI", use: "Building high-performance Python APIs quickly and cleanly.", logo: "fastapi", logoColor: "009688" },
  Express: { name: "Express", use: "Creating lightweight web servers and REST APIs.", logo: "express", logoColor: "FFFFFF" },
  "OpenAI APIs": { name: "OpenAI APIs", use: "Adding language and reasoning capabilities to products.", logo: "openai", logoColor: "FFFFFF" },
  "Agentic AI": { name: "Agentic AI", use: "Designing AI systems that can plan and complete multi-step tasks.", textMark: "AI" },
  LangGraph: { name: "LangGraph", use: "Orchestrating structured, stateful AI agent workflows.", logo: "langchain", logoColor: "1C3C3C" },
  RAG: { name: "RAG", use: "Grounding AI answers in your real business data.", textMark: "RAG" },
  "AI orchestration": { name: "AI Orchestration", use: "Coordinating models, tools, and workflows reliably.", textMark: "AO" },
  Docker: { name: "Docker", use: "Packaging apps into consistent, portable environments.", logo: "docker", logoColor: "2496ED" },
  Kubernetes: { name: "Kubernetes", use: "Managing and scaling containerized applications.", logo: "kubernetes", logoColor: "326CE5" },
  AWS: { name: "AWS", use: "Hosting scalable cloud infrastructure and services.", textMark: "AWS" },
  "CI/CD": { name: "CI/CD", use: "Automating testing and deployments for safer releases.", textMark: "CI/CD" },
  PostgreSQL: { name: "PostgreSQL", use: "Storing structured data with reliability and integrity.", logo: "postgresql", logoColor: "4169E1" },
  Neon: { name: "Neon", use: "Serverless PostgreSQL for modern, scalable apps.", textMark: "N" },
  Supabase: { name: "Supabase", use: "Backend services, auth, and realtime data on Postgres.", logo: "supabase", logoColor: "3FCF8E" },
  Firebase: { name: "Firebase", use: "Realtime app services and fast product backends.", logo: "firebase", logoColor: "DD2C00" },
};

function buildCategories(): CategoryView[] {
  return TECHNOLOGY_ECOSYSTEM.map((cat) => {
    const meta = CATEGORY_META[cat.id];
    return {
      id: cat.id,
      number: meta?.number ?? "00",
      label: meta?.label ?? cat.category,
      title: meta?.title ?? cat.category,
      description: meta?.description ?? cat.summary,
      items: cat.items.map((name) => ITEM_DETAILS[name] ?? { name, use: "Used in production-ready digital solutions.", textMark: name.slice(0, 2).toUpperCase() }),
    };
  });
}

const CATEGORIES = buildCategories();

function TechLogo({ item }: { item: TechItem }) {
  if (item.logo) {
    const src = `https://cdn.simpleicons.org/${item.logo}/${item.logoColor ?? "FFFFFF"}`;
    return (
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03]">
        <img src={src} alt={`${item.name} logo`} width={22} height={22} loading="lazy" decoding="async" className="h-[22px] w-[22px] object-contain" />
      </span>
    );
  }
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.08em] text-[#D7D8DB]">
      {item.textMark ?? item.name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export function Technology() {
  const [activeId, setActiveId] = useState(CATEGORIES[0]?.id ?? "frontend");
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const intro = section.querySelectorAll<HTMLElement>("[data-tech-reveal]");
      gsap.fromTo(intro, { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 76%", once: true },
      });
    }, section);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      id="technology"
      data-brand-section="technology"
      aria-labelledby="technology-title"
      className="relative overflow-hidden text-[#F2F0ED]"
      style={{ background: "linear-gradient(90deg, transparent 0, transparent calc(100% - 1px), rgba(220,226,234,0.035) calc(100% - 1px)), linear-gradient(180deg, #0d0f12 0%, #090a0d 52%, #0c0e11 100%)", backgroundSize: "112px 100%, auto" }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(rgba(220,226,234,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(220,226,234,0.035) 1px, transparent 1px)", backgroundSize: "72px 72px", WebkitMaskImage: "linear-gradient(90deg, rgba(0,0,0,0.32), #000 48%, rgba(0,0,0,0.62))", maskImage: "linear-gradient(90deg, rgba(0,0,0,0.32), #000 48%, rgba(0,0,0,0.62))" }} />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-8%] top-[10%] h-[320px] w-[min(36vw,460px)] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,45,69,0.10),transparent_72%)] blur-[10px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1760px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12">
        <div className="grid gap-8 border-b border-white/[0.08] pb-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.45fr)] lg:items-end lg:pb-12">
          <div>
            <div data-tech-reveal className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92D45]" />
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A7A9AE]">Our Technology</p>
            </div>
            <h2 id="technology-title" data-tech-reveal className="mt-7 max-w-[980px] font-[family-name:var(--font-space-grotesk)] text-[clamp(2.2rem,4.8vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-[#F2F0ED]">
              <span className="block">A strong foundation.</span>
              <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#D92D45]">An open future.</span>
            </h2>
          </div>
          <p data-tech-reveal className="max-w-[440px] text-[14px] leading-7 text-[#A8AAAF] sm:text-[15px] lg:justify-self-end">
            We choose the right technologies for every challenge, combining proven tools with modern innovations to build scalable, secure, and future-ready solutions.
          </p>
        </div>

        <div className="mt-10 grid gap-0 lg:mt-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-0">
          {/* Left: categories */}
          <div className="border-b border-white/[0.08] lg:border-b-0 lg:border-r lg:pr-10 xl:pr-14">
            <p data-tech-reveal className="mb-5 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7E8187]">Technology Areas</p>
            <div className="divide-y divide-white/[0.08]" role="tablist" aria-label="Technology categories">
              {CATEGORIES.map((cat) => {
                const isActive = cat.id === active.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`tech-panel-${cat.id}`}
                    id={`tech-tab-${cat.id}`}
                    onClick={() => setActiveId(cat.id)}
                    onMouseEnter={() => { if (window.matchMedia("(hover: hover)").matches) setActiveId(cat.id); }}
                    className={`group flex w-full items-center gap-4 py-5 text-left transition-colors duration-300 sm:py-6 ${isActive ? "text-[#F2F0ED]" : "text-[#9A9DA2] hover:text-[#D5D7DA]"}`}
                  >
                    <span className={`font-[family-name:var(--font-space-grotesk)] text-[11px] tracking-[0.16em] transition-colors duration-300 ${isActive ? "text-[#D92D45]" : "text-[#6F7278]"}`}>{cat.number}</span>
                    <span className="flex-1 font-[family-name:var(--font-space-grotesk)] text-[15px] font-medium tracking-[-0.01em] sm:text-[17px]">{cat.label}</span>
                    <span className={`flex h-8 w-8 items-center justify-center border transition-all duration-300 ${isActive ? "border-[#D92D45]/40 bg-[#D92D45]/[0.08] text-[#D92D45] translate-x-0" : "border-white/[0.08] text-[#6F7278] -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"}`}>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: details */}
          <div className="pt-8 lg:pl-10 lg:pt-0 xl:pl-14">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                id={`tech-panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`tech-tab-${active.id}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] tracking-[0.16em] text-[#D92D45]">{active.number}</span>
                  <span aria-hidden="true" className="h-px w-6 bg-[#D92D45]/50" />
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E9197]">Selected area</p>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-[28px] font-medium leading-[1.1] tracking-[-0.03em] text-[#F2F0ED] sm:text-[34px]">
                  {active.title}
                </h3>
                <p className="mt-4 max-w-[560px] text-[14px] leading-7 text-[#A8AAAF] sm:text-[15px]">
                  {active.description}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {active.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: reduce ? 0 : i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-start gap-4 border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/[0.14] hover:bg-white/[0.035]"
                    >
                      <TechLogo item={item} />
                      <div className="min-w-0">
                        <p className="font-[family-name:var(--font-space-grotesk)] text-[13px] font-medium tracking-[-0.01em] text-[#F2F0ED]">{item.name}</p>
                        <p className="mt-1 text-[12px] leading-5 text-[#8E9197]">{item.use}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D92D45]" />
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-[0.16em] text-[#7E8187]">
                    {active.items.length} technologies in this area
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
