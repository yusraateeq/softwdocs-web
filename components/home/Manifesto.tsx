"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crosshair, Layers3, ScanSearch } from "lucide-react";
import { useInquiry } from "@/components/animations/MotionProvider";

const MANIFESTO_BEATS = [
  {
    number: "01",
    label: "Start with the real problem",
    text: "We get clear on your goals, users, and constraints before choosing what to build.",
    Icon: ScanSearch,
  },
  {
    number: "02",
    label: "Make every decision count",
    text: "Focused engineering turns complex challenges into dependable, useful software.",
    Icon: Crosshair,
  },
  {
    number: "03",
    label: "Connect the whole system",
    text: "Software, AI, automation, and infrastructure work together around your business.",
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
      gsap.fromTo(
        section.querySelectorAll("[data-manifesto-reveal]"),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll("[data-manifesto-card]"),
        { y: 38, scale: 0.92, rotationX: 9, opacity: 0 },
        {
          y: 0,
          scale: 1,
          rotationX: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.2,
          ease: "back.out(1.25)",
          transformOrigin: "center bottom",
          transformPerspective: 900,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section.querySelector("[data-manifesto-principles]"),
            start: "top 88%",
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
      id="about"
      data-brand-section="manifesto"
      className="manifesto-section relative overflow-hidden border-t border-chrome/15 bg-obsidian py-10 sm:py-12 lg:py-16"
    >
      <div aria-hidden="true" className="manifesto-orb manifesto-orb--one pointer-events-none absolute" />
      <div aria-hidden="true" className="manifesto-orb manifesto-orb--two pointer-events-none absolute" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-5 flex items-center justify-between sm:mb-7" data-manifesto-reveal>
          <div className="inline-flex items-center gap-3">
            <span className="crimson-beacon h-2.5 w-2.5 rounded-full" aria-hidden="true" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.24em] text-silver">
              Our philosophy
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.2em] text-muted">
            01 <span className="text-crimson">/</span> Manifesto
          </span>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div data-manifesto-reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-crimson-bright sm:text-xs">
              Better questions. Better software.
            </p>
            <h2 className="max-w-[15ch] font-display text-[clamp(2.1rem,4vw,3.55rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-chrome">
              The future isn&apos;t built by following the <span className="crimson-gloss-text">obvious.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-6 text-body sm:text-base sm:leading-7">
              Technology creates possibilities. Thoughtful engineering turns them into dependable tools that move your business forward.
            </p>
            <div className="mt-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.15em] text-muted sm:text-[11px]">
              <span className="h-px w-8 bg-crimson" />
              Built around your real work
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:gap-3" data-manifesto-principles>
            {MANIFESTO_BEATS.map(({ number, label, text, Icon }) => (
              <article
                key={number}
                data-manifesto-card
                className={`manifesto-principle group relative overflow-hidden rounded-xl border border-white/[0.09] bg-white/[0.025] p-4 sm:p-4 ${number === "03" ? "md:col-span-2 md:flex md:items-center md:gap-5" : ""}`}
              >
                <div className={`mb-5 flex items-center justify-between ${number === "03" ? "md:mb-0 md:w-12 md:shrink-0 md:flex-col md:items-start md:gap-3" : ""}`}>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.16em] text-crimson-bright">{number}</span>
                  <Icon className="h-4 w-4 text-silver/70 transition-colors group-hover:text-crimson-bright" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className={number === "03" ? "md:flex md:flex-1 md:items-center md:justify-between md:gap-8" : ""}>
                  <h3 className="font-display text-lg font-semibold leading-snug text-chrome">{label}</h3>
                  <p className={`mt-2 text-xs leading-5 text-body sm:text-[13px] ${number === "03" ? "md:mt-0 md:max-w-[34rem]" : ""}`}>{text}</p>
                </div>
                <div aria-hidden="true" className={`manifesto-principle-accent mt-5 h-px w-full bg-gradient-to-r from-crimson/60 via-white/10 to-transparent ${number === "03" ? "md:mt-0 md:h-10 md:w-px md:shrink-0 md:bg-gradient-to-b" : ""}`} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
