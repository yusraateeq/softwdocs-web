"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import {
  BRAND,
  OFFICE,
  getVerifiedContactEmail,
  getVerifiedSocialLinks,
} from "@/lib/constants";
import { useInquiry } from "@/components/animations/MotionProvider";

type FooterLink = { label: string; href: string };

const FOOTER_GROUPS: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Our Team", href: "/about/our-team/" },
      { label: "Our Approach", href: "/about/our-approach/" },
      { label: "Technology Stack", href: "/about/technology-stack/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Custom Software", href: "/services/custom-software-development/" },
      { label: "Agentic AI", href: "/services/agentic-ai-development/" },
      { label: "Cloud & DevOps", href: "/services/cloud-engineering/" },
      { label: "Web Applications", href: "/services/web-application-development/" },
      { label: "Automation", href: "/services/business-process-automation/" },
      { label: "All Services", href: "/services/" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Selected Work", href: "/work/" },
      { label: "All Projects", href: "/projects/" },
      { label: "FUJIFENIX", href: "/work/fujifenix/" },
      { label: "KARACHI GUM", href: "/work/karachi-gum/" },
      { label: "EDGEWAY SECURITY", href: "/work/edgeway-security/" },
      { label: "Blog", href: "/blog/" },
    ],
  },
];

function SocialIcon({ label }: { label: string }) {
  const common = "h-4 w-4";
  switch (label.toLowerCase()) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={common}>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={common}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={common}>
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm4.25 4a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5Zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Zm5.2-3.55a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={common}>
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={common}>
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.2-3.37-1.2-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .08 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .26.18.58.69.48A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case "google business":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={common}>
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
        </svg>
      );
    default:
      return <ArrowUpRight aria-hidden="true" className={common} />;
  }
}

export function Footer() {
  const { openInquiry } = useInquiry();
  const verifiedEmail = getVerifiedContactEmail();
  const verifiedSocials = getVerifiedSocialLinks();

  return (
    <>
      {/* PRE-FOOTER */}
      <section className="relative overflow-hidden border-t border-[#25272D] bg-[#0E1013]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(242,240,237,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,237,0.03) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-full w-[40%] bg-[radial-gradient(ellipse_70%_80%_at_80%_30%,rgba(217,45,69,0.12),transparent_70%)]"
        />
        <div className="relative mx-auto flex w-full max-w-[1760px] flex-col items-start justify-between gap-8 px-5 py-12 sm:px-8 sm:py-14 lg:flex-row lg:items-end lg:px-10 lg:py-16 xl:px-12">
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D92D45]">
              Ready when you are
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.8vw,4rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[#F2F0ED]">
              Let&apos;s build something
              <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#C7C9CE]">
                that actually works.
              </span>
            </h2>
            <p className="mt-5 max-w-[560px] text-[15px] leading-7 text-[#A8AAAF]">
              Bring the problem. We&apos;ll bring the engineering.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:pb-2">
            <Link
              href="/contact/"
              className="group inline-flex items-center gap-3 bg-[#D92D45] px-7 py-4 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-[background-color,transform] duration-300 hover:bg-[#C7263D] active:translate-y-px"
            >
              Start a Conversation
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={() => openInquiry()}
              className="inline-flex items-center gap-2 border border-[#3A3D42] px-7 py-4 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7E9EC] transition-colors duration-300 hover:border-[#D92D45]/60 hover:text-white"
            >
              Quick Brief
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative bg-[#090A0C] text-[#F2F0ED]">
        <div className="mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="grid gap-12 border-b border-[#25272D] py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Link
                href="/"
                aria-label="SoftwDocs home"
                className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45]"
              >
                <Image
                  src={BRAND.markPath}
                  alt="SoftwDocs logo"
                  width={96}
                  height={96}
                  className="h-16 w-16 object-contain"
                />
              </Link>
              <p className="mt-6 max-w-[340px] text-[14px] leading-7 text-[#9EA2A9]">
                Software, agentic AI, and cloud engineering for products that need to work in the real world.
              </p>

              <div className="mt-6 space-y-3">
                {verifiedEmail && (
                  <a
                    href={`mailto:${verifiedEmail}`}
                    className="inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-[13px] text-[#D5D7DB] transition-colors hover:text-white"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 text-[#D92D45]" />
                    {verifiedEmail}
                  </a>
                )}
                <a
                  href={OFFICE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2 text-[13px] leading-6 text-[#9EA2A9] transition-colors hover:text-[#D5D7DB]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D92D45]">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z" />
                  </svg>
                  <span>{OFFICE.address}</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {verifiedSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#2E3137] bg-[#111317] text-[#A8AAAF] transition-[color,border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#D92D45]/50 hover:bg-[#16181C] hover:text-[#F2F0ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45]"
                  >
                    <SocialIcon label={social.label} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link groups */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:gap-6">
              {FOOTER_GROUPS.map((group) => (
                <div key={group.title}>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2F0ED]">
                    {group.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-[14px] text-[#9A9DA3] transition-colors duration-200 hover:text-[#F2F0ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
            <p className="text-[12px] text-[#7E8288]">
              © 2026 {BRAND.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/contact/" className="text-[12px] text-[#7E8288] transition-colors hover:text-[#D5D7DB]">
                Contact
              </Link>
              <span aria-hidden="true" className="h-3 w-px bg-[#34373C]" />
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-[0.18em] text-[#7E8288]">
                Built with precision
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
