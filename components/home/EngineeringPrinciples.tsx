import { Braces, Layers3, MousePointer2 } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const ENGINEERING_TOUCHPOINTS = [
  { label: "Architecture", detail: "Every decision shapes the system.", Icon: Layers3 },
  { label: "Interaction", detail: "Every detail shapes the experience.", Icon: MousePointer2 },
  { label: "Code", detail: "Every line contributes to the whole.", Icon: Braces },
];

export function EngineeringPrinciples() {
  return (
    <section
      data-brand-section="principles"
      className="engineering-standard relative overflow-hidden border-t border-chrome/15 bg-obsidian py-12 sm:py-14 lg:py-16"
    >
      <div aria-hidden="true" className="engineering-standard-glow pointer-events-none absolute" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal variant="rise">
          <div className="engineering-standard-panel relative overflow-hidden rounded-2xl border border-chrome/15 bg-[#0d0f12] p-5 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
              <div>
                <div className="mb-4 inline-flex items-center gap-3">
                  <span className="crimson-beacon h-2 w-2 rounded-full" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-silver sm:text-xs">
                    Engineering standard
                  </span>
                </div>
                <h2 className="max-w-[15ch] font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-chrome">
                  Precision isn&apos;t optional. <span className="crimson-gloss-text">It&apos;s the standard.</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-body sm:text-base sm:leading-7">
                  Every architectural decision, every interaction, and every line of code contributes to the experience we create.
                </p>
              </div>

              <div className="grid gap-0 border-t border-chrome/15 sm:grid-cols-3 sm:border-l-0 sm:border-t-0">
                {ENGINEERING_TOUCHPOINTS.map(({ label, detail, Icon }, index) => (
                  <div
                    key={label}
                    className={`engineering-touchpoint flex gap-3 border-b border-chrome/15 py-4 sm:flex-col sm:border-b-0 sm:border-l sm:px-4 sm:py-2 lg:px-5 ${index === 0 ? "sm:border-l-0 sm:pl-0" : ""}`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-crimson/20 bg-crimson/[0.06] text-crimson-bright sm:mb-2">
                      <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm font-semibold text-chrome sm:text-base">
                        {label}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-body sm:text-[13px]">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
