/**
 * Seeds the existing static projects into the configured Sanity dataset.
 *
 * Usage:
 *   node scripts/seed-projects.mjs
 *
 * Auth: uses SANITY_API_TOKEN when set, otherwise the token from
 * `sanity login` (~/.config/sanity/config.json). Safe to re-run: documents are
 * matched by `legacyId`, so nothing is duplicated.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createClient } from "@sanity/client";

function readEnvLocal() {
  const file = path.join(process.cwd(), ".env.local");
  const env = {};
  if (!fs.existsSync(file)) return env;

  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

function readCliToken() {
  try {
    const configPath = path.join(os.homedir(), ".config", "sanity", "config.json");
    return JSON.parse(fs.readFileSync(configPath, "utf8")).authToken;
  } catch {
    return undefined;
  }
}

const env = readEnvLocal();
const projectId = env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_TOKEN || readCliToken();

if (!projectId || !dataset) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID / DATASET in .env.local");
}
if (!token) {
  throw new Error("No Sanity token found. Run `npx sanity login` or set SANITY_API_TOKEN.");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-11-26",
  token,
  useCdn: false,
});

const PROJECTS = [
  {
    legacyId: "fujifenix",
    name: "FUJIFENIX",
    slug: "fujifenix",
    industry: "Industrial & Manufacturing",
    summary: "Industrial digital presence and business systems.",
    description:
      "Engineered a cohesive digital presence paired with structured business systems designed to present industrial capabilities clearly and support internal operational workflows.",
    scope: [
      "Industrial brand digital flagship",
      "Structured product & capability architecture",
      "Integrated business system workflows",
    ],
    technologies: [
      "Web Platform Engineering",
      "Business Systems Architecture",
      "Responsive Interface Design",
      "Structured Data Modeling",
    ],
    previewVariant: "industrial",
    order: 1,
    featured: true,
  },
  {
    legacyId: "karachi-gum",
    name: "KARACHI GUM",
    slug: "karachi-gum",
    industry: "Commercial Manufacturing & Trade",
    summary: "Business website and CRM solutions.",
    description:
      "Delivered a modern commercial web platform integrated with tailored CRM solutions to streamline customer inquiries, account tracking, and ongoing relationship workflows.",
    scope: [
      "Commercial business website",
      "Custom CRM pipeline & lead workflows",
      "Centralized client record management",
    ],
    technologies: [
      "Business Web Engineering",
      "Custom CRM Solutions",
      "Relational Data Layer",
      "Workflow Automation",
    ],
    previewVariant: "crm",
    order: 2,
    featured: true,
  },
  {
    legacyId: "edgeway-security",
    name: "EDGEWAY SECURITY",
    slug: "edgeway-security",
    industry: "Security Operations & Services",
    summary: "Corporate website and administrative dashboard.",
    description:
      "Architected an authoritative corporate web presence alongside a dedicated administrative dashboard for structured oversight, content management, and operational coordination.",
    scope: [
      "Corporate digital presence",
      "Administrative operations dashboard",
      "Structured access & management controls",
    ],
    technologies: [
      "Corporate Web Platform",
      "Administrative Dashboard",
      "Role-Structured Access",
      "Full-Stack TypeScript",
    ],
    previewVariant: "security",
    order: 3,
    featured: true,
  },
  {
    legacyId: "baghdadi",
    name: "BAGHDADI",
    slug: "baghdadi",
    industry: "Food & Hospitality",
    summary: "Hyderabadi restaurant website with menu, online ordering and reservations.",
    description:
      "Engineered a restaurant web experience for a Hyderabadi kitchen, presenting the menu as a structured catalogue alongside online ordering and table reservation flows. The build keeps the brand's heritage-led identity and daily service information easy to browse on any device.",
    scope: [
      "Restaurant brand website & digital menu",
      "Online ordering flow with cart",
      "Table reservation and visit information",
    ],
    technologies: [
      "Restaurant Web Platform",
      "Online Ordering Flow",
      "Responsive Interface Design",
      "Structured Menu Architecture",
    ],
    previewVariant: "industrial",
    order: 4,
    featured: true,
  },
  {
    legacyId: "perfume",
    name: "AL-MOMIN PERFUMES",
    slug: "al-momin-perfumes",
    industry: "Fragrance & Retail",
    summary: "Fragrance e-commerce store with delivery, order tracking and policy pages.",
    description:
      "Delivered a fragrance storefront for men's and women's perfumes, built around a browsable product catalogue, cart and checkout flow, delivery information and order-tracking support. Content and collections stay editable so new arrivals can be published without a rebuild.",
    scope: [
      "Fragrance product catalogue",
      "Cart, checkout and delivery flow",
      "Order tracking and policy pages",
    ],
    technologies: [
      "E-commerce Storefront",
      "Product Catalogue Architecture",
      "Checkout & Order Workflow",
      "Responsive Interface Design",
    ],
    previewVariant: "crm",
    order: 5,
    featured: true,
  },
  {
    legacyId: "safico",
    name: "SAFI & CO.",
    slug: "safi-co",
    industry: "Printing & Corporate Gifting",
    summary: "Promotional items and printing store with custom gift catalogues.",
    description:
      "Built a catalogue-led website for a Karachi printing and corporate gifting business, covering promotional items, awards and souvenirs, gift sets and custom printing services. Product enquiries route into a direct ordering conversation, keeping bespoke specifications easy to discuss.",
    scope: [
      "Promotional items & printing catalogue",
      "Custom gifting and awards storefront",
      "WhatsApp-led order enquiries",
    ],
    technologies: [
      "Catalogue Web Platform",
      "Custom Product Enquiries",
      "Responsive Interface Design",
      "Structured Content Model",
    ],
    previewVariant: "industrial",
    order: 6,
    featured: true,
  },
  {
    legacyId: "vitamin",
    name: "VITAMINS STORE PK",
    slug: "vitamins-store-pk",
    industry: "Health & Wellness Retail",
    summary: "Online vitamins and supplements store with catalogue, cart and policies.",
    description:
      "Engineered an online store for original vitamins and supplements, organised around clearly structured product categories, cart and checkout, shipping information and customer support pages. The catalogue covers supplements, health and wellness, skin care and hair ranges in one browsable storefront.",
    scope: [
      "Vitamins & supplements catalogue",
      "Cart and checkout flow",
      "Shipping, support and policy pages",
    ],
    technologies: [
      "E-commerce Storefront",
      "Product Category Architecture",
      "Checkout & Order Workflow",
      "Responsive Interface Design",
    ],
    previewVariant: "crm",
    order: 7,
    featured: true,
  },
];

const existing = await client.fetch(
  `*[_type == "project" && defined(legacyId)].legacyId`
);
const existingIds = new Set(existing);

let created = 0;

for (const project of PROJECTS) {
  if (existingIds.has(project.legacyId)) {
    console.log(`Skipping ${project.name} (already in Sanity)`);
    continue;
  }

  const { slug, ...fields } = project;
  const doc = await client.create({
    _type: "project",
    ...fields,
    slug: { _type: "slug", current: slug },
  });
  console.log(`Created ${project.name} -> ${doc._id}`);
  created += 1;
}

console.log(`\nDone. Created ${created} project(s) in ${projectId}/${dataset}.`);
