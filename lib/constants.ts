export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://softwdocs.site";

export const BRAND = {
  name: "SoftwDocs",
  // Genuine spelling/spacing variants of the same brand only. Never add a
  // different company's name here just because it ranks for a similar query.
  alternateNames: ["Softw Docs", "Softwdocs"],
  category: "Technology Engineering & Intelligent Systems",
  tagline:
    "Intelligent systems. Sophisticated software. Engineering without unnecessary limits.",
  footerDescription:
    "SoftwDocs engineers software, intelligent systems, automation, and modern digital infrastructure for ambitious ideas and real-world challenges.",
  logoPath: "/logo.png",
  // Tight, square version of the same mark (the raw logo has a lot of
  // transparent padding). Used where the mark must stay legible when small.
  markPath: "/logo-mark.png",
  logoWidth: 267,
  logoHeight: 267,
} as const;

export const DEFAULT_SOCIAL_IMAGE = "/images/architectural-obsidian-horizon.jpg";

export const OFFICE = {
  label: "SoftwDocs",
  address: "H# A900, Mohammadi Dera, 15 Malir 15 Flyover, Darakhshan Society, Malir, Karachi, 74000, Pakistan",
  phones: [
    { label: "+92 371 2073654", href: "tel:+923712073654" },
    { label: "+92 316 2166336", href: "tel:+923162166336" },
  ],
  mapUrl: "https://www.google.com/maps/place/SoftwDocs",
  mapEmbedUrl:
    "https://www.google.com/maps?q=SoftwDocs+Karachi&z=15&output=embed",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Our Team", href: "/about/our-team/" },
  { label: "Services", href: "/services/" },
  { label: "Work", href: "/work/" },
  { label: "Projects", href: "/projects/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
] as const;

export type VerifiedSocialLink = {
  label: string;
  href: string;
};

/**
 * Official SoftwDocs social channels. Env vars can override these defaults.
 */
export function getVerifiedSocialLinks(): VerifiedSocialLink[] {
  const candidates: Array<{ label: string; href: string | undefined }> = [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/softwdocs" },
    { label: "X", href: process.env.NEXT_PUBLIC_X_URL || "https://x.com/softwdocs" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/softwdocs" },
    { label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/softwdocs/" },
    { label: "Google Business", href: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL || "https://www.google.com/maps/place/SoftwDocs" },
    { label: "GitHub", href: process.env.NEXT_PUBLIC_GITHUB_URL },
  ];

  return candidates.filter(
    (item): item is VerifiedSocialLink =>
      typeof item.href === "string" && item.href.trim().length > 0
  );
}

export function getVerifiedContactEmail(): string | null {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  return email && email.length > 0 ? email : null;
}
