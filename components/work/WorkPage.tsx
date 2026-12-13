import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import type { ProjectItem } from "@/data/projects";
import { getPublishedPage } from "@/lib/content/registry";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { InquiryButton } from "@/components/about/InquiryButton";

export function WorkPage({
  page,
  projects,
}: {
  page: SeoPage;
  projects: ProjectItem[];
}) {
  const dossiers = projects.map((project) => {
    const projectPath = `/projects/${project.id}/`;
    const dossierPath = `/work/${project.id}/`;
    const dossierPage = getPublishedPage(dossierPath);
    return {
      ...project,
      projectPath,
      dossierPath,
      dossierPage,
    };
  });

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Compact Architectural "Selected Work" Header
         ================================================================ */}
      <section className="work-hero relative isolate overflow-hidden border-b border-white/10 px-5 pb-10 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-16">
        <div aria-hidden="true" className="work-hero-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="work-hero-glow pointer-events-none absolute" />
        <div className="relative z-10 mx-auto w-full max-w-none">
          <Breadcrumbs path={page.path} />
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_0.64fr] lg:gap-16">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-silver sm:text-xs">Verified engineering dossiers</p>
              </div>
              <h1 className="max-w-[13ch] font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-chrome">
                Work with <span className="crimson-gloss-text">proof.</span>
              </h1>
              <p className="mt-5 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#E4E4E4] sm:text-xl">{page.h1}</p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-body sm:text-base">{page.intro}</p>
            </div>
            <div className="work-ledger rounded-2xl border border-white/10 bg-[#0d0f12]/90 p-5 sm:p-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">Project ledger</p>
              <div className="mt-4 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <span className="font-display text-5xl font-semibold leading-none text-chrome">{String(dossiers.length).padStart(2, "0")}</span>
                <span className="max-w-[13rem] text-right text-xs leading-5 text-body">Published dossiers across industrial, CRM and security operations.</span>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-silver"><ShieldCheck className="h-4 w-4 text-crimson-bright" aria-hidden="true" /> Substantiated scope. No invented metrics.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-none px-5 sm:px-8 lg:px-10 2xl:px-12">
        {/* ================================================================
            VERIFIED PROJECT DOSSIERS
           ================================================================ */}
        <section className="border-b border-white/[0.08] py-12" aria-labelledby="dossiers-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                Verified Deliverables
              </p>
              <h2
                id="dossiers-heading"
                className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl"
              >
                Project dossiers
              </h2>
            </div>
            <Link
              href="/about/our-team/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5C5C5] transition-colors hover:text-[#FF1724]"
            >
              Meet the documented engineers
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 space-y-6">
            {dossiers.map((project) => (
              <article
                key={project.id}
                className="work-dossier group overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11] transition-colors hover:border-[#FF1724]/45"
              >
                <div className={`work-project-art work-project-art--${project.previewVariant} relative flex min-h-[170px] items-end overflow-hidden border-b border-white/10 p-5 sm:min-h-[210px] sm:p-7`}>
                  <div aria-hidden="true" className="work-project-art-grid absolute inset-0" />
                  <div aria-hidden="true" className="work-project-art-shape absolute" />
                  <div className="relative z-10 flex w-full items-end justify-between gap-4">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/55">Documented delivery · {project.index}</p>
                      <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{project.name}</p>
                    </div>
                    <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[10px] text-white/75 backdrop-blur-sm">{project.industry}</span>
                  </div>
                </div>
                <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:p-8">
                  <div className="space-y-4 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="border border-[#FF1724]/50 bg-[#FF1724]/[0.08] px-2.5 py-1 font-[family-name:var(--font-space-grotesk)] text-[11px] font-bold tracking-[0.18em] text-[#FF1724]">
                        DOSSIER {project.index}
                      </span>
                      <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-medium uppercase tracking-[0.16em] text-[#8A8A8A]">
                        {project.industry}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                      <Link
                        href={project.projectPath}
                        className="transition-colors hover:text-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="text-sm font-medium text-[#E4E4E4]">{project.summary}</p>
                    <p className="text-sm leading-relaxed text-[#A1A1A1]">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                      <Link
                        href={project.projectPath}
                        className="inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:text-[#FF1724]"
                      >
                        Open case study
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
                      </Link>
                      {project.dossierPage && (
                        <Link
                          href={project.dossierPath}
                          className="inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.16em] text-[#8A8A8A] transition-colors hover:text-[#FF1724]"
                        >
                          Read full dossier
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <div>
                      <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8A8A]">
                        Delivered Scope
                      </p>
                      <ul className="mt-3 space-y-2">
                        {project.scope.map((item) => (
                          <li
                            key={item}
                            className="border-l-2 border-[#FF1724]/60 bg-white/[0.02] px-3 py-2 text-xs text-[#C5C5C5]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8A8A]">
                        Verified Capabilities
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {project.verifiedTechnologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] text-[#B5B5B5]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================
            HOW TO READ THESE DOSSIERS
           ================================================================ */}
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

        {/* ================================================================
            FAQS, RELATED LINKS & CONCISE CTA
           ================================================================ */}
        <div className="space-y-12 pt-2">
          <FaqSection faqs={page.faqs} />
          <RelatedLinks paths={page.related} />

          <section className="border border-[#FF1724]/25 bg-gradient-to-br from-[#160A0B] via-[#0C0C0C] to-[#080808] px-6 py-8 sm:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                  Build With Us
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                  Need a similar platform, CRM, or operational dashboard?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                  Share a structured brief and we will outline a bounded first
                  delivery slice.
                </p>
              </div>
              <div className="shrink-0">
                <InquiryButton topic="Project Inquiry">
                  Start a conversation
                </InquiryButton>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

