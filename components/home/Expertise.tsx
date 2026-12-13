"use client";

import { ArrowUpRight, Blocks, BrainCircuit, Cloud, Code2, Cpu, PanelsTopLeft, ShoppingCart } from "lucide-react";
import { EXPERTISE_ITEMS } from "@/data/services";
import { useInquiry } from "@/components/animations/MotionProvider";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const SERVICE_ICONS = [
  Code2,
  BrainCircuit,
  Cloud,
  Blocks,
  Cpu,
  PanelsTopLeft,
  ShoppingCart,
  Code2,
] as const;

export function Expertise() {
  const { openInquiry } = useInquiry();

  return (
    <section
      id="expertise"
      data-brand-section="expertise"
      className="expertise-section relative overflow-hidden border-t border-chrome/15 bg-obsidian py-10 sm:py-12 lg:py-14"
    >
      <div aria-hidden="true" className="expertise-ambient expertise-ambient--red pointer-events-none absolute" />
      <div aria-hidden="true" className="expertise-ambient expertise-ambient--silver pointer-events-none absolute" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3 sm:mb-6" data-expertise-header>
          <div className="inline-flex items-center gap-3">
            <span className="crimson-beacon h-2.5 w-2.5 rounded-full" aria-hidden="true" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.24em] text-silver">
              Our expertise
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-grotesk)] text-[9px] uppercase tracking-[0.14em] text-muted sm:text-[10px]">
            08 disciplines <span className="text-crimson">/</span> One connected team
          </span>
        </div>

        <div className="grid items-end gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10" data-expertise-header>
          <h2 className="max-w-[18ch] font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-chrome">
            Engineering complexity into <span className="crimson-gloss-text">possibility.</span>
          </h2>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between lg:pb-1">
            <p className="max-w-lg text-[13px] leading-5 text-body sm:text-sm sm:leading-6">
              From the first product idea to the systems behind it, our disciplines work together to solve real business challenges.
            </p>
            <button
              type="button"
              onClick={() => openInquiry("Explore our expertise")}
              className="group inline-flex shrink-0 items-center gap-1.5 border-b border-crimson/70 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-chrome transition-colors hover:text-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ScrollReveal variant="rise" className="mt-7 sm:mt-9">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {EXPERTISE_ITEMS.map((item, index) => {
              const Icon = SERVICE_ICONS[index];

              return (
                <article key={item.id} className="expertise-card group relative min-h-[205px] overflow-hidden rounded-xl border border-white/[0.09] bg-[#0e1013]/85 p-4 sm:p-5">
                  <div aria-hidden="true" className="expertise-card-glow pointer-events-none absolute inset-0" />
                  <button
                    type="button"
                    onClick={() => openInquiry(item.title)}
                    aria-label={`Discuss ${item.title}`}
                    className="relative z-10 flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crimson"
                  >
                    <div className="mb-5 flex w-full items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-silver transition-colors group-hover:border-crimson/35 group-hover:text-crimson-bright">
                        <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-[0.16em] text-muted">{item.number}</span>
                    </div>

                    <h3 className="expertise-card-title max-w-[24ch] font-[family-name:var(--font-space-grotesk)] text-base font-bold leading-snug sm:text-[17px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[11px] leading-[1.35rem] text-body sm:text-xs">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-white/[0.09] pt-3 text-[9px] font-semibold uppercase tracking-[0.13em] text-muted">
                      <span>Explore capability</span>
                      <ArrowUpRight className="h-4 w-4 text-silver transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crimson-bright" aria-hidden="true" />
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
