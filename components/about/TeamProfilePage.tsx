import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GraduationCap, Layers, MapPin } from "lucide-react";
import type { SeoPage, TeamProfile } from "@/lib/content/types";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { InquiryButton } from "./InquiryButton";

export function TeamProfilePage({
  page,
  member,
}: {
  page: SeoPage;
  member: TeamProfile;
}) {
  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Dedicated Member Profile Header
         ================================================================ */}
      <section className="relative overflow-hidden border-b border-white/[0.1] bg-[#060606] px-5 pb-10 pt-24 sm:px-8 sm:pb-12 sm:pt-28 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="engineering-grid absolute inset-0 opacity-35" />
          <div
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 23, 36, 0.2) 0%, rgba(105, 0, 8, 0.05) 50%, transparent 75%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <Breadcrumbs path={page.path} />

          <div className="flex flex-wrap items-center gap-3">
            <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF1724]">
              {member.hierarchyTier} · {member.hierarchyLabel}
            </p>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
            {member.name}
          </h1>

          <p className="mt-3 max-w-3xl font-[family-name:var(--font-space-grotesk)] text-base font-medium text-[#E4E4E4] sm:text-lg">
            {member.role}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#A1A1A1]">
            <span className="inline-flex items-center gap-1.5 border border-white/10 bg-[#0A0A0A] px-3 py-1.5">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
              {member.location}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-white/10 bg-[#0A0A0A] px-3 py-1.5">
              <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
              {member.focusDiscipline}
            </span>
            <a
              href={member.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/10 bg-[#0A0A0A] px-3 py-1.5 transition-colors hover:border-[#FF1724]/50 hover:text-white"
            >
              Source: {member.sourceLabel}
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================
          MAIN PROFILE BODY
         ================================================================ */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 border-b border-white/[0.08] py-12 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="overflow-hidden border border-white/10 bg-[#0C0C0C]">
              <div className="relative aspect-[4/3] bg-[#141414]">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="border-t border-white/10 p-5">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8A8A]">
                  Public Profiles &amp; Portfolio
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={member.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#FF1724]/40 bg-[#FF1724]/[0.08] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#FF1724] hover:bg-[#FF1724]/20"
                  >
                    Portfolio
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                  {member.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-[#C5C5C5] transition-colors hover:border-white/30 hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {member.organizations && member.organizations.length > 0 && (
              <div className="border border-white/10 bg-[#0C0C0C] p-5">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF1724]">
                  Source-Listed Organizations
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {member.organizations.map((org) => (
                    <li
                      key={org}
                      className="border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#E4E4E4]"
                    >
                      {org}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border border-white/10 bg-[#0C0C0C] p-5">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF1724]">
                <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
                Education Listed in Source
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#C5C5C5]">
                {member.education.map((edu) => (
                  <li key={edu} className="border-l border-white/15 pl-3">
                    {edu}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/about/our-team/"
              className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-[#0A0A0A] px-4 py-3 text-xs font-semibold text-[#C5C5C5] transition-colors hover:border-white/40 hover:text-white"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              Back to Our Team
            </Link>
          </aside>

          {/* Main Content */}
          <div className="space-y-10 lg:col-span-8">
            <section>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                Published Overview
              </h2>
              <p className="mt-3 text-sm leading-[1.85] text-[#C5C5C5] sm:text-base">
                {member.summary}
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-1">
                {member.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="border-l-2 border-[#FF1724]/70 bg-white/[0.02] px-4 py-3 text-sm text-[#E4E4E4]"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-white/[0.08] pt-8">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                Technical Capabilities
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {member.skillGroups.map((group) => (
                  <div
                    key={group.label}
                    className="border border-white/10 bg-[#0C0C0C] p-5"
                  >
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.18em] text-[#FF1724]">
                      {group.label}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-[#C5C5C5]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6 border-t border-white/[0.08] pt-8">
              {page.blocks.map((block) => (
                <div key={block.heading}>
                  <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
                    {block.heading}
                  </h2>
                  {block.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-2.5 text-sm leading-[1.8] text-[#A1A1A1]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </section>
          </div>
        </div>

        <div className="space-y-12 pt-2">
          <FaqSection faqs={page.faqs} />
          <RelatedLinks paths={page.related} />

          <section className="border border-[#FF1724]/25 bg-gradient-to-br from-[#160A0B] via-[#0C0C0C] to-[#080808] px-6 py-8 sm:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                  Project Inquiry
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                  Looking for {member.focusDiscipline}?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                  Submit a structured brief and we will confirm capability fit before
                  scheduling a technical discussion.
                </p>
              </div>
              <div className="shrink-0">
                <InquiryButton topic={member.focusDiscipline}>
                  Discuss a project
                </InquiryButton>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

