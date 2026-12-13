import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { InquiryButton } from "@/components/about/InquiryButton";

function ProjectMedia({ project }: { project: ProjectItem }) {
  if (project.video) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-black">
        {project.video.embed ? (
          <iframe
            src={project.video.src}
            title={`${project.name} project video`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            src={project.video.src}
            poster={project.video.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={project.video.alt ?? `${project.name} project video`}
            className="h-full w-full object-cover"
          />
        )}
      </div>
    );
  }

  if (project.image) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
      </div>
    );
  }

  return (
    <div
      className={`work-project-art work-project-art--${project.previewVariant} relative flex aspect-[16/9] w-full items-end overflow-hidden border border-white/10 p-6 sm:p-9`}
    >
      <div aria-hidden="true" className="work-project-art-grid absolute inset-0" />
      <div aria-hidden="true" className="work-project-art-shape absolute" />
      <div className="relative z-10 flex w-full items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
            Engineering dossier
          </p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {project.name}
          </p>
        </div>
        <Layers className="h-10 w-10 text-white/60" aria-hidden="true" />
      </div>
    </div>
  );
}

export function ProjectDetail({ project }: { project: ProjectItem }) {
  const hasMedia = Boolean(project.video || project.image);

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Case study header
         ================================================================ */}
      <section className="work-hero relative isolate overflow-hidden border-b border-white/10 px-5 pb-10 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-16">
        <div aria-hidden="true" className="work-hero-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="work-hero-glow pointer-events-none absolute" />
        <div className="relative z-10 mx-auto w-full max-w-none">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8A8A8A]">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/projects/"
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <span aria-current="page" className="text-[#C5C5C5]">
                  {project.name}
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.6fr] lg:gap-16">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-silver sm:text-xs">
                  Case study · {project.industry || "Engineering delivery"}
                </p>
              </div>
              <h1 className="font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-chrome">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#E4E4E4] sm:text-xl">
                {project.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <InquiryButton topic={`${project.name} Inquiry`}>
                  Discuss a similar build
                </InquiryButton>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} live in a new tab`}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#FF1724]/45 bg-[#FF1724]/[0.08] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                  >
                    Visit live project
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#FF1724]" />
                  </a>
                )}
                <Link
                  href="/projects/"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  All projects
                </Link>
              </div>
            </div>

            <div className="work-ledger rounded-2xl border border-white/10 bg-[#0d0f12]/90 p-5 sm:p-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
                Project record
              </p>
              <dl className="mt-4 space-y-3">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                    Industry
                  </dt>
                  <dd className="text-right text-xs text-[#E4E4E4]">
                    {project.industry || "—"}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                    Delivered scope
                  </dt>
                  <dd className="text-xs text-[#E4E4E4]">
                    {project.scope.length} {project.scope.length === 1 ? "workstream" : "workstreams"}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                    Capabilities
                  </dt>
                  <dd className="text-xs text-[#E4E4E4]">
                    {project.verifiedTechnologies.length} verified
                  </dd>
                </div>
              </dl>
              <p className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-silver">
                <ShieldCheck className="h-4 w-4 text-crimson-bright" aria-hidden="true" />
                Substantiated scope. No invented metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-none px-5 sm:px-8 lg:px-10 2xl:px-12">
        {/* Media */}
        <section className="pt-10 sm:pt-12" aria-label={`${project.name} media`}>
          <ProjectMedia project={project} />
          {hasMedia && (
            <p className="mt-3 text-[11px] text-[#7A7A7A]">
              {project.name} — {project.industry}. Media provided by the project record
              in Sanity.
            </p>
          )}
        </section>

        {/* Engagement narrative */}
        <section className="grid gap-10 border-b border-white/[0.08] py-12 lg:grid-cols-[1fr_0.55fr] lg:gap-16">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
              The engagement
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
              What was built
            </h2>
            <p className="mt-5 text-sm leading-[1.9] text-[#C5C5C5] sm:text-base">
              {project.description}
            </p>
          </div>

          <div className="border border-white/10 bg-[#0A0A0A] p-6">
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8A8A]">
              Delivery principles
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A1A1]">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1724]" aria-hidden="true" />
                Bounded scope, reviewed in slices rather than a single handoff.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1724]" aria-hidden="true" />
                Structured data and interfaces designed to keep evolving after launch.
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1724]" aria-hidden="true" />
                Content and operations owned by the client team, not locked away.
              </li>
            </ul>
          </div>
        </section>

        {/* Scope + capabilities */}
        <section className="grid gap-10 border-b border-white/[0.08] py-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
              Delivered scope
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
              Workstreams shipped
            </h2>
            {project.scope.length > 0 ? (
              <ol className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {project.scope.map((item, index) => (
                  <li key={item} className="flex items-baseline gap-5 py-4">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold text-[#FF1724]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-[#C5C5C5]">{item}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-6 text-sm text-[#8A8A8A]">
                Scope details will be published with the next content update.
              </p>
            )}
          </div>

          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
              Capabilities
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
              Technologies & disciplines
            </h2>
            {project.verifiedTechnologies.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.verifiedTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs text-[#C5C5C5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm text-[#8A8A8A]">
                Capability tags will be published with the next content update.
              </p>
            )}

            <Link
              href="/work/"
              className="mt-8 inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:text-[#FF1724]"
            >
              Compare with other dossiers
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-12 border border-[#FF1724]/25 bg-gradient-to-br from-[#160A0B] via-[#0C0C0C] to-[#080808] px-6 py-8 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                Next engagement
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                Need a platform like {project.name}?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                Share a structured brief and we will outline a bounded first delivery
                slice for your team.
              </p>
            </div>
            <div className="shrink-0">
              <InquiryButton topic={`${project.name} Inquiry`}>
                Start a conversation
              </InquiryButton>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
