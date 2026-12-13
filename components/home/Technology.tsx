"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, BrainCircuit, Boxes, Braces, Cloud, Database, Network } from "lucide-react";
import { TECHNOLOGY_ECOSYSTEM } from "@/data/services";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useInquiry } from "@/components/animations/MotionProvider";

const LAYER_ICONS = [Braces, Network, BrainCircuit, Cloud, Database] as const;

const RELATIONSHIPS: Record<string, string[]> = {
  frontend: ["backend", "ai-intelligence"],
  backend: ["frontend", "ai-intelligence", "data", "infrastructure"],
  "ai-intelligence": ["backend", "data", "infrastructure"],
  infrastructure: ["backend", "ai-intelligence", "data"],
  data: ["backend", "ai-intelligence", "infrastructure"],
};

export function Technology() {
  const [activeId, setActiveId] = useState("ai-intelligence");
  const { prefersReducedMotion } = useInquiry();
  const activeIndex = TECHNOLOGY_ECOSYSTEM.findIndex((layer) => layer.id === activeId);
  const activeLayer = TECHNOLOGY_ECOSYSTEM[activeIndex] ?? TECHNOLOGY_ECOSYSTEM[0];
  const ActiveIcon = LAYER_ICONS[activeIndex] ?? Boxes;
  const connectedLayers = RELATIONSHIPS[activeId] ?? [];

  return (
    <section
      data-brand-section="technology"
      className="technology-section relative overflow-hidden border-t border-chrome/15 bg-obsidian py-12 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="technology-ambient pointer-events-none absolute" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-chrome/15 pb-4 sm:mb-10" data-technology-intro>
          <div className="inline-flex items-center gap-3">
            <span className="crimson-beacon h-2.5 w-2.5 rounded-full" aria-hidden="true" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.22em] text-silver">
              Engineered with the right technology
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-grotesk)] text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
            Modular by design
          </span>
        </div>

        <div className="mb-9 grid items-end gap-4 md:grid-cols-[1.05fr_0.75fr] md:gap-10 lg:mb-12" data-technology-intro>
          <h2 className="max-w-[17ch] font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-chrome">
            A strong foundation. <span className="crimson-gloss-text">An open future.</span>
          </h2>
          <p className="max-w-lg text-sm leading-6 text-body sm:text-base sm:leading-7">
            The right tools work better together. Explore the layers behind systems built to grow with your business.
          </p>
        </div>

        <ScrollReveal variant="rise">
          <div className="technology-blueprint grid overflow-hidden rounded-2xl border border-chrome/15 bg-[#0c0e11]/90 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="technology-stack relative p-5 sm:p-7 lg:p-8">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-silver">System architecture</p>
                  <p className="mt-1 text-xs text-muted">Select a layer to inspect</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-chrome/15 bg-white/[0.03] text-crimson-bright">
                  <Boxes className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>

              <div className="relative space-y-2.5">
                <span aria-hidden="true" className="technology-stack-connector absolute bottom-7 left-[1.2rem] top-7 w-px" />
                {TECHNOLOGY_ECOSYSTEM.map((layer, index) => {
                  const Icon = LAYER_ICONS[index] ?? Boxes;
                  const isActive = layer.id === activeId;
                  const isConnected = connectedLayers.includes(layer.id);

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveId(layer.id)}
                      aria-pressed={isActive}
                      className={`technology-layer group relative z-10 flex min-h-[62px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition duration-200 sm:gap-4 sm:px-4 ${isActive ? "technology-layer--active border-crimson/40 bg-[#211014]" : "border-transparent bg-white/[0.025] hover:border-chrome/15 hover:bg-white/[0.045]"}`}
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isActive ? "border-crimson/40 bg-crimson/10 text-crimson-bright" : "border-chrome/10 bg-[#111317] text-silver group-hover:text-chrome"}`}>
                        <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block truncate font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-wide sm:text-sm ${isActive ? "text-chrome" : "text-body"}`}>
                          {layer.category}
                        </span>
                        <span className="mt-0.5 block text-[10px] text-muted">
                          {layer.items.length} technologies
                        </span>
                      </span>
                      <span className={`font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold tracking-[0.12em] ${isActive ? "text-crimson-bright" : isConnected ? "text-silver/70" : "text-muted/60"}`}>
                        0{index + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="technology-spec relative border-t border-chrome/15 p-5 sm:p-7 lg:border-l lg:border-t-0 lg:p-9">
              <div aria-hidden="true" className="technology-spec-glow pointer-events-none absolute inset-0" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeLayer.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: "easeOut" }}
                  className="relative z-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-chrome/15 pb-4">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.19em] text-crimson-bright">Layer specification</span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-muted">{activeLayer.items.length} components</span>
                  </div>

                  <div className="mt-6 flex items-start gap-4">
                    <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-crimson/25 bg-crimson/[0.08] text-crimson-bright sm:flex">
                      <ActiveIcon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Selected layer</p>
                      <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-chrome sm:text-3xl">{activeLayer.category}</h3>
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-sm leading-6 text-body sm:text-[15px] sm:leading-7">{activeLayer.summary}</p>

                  <div className="mt-7">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-px w-5 bg-crimson" />
                      <p className="font-[family-name:var(--font-space-grotesk)] text-[9px] font-semibold uppercase tracking-[0.17em] text-muted">Technology in this layer</p>
                    </div>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {activeLayer.items.map((technology, index) => (
                        <li key={technology} className="flex min-h-10 items-center gap-2.5 rounded-lg border border-chrome/10 bg-black/20 px-3 py-2 text-xs text-silver sm:text-[13px]">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-crimson/80" aria-hidden="true" />
                          <span>{technology}</span>
                          <span className="ml-auto font-[family-name:var(--font-space-grotesk)] text-[9px] text-muted">0{index + 1}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-chrome/15 pt-5">
                    <span className="mr-1 inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
                      <ArrowDownUp className="h-3 w-3 text-crimson" aria-hidden="true" />
                      Connects with
                    </span>
                    {connectedLayers.map((id) => {
                      const target = TECHNOLOGY_ECOSYSTEM.find((layer) => layer.id === id);
                      if (!target) return null;
                      return (
                        <button
                          key={target.id}
                          type="button"
                          onClick={() => setActiveId(target.id)}
                          className="rounded-full border border-chrome/15 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.08em] text-silver transition hover:border-crimson/40 hover:text-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson sm:text-[10px]"
                        >
                          {target.category}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
