import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import type { SeoPage, TeamProfile } from "@/lib/content/types";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { InquiryButton } from "./InquiryButton";

function TeamMemberCard({ member, index }: { member: TeamProfile; index: number }) {
  const topSkills = Array.from(new Set(member.skillGroups.flatMap((group) => group.skills))).slice(0, 7);

  return (
    <article className="team-profile-card group overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11]">
      <div className="grid h-full md:grid-cols-[0.78fr_1.22fr]">
        <div className="team-profile-visual relative min-h-[300px] overflow-hidden bg-[#111317] md:min-h-full">
          <Image
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            fill
            sizes="(max-width: 767px) 100vw, 36vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.035]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#08090b]/90 via-transparent to-black/20 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#0c0e11]/35" />
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#08090b]/75 px-3 py-1.5 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.16em] text-chrome backdrop-blur-md">
            PROFILE {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#08090b]/75 px-3 py-1.5 text-[11px] text-silver backdrop-blur-md">
            <MapPin className="h-3 w-3 text-crimson-bright" aria-hidden="true" />
            {member.location}
          </span>
        </div>

        <div className="flex min-w-0 flex-col p-5 sm:p-7 lg:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-crimson-bright">Published profile</p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-chrome sm:text-3xl">
                <Link href={`/about/our-team/${member.id}/`} className="rounded-sm transition-colors hover:text-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                  {member.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-silver">{member.role}</p>
            </div>
            <Link
              href={`/about/our-team/${member.id}/`}
              aria-label={`Read ${member.name}'s full profile`}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-silver transition hover:border-crimson/40 hover:text-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-4 text-sm leading-6 text-body">{member.summary}</p>

          <ul className="mt-5 space-y-2 border-l border-crimson/50 pl-4">
            {member.highlights.map((highlight) => (
              <li key={highlight} className="text-xs leading-5 text-silver sm:text-[13px]">{highlight}</li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {topSkills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/[0.09] bg-white/[0.025] px-2.5 py-1 text-[10px] text-body sm:text-[11px]">{skill}</span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 mt-6">
            <Link href={`/about/our-team/${member.id}/`} className="inline-flex items-center gap-2 text-xs font-semibold text-chrome transition hover:text-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
              Read full profile <ArrowRight className="h-3.5 w-3.5 text-crimson-bright" aria-hidden="true" />
            </Link>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-muted">
              <a href={member.portfolioUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}'s portfolio (opens in a new tab)`} className="inline-flex items-center gap-1 transition-colors hover:text-chrome focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                Portfolio <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a href={member.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`${member.sourceLabel} (opens in a new tab)`} className="inline-flex items-center gap-1 transition-colors hover:text-chrome focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                Source <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function TeamPage({ page }: { page: SeoPage }) {
  const members = page.team ?? [];
  const sourceUrl = members[0]?.sourceUrl;

  return (
    <main id="main-content" className="team-page w-full pb-12 sm:pb-16">
      <section className="team-hero relative isolate overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="team-hero-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="team-hero-glow pointer-events-none absolute" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:px-10 lg:pb-20 lg:pt-32">
          <Breadcrumbs path={page.path} />

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-5 inline-flex items-center gap-3">
                <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.23em] text-silver sm:text-xs">
                  People behind documented work
                </p>
              </div>
              <h1 className="max-w-[12ch] font-display text-[clamp(2.1rem,3.7vw,3.6rem)] font-semibold leading-[1] tracking-[-0.045em] text-chrome">
                Our <span className="crimson-gloss-text">Team.</span>
              </h1>
              <p className="mt-5 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-xl font-medium leading-snug text-[#e2e4e8] sm:text-2xl">{page.h1}</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-body sm:text-base sm:leading-8">{page.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="#profiles" className="inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-3 text-xs font-semibold text-white transition hover:bg-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian">
                  Meet the profiles <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {sourceUrl && (
                  <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs font-semibold text-silver transition hover:border-white/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                    View original source <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <aside className="team-source-note relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11]/90 p-5 sm:p-6">
              <div aria-hidden="true" className="team-source-glow pointer-events-none absolute inset-0" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-crimson-bright">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.19em]">Transparent attribution</span>
                </div>
                <p className="mt-4 font-display text-xl font-semibold leading-snug text-chrome sm:text-2xl">Profiles, with their source attached.</p>
                <p className="mt-3 text-sm leading-6 text-body">These profiles reproduce details published by FUJIFENIX about the developers credited with its website. They are not presented as independently verified SoftwDocs employment records.</p>
                {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-silver underline decoration-crimson/70 underline-offset-4 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">FUJIFENIX developers page <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>}
              </div>
            </aside>
          </div>

          <dl className="team-fact-rail mt-9 grid overflow-hidden rounded-xl border border-white/10 bg-white/[0.025] sm:mt-12 sm:grid-cols-3">
            <div className="border-b border-white/10 px-4 py-4 sm:border-b-0 sm:border-r sm:px-5">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.17em] text-muted">Published profiles</dt>
              <dd className="mt-1.5 font-display text-xl font-semibold text-chrome">{String(members.length).padStart(2, "0")} <span className="text-sm font-normal text-body">engineers</span></dd>
            </div>
            <div className="border-b border-white/10 px-4 py-4 sm:border-b-0 sm:border-r sm:px-5">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.17em] text-muted">Areas represented</dt>
              <dd className="mt-1.5 text-sm font-medium text-chrome">Full-stack · AI · Cloud · CMS</dd>
            </div>
            <div className="px-4 py-4 sm:px-5">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.17em] text-muted">Profile source</dt>
              <dd className="mt-1.5 text-sm font-medium text-chrome">FUJIFENIX developers page</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <section id="profiles" className="border-b border-white/[0.08] py-12 sm:py-16 lg:py-20" aria-labelledby="profiles-heading">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-crimson-bright">Individual profiles</p>
              <h2 id="profiles-heading" className="mt-2 font-display text-3xl font-semibold tracking-tight text-chrome sm:text-4xl">Engineers behind documented work</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-body">Explore each source-attributed profile, its published skills, and the original references.</p>
            </div>
            <Link href="/work/fujifenix/" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-silver transition hover:border-crimson/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
              FUJIFENIX project dossier <ArrowRight className="h-3.5 w-3.5 text-crimson-bright transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-7 grid gap-5 xl:grid-cols-2 xl:gap-6">
            {members.map((member, index) => <TeamMemberCard key={member.id} member={member} index={index} />)}
          </div>
        </section>

        <section className="border-b border-white/[0.08] py-12 sm:py-16" aria-labelledby="team-context-heading">
          <div className="mb-6 max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-crimson-bright">What the profiles tell you</p>
            <h2 id="team-context-heading" className="mt-2 font-display text-2xl font-semibold text-chrome sm:text-3xl">Capabilities, context, and how to engage</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3 lg:gap-8">
            {page.blocks.map((block, index) => (
              <article key={block.heading} className="border-t border-white/15 pt-4 sm:pt-5">
                <div className="flex items-center gap-3">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.15em] text-crimson-bright">0{index + 1}</span>
                  <h3 className="text-sm font-semibold text-chrome sm:text-base">{block.heading}</h3>
                </div>
                {block.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-xs leading-6 text-body sm:text-[13px]">{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </section>

        <div className="space-y-10 pt-10 sm:space-y-14 sm:pt-14">
          <FaqSection faqs={page.faqs} />
          <RelatedLinks paths={page.related} />
          <section className="team-contact-cta relative overflow-hidden rounded-2xl border border-crimson/20 px-5 py-7 sm:px-8 sm:py-9">
            <div aria-hidden="true" className="team-contact-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-crimson-bright">Work with us</p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-chrome sm:text-3xl">Need this engineering stack on your project?</h2>
                <p className="mt-2 text-sm leading-6 text-body">Share a brief and we will confirm which capabilities fit your project and the right next step.</p>
              </div>
              <InquiryButton topic="Engineering Team">Start a conversation</InquiryButton>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
