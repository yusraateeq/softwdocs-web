export interface ProjectAssetSlot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectVideoSlot {
  src: string;
  poster?: string;
  alt?: string;
  embed?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  industry: string;
  summary: string;
  description: string;
  scope: string[];
  verifiedTechnologies: string[];
  previewVariant: "industrial" | "crm" | "security";
  image?: ProjectAssetSlot;
  video?: ProjectVideoSlot;
  /** Live project website. When absent, links fall back to the case study page. */
  liveUrl?: string;
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: "fujifenix",
    index: "01",
    name: "FUJIFENIX",
    industry: "Industrial & Manufacturing",
    summary: "Industrial digital presence and business systems.",
    description:
      "Engineered a cohesive digital presence paired with structured business systems designed to present industrial capabilities clearly and support internal operational workflows.",
    scope: [
      "Industrial brand digital flagship",
      "Structured product & capability architecture",
      "Integrated business system workflows",
    ],
    verifiedTechnologies: [
      "Web Platform Engineering",
      "Business Systems Architecture",
      "Responsive Interface Design",
      "Structured Data Modeling",
    ],
    previewVariant: "industrial",
    video: { src: "/fujifenix.mp4", alt: "FUJIFENIX project video" },
  },
  {
    id: "karachi-gum",
    index: "02",
    name: "KARACHI GUM",
    industry: "Commercial Manufacturing & Trade",
    summary: "Business website and CRM solutions.",
    description:
      "Delivered a modern commercial web platform integrated with tailored CRM solutions to streamline customer inquiries, account tracking, and ongoing relationship workflows.",
    scope: [
      "Commercial business website",
      "Custom CRM pipeline & lead workflows",
      "Centralized client record management",
    ],
    verifiedTechnologies: [
      "Business Web Engineering",
      "Custom CRM Solutions",
      "Relational Data Layer",
      "Workflow Automation",
    ],
    previewVariant: "crm",
    video: { src: "/karachigum.mp4", alt: "KARACHI GUM project video" },
  },
  {
    id: "edgeway-security",
    index: "03",
    name: "EDGEWAY SECURITY",
    industry: "Security Operations & Services",
    summary: "Corporate website and administrative dashboard.",
    description:
      "Architected an authoritative corporate web presence alongside a dedicated administrative dashboard for structured oversight, content management, and operational coordination.",
    scope: [
      "Corporate digital presence",
      "Administrative operations dashboard",
      "Structured access & management controls",
    ],
    verifiedTechnologies: [
      "Corporate Web Platform",
      "Administrative Dashboard",
      "Role-Structured Access",
      "Full-Stack TypeScript",
    ],
    previewVariant: "security",
    video: { src: "/edgeway.mp4", alt: "EDGEWAY SECURITY project video" },
  },
  {
    id: "baghdadi",
    index: "04",
    name: "BAGHDADI",
    industry: "Food & Hospitality",
    summary:
      "Hyderabadi restaurant website with menu, online ordering and reservations.",
    description:
      "Engineered a restaurant web experience for a Hyderabadi kitchen, presenting the menu as a structured catalogue alongside online ordering and table reservation flows. The build keeps the brand's heritage-led identity and daily service information easy to browse on any device.",
    scope: [
      "Restaurant brand website & digital menu",
      "Online ordering flow with cart",
      "Table reservation and visit information",
    ],
    verifiedTechnologies: [
      "Restaurant Web Platform",
      "Online Ordering Flow",
      "Responsive Interface Design",
      "Structured Menu Architecture",
    ],
    previewVariant: "industrial",
    video: { src: "/baghdadi.mp4", alt: "BAGHDADI project video" },
  },
  {
    id: "al-momin-perfumes",
    index: "05",
    name: "AL-MOMIN PERFUMES",
    industry: "Fragrance & Retail",
    summary:
      "Fragrance e-commerce store with delivery, order tracking and policy pages.",
    description:
      "Delivered a fragrance storefront for men's and women's perfumes, built around a browsable product catalogue, cart and checkout flow, delivery information and order-tracking support. Content and collections stay editable so new arrivals can be published without a rebuild.",
    scope: [
      "Fragrance product catalogue",
      "Cart, checkout and delivery flow",
      "Order tracking and policy pages",
    ],
    verifiedTechnologies: [
      "E-commerce Storefront",
      "Product Catalogue Architecture",
      "Checkout & Order Workflow",
      "Responsive Interface Design",
    ],
    previewVariant: "crm",
    video: { src: "/perfume.mp4", alt: "AL-MOMIN PERFUMES project video" },
  },
  {
    id: "safi-co",
    index: "06",
    name: "SAFI & CO.",
    industry: "Printing & Corporate Gifting",
    summary:
      "Promotional items and printing store with custom gift catalogues.",
    description:
      "Built a catalogue-led website for a Karachi printing and corporate gifting business, covering promotional items, awards and souvenirs, gift sets and custom printing services. Product enquiries route into a direct ordering conversation, keeping bespoke specifications easy to discuss.",
    scope: [
      "Promotional items & printing catalogue",
      "Custom gifting and awards storefront",
      "WhatsApp-led order enquiries",
    ],
    verifiedTechnologies: [
      "Catalogue Web Platform",
      "Custom Product Enquiries",
      "Responsive Interface Design",
      "Structured Content Model",
    ],
    previewVariant: "industrial",
    video: { src: "/safico.mp4", alt: "SAFI & CO. project video" },
  },
  {
    id: "vitamins-store-pk",
    index: "07",
    name: "VITAMINS STORE PK",
    industry: "Health & Wellness Retail",
    summary:
      "Online vitamins and supplements store with catalogue, cart and policies.",
    description:
      "Engineered an online store for original vitamins and supplements, organised around clearly structured product categories, cart and checkout, shipping information and customer support pages. The catalogue covers supplements, health and wellness, skin care and hair ranges in one browsable storefront.",
    scope: [
      "Vitamins & supplements catalogue",
      "Cart and checkout flow",
      "Shipping, support and policy pages",
    ],
    verifiedTechnologies: [
      "E-commerce Storefront",
      "Product Category Architecture",
      "Checkout & Order Workflow",
      "Responsive Interface Design",
    ],
    previewVariant: "crm",
    video: { src: "/vitamin.mp4", alt: "VITAMINS STORE PK project video" },
  },
];
