"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { useInquiry } from "@/components/animations/MotionProvider";

interface InquiryButtonProps {
  children: React.ReactNode;
  topic?: string;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  className?: string;
}

/** Triggers the global structured engineering brief drawer from server-rendered pages. */
export function InquiryButton({
  children,
  topic = "Software Engineering",
  variant = "primary",
  showArrow = true,
  className = "",
}: InquiryButtonProps) {
  const { openInquiry } = useInquiry();

  return (
    <Button
      variant={variant}
      showArrow={showArrow}
      onClick={() => openInquiry(topic)}
      className={className}
    >
      {children}
    </Button>
  );
}

