import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, MessageSquareText } from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { ContactForm } from "./ContactForm";

export function ContactPage({ page }: { page: SeoPage }) {
  const whatToInclude = page.blocks[0];
  const howItStarts = page.blocks[1];

  return (
    <main id="main-content" className="w-full pb-16">
      {/* ================================================================
          BANNER — Compact Architectural "Contact Us" Header
         ================================================================ */}
      <section className="contact-hero relative isolate overflow-hidden border-b border-white/10 px-5 pb-10 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-16">
        <div aria-hidden="true" className="contact-hero-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="contact-hero-glow pointer-events-none absolute" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <Breadcrumbs path={page.path} />
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_0.62fr] lg:gap-16">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-silver sm:text-xs">Engineering conversation</p>
              </div>
              <h1 className="max-w-[12ch] font-display text-[clamp(2.7rem,5.8vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-chrome">
                Let&apos;s make <span className="crimson-gloss-text">progress.</span>
              </h1>
              <p className="mt-5 max-w-2xl font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#E4E4E4] sm:text-xl">{page.h1}</p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-body sm:text-base">{page.intro}</p>
            </div>
            <div className="contact-brief-note rounded-2xl border border-white/10 bg-[#0d0f12]/90 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-crimson/25 bg-crimson/[0.07] text-crimson-bright"><MessageSquareText className="h-4 w-4" aria-hidden="true" /></span>
                <div><p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">A useful first message</p><p className="mt-1 text-sm font-semibold text-chrome">Share the problem, not a perfect spec.</p></div>
              </div>
              <div className="mt-5 flex items-start gap-3 border-t border-white/10 pt-4">
                <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                <p className="text-xs leading-5 text-body">Tell us what you are trying to change, the systems involved, and any important constraints. We&apos;ll help shape the next step.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* ================================================================
            INLINE CONTACT FORM & COLLABORATION DETAILS
           ================================================================ */}
        <section className="contact-workspace grid gap-6 border-b border-white/[0.08] py-10 sm:py-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="contact-guidance space-y-4 lg:col-span-5">
            {whatToInclude && (
              <div className="rounded-2xl border border-white/10 bg-[#0c0e11] p-5 sm:p-6">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF1724]">
                  Guidance
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
                  {whatToInclude.heading}
                </h2>
                {whatToInclude.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-relaxed text-[#A1A1A1]"
                  >
                    {paragraph}
                  </p>
                ))}
                {whatToInclude.bullets && whatToInclude.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {whatToInclude.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 border-l-2 border-[#FF1724]/70 bg-white/[0.02] px-3.5 py-2 text-xs text-[#C5C5C5] sm:text-sm"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF1724]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {howItStarts && (
              <div className="rounded-2xl border border-white/10 bg-[#0c0e11] p-5 sm:p-6">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF1724]">
                  Process
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
                  {howItStarts.heading}
                </h2>
                {howItStarts.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-relaxed text-[#A1A1A1]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-white/10 bg-[#0c0e11] p-5 sm:p-6">
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF1724]">
                Before You Reach Out
              </p>
              <div className="mt-4 space-y-2">
                <Link
                  href="/services/"
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-xs font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/50 hover:text-white"
                >
                  <span>Browse engineering services</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
                </Link>
                <Link
                  href="/work/"
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-xs font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/50 hover:text-white"
                >
                  <span>Inspect verified project dossiers</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
                </Link>
                <Link
                  href="/about/our-team/"
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-xs font-medium text-[#C5C5C5] transition-colors hover:border-[#FF1724]/50 hover:text-white"
                >
                  <span>Meet our documented team</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
                </Link>
              </div>
            </div>
          </aside>
        </section>

        <div className="space-y-12 pt-2">
          <FaqSection faqs={page.faqs} />
          <RelatedLinks paths={page.related} />
        </div>
      </div>
    </main>
  );
}
