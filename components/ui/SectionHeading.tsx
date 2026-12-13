import React from "react";
import { TextReveal, type TextLine } from "@/components/animations/TextReveal";

interface SectionHeadingProps {
  eyebrow: string;
  lines: TextLine[];
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  lines,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      <div className="mb-5 inline-flex items-center gap-3">
        <span
          className="h-2 w-2 bg-crimson shadow-[0_0_12px_rgba(255,23,36,0.75)]"
          aria-hidden="true"
        />
        <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.24em] text-silver">
          {eyebrow}
        </span>
      </div>

      <TextReveal
        as="h2"
        lines={lines}
        className="font-display text-2xl font-bold leading-[1.04] tracking-[-0.015em] sm:text-3xl lg:text-4xl xl:text-[3rem]"
      />

      {description && (
        <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
