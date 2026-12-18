"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  CloudCog,
  Code2,
  Cpu,
  LayoutDashboard,
  MonitorSmartphone,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERTISE_ITEMS } from "@/data/services";
import { useInquiry } from "@/components/animations/MotionProvider";

const SERVICE_PRESENTATION: Record<
  string,
  { href: string; summary: string; Icon: LucideIcon }
> = {
  "software-engineering": {
    href: "/services/software-development/",
    summary:
      "Web applications, backend systems, and software platforms built around the way your product needs to work.",
    Icon: Code2,
  },
  "agentic-ai": {
    href: "/services/agentic-ai-development/",
    summary:
      "AI agents, retrieval systems, and intelligent workflows designed for real operational problems.",
    Icon: BrainCircuit,
  },
  "cloud-devops": {
    href: "/services/cloud-engineering/",
    summary:
      "Cloud infrastructure and deployment workflows that keep products stable, secure, and ready to scale.",
    Icon: CloudCog,
  },
  "custom-digital-solutions": {
    href: "/services/custom-software-development/",
    summary:
      "Business platforms, CRMs, dashboards, and internal tools shaped around your team's process.",
    Icon: LayoutDashboard,
  },
  "robotics-hardware": {
    href: "/services/robotics-software-development/",
    summary:
      "Software connected to hardware, devices, and automation for dependable physical-digital systems.",
    Icon: Cpu,
  },
  "digital-experience": {
    href: "/services/frontend-development/",
    summary:
      "Refined, responsive interfaces that communicate clearly and feel considered on every screen.",
    Icon: MonitorSmartphone,
  },
  "ecommerce-web": {
    href: "/services/ecommerce-development/",
    summary:
      "Commerce platforms with thoughtful storefronts, checkout flows, catalogs, and order operations.",
    Icon: ShoppingBag,
  },
  "wordpress-development": {
    href: "/services/wordpress-development/",
    summary:
      "Custom WordPress builds, WooCommerce stores, plugins, and headless publishing systems.",
    Icon: Blocks,
  },
};

export function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useInquiry();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const lines = section.querySelectorAll<HTMLElement>("[data-expertise-line]");
      const cards = section.querySelectorAll<HTMLElement>("[data-expertise-service]");
      const meta = section.querySelectorAll<HTMLElement>("[data-expertise-meta]");

      gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 76%", once: true },
      })
        .fromTo(meta, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power3.out" })
        .fromTo(lines, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.09, ease: "power4.out" }, "-=0.25")
        .fromTo(cards, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "power3.out" }, "-=0.35");
    }, section);

    return () => context.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      data-brand-section="expertise"
      aria-labelledby="expertise-title"
      className="expertise-section relative overflow-hidden bg-[#090A0C] text-[#F2F0ED]"
    >
      <div aria-hidden="true" className="expertise-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="expertise-glow pointer-events-none absolute" />

      <div className="relative z-10 mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-10 border-b border-white/[0.08] pb-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.45fr)] lg:items-end lg:gap-12 lg:pb-12">
          <div>
            <div data-expertise-meta className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92D45]" />
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A7A9AE]">
                Our Expertise
              </p>
            </div>

            <h2
              id="expertise-title"
              className="mt-7 max-w-[980px] font-[family-name:var(--font-space-grotesk)] text-[clamp(2.2rem,4.8vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-[#F2F0ED]"
            >
              <span className="block overflow-hidden">
                <span data-expertise-line className="block">Technology built for</span>
              </span>
              <span className="block overflow-hidden">
                <span data-expertise-line className="block">
                  real business <span className="font-[family-name:var(--font-playfair)] font-normal italic text-[#D92D45]">momentum.</span>
                </span>
              </span>
            </h2>
          </div>

          <div data-expertise-meta className="max-w-[420px] lg:justify-self-end">
            <p className="text-[14px] leading-7 text-[#A8AAAF] sm:text-[15px]">
              From software and AI to cloud, commerce, and digital experiences - we design practical solutions around what your business actually needs.
            </p>
            <Link
              href="/services/"
              className="group mt-6 inline-flex items-center gap-3 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED] transition-colors duration-300 hover:text-white"
            >
              <span className="relative">
                Explore all services
                <span aria-hidden="true" className="absolute -bottom-2 left-0 h-px w-full origin-left bg-[#D92D45] transition-transform duration-300 group-hover:scale-x-100" />
              </span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#D92D45] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-0 grid gap-px bg-white/[0.08] md:grid-cols-2 xl:grid-cols-4" aria-label="Our services">
          {EXPERTISE_ITEMS.map((item) => {
            const presentation = SERVICE_PRESENTATION[item.id];
            const Icon = presentation.Icon;
            return (
              <Link
                key={item.id}
                href={presentation.href}
                data-expertise-service
                className="expertise-card group relative flex min-h-[280px] flex-col bg-[#0D0E11] p-6 transition-[background-color] duration-300 hover:bg-[#121418] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D92D45] sm:p-7"
                aria-label={`Explore ${item.title.toLowerCase()}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.02] text-[#D7D8DB] transition-[border-color,color,background-color] duration-300 group-hover:border-[#D92D45]/35 group-hover:text-[#F2F0ED]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] tracking-[0.2em] text-[#6F7278]">
                    {item.number}
                  </span>
                </div>

                <div className="mt-10">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-[20px] font-medium leading-[1.15] tracking-[-0.03em] text-[#F2F0ED] sm:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[34ch] text-[13px] leading-6 text-[#9EA1A7] sm:text-[14px]">
                    {presentation.summary}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between gap-4 pt-10">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8BABF] transition-colors duration-300 group-hover:text-[#F2F0ED]">
                    Explore service
                  </span>
                  <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center border border-white/10 text-[#D92D45] transition-[transform,border-color,background-color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#D92D45]/35 group-hover:bg-[#D92D45]/[0.06]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#D92D45] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/[0.08] pt-7 sm:mt-12 sm:flex-row sm:items-end sm:justify-between">
          <div data-expertise-meta>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[18px] font-medium tracking-[-0.02em] text-[#F2F0ED] sm:text-[22px]">
              Not sure what your business needs?
            </p>
            <p className="mt-2 text-[14px] leading-7 text-[#9EA1A7]">
              Tell us what you are building. We will help you shape the right solution.
            </p>
          </div>
          <Link
            href="/contact/"
            data-expertise-meta
            className="group inline-flex items-center gap-3 self-start border border-white/14 px-5 py-3.5 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED] transition-[border-color,background-color] duration-300 hover:border-[#D92D45] hover:bg-[#D92D45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45]"
          >
            <span>Let&apos;s Discuss Your Project</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
