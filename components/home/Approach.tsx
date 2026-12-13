"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { APPROACH_STEPS } from "@/data/services";
import { useInquiry } from "@/components/animations/MotionProvider";

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useInquiry();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll("[data-approach-step]"),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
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
      data-brand-section="approach"
      className="approach-section relative overflow-hidden border-t border-chrome/15 py-10 sm:py-12 lg:py-14"
      style={{ background: "#08090b" }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-5 flex items-center justify-between gap-4 border-b border-chrome/15 pb-3 sm:mb-7" data-approach-intro>
          <div className="inline-flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#e11d2e] shadow-[0_0_12px_rgba(225,29,46,0.4)]" aria-hidden="true" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-silver">
              How we work
            </span>
          </div>
          <span className="text-right font-[family-name:var(--font-space-grotesk)] text-[9px] font-medium uppercase tracking-[0.14em] text-muted sm:text-[10px]">
            Four focused phases
          </span>
        </div>

        <div className="mb-14 grid items-end gap-4 md:grid-cols-[1.1fr_0.7fr] md:gap-12 sm:mb-16" data-approach-intro>
          <div className="approach-heading-wrap relative isolate">
            <span aria-hidden="true" className="approach-heading-ambient pointer-events-none absolute" />
            <h2 className="relative z-10 max-w-[18ch] font-display text-[clamp(2.15rem,4.2vw,3.7rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-chrome">
              Thoughtful by design. <span className="approach-heading-accent">Precise by engineering.</span>
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-body sm:text-base sm:leading-7">
            From understanding the challenge to evolving the solution, each phase has a clear purpose and outcome.
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-4 xl:gap-4">
          {APPROACH_STEPS.map((step, idx) => (
            <li key={step.number} data-approach-step className="approach-step-card group relative flex min-h-[270px] flex-col overflow-hidden rounded-2xl border border-chrome/12 bg-[#0d0f12] p-5 sm:min-h-[290px] sm:p-6">
              <span aria-hidden="true" className="approach-step-card-glow pointer-events-none absolute inset-0" />
              <div className="relative z-10 flex items-center justify-between border-b border-chrome/10 pb-4">
                <span className="font-[family-name:var(--font-space-grotesk)] text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">Phase {step.number}</span>
                <span className="font-display text-3xl font-semibold leading-none text-crimson/80">0{idx + 1}</span>
              </div>
              <div className="relative z-10 mt-5">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-chrome sm:text-[1.7rem]">
                  {step.title.charAt(0) + step.title.slice(1).toLowerCase()}
                </h3>
                <p className="mt-3 text-sm leading-6 text-body">
                  {step.description}
                </p>
              </div>
              <div className="relative z-10 mt-auto flex items-start gap-2.5 border-t border-chrome/10 pt-4">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson/80" />
                <p className="text-xs font-medium leading-5 text-silver sm:text-[13px]">{step.artifactLabel}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
