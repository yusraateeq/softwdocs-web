import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, MapPin } from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import { getPublishedPage, pagesUnderPrefix } from "@/lib/content/registry";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { InquiryButton } from "@/components/about/InquiryButton";

interface RegionGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  paths: string[];
}

const REGION_GROUPS: RegionGroup[] = [
  {
    id: "north-america",
    index: "01",
    title: "North America",
    summary: "Remote engineering collaboration for product teams and enterprises in the US and Canada.",
    paths: ["/locations/united-states/", "/locations/canada/"],
  },
  {
    id: "europe",
    index: "02",
    title: "Europe & United Kingdom",
    summary: "Structured software, AI, and cloud delivery aligned with European and UK operating contexts.",
    paths: [
      "/locations/united-kingdom/",
      "/locations/germany/",
      "/locations/france/",
      "/locations/netherlands/",
      "/locations/switzerland/",
      "/locations/ireland/",
      "/locations/sweden/",
      "/locations/norway/",
      "/locations/denmark/",
      "/locations/spain/",
      "/locations/italy/",
    ],
  },
  {
    id: "middle-east",
    index: "03",
    title: "Middle East (GCC)",
    summary: "Enterprise platforms, automation, and AI systems for high-growth Gulf markets.",
    paths: [
      "/locations/united-arab-emirates/",
      "/locations/saudi-arabia/",
      "/locations/qatar/",
      "/locations/kuwait/",
      "/locations/bahrain/",
      "/locations/oman/",
    ],
  },
  {
    id: "asia-pacific",
    index: "04",
    title: "Asia-Pacific",
    summary: "Cross-border engineering support across APAC commercial and technology hubs.",
    paths: [
      "/locations/australia/",
      "/locations/singapore/",
      "/locations/malaysia/",
      "/locations/india/",
      "/locations/pakistan/",
      "/locations/japan/",
    ],
  },
];

export function LocationsPage({ page }: { page: SeoPage }) {
  const regions = REGION_GROUPS.map((group) => ({
    ...group,
    pages: group.paths.flatMap((path) => {
      const resolved = getPublishedPage(path);
      return resolved ? [resolved] : [];
    }),
  }));

  const cityPages = pagesUnderPrefix("/locations/").filter(
    (candidate) => candidate.category === "city-service"
  );
  const totalCountries = regions.reduce((sum, region) => sum + region.pages.length, 0);

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Compact Architectural "Global Locations" Header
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
              SoftwDocs · Remote Global Collaboration
            </p>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            Global <span className="crimson-gloss-text">Locations</span>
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
                Country Guides
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {totalCountries} markets across 4 regions
              </dd>
            </div>
            <div className="border border-white/10 bg-[#0A0A0A]/85 px-4 py-3.5 backdrop-blur-sm">
              <dt className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7A7A]">
                City Capability Hubs
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {cityPages.length} specialized city guides
              </dd>
            </div>
            <div className="border border-white/10 bg-[#0A0A0A]/85 px-4 py-3.5 backdrop-blur-sm">
              <dt className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7A7A]">
                Presence Standard
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                Remote-first · No physical office claims
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* ================================================================
            REGION JUMP BAR & GOVERNANCE OVERVIEW
           ================================================================ */}
        <section className="border-b border-white/[0.08] py-10">
          <nav aria-label="Geographic regions" className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <a
                key={region.id}
                href={`#${region.id}`}
                className="inline-flex items-center gap-2 border border-white/10 bg-[#0C0C0C] px-3.5 py-2 text-xs font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-bold text-[#FF1724]">
                  {region.index}
                </span>
                <span>{region.title}</span>
              </a>
            ))}
            {cityPages.length > 0 && (
              <a
                href="#city-hubs"
                className="inline-flex items-center gap-2 border border-white/10 bg-[#0C0C0C] px-3.5 py-2 text-xs font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-bold text-[#FF1724]">
                  05
                </span>
                <span>City Capability Guides</span>
              </a>
            )}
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
            COUNTRIES BY REGION
           ================================================================ */}
        <div className="divide-y divide-white/[0.08]">
          {regions.map((region) => (
            <section
              key={region.id}
              id={region.id}
              className="scroll-mt-24 py-12"
              aria-labelledby={`${region.id}-heading`}
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                    <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                    Region {region.index}
                  </p>
                  <h2
                    id={`${region.id}-heading`}
                    className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]"
                  >
                    {region.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                    {region.summary}
                  </p>
                </div>
                <span className="border border-white/10 bg-[#0C0C0C] px-3 py-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  {region.pages.length} {region.pages.length === 1 ? "country" : "countries"}
                </span>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {region.pages.map((country) => (
                  <Link
                    key={country.path}
                    href={country.path}
                    className="group flex flex-col justify-between border border-white/10 bg-[#0C0C0C] p-5 transition-colors hover:border-[#FF1724]/60 hover:bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF1724]">
                          {country.intent}
                        </p>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#FF1724] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                      <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-base font-semibold leading-snug text-[#F5F5F5]">
                        {country.h1}
                      </h3>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#8A8A8A]">
                      {country.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {/* ================================================================
              CITY CAPABILITY GUIDES
             ================================================================ */}
          {cityPages.length > 0 && (
            <section
              id="city-hubs"
              className="scroll-mt-24 py-12"
              aria-labelledby="city-hubs-heading"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    City-Level Perspectives
                  </p>
                  <h2
                    id="city-hubs-heading"
                    className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]"
                  >
                    City capability guides
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1A1]">
                    Focused engineering guides tailored to specific metro technology
                    hubs and capability angles.
                  </p>
                </div>
                <span className="border border-white/10 bg-[#0C0C0C] px-3 py-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  {cityPages.length} cities
                </span>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {cityPages.map((city) => (
                  <Link
                    key={city.path}
                    href={city.path}
                    className="group flex flex-col justify-between border border-white/10 bg-[#0C0C0C] p-4 transition-colors hover:border-[#FF1724]/60 hover:bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold leading-snug text-[#F5F5F5]">
                        {city.h1}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#FF1724] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#8A8A8A]">
                      {city.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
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
                  Remote Collaboration
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                  Collaborating across time zones?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                  Share your project brief and preferred review cadence. We work
                  with clear milestones and asynchronous documentation.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <InquiryButton topic="Global Remote Engineering">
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

