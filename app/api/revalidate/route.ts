import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { PROJECTS_CACHE_TAG } from "@/sanity/lib/projects";

/**
 * Sanity → Next.js revalidation webhook.
 *
 * Configure in Sanity Manage → API → Webhooks:
 *   URL:    https://<your-domain>/api/revalidate
 *   Method: POST
 *   Header: x-webhook-secret: $SANITY_REVALIDATE_SECRET
 *
 * The route expires the content tags used by `sanityFetch`, `getProjects` and
 * the blog data layer. `<SanityLive />` still handles in-browser live events;
 * this webhook keeps server caches fresh when no visitor is connected.
 */
const CONTENT_TAGS = [PROJECTS_CACHE_TAG, "posts"] as const;
const CONTENT_PATHS = ["/", "/projects", "/work", "/blog", "/sitemap.xml"] as const;

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function readProvidedSecret(request: NextRequest): string | null {
  const header =
    request.headers.get("x-webhook-secret") ??
    request.headers.get("x-sanity-webhook-secret") ??
    request.nextUrl.searchParams.get("secret");

  if (header) return header;

  const authorization = request.headers.get("authorization");
  if (authorization?.toLowerCase().startsWith("bearer ")) {
    return authorization.slice(7).trim();
  }

  return null;
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;

  if (!secret) {
    return Response.json(
      {
        revalidated: false,
        message:
          "SANITY_REVALIDATE_SECRET is not configured on this deployment.",
      },
      { status: 500 }
    );
  }

  const provided = readProvidedSecret(request);

  if (!provided || !safeEqual(provided, secret)) {
    return Response.json(
      { revalidated: false, message: "Invalid webhook secret." },
      { status: 401 }
    );
  }

  // The payload is optional; tags are intentionally broad so any Sanity
  // document change refreshes the affected surfaces.
  let documentTypes: string[] = [];
  try {
    const payload = (await request.json()) as {
      _type?: string;
      ids?: { created?: unknown[]; updated?: unknown[]; deleted?: unknown[] };
      mutations?: Array<Record<string, { _type?: string }>>;
    };
    const types = new Set<string>();
    if (typeof payload._type === "string") types.add(payload._type);
    for (const mutation of payload.mutations ?? []) {
      for (const value of Object.values(mutation)) {
        if (value && typeof value === "object" && typeof value._type === "string") {
          types.add(value._type);
        }
      }
    }
    documentTypes = [...types];
  } catch {
    // Sanity may send an empty body when the webhook is used as a ping.
  }

  for (const tag of CONTENT_TAGS) {
    revalidateTag(tag, { expire: 0 });
  }

  for (const path of CONTENT_PATHS) {
    revalidatePath(path);
  }

  return Response.json({
    revalidated: true,
    tags: [...CONTENT_TAGS],
    paths: [...CONTENT_PATHS],
    documentTypes,
    now: Date.now(),
  });
}

export async function GET() {
  return Response.json({
    revalidated: false,
    message: "Send a POST request from a Sanity webhook.",
    secretConfigured: Boolean(process.env.SANITY_REVALIDATE_SECRET),
  });
}
