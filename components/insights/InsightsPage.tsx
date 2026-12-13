import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import { pagesUnderPrefix } from "@/lib/content/registry";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { InquiryButton } from "@/components/about/InquiryButton";

export function InsightsPage({ page }: { page: SeoPage }) {
  const insightPages = pagesUnderPrefix("/insights/").filter(
    (candidate) => candidate.path !== page.path
  );

  const topicTracks = insightPages.filter((item) => item.category === "taxonomy");
  const articles = insightPages.filter((item) => item.category === "insight");

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Compact Architectural "Technical Insights" Header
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
              SoftwDocs · Engineering Knowledge Base
            </p>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl lg:text-6xl">
            Technical <span className="crimson-gloss-text">Insights</span>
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
                Topic Tracks
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {topicTracks.length} core engineering domains
              </dd>
            </div>
            <div className="border border-white/10 bg-[#0A0A0A]/85 px-4 py-3.5 backdrop-blur-sm">
              <dt className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7A7A]">
                Published Articles
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                {articles.length} technical engineering notes
              </dd>
            </div>
            <div className="border border-white/10 bg-[#0A0A0A]/85 px-4 py-3.5 backdrop-blur-sm">
              <dt className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A7A7A]">
                Editorial Focus
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#F5F5F5]">
                Architecture, AI guardrails &amp; delivery
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* ================================================================
            TOPIC TRACKS
           ================================================================ */}
        {topicTracks.length > 0 && (
          <section className="border-b border-white/[0.08] py-12" aria-labelledby="tracks-heading">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                Browse By Topic
              </p>
              <h2
                id="tracks-heading"
                className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]"
              >
                Topic tracks
              </h2>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {topicTracks.map((track) => (
                <Link
                  key={track.path}
                  href={track.path}
                  className="group flex flex-col justify-between border border-white/10 bg-[#0C0C0C] p-4 transition-colors hover:border-[#FF1724]/60 hover:bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold leading-snug text-[#F5F5F5]">
                      {track.h1}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#FF1724] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#8A8A8A]">
                    {track.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ================================================================
            ALL TECHNICAL ARTICLES
           ================================================================ */}
        <section className="border-b border-white/[0.08] py-12" aria-labelledby="articles-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                Engineering Library
              </p>
              <h2
                id="articles-heading"
                className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]"
              >
                Published articles
              </h2>
            </div>
            <span className="border border-white/10 bg-[#0C0C0C] px-3 py-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
              {articles.length} articles
            </span>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.path}
                href={article.path}
                className="group flex flex-col justify-between border border-white/10 bg-[#0C0C0C] p-5 transition-colors hover:border-[#FF1724]/60 hover:bg-[#121212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF1724]">
                      {article.article?.category ?? "Engineering"}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#FF1724] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                  <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-base font-semibold leading-snug text-[#F5F5F5]">
                    {article.h1}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#8A8A8A]">
                    {article.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] text-[#7A7A7A]">
                  <span>{article.publishedAt ?? "Engineering note"}</span>
                  <span className="text-[#C5C5C5] transition-colors group-hover:text-white">
                    Read note
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ================================================================
            EDITORIAL CONTEXT, FAQS & CONCISE CTA
           ================================================================ */}
        {page.blocks.length > 0 && (
          <section className="grid gap-6 border-b border-white/[0.08] py-12 md:grid-cols-2">
            {page.blocks.map((block) => (
              <div key={block.heading} className="border border-white/10 bg-[#0A0A0A] p-6">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#F5F5F5]">
                  {block.heading}
                </h2>
                {block.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-relaxed text-[#A1A1A1]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </section>
        )}

        <div className="space-y-12 pt-2">
          <FaqSection faqs={page.faqs} />
          <RelatedLinks paths={page.related} />

          <section className="border border-[#FF1724]/25 bg-gradient-to-br from-[#160A0B] via-[#0C0C0C] to-[#080808] px-6 py-8 sm:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                  Apply These Patterns
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                  Working through an architecture or AI decision?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                  Share the problem statement and constraints. We will help frame
                  the highest-risk decisions first.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <InquiryButton topic="Architecture & Engineering">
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

