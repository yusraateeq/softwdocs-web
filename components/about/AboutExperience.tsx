import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  CircleCheck,
  Compass,
  Cpu,
  Layers3,
  ScanSearch,
} from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import { getPublishedPage } from "@/lib/content/registry";
import { Breadcrumbs, FaqSection } from "@/components/content/PageTemplate";
import { InquiryButton } from "./InquiryButton";

const ABOUT_SUBPAGES = [
  { path: "/about/our-team/", label: "Our Team", Icon: Blocks },
  { path: "/about/our-approach/", label: "Our Approach", Icon: Compass },
  { path: "/about/engineering-philosophy/", label: "Engineering Philosophy", Icon: Cpu },
  { path: "/about/our-process/", label: "Our Process", Icon: ArrowDownRight },
  { path: "/about/our-expertise/", label: "Our Expertise", Icon: Layers3 },
  { path: "/about/technology-stack/", label: "Technology Stack", Icon: Braces },
  { path: "/about/why-softwdocs/", label: "Why SoftwDocs", Icon: CircleCheck },
] as const;

const COMPANY_PRINCIPLES = [
  {
    index: "01",
    title: "Architecture before implementation",
    detail:
      "Domain boundaries, data contracts, and deployment topology are decided early so complexity stays contained as the product evolves.",
  },
  {
    index: "02",
    title: "Deterministic core, governed AI",
    detail:
      "Business rules, validation, and permissions live in deterministic code. AI components sit behind typed tools and explicit guardrails.",
  },
  {
    index: "03",
    title: "Evidence over marketing theatre",
    detail:
      "We do not claim physical offices, certifications, or client metrics we cannot substantiate. Our public work is limited to documented dossiers.",
  },
] as const;

export function AboutExperience({ page }: { page: SeoPage }) {
  const whatWeDo = page.blocks[0];
  const howWeThink = page.blocks[1];
  const whereToNext = page.blocks[2];
  const subpages = ABOUT_SUBPAGES.flatMap((item) => {
    const data = getPublishedPage(item.path);
    return data ? [{ ...item, data }] : [];
  });

  return (
    <main id="main-content" className="about-page w-full pb-10 sm:pb-14">
      <section className="about-hero relative isolate overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="about-hero-grid pointer-events-none absolute inset-0" />
        <div className="about-hero-glow about-hero-glow--one pointer-events-none absolute" />
        <div className="about-hero-glow about-hero-glow--two pointer-events-none absolute" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:px-10 lg:pb-20 lg:pt-32">
          <Breadcrumbs path={page.path} />

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-3">
                <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-silver sm:text-xs">
                  Independent technology engineering
                </p>
              </div>

              <h1 className="max-w-[12ch] font-display text-[clamp(2.15rem,3.8vw,3.7rem)] font-semibold leading-[1] tracking-[-0.045em] text-chrome">
                About <span className="crimson-gloss-text">SoftwDocs.</span>
              </h1>
              <p className="mt-6 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-xl font-medium leading-snug text-[#e2e4e8] sm:text-2xl">
                {page.h1}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-body sm:text-base sm:leading-8">
                {page.intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <InquiryButton topic="About SoftwDocs">Start a conversation</InquiryButton>
                <Link
                  href="#company"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs font-semibold text-silver transition hover:border-white/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  Get to know us
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="about-hero-visual relative mx-auto w-full max-w-[540px] lg:ml-auto">
              <div className="about-hero-image relative aspect-[1.08] overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#111317]">
                <Image
                  src="/images/architectural-obsidian-horizon.jpg"
                  alt="Abstract obsidian architectural forms with a distant horizon"
                  fill
                  priority
                  sizes="(max-width: 1023px) 90vw, 44vw"
                  className="object-cover object-center"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-[#08090b]/75 via-transparent to-crimson/10" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 rounded-xl border border-white/10 bg-[#08090b]/75 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">Our foundation</p>
                    <p className="mt-1 font-display text-lg font-medium text-chrome sm:text-xl">Clear thinking. Solid engineering.</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-crimson/35 text-crimson-bright">
                    <ScanSearch className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div aria-hidden="true" className="absolute -right-3 -top-3 h-16 w-16 rounded-2xl border border-crimson/25 sm:-right-4 sm:-top-4 sm:h-20 sm:w-20" />
            </div>
          </div>

          <dl className="about-fact-rail mt-10 grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] sm:mt-14 sm:grid-cols-3">
            <div className="border-b border-white/10 px-5 py-4 sm:border-b-0 sm:border-r sm:px-6 sm:py-5">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">Structure</dt>
              <dd className="mt-1.5 text-sm font-medium text-chrome">Independent, remote-first company</dd>
            </div>
            <div className="border-b border-white/10 px-5 py-4 sm:border-b-0 sm:border-r sm:px-6 sm:py-5">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">Focus</dt>
              <dd className="mt-1.5 text-sm font-medium text-chrome">Custom software, Agentic AI &amp; Cloud</dd>
            </div>
            <div className="px-5 py-4 sm:px-6 sm:py-5">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">Standard</dt>
              <dd className="mt-1.5 text-sm font-medium text-chrome">Substantiated work, no inflated claims</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <section id="company" className="about-company-grid grid gap-10 border-b border-white/[0.08] py-12 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:py-20">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-crimson-bright">Who we are</p>
            <h2 className="max-w-[14ch] font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1] tracking-[-0.045em] text-chrome">
              Engineering that makes complexity workable.
            </h2>
            <div className="mt-7 space-y-7">
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-chrome sm:text-lg">
                  {whatWeDo?.heading ?? "What we do"}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-body sm:text-[15px]">
                  {whatWeDo?.paragraphs?.[0]}
                </p>
                {whatWeDo?.bullets && (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {whatWeDo.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 text-xs leading-5 text-silver sm:text-[13px]">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-crimson-bright" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="border-t border-white/[0.08] pt-6">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-chrome sm:text-lg">
                  {howWeThink?.heading ?? "How we think"}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-body sm:text-[15px]">
                  {howWeThink?.paragraphs?.[0]}
                </p>
              </div>
            </div>
          </div>

          <aside className="about-principles-panel relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11] p-5 sm:p-7 lg:p-8">
            <div aria-hidden="true" className="about-principles-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-crimson-bright">How we operate</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-chrome sm:text-2xl">Principles in practice</h3>
                </div>
                <Layers3 className="h-5 w-5 text-silver/70" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="divide-y divide-white/[0.08]">
                {COMPANY_PRINCIPLES.map((item) => (
                  <div key={item.index} className="grid gap-2 py-4 sm:grid-cols-[42px_1fr] sm:gap-3">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.14em] text-crimson-bright">{item.index}</span>
                    <div>
                      <h4 className="text-sm font-semibold text-chrome sm:text-[15px]">{item.title}</h4>
                      <p className="mt-1.5 text-xs leading-6 text-body sm:text-[13px]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="border-b border-white/[0.08] py-12 sm:py-16 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-crimson-bright">Inside SoftwDocs</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-chrome sm:text-4xl">Explore how we work</h2>
              {whereToNext?.paragraphs?.[0] && (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-body">{whereToNext.paragraphs[0]}</p>
              )}
            </div>
            <Link href="/work/" className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-silver transition hover:border-crimson/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
              Verified project dossiers
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subpages.map((item, index) => {
              const Icon = item.Icon;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className="about-directory-card group relative flex min-h-[142px] flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-[#0c0e11] p-4 transition duration-300 hover:-translate-y-1 hover:border-crimson/35 hover:bg-[#111317] sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.025] text-silver transition-colors group-hover:border-crimson/30 group-hover:text-crimson-bright">
                      <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.14em] text-muted">0{index + 1}</span>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-chrome">{item.label}</h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-body">{item.data.description}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson-bright" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="space-y-10 pt-10 sm:space-y-14 sm:pt-14">
          <FaqSection faqs={page.faqs} />

          <section className="about-contact-cta relative overflow-hidden rounded-2xl border border-crimson/20 px-5 py-7 sm:px-8 sm:py-9">
            <div aria-hidden="true" className="about-contact-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-crimson-bright">Work with us</p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-chrome sm:text-3xl">Have a system to build or modernize?</h2>
                <p className="mt-2 text-sm leading-6 text-body">Share a bounded brief. We will review the highest-risk decisions and propose a practical first step.</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <InquiryButton topic="Software Engineering">Start a conversation</InquiryButton>
                <Link href="/about/our-team/" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs font-semibold text-silver transition hover:border-white/35 hover:text-white">
                  Meet the team <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
