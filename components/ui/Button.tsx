"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  showArrow = false,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    "cta-button group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-lg font-[family-name:var(--font-space-grotesk)] font-semibold tracking-[0.01em] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-white";

  const variantStyles = {
    primary: `cta-button--primary rounded-lg border border-crimson px-6 py-3.5 text-sm text-white shadow-sm hover:shadow-md`,
    secondary: `cta-button--secondary rounded-lg border border-chrome/30 bg-deep px-6 py-3.5 text-sm text-chrome hover:border-crimson/50 hover:text-crimson`,
    ghost: "px-1 py-1 text-sm text-silver hover:text-chrome",
  }[variant];

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="cta-button-arrow relative z-10 h-4 w-4"
        />
      )}
    </>
  );

  const classes = `${baseStyles} ${variantStyles} ${className}`;

  if (href) {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} aria-label={ariaLabel} className={classes}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} aria-label={ariaLabel} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {content}
    </button>
  );
}
