import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import { getPublishedPage } from "@/lib/content/registry";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { InquiryButton } from "@/components/about/InquiryButton";

interface IndustryCluster {
  id: string;
  index: string;
  title: string;
  summary: string;
  paths: string[];
}

const INDUSTRY_CLUSTERS: IndustryCluster[] = [
  {
    id: "industrial-physical",
    index: "01",
    title: "Industrial & Physical Systems",
    summary:
      "Operational telemetry, equipment protocol adapters, field-to-office workflows, and traceable production reporting.",
    paths: [
      "/industries/manufacturing/",
      "/industries/automotive/",
      "/industries/construction/",
      "/industries/energy/",
      "/industries/agriculture/",
    ],
  },
  {
    id: "logistics-supply-chain",
    index: "02",
    title: "Logistics, Transportation & Supply Chain",
    summary:
      "Shipment visibility, dispatch coordination, warehouse handoffs, and multi-partner integration contracts.",
    paths: [
      "/industries/logistics/",
      "/industries/transportation/",
      "/industries/supply-chain/",
    ],
  },
  {
    id: "regulated-sectors",
    index: "03",
    title: "Finance, Healthcare & Education",
    summary:
      "Role-governed platforms, audit-ready record workflows, deterministic business rules, and citation-grounded AI.",
    paths: [
      "/industries/finance/",
      "/industries/banking/",
      "/industries/insurance/",
      "/industries/healthcare/",
      "/industries/education/",
    ],
  },
  {
    id: "commerce-digital",
    index: "04",
    title: "Commerce, Real Estate & Digital Platforms",
    summary:
      "Multi-channel storefronts, inventory synchronization, client portals, and scalable SaaS product foundations.",
    paths: [
      "/industries/retail/",
      "/industries/ecommerce/",
      "/industries/real-estate/",
      "/industries/hospitality/",
      "/industries/telecommunications/",
      "/industries/professional-services/",
      "/industries/technology-startups/",
    ],
  },
];

export function IndustriesPage({ page }: { page: SeoPage }) {
  const clusters = INDUSTRY_CLUSTERS.map((cluster) => ({
    ...cluster,
    pages: cluster.paths.flatMap((path) => {
      const resolved = getPublishedPage(path);
      return resolved ? [resolved] : [];
    }),
  }));

  const totalIndustries = clusters.reduce((sum, cluster) => sum + cluster.pages.length, 0);

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Compact Architectural "Industries" Header
         ================================================================ */}
      <section className="relative overflow-hidden border-b border-white/[0.1] bg-[#060606] px-5 pb-10 pt-24 sm:px-8 sm:pb-12 sm:pt-28 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/architectural-obsidian-horizon.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(6,6,6,0.96) 0%, rgba(6,6,6,0.84) 55%, rgba(6,6,6,0.62) 100%)",
            }}
          />
          <div className="engineering-grid absolute inset-0 opacity-35" />
          <div
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 23, 36, 0.22) 0%, rgba(105, 0, 8, 0.06) 50%, transparent 75%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <Breadcrumbs path={page.path} />

          <div className="flex flex-wrap items-center gap-3">
            <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5C5C5]">
              SoftwDocs · Sector Engineering Perspectives
            </p>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            Our <span className="crimson-gloss-text">Industries</span>
          </h1>

          <p className="mt-4 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#E4E4E4] sm:text-xl">
            {page.h1}
          </p>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            {page.intro}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="border border-white/10 bg-[#0A0A0A]/85 px-4 py-3.5 backdrop-blur-sm">
              <dt className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7A7A]">
                Sector Clusters
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {clusters.length} operational domain groups
              </dd>
            </div>
            <div className="border border-white/10 bg-[#0A0A0A]/85 px-4 py-3.5 backdrop-blur-sm">
              <dt className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7A7A]">
                Sector Guides
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {totalIndustries} industry engineering perspectives
              </dd>
            </div>
            <div className="border border-white/10 bg-[#0A0A0A]/85 px-4 py-3.5 backdrop-blur-sm">
              <dt className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7A7A]">
                Evidence Standard
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                Verified work linked separately
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* ================================================================
            SECTOR JUMP BAR & PLANNING LENS
           ================================================================ */}
        <section className="border-b border-white/[0.08] py-10">
          <nav aria-label="Industry clusters" className="flex flex-wrap gap-2">
            {clusters.map((cluster) => (
              <a
                key={cluster.id}
                href={`#${cluster.id}`}
                className="inline-flex items-center gap-2 border border-white/10 bg-[#0C0C0C] px-3.5 py-2 text-xs font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-bold text-[#FF1724]">
                  {cluster.index}
                </span>
                <span>{cluster.title}</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {page.blocks.map((block) => (
              <div
                key={block.heading}
                className="border border-white/10 bg-[#0A0A0A] p-5"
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
            GROUPED INDUSTRY CATALOG
           ================================================================ */}
        <div className="divide-y divide-white/[0.08]">
          {clusters.map((cluster) => (
            <section
              key={cluster.id}
              id={cluster.id}
              className="scroll-mt-24 py-12"
              aria-labelledby={`${cluster.id}-heading`}
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                    Sector Group {cluster.index}
                  </p>
                  <h2
                    id={`${cluster.id}-heading`}
                    className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]"
                  >
                    {cluster.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                    {cluster.summary}
                  </p>
                </div>
                <span className="border border-white/10 bg-[#0C0C0C] px-3 py-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  {cluster.pages.length} {cluster.pages.length === 1 ? "sector" : "sectors"}
                </span>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cluster.pages.map((industry) => (
                  <Link
                    key={industry.path}
                    href={industry.path}
                    className="group flex flex-col justify-between border border-white/10 bg-[#0C0C0C] p-5 transition-colors hover:border-[#FF1724]/60 hover:bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF1724]">
                          {industry.intent}
                        </p>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#FF1724] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                      <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-base font-semibold leading-snug text-[#F5F5F5]">
                        {industry.h1}
                      </h3>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#8A8A8A]">
                      {industry.description}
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
                  Sector Inquiry
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                  Working in one of these operating environments?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                  Share the operational workflow or integration constraint you are
                  addressing. We will outline a practical first engineering slice.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <InquiryButton topic="Industry Software Engineering">
                  Start a conversation
                </InquiryButton>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-3 text-xs font-semibold text-[#C5C5C5] transition-colors hover:border-white/40 hover:text-white"
                >
                  Browse services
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

