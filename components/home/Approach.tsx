"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, PenTool, Hammer, Rocket, type LucideIcon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInquiry } from "@/components/animations/MotionProvider";

type Stage = {
  number: string;
  title: string;
  headline: string;
  description: string;
  detail: string;
  Icon: LucideIcon;
};

const STAGES: Stage[] = [
  {
    number: "01",
    title: "DISCOVER",
    headline: "Understand your business first.",
    description:
      "We discuss your goals, challenges, requirements, and expectations to understand exactly what you need.",
    detail: "Conversation, discovery notes, and project briefing.",
    Icon: Compass,
  },
  {
    number: "02",
    title: "PLAN",
    headline: "Create the right strategy.",
    description:
      "We define the project scope, map out the solution, and establish a clear development roadmap.",
    detail: "Wireframes, architecture diagrams, and planning boards.",
    Icon: PenTool,
  },
  {
    number: "03",
    title: "BUILD",
    headline: "Turn ideas into reality.",
    description:
      "Our team designs, develops, and tests your solution while keeping you informed throughout the process.",
    detail: "Code editor, design previews, and development workflow.",
    Icon: Hammer,
  },
  {
    number: "04",
    title: "LAUNCH & SUPPORT",
    headline: "Launch with confidence.",
    description:
      "We deploy the finished solution, make final improvements, and provide ongoing support when needed.",
    detail: "Product launch, deployment, and monitoring.",
    Icon: Rocket,
  },
];

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useInquiry();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const intro = section.querySelectorAll<HTMLElement>("[data-process-intro]");
      const stages = section.querySelectorAll<HTMLElement>("[data-process-stage]");
      const cta = section.querySelector<HTMLElement>("[data-process-cta]");
      const line = lineRef.current;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 74%", once: true },
      });

      tl.fromTo(intro, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out" });
      if (line) {
        tl.fromTo(line, { scaleX: 0, opacity: 0.4 }, { scaleX: 1, opacity: 1, duration: 0.9, ease: "power2.inOut" }, "-=0.35");
      }
      tl.fromTo(stages, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: "power3.out" }, "-=0.55");
      if (cta) {
        tl.fromTo(cta, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.2");
      }
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="process"
      data-brand-section="approach"
      aria-labelledby="process-title"
      className="process-section relative overflow-hidden text-[#F2F0ED]"
    >
      <div aria-hidden="true" className="process-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="process-glow pointer-events-none absolute" />

      <div className="relative z-10 mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-8 border-b border-[#25272D] pb-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.5fr)] lg:items-end lg:pb-12">
          <div>
            <div data-process-intro className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92D45]" />
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A7A9AE]">
                Our Process
              </p>
            </div>
            <h2
              id="process-title"
              data-process-intro
              className="mt-7 max-w-[980px] font-[family-name:var(--font-space-grotesk)] text-[clamp(2.15rem,4.8vw,4.35rem)] font-medium leading-[0.98] tracking-[-0.05em] text-[#F2F0ED]"
            >
              <span className="block">From your first idea to a solution</span>
              <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#D92D45]">
                that works.
              </span>
            </h2>
          </div>
          <p data-process-intro className="max-w-[440px] text-[14px] leading-7 text-[#A8AAAF] sm:text-[15px] lg:justify-self-end">
            Great results start with a clear process. We work closely with you at every stage to understand your needs, plan the right solution, and deliver technology that makes a difference.
          </p>
        </div>

        <div className="relative mt-12 sm:mt-14 lg:mt-16">
          {/* Desktop horizontal connector */}
          <div aria-hidden="true" className="absolute left-0 right-0 top-[34px] hidden lg:block">
            <div className="h-px w-full bg-[#25272D]" />
            <div ref={lineRef} className="process-line-fill absolute inset-0 h-px origin-left bg-[linear-gradient(90deg,#D92D45_0%,rgba(217,45,69,0.55)_45%,rgba(242,240,237,0.18)_100%)]" />
          </div>

          <ol className="grid gap-0 lg:grid-cols-4 lg:gap-8">
            {STAGES.map((stage, index) => {
              const Icon = stage.Icon;
              const isActive = active === index;
              return (
                <li key={stage.number} data-process-stage className="relative">
                  {/* Mobile vertical connector */}
                  {index < STAGES.length - 1 && (
                    <span aria-hidden="true" className="absolute bottom-0 left-[23px] top-[58px] w-px bg-[#25272D] lg:hidden" />
                  )}

                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    aria-pressed={isActive}
                    aria-label={`Select stage ${stage.number}: ${stage.title}`}
                    className={`process-stage group relative flex w-full gap-5 pb-10 text-left transition-colors duration-300 lg:block lg:gap-0 lg:pb-0 ${isActive ? "is-active" : ""}`}
                  >
                    <div className="relative z-10 flex shrink-0 items-start lg:mb-8">
                      <span className={`process-node flex h-[48px] w-[48px] items-center justify-center rounded-full border transition-all duration-300 ${isActive ? "border-[#D92D45] bg-[#120D0F] text-[#D92D45] shadow-[0_0_0_6px_rgba(217,45,69,0.08)]" : "border-[#33363D] bg-[#0D0E11] text-[#8E9197] group-hover:border-[#6A3A42] group-hover:text-[#D0D2D6]"}`}>
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </div>

                    <div className="min-w-0 pt-1 lg:pt-0">
                      <div className="flex items-center gap-3">
                        <span className={`font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.18em] transition-colors duration-300 ${isActive ? "text-[#D92D45]" : "text-[#72757B]"}`}>
                          {stage.number}
                        </span>
                        <span aria-hidden="true" className={`h-px transition-all duration-300 ${isActive ? "w-8 bg-[#D92D45]" : "w-4 bg-[#3A3D43]"}`} />
                        <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C8F95]">
                          {stage.title}
                        </span>
                      </div>

                      <h3 className={`mt-4 font-[family-name:var(--font-space-grotesk)] text-[22px] font-medium leading-[1.15] tracking-[-0.03em] transition-colors duration-300 sm:text-[24px] ${isActive ? "text-[#F2F0ED]" : "text-[#DCDDDF]"}`}>
                        {stage.headline}
                      </h3>

                      <p className="mt-4 max-w-[34ch] text-[14px] leading-7 text-[#9EA1A7]">
                        {stage.description}
                      </p>

                      <div className={`mt-5 overflow-hidden transition-all duration-300 ${isActive ? "max-h-24 opacity-100" : "max-h-0 opacity-0 lg:max-h-24 lg:opacity-55"}`}>
                        <div className="flex items-start gap-3 border-t border-[#25272D] pt-4">
                          <span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${isActive ? "bg-[#D92D45]" : "bg-[#5A5D63]"}`} />
                          <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] leading-6 tracking-[0.01em] text-[#8F9298]">
                            {stage.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div data-process-cta className="mt-10 flex flex-col gap-6 border-t border-[#25272D] pt-8 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[620px]">
            <p className="font-[family-name:var(--font-space-grotesk)] text-[20px] font-medium tracking-[-0.02em] text-[#F2F0ED] sm:text-[24px]">
              Have a project in mind?
            </p>
            <p className="mt-2 text-[14px] leading-7 text-[#9EA1A7] sm:text-[15px]">
              Let&apos;s discuss your goals and figure out the right way to bring your idea to life.
            </p>
          </div>
          <Link
            href="/contact/"
            className="group inline-flex items-center gap-3 self-start border border-[#D92D45]/60 bg-[#D92D45] px-6 py-3.5 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED] transition-[background-color,border-color,transform] duration-300 hover:bg-[#C7263D] hover:border-[#D92D45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#090A0C] active:translate-y-px"
          >
            <span>Start a Project</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
