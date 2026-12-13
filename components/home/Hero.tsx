"use client";

import { ArrowRight, Check, CircleDot } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useInquiry } from "@/components/animations/MotionProvider";
import { HeroAuroraBackdrop } from "@/components/home/HeroAuroraBackdrop";

const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Understand the work",
    detail: "Goals, users, and constraints",
  },
  {
    number: "02",
    title: "Build the right slice",
    detail: "A practical scope you can review",
  },
  {
    number: "03",
    title: "Deliver with confidence",
    detail: "Tested, documented, and ready to grow",
  },
];

export function Hero() {
  const { openInquiry } = useInquiry();

  return (
    <section
      id="home"
      data-brand-section="hero"
      className="home-hero relative flex min-h-[min(760px,100svh)] items-center overflow-hidden bg-obsidian px-5 pb-10 pt-24 sm:px-8 sm:pb-12 sm:pt-28 lg:px-10 lg:pt-24"
    >
      <HeroAuroraBackdrop />
      <div aria-hidden="true" className="home-hero-scrim pointer-events-none absolute inset-0 z-[1]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-chrome/20 bg-[#14171B]/90 px-3.5 py-2 text-[11px] font-semibold text-silver shadow-sm backdrop-blur-sm sm:text-xs">
            <CircleDot className="h-4 w-4 text-crimson" aria-hidden="true" />
            Software, AI &amp; cloud engineering
          </div>

          <h1 className="max-w-[20ch] font-display text-[clamp(2.3rem,4.8vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-chrome">
            Software built around the way your business works.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-6 text-body sm:text-base sm:leading-7">
            We design and build custom software, AI automation, and cloud systems
            around your team&apos;s real needs—with clear scope, practical delivery,
            and room to grow.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              variant="primary"
              onClick={() => openInquiry()}
              showArrow
              className="px-6 py-3.5 text-sm"
            >
              Talk to our team
            </Button>
            <Button
              variant="secondary"
              href="#work"
              showArrow
              className="px-6 py-3.5 text-sm"
            >
              View selected work
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-chrome/15 pt-5 text-xs text-body sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-crimson" aria-hidden="true" />
              Built for your workflow
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-crimson" aria-hidden="true" />
              Clear, staged delivery
            </span>
          </div>
        </div>

        <aside
          aria-label="Our delivery approach"
          className="obsidian-panel relative mx-auto w-full max-w-lg p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-5 border-b border-chrome/10 pb-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-silver sm:text-[11px]">
                A clear path forward
              </p>
              <h2 className="mt-2 max-w-[19ch] font-display text-xl font-semibold leading-tight tracking-tight text-chrome sm:text-2xl">
                From first brief to dependable software.
              </h2>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-elevated text-crimson">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <ol className="mt-1">
            {DELIVERY_STEPS.map((step, index) => (
              <li
                key={step.number}
                className={`flex gap-3.5 py-3.5 ${index < DELIVERY_STEPS.length - 1 ? "border-b border-chrome/10" : ""}`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-elevated text-[11px] font-bold text-crimson">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-semibold text-chrome">{step.title}</h3>
                  <p className="mt-0.5 text-xs leading-5 text-body sm:text-sm">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-1 rounded-lg bg-elevated px-3.5 py-2.5 text-xs leading-5 text-body sm:text-sm">
            No one-size-fits-all packages. The plan starts with your goals and
            the systems you already use.
          </p>
        </aside>
      </div>
    </section>
  );
}
