import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { SeoPage } from "@/lib/content/types";
import { OFFICE, getVerifiedContactEmail } from "@/lib/constants";
import { Breadcrumbs, FaqSection, RelatedLinks } from "@/components/content/PageTemplate";
import { ContactForm } from "./ContactForm";

const EXPECTATIONS = [
  {
    icon: MessageSquareText,
    title: "Clear brief",
    text: "Share the problem, the systems involved, and the outcome you need.",
  },
  {
    icon: Clock3,
    title: "Focused review",
    text: "We review for technical fit and ask direct questions about the real constraints.",
  },
  {
    icon: ShieldCheck,
    title: "Practical next step",
    text: "You get a small, sensible first step — not a generic sales pitch.",
  },
];

export function ContactPage({ page }: { page: SeoPage }) {
  const whatToInclude = page.blocks[0];
  const howItStarts = page.blocks[1];
  const email = getVerifiedContactEmail();

  return (
    <main id="main-content" className="bg-[#090A0C] text-[#F2F0ED]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#25272D] px-5 pb-14 pt-28 sm:px-8 sm:pb-18 sm:pt-32 lg:px-10 lg:pb-20 lg:pt-36 xl:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(242,240,237,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,237,0.025) 1px, transparent 1px)",
            backgroundSize: "88px 88px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,45,69,0.16),transparent_68%)] blur-[10px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[10%] top-24 h-px w-28 bg-gradient-to-r from-[#D92D45]/60 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1760px]">
          <Breadcrumbs path={page.path} />

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.55fr)] lg:items-end lg:gap-14">
            <div>
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-8 bg-[#D92D45]" />
                <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A7A9AE]">
                  Contact SoftwDocs
                </p>
              </div>

              <h1 className="mt-7 max-w-[980px] font-display text-[clamp(2.8rem,6.2vw,5.8rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-[#F2F0ED]">
                Let&apos;s build
                <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#D92D45]">
                  something real.
                </span>
              </h1>

              <p className="mt-7 max-w-[720px] font-[family-name:var(--font-space-grotesk)] text-[17px] leading-8 text-[#D5D7DB] sm:text-[19px]">
                {page.h1}
              </p>
              <p className="mt-4 max-w-[680px] text-[15px] leading-8 text-[#A8AAAF] sm:text-[16px]">
                {page.intro}
              </p>
            </div>

            <div className="lg:justify-self-end">
              <div className="max-w-[420px] border border-[#2A2D33] bg-[#111317]/70 p-6 backdrop-blur-[2px] sm:p-7">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7E848D]">
                  Direct channel
                </p>
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="group mt-4 inline-flex items-center gap-3 text-[#F2F0ED] transition-colors hover:text-white"
                  >
                    <span className="flex h-11 w-11 items-center justify-center border border-[#D92D45]/35 bg-[#D92D45]/[0.08] text-[#D92D45]">
                      <Mail aria-hidden="true" className="h-4.5 w-4.5" />
                    </span>
                    <span>
                      <span className="block font-[family-name:var(--font-space-grotesk)] text-[15px] font-medium tracking-[-0.01em] sm:text-base">
                        {email}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8E9299]">
                        Send an email
                        <ArrowUpRight aria-hidden="true" className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </a>
                ) : (
                  <p className="mt-4 text-[15px] leading-7 text-[#B8BCC2]">
                    Use the project brief form and we&apos;ll take it from there.
                  </p>
                )}

                <div className="mt-6 border-t border-[#25272D] pt-5">
                  <p className="text-[13px] leading-7 text-[#9EA2A9]">
                    A clear problem, the systems involved, and your constraints are enough to start a useful conversation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPECTATIONS */}
      <section className="border-b border-[#25272D] px-5 py-8 sm:px-8 lg:px-10 xl:px-12">
        <div className="mx-auto grid w-full max-w-[1760px] gap-0 divide-y divide-[#25272D] md:grid-cols-3 md:divide-x md:divide-y-0">
          {EXPECTATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="py-5 md:px-7 md:py-2 md:first:pl-0 md:last:pr-0">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#2E3137] bg-[#111317] text-[#D92D45]">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#F2F0ED]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[13px] leading-6 text-[#9EA2A9]">{item.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FORM + GUIDANCE */}
      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12">
        <div className="mx-auto grid w-full max-w-[1760px] gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D92D45]">
                  Project Brief
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F2F0ED]">
                  Tell us what you&apos;re building.
                </h2>
              </div>
            </div>
            <ContactForm />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            {whatToInclude && (
              <div className="border border-[#25272D] bg-[#111317] p-6 sm:p-7">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D92D45]">
                  What to include
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-[18px] font-semibold tracking-[-0.01em] text-[#F2F0ED]">
                  {whatToInclude.heading}
                </h2>
                {whatToInclude.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[14px] leading-7 text-[#A8AAAF]">
                    {paragraph}
                  </p>
                ))}
                {whatToInclude.bullets && whatToInclude.bullets.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {whatToInclude.bullets.map((bullet, index) => (
                      <li key={bullet} className="flex items-start gap-3 text-[14px] leading-6 text-[#D2D5DA]">
                        <span className="mt-0.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.12em] text-[#D92D45]">
                          0{index + 1}
                        </span>
                        <span className="flex-1 border-b border-[#25272D] pb-3">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {howItStarts && (
              <div className="border border-[#25272D] bg-[#111317] p-6 sm:p-7">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D92D45]">
                  How it starts
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-[18px] font-semibold tracking-[-0.01em] text-[#F2F0ED]">
                  {howItStarts.heading}
                </h2>
                {howItStarts.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[14px] leading-7 text-[#A8AAAF]">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            <div className="border border-[#25272D] bg-[#0D0F12] p-6 sm:p-7">
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7E848D]">
                Before you reach out
              </p>
              <div className="mt-5 divide-y divide-[#25272D] border-y border-[#25272D]">
                {[
                  { href: "/services/", label: "Browse engineering services" },
                  { href: "/work/", label: "See selected work" },
                  { href: "/about/our-team/", label: "Meet the team" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between gap-4 py-4 text-[14px] text-[#C9CCD1] transition-colors hover:text-[#F2F0ED]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#D92D45] transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </div>
              <p className="mt-5 flex items-start gap-2 text-[12px] leading-6 text-[#868A91]">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D92D45]" />
                <span>No spam. No inflated claims. Just a clear engineering conversation.</span>
              </p>
            </div>

            <div className="border border-[#25272D] bg-[#111317] p-6 sm:p-7">
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D92D45]">
                Office
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-[18px] font-semibold tracking-[-0.01em] text-[#F2F0ED]">
                Find us
              </h2>
              <div className="mt-5 space-y-4">
                <a
                  href={OFFICE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-[14px] leading-7 text-[#A8AAAF] transition-colors hover:text-[#F2F0ED]"
                >
                  <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#D92D45]" />
                  <span>{OFFICE.address}</span>
                </a>
                {OFFICE.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="group flex items-center gap-3 text-[14px] text-[#A8AAAF] transition-colors hover:text-[#F2F0ED]"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#D92D45]" />
                    <span>{phone.label}</span>
                  </a>
                ))}
              </div>
              <a
                href={OFFICE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2F0ED] transition-colors hover:text-white"
              >
                <span className="border-b border-[#D92D45]/60 pb-1">Open in Google Maps</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#D92D45]" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* MAP */}
      <section className="border-t border-[#25272D] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 xl:px-12">
        <div className="mx-auto grid w-full max-w-[1760px] gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-end lg:gap-10">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D92D45]">
              Location
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F2F0ED]">
              Based in Karachi.
              <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#C7C9CE]">
                Working worldwide.
              </span>
            </h2>
            <p className="mt-5 max-w-[420px] text-[14px] leading-7 text-[#A8AAAF]">
              {OFFICE.address}
            </p>
            <a
              href={OFFICE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2F0ED] transition-colors hover:text-white"
            >
              <span className="border-b border-[#D92D45]/60 pb-1">View on Google Maps</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#D92D45] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <div className="overflow-hidden border border-[#25272D] bg-[#111317]">
            <div className="aspect-[16/9] w-full sm:aspect-[2/1] lg:aspect-[16/9]">
              <iframe
                title="SoftwDocs location on Google Maps"
                src={OFFICE.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[30%] contrast-[1.05]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1760px] px-5 pb-16 sm:px-8 lg:px-10 xl:px-12">
        <div className="border-t border-[#25272D] pt-2">
          <FaqSection faqs={page.faqs} />
          <div className="mt-10">
            <RelatedLinks paths={page.related} />
          </div>
        </div>
      </div>
    </main>
  );
}
