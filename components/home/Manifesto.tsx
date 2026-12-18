"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Crosshair, Layers3, ScanSearch } from "lucide-react";
import { useInquiry } from "@/components/animations/MotionProvider";

const MANIFESTO_BEATS = [
  {
    number: "01",
    label: "Think Beyond",
    text: "We challenge conventional thinking to discover better ways to solve complex problems.",
    Icon: ScanSearch,
  },
  {
    number: "02",
    label: "Build With Purpose",
    text: "Every decision is guided by clarity, functionality, and measurable business value.",
    Icon: Crosshair,
  },
  {
    number: "03",
    label: "Connect Everything",
    text: "We bring software, automation, and intelligent systems together into one cohesive experience.",
    Icon: Layers3,
  },
];

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useInquiry();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const headlineLines = section.querySelectorAll("[data-manifesto-line]");
      const highlight = section.querySelector("[data-manifesto-highlight]");
      const principles = section.querySelectorAll("[data-manifesto-item]");
      const numbers = section.querySelectorAll("[data-manifesto-number]");
      const dividers = section.querySelectorAll("[data-manifesto-divider]");
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });

      intro
        .set(dividers, { scaleX: 0 })
        .fromTo(
          headlineLines,
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.11, ease: "power4.out" }
        )
        .fromTo(
          highlight,
          { color: "#F4F2EF", textShadow: "0 0 0 rgba(242, 13, 50, 0)" },
          { color: "#F20D32", textShadow: "0 0 22px rgba(242, 13, 50, 0.2)", duration: 0.8, ease: "power2.out" },
          "-=0.42"
        )
        .fromTo(
          principles,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.16, ease: "power3.out" },
          "-=0.35"
        )
        .fromTo(
          numbers,
          { x: -9, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.55, stagger: 0.16, ease: "power3.out" },
          "<"
        )
        .fromTo(
          dividers,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, stagger: 0.16, ease: "power2.out" },
          "-=0.38"
        );

      const atmosphere = section.querySelector("[data-manifesto-parallax]");
      if (atmosphere) {
        gsap.to(atmosphere, {
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-brand-section="manifesto"
      aria-labelledby="manifesto-title"
      className="manifesto-section relative isolate overflow-hidden border-y border-white/[0.08] text-chrome"
    >
      <div aria-hidden="true" className="manifesto-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" data-manifesto-parallax className="manifesto-light pointer-events-none absolute" />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14">
        <div className="mb-8 flex items-center justify-between border-b border-white/[0.1] pb-4 sm:mb-10 sm:pb-5" data-manifesto-reveal>
          <div className="inline-flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.26em] text-silver sm:text-xs">
              Our Philosophy
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-[0.2em] text-muted sm:text-[11px]">
            01 <span className="px-1 text-crimson">/</span> 03
          </span>
        </div>

        <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-16">
          <div className="manifesto-editorial" data-manifesto-reveal>
            <h2 id="manifesto-title" className="font-[family-name:var(--font-inter)] text-[clamp(2.7rem,5vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.055em] text-chrome lg:text-[clamp(3rem,4.2vw,4rem)]">
              <span className="manifesto-headline-mask"><span data-manifesto-line className="manifesto-headline-line lg:whitespace-nowrap">The <span className="font-[family-name:var(--font-playfair)] font-normal italic">future</span> isn&apos;t</span></span>
              <span className="manifesto-headline-mask"><span data-manifesto-line className="manifesto-headline-line lg:whitespace-nowrap">built by following</span></span>
              <span className="manifesto-headline-mask"><span data-manifesto-line className="manifesto-headline-line lg:whitespace-nowrap">the <span data-manifesto-highlight className="font-[family-name:var(--font-playfair)] font-normal italic text-crimson">obvious.</span></span></span>
            </h2>
            <p className="mt-5 max-w-[38rem] text-sm leading-7 text-body sm:mt-6 sm:text-base sm:leading-7">
              Technology evolves by questioning convention. Thoughtful engineering turns complex challenges into meaningful possibilities that move businesses forward.
            </p>
            <Link
              href="/about/our-approach/"
              className="manifesto-approach-link mt-6 inline-flex items-center gap-3 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-chrome sm:mt-7 sm:text-[11px]"
            >
              <span>Discover Our Approach</span>
              <ArrowUpRight className="h-4 w-4 text-crimson transition-transform duration-300" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="manifesto-principles lg:pt-3" data-manifesto-principles>
            {MANIFESTO_BEATS.map(({ number, label, text, Icon }) => (
              <article
                key={number}
                data-manifesto-item
                className="manifesto-principle group relative grid grid-cols-[2.7rem_minmax(0,1fr)] gap-x-4 py-4 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-6 sm:py-5"
              >
                <div className="pt-1">
                  <span data-manifesto-number className="manifesto-principle-number font-[family-name:var(--font-playfair)] text-lg italic text-muted sm:text-xl">{number}</span>
                </div>
                <div>
                  <div className="mb-3 flex items-center justify-between gap-4 sm:mb-4">
                    <span className="manifesto-icon-mark inline-flex h-8 w-8 items-center justify-center border border-white/[0.12] text-silver/80 sm:h-9 sm:w-9">
                      <Icon className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <ArrowUpRight className="manifesto-principle-arrow h-4 w-4 text-muted" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-medium tracking-[-0.02em] text-chrome sm:text-xl">{label}</h3>
                  <p className="mt-2 max-w-[34rem] text-[13px] leading-6 text-body sm:text-sm sm:leading-7">{text}</p>
                </div>
                <span aria-hidden="true" data-manifesto-divider className="manifesto-divider absolute bottom-0 left-0 right-0" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
