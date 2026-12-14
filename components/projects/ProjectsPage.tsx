import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Layers, Play, ShieldCheck } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { InquiryButton } from "@/components/about/InquiryButton";

function ProjectArtwork({ project }: { project: ProjectItem }) {
  if (project.video) {
    if (project.video.embed) {
      return (
        <iframe
          src={project.video.src}
          title={`${project.name} project video`}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      );
    }

    return (
      <video
        src={project.video.src}
        poster={project.video.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={project.video.alt ?? `${project.name} project video`}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }

  if (project.image) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    );
  }

  return (
    <div
      className={`work-project-art work-project-art--${project.previewVariant} absolute inset-0`}
    >
      <div aria-hidden="true" className="work-project-art-grid absolute inset-0" />
      <div aria-hidden="true" className="work-project-art-shape absolute" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Layers className="h-10 w-10 text-white/70" aria-hidden="true" />
      </div>
    </div>
  );
}

export function ProjectsPage({ projects }: { projects: ProjectItem[] }) {
  const industries = Array.from(
    new Set(projects.map((project) => project.industry).filter(Boolean))
  );

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Project index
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
                <span aria-current="page" className="text-[#C5C5C5]">
                  Projects
                </span>
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.64fr] lg:gap-16">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-silver sm:text-xs">
                  Engineering portfolio
                </p>
              </div>
              <h1 className="max-w-[13ch] font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-chrome">
                Systems in <span className="crimson-gloss-text">production.</span>
              </h1>
              <p className="mt-5 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#E4E4E4] sm:text-xl">
                Platforms, business systems and operational tooling engineered for real
                organisations.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-body sm:text-base">
                Every entry below is sourced directly from our Sanity content workspace,
                so scope and capability statements stay current as delivery evolves.
              </p>
            </div>

            <div className="work-ledger rounded-2xl border border-white/10 bg-[#0d0f12]/90 p-5 sm:p-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
                Portfolio ledger
              </p>
              <div className="mt-4 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <span className="font-display text-5xl font-semibold leading-none text-chrome">
                  {String(projects.length).padStart(2, "0")}
                </span>
                <span className="max-w-[13rem] text-right text-xs leading-5 text-body">
                  {industries.length > 0
                    ? `Published projects across ${industries.length} ${
                        industries.length === 1 ? "industry" : "industries"
                      }.`
                    : "Published projects will appear here."}
                </span>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-silver">
                <ShieldCheck className="h-4 w-4 text-crimson-bright" aria-hidden="true" />
                Live from Sanity. No invented metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-none px-5 sm:px-8 lg:px-10 2xl:px-12">
        <section className="py-12" aria-labelledby="projects-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                Documented delivery
              </p>
              <h2
                id="projects-heading"
                className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl"
              >
                Project index
              </h2>
            </div>
            <Link
              href="/work/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5C5C5] transition-colors hover:text-[#FF1724]"
            >
              Read the full work dossiers
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          {projects.length === 0 ? (
            <p className="mt-8 border border-white/10 bg-white/[0.02] px-5 py-6 text-sm text-[#A1A1A1]">
              Projects are being published. Check back shortly.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="work-dossier group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11] transition-colors hover:border-[#FF1724]/45"
                >
                  <Link
                    href={`/projects/${project.id}/`}
                    className="relative block aspect-[16/9] overflow-hidden border-b border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                    aria-label={`Open the ${project.name} project case study`}
                  >
                    <ProjectArtwork project={project} />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060606]/85 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                      <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60">
                          Case study · {project.index}
                        </p>
                        <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          {project.name}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[10px] text-white/80 backdrop-blur-sm">
                        {project.industry}
                      </span>
                    </div>
                    {project.video && (
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm">
                        <Play className="h-3 w-3" aria-hidden="true" />
                        Video
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="border border-[#FF1724]/50 bg-[#FF1724]/[0.08] px-2.5 py-1 font-[family-name:var(--font-space-grotesk)] text-[10px] font-bold tracking-[0.18em] text-[#FF1724]">
                        DOSSIER {project.index}
                      </span>
                      <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-medium uppercase tracking-[0.16em] text-[#8A8A8A]">
                        {project.industry}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                      <Link
                        href={`/projects/${project.id}/`}
                        className="transition-colors hover:text-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                      >
                        {project.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#E4E4E4]">{project.summary}</p>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#A1A1A1]">
                      {project.description}
                    </p>

                    {project.scope.length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {project.scope.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="border-l-2 border-[#FF1724]/60 bg-white/[0.02] px-3 py-1.5 text-xs text-[#C5C5C5]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                      <div className="flex flex-wrap items-center gap-4">
                        <Link
                          href={`/projects/${project.id}/`}
                          className="inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:text-[#FF1724]"
                        >
                          Open case study
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${project.name} live in a new tab`}
                            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1A1] transition-colors hover:text-[#FF1724]"
                          >
                            Visit live
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#7A7A7A]">
                        {project.verifiedTechnologies.length} capabilities
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="border border-[#FF1724]/25 bg-gradient-to-br from-[#160A0B] via-[#0C0C0C] to-[#080808] px-6 py-8 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF1724]">
                Build With Us
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
                Have a platform, CRM, or dashboard in mind?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1A1]">
                Share a structured brief and we will outline a bounded first delivery
                slice you can review.
              </p>
            </div>
            <div className="shrink-0">
              <InquiryButton topic="Project Inquiry">Start a conversation</InquiryButton>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
