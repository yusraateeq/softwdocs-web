import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Newspaper } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";

export interface BlogPostSummary {
  _id: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  slug: string;
  mainImage?: unknown;
  author?: { name?: string; image?: unknown };
  categories?: { title?: string }[];
}

export function BlogList({ posts }: { posts: BlogPostSummary[] }) {
  return (
    <main id="main-content" className="w-full pb-16">
      <section className="journal-hero relative isolate overflow-hidden border-b border-white/10 px-5 pb-10 pt-24 sm:px-8 sm:pb-14 sm:pt-28 lg:px-10 lg:pb-16">
        <div aria-hidden="true" className="journal-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="journal-glow pointer-events-none absolute" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-silver sm:text-xs">
              <Newspaper className="h-4 w-4 text-crimson-bright" aria-hidden="true" /> SoftwDocs journal
            </p>
            <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.6rem,5.6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-chrome">
              Ideas into <span className="crimson-gloss-text">insight.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-body sm:text-base">
              Engineering notes, architecture decisions, and product thinking from the SoftwDocs team.
            </p>
          </div>
          <div className="journal-count flex items-end gap-4 border-l border-crimson/40 pl-5 lg:mb-1">
            <span className="font-display text-5xl font-semibold leading-none text-chrome">{String(posts.length).padStart(2, "0")}</span>
            <span className="max-w-[8rem] pb-1 text-[9px] font-semibold uppercase leading-5 tracking-[0.15em] text-muted">Published engineering notes</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <section className="py-12" aria-labelledby="posts-heading">
          <h2 id="posts-heading" className="sr-only">
            Blog posts
          </h2>
          {posts.length === 0 ? (
            <p className="text-sm text-[#8A8A8A]">
              No posts published yet. Check back soon.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {posts.map((post, index) => (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug}/`}
                  className={`journal-card group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#FF1724]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724] sm:p-6 ${index === 0 ? "sm:col-span-2 xl:col-span-2" : ""}`}
                >
                  <div>
                    {Boolean(post.mainImage) && (
                      <div className={`relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 ${index === 0 ? "sm:aspect-[2.4/1]" : ""}`}>
                        <Image
                          src={urlFor(post.mainImage as Parameters<typeof urlFor>[0]).width(640).height(360).url()}
                          alt={(post.mainImage as { alt?: string })?.alt ?? post.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF1724]">
                        {post.categories?.[0]?.title ?? "Engineering"}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#FF1724] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>
                    <h3 className={`mt-2.5 font-display font-semibold leading-tight text-chrome ${index === 0 ? "text-xl sm:text-2xl" : "text-base"}`}>
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mt-2.5 line-clamp-3 text-xs leading-6 text-body sm:text-[13px]">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[11px] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString()
                        : "Draft"}
                    </span>
                    <span className="text-[#C5C5C5] transition-colors group-hover:text-white">
                      Read post
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}