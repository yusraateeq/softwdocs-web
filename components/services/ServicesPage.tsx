import Link from "next/link";
import { ArrowRight, ArrowUpRight, Braces, Cloud, Cpu, Workflow } from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import { getPublishedPage } from "@/lib/content/registry";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { InquiryButton } from "@/components/about/InquiryButton";

interface ServiceGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  paths: string[];
}

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "software-engineering",
    index: "01",
    title: "Software & Application Engineering",
    summary:
      "Typed web applications, multi-tenant SaaS platforms, domain APIs, and full-stack systems built for long-term maintainability.",
    paths: [
      "/services/software-development/",
      "/services/custom-software-development/",
      "/services/full-stack-development/",
      "/services/web-application-development/",
      "/services/ecommerce-development/",
      "/services/wordpress-development/",
      "/services/enterprise-software-development/",
      "/services/saas-development/",
      "/services/api-development/",
      "/services/frontend-development/",
      "/services/backend-development/",
    ],
  },
  {
    id: "agentic-ai",
    index: "02",
    title: "Agentic AI & LLM Systems",
    summary:
      "Governed AI agents, retrieval-augmented generation (RAG), multi-agent workflows, and LLM integrations anchored to deterministic business rules.",
    paths: [
      "/services/agentic-ai-development/",
      "/services/ai-agent-development/",
      "/services/ai-automation/",
      "/services/multi-agent-systems/",
      "/services/rag-development/",
      "/services/ai-integration/",
      "/services/llm-application-development/",
    ],
  },
  {
    id: "cloud-devops",
    index: "03",
    title: "Cloud & DevOps Infrastructure",
    summary:
      "Repeatable CI/CD pipelines, containerized workloads, cloud migrations, and observable production environments.",
    paths: [
      "/services/cloud-engineering/",
      "/services/devops-engineering/",
      "/services/cloud-migration/",
      "/services/ci-cd-automation/",
    ],
  },
  {
    id: "business-automation",
    index: "04",
    title: "Business Systems & Enterprise Integration",
    summary:
      "Bespoke CRM platforms, workflow automation, and documented system-to-system integrations that remove manual reconciliation.",
    paths: [
      "/services/crm-development/",
      "/services/business-process-automation/",
      "/services/enterprise-integration/",
    ],
  },
  {
    id: "robotics-hardware",
    index: "05",
    title: "Robotics & Hardware Integration",
    summary:
      "Control software, telemetry pipelines, and deterministic interfaces bridging physical devices with cloud applications.",
    paths: [
      "/services/robotics-software-development/",
      "/services/hardware-integration/",
    ],
  },
];

export function ServicesPage({ page }: { page: SeoPage }) {
  const groups = SERVICE_GROUPS.map((group) => ({
    ...group,
    pages: group.paths.flatMap((path) => {
      const resolved = getPublishedPage(path);
      return resolved ? [resolved] : [];
    }),
  }));

  const totalServices = groups.reduce((sum, group) => sum + group.pages.length, 0);

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Compact Architectural "Our Services" Header
         ================================================================ */}
      <section className="services-hero relative isolate overflow-hidden border-b border-white/10 px-5 pb-10 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-16">
        <div aria-hidden="true" className="services-hero-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="services-hero-glow pointer-events-none absolute" />
        <div className="relative z-10 mx-auto w-full max-w-none">
          <Breadcrumbs path={page.path} />
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_0.72fr] lg:gap-16">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-silver sm:text-xs">Engineering capabilities</p>
              </div>
              <h1 className="max-w-[13ch] font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-chrome">
                Build what your business <span className="crimson-gloss-text">needs next.</span>
              </h1>
              <p className="mt-5 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#E4E4E4] sm:text-xl">{page.h1}</p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-body sm:text-base">{page.intro}</p>
            </div>
            <div className="services-hero-console relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f12]/90 p-5 sm:p-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">Capability map</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {[
                  { label: "Applications", Icon: Braces },
                  { label: "Intelligence", Icon: Cpu },
                  { label: "Infrastructure", Icon: Cloud },
                  { label: "Automation", Icon: Workflow },
                ].map(({ label, Icon }) => (
                  <div key={label} className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-3">
                    <Icon className="h-4 w-4 text-crimson-bright" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-xs font-medium text-silver">{label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-muted">{groups.length} disciplines</span>
                <span className="text-silver">{totalServices} published scopes</span>
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted">
                Remote delivery · Worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-none px-5 sm:px-8 lg:px-10 2xl:px-12">
        {/* ================================================================
            DISCIPLINE JUMP BAR & ENGAGEMENT OVERVIEW
           ================================================================ */}
        <section className="border-b border-white/[0.08] py-8 sm:py-10">
          <nav aria-label="Service disciplines" className="services-jump-nav flex flex-wrap gap-2">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0C0C0C] px-3.5 py-2 text-xs font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-bold text-[#FF1724]">
                  {group.index}
                </span>
                <span>{group.title}</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {page.blocks.map((block) => (
              <div
                key={block.heading}
                className="services-overview-card rounded-xl border border-white/10 bg-[#0c0e11] p-5"
              >
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-[#F5F5F5]">
                  {block.heading}
                </h2>
                {block.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-2.5 text-xs leading-relaxed text-[#A1A1A1] sm:text-sm"
                  >
                    {paragraph}
                  </p>
                ))}
                {block.bullets && block.bullets.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-l-2 border-[#FF1724]/60 pl-3">
                    {block.bullets.map((bullet) => (
                      <li key={bullet} className="text-xs text-[#C5C5C5]">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            GROUPED SERVICE CATALOG
           ================================================================ */}
        <div className="divide-y divide-white/[0.08]">
          {groups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              className="scroll-mt-24 py-12"
              aria-labelledby={`${group.id}-heading`}
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                    Discipline {group.index}
                  </p>
                  <h2
                    id={`${group.id}-heading`}
                    className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]"
                  >
                    {group.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                    {group.summary}
                  </p>
                </div>
                <span className="border border-white/10 bg-[#0C0C0C] px-3 py-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  {group.pages.length} {group.pages.length === 1 ? "service" : "services"}
                </span>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.pages.map((service) => (
                  <Link
                    key={service.path}
                    href={service.path}
                    className="service-link-card group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0C0C0C] p-5 transition-colors hover:border-[#FF1724]/60 hover:bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF1724]">
                          {service.intent}
                        </p>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#FF1724] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                      <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-base font-semibold leading-snug text-[#F5F5F5]">
                        {service.h1}
                      </h3>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#8A8A8A]">
                      {service.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* ================================================================
            FAQS, RELATED LINKS & CONCISE CTA
           ================================================================ */}
        <div className="space-y-12 border-t border-white/[0.08] pt-2">
          <FaqSection faqs={page.faqs} />
          <RelatedLinks paths={page.related} />

          <section className="border border-[#FF1724]/25 bg-gradient-to-br from-[#160A0B] via-[#0C0C0C] to-[#080808] px-6 py-8 sm:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                  Scope an engagement
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                  Not sure which capabilities fit your system?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                  Describe the constraint you are solving. We will identify the
                  relevant architecture and propose a bounded first slice.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <InquiryButton topic="Engineering Services">
                  Start a conversation
                </InquiryButton>
                <Link
                  href="/work/"
                  className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-3 text-xs font-semibold text-[#C5C5C5] transition-colors hover:border-white/40 hover:text-white"
                >
                  View project dossiers
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

