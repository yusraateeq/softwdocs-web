"use client";

import React, { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { TextReveal } from "@/components/animations/TextReveal";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useInquiry } from "@/components/animations/MotionProvider";

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const glintRef = useRef<HTMLDivElement>(null);
  const { openInquiry, prefersReducedMotion } = useInquiry();

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || !glintRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glintRef.current.style.background = `radial-gradient(circle 420px at ${x.toFixed(
      1
    )}% ${y.toFixed(
      1
    )}%, rgba(255, 23, 36, 0.16) 0%, rgba(245, 245, 245, 0.05) 36%, transparent 72%)`;
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-brand-section="cta"
      onPointerMove={handlePointerMove}
      className="final-cta-section relative overflow-hidden border-t border-chrome/15 bg-obsidian px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
    >
      <div aria-hidden="true" className="final-cta-glow final-cta-glow--left pointer-events-none absolute" />
      <div aria-hidden="true" className="final-cta-glow final-cta-glow--right pointer-events-none absolute" />
      <div
        ref={glintRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="crimson-beacon h-2.5 w-2.5 rounded-full" aria-hidden="true" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.26em] text-silver">
              INITIATE AN ENGAGEMENT
            </span>
          </div>

          <TextReveal
            as="h2"
            lines={[
              { text: "Some ideas deserve to", variant: "default" },
              { text: "become reality.", variant: "crimson" },
            ]}
            className="font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[0.98] tracking-[-0.035em]"
          />

          <ScrollReveal variant="clip" delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-body sm:text-base sm:leading-7">
              Have a complex challenge, an ambitious product idea, or a system
              that needs a better engineering approach? Let&apos;s explore what
              we can build together.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
              <Button
                variant="primary"
                onClick={() => openInquiry()}
                showArrow
                className="px-7 py-3.5 text-xs uppercase tracking-[0.16em]"
              >
                START A CONVERSATION
              </Button>
              <Button
                variant="secondary"
                href="#expertise"
                showArrow
                className="px-7 py-3.5 text-xs uppercase tracking-[0.16em]"
              >
                EXPLORE OUR EXPERTISE
              </Button>
            </div>
          </ScrollReveal>
      </div>
    </section>
  );
}
