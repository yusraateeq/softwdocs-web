"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WHY_SOFTWDOCS_PILLARS } from "@/data/services";
import { useInquiry } from "@/components/animations/MotionProvider";

export function WhySoftwDocs() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useInquiry();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll("[data-why-pillar]"),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section.querySelector("[data-why-list]"),
            start: "top 82%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-brand-section="why"
      className="why-engineering-section relative overflow-hidden border-t border-chrome/15 bg-obsidian py-10 sm:py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="why-engineering-banner ambient-chrome-sweep relative flex min-h-[250px] items-end overflow-hidden rounded-2xl border border-chrome/15 bg-[#090a0c] p-6 sm:min-h-[290px] sm:p-9 lg:min-h-[330px] lg:p-12">
          <Image
            src="/images/precision-blades-sculpture.jpg"
            alt="Precision machined chrome and crimson sculpture"
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#08090b]/95 via-[#08090b]/65 to-[#08090b]/15" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#08090b]/70 via-transparent to-transparent" />

          <div className="relative z-10 max-w-4xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="crimson-beacon h-2.5 w-2.5 rounded-full" aria-hidden="true" />
              <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-silver sm:text-xs">
                The difference is in the engineering
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.1rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-chrome">
              Built on thinking.<br />
              <span className="crimson-gloss-text">Defined by execution.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
              Thoughtful technical decisions, carried through with precision at every layer.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-x-8 gap-y-0 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6" data-why-list>
          {WHY_SOFTWDOCS_PILLARS.map((pillar) => (
            <article key={pillar.index} data-why-pillar className="why-engineering-pillar group border-t border-chrome/20 py-5 sm:py-6 lg:border-t-0 lg:border-l lg:py-2 lg:pl-5 first:lg:border-l-0 first:lg:pl-0">
              <div className="flex items-center justify-between gap-3">
                <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.16em] text-crimson-bright">{pillar.index}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-crimson/35 to-transparent lg:hidden" />
                <span className="font-[family-name:var(--font-space-grotesk)] text-[8px] font-semibold uppercase tracking-[0.12em] text-muted">{pillar.principleTag}</span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-sm font-bold leading-snug text-chrome transition-colors group-hover:text-crimson-bright sm:text-base">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-5 text-body sm:text-[13px]">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
