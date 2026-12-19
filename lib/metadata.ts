import type { Metadata } from "next";
import { TEAM_MEMBERS } from "@/data/site/team";
import {
  BRAND,
  DEFAULT_SOCIAL_IMAGE,
  OFFICE,
  getVerifiedContactEmail,
  getVerifiedSocialLinks,
  SITE_URL,
} from "./constants";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "SoftwDocs | Global Software Engineering, Agentic AI & Automation Company",
    template: "%s | SoftwDocs",
  },
  description:
    "SoftwDocs is a global technology engineering company delivering custom software development, Agentic AI systems, intelligent automation, cloud engineering, DevOps, and digital platforms for businesses worldwide.",
  applicationName: BRAND.name,
  keywords: [
    "Global software development company",
    "Worldwide software engineering services",
    "Custom software development company",
    "Agentic AI development company",
    "AI automation services",
    "Cloud engineering services",
    "DevOps services",
    "Web application development",
    "Full stack development company",
    "Remote software engineering team",
    "Enterprise software solutions",
    "Technology engineering company",
  ],
  category: "technology",
  // Canonical is set per-page to avoid accidental canonicalization to home.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BRAND.name,
    title: "SoftwDocs | Global Software Engineering & Agentic AI Company",
    description:
      "Custom software, Agentic AI, automation, cloud engineering, and digital platforms delivered remotely for businesses worldwide.",
    images: [
      {
        url: DEFAULT_SOCIAL_IMAGE,
        width: 1365,
        height: 768,
        alt: "SoftwDocs — global technology engineering company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SoftwDocs | Global Software Engineering & Agentic AI",
    description:
      "Custom software, Agentic AI systems, automation, cloud engineering, and digital platforms for businesses worldwide.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "267x267" }],
    shortcut: "/icon.png",
    apple: [{ url: "/icon.png", type: "image/png", sizes: "267x267" }],
  },
};

export function getStructuredData() {
  const sameAs = getVerifiedSocialLinks().map((item) => item.href);
  const contactEmail = getVerifiedContactEmail();

  const founders = TEAM_MEMBERS.filter((member) =>
    /founder/i.test(member.role)
  ).map((member) => ({
    "@type": "Person",
    "@id": `${SITE_URL}/about/our-team/${member.id}/#person`,
    name: member.name,
    jobTitle: member.role.split("|")[0].trim(),
    url: `${SITE_URL}/about/our-team/${member.id}/`,
    image: member.image,
    sameAs: [
      member.portfolioUrl,
      ...member.links.map((link) => link.href),
    ].filter(Boolean),
  }));

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    alternateName: BRAND.alternateNames,
    url: SITE_URL,
    logo: `${SITE_URL}${BRAND.logoPath}`,
    image: `${SITE_URL}${DEFAULT_SOCIAL_IMAGE}`,
    description: BRAND.footerDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: "H# A900, Mohammadi Dera, 15 Malir 15 Flyover, Darakhshan Society",
      addressLocality: "Karachi",
      postalCode: "74000",
      addressCountry: "PK",
    },
    telephone: OFFICE.phones.map((p) => p.label).join(", "),
    areaServed: "Worldwide",
    availableLanguage: ["en"],
    ...(founders.length > 0 ? { founder: founders } : {}),
    knowsAbout: [
      "Software Engineering",
      "Custom Software Development",
      "Agentic AI Systems",
      "Intelligent Automation",
      "Cloud Infrastructure",
      "DevOps Engineering",
      "Web Application Development",
      "API Development",
      "Robotics and Hardware Integration",
      "Digital Experience Engineering",
    ],
    ...(contactEmail
      ? {
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "sales",
              email: contactEmail,
              availableLanguage: ["en"],
            },
          ],
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND.name,
    alternateName: BRAND.alternateNames,
    url: SITE_URL,
    description: BRAND.tagline,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.name,
    },
  };

  return { organization, website };
}
