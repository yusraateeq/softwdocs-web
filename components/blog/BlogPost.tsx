import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { ArrowLeft, Calendar } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";

export interface BlogPostDetail {
  _id: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  slug: string;
  mainImage?: unknown;
  body?: unknown;
  author?: { name?: string; image?: unknown; bio?: string };
  categories?: { title?: string }[];
}

const portableComponents = {
  types: {
    image: ({ value }: { value: { alt?: string } & Record<string, unknown> }) => (
      <div className="my-6 overflow-hidden border border-white/10">
        <Image
          src={urlFor(value as Parameters<typeof urlFor>[0]).width(1200).url()}
          alt={value?.alt ?? ""}
          width={1200}
          height={675}
          className="h-auto w-full object-cover"
        />
      </div>
    ),
  },
  block: {
    h1: ({ children }: { children: React.ReactNode }) => (
      <h2 className="mt-8 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]">
        {children}
      </h2>
    ),
    h2: ({ children }: { children: React.ReactNode }) => (
      <h2 className="mt-8 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#F5F5F5]">
        {children}
      </h2>
    ),
    h3: ({ children }: { children: React.ReactNode }) => (
      <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#F5F5F5]">
        {children}
      </h3>
    ),
    normal: ({ children }: { children: React.ReactNode }) => (
      <p className="mt-4 text-sm leading-[1.85] text-[#A1A1A1] sm:text-[15px]">
        {children}
      </p>
    ),
    blockquote: ({ children }: { children: React.ReactNode }) => (
      <blockquote className="mt-4 border-l-2 border-[#FF1724]/70 bg-white/[0.02] px-4 py-3 text-sm leading-relaxed text-[#C5C5C5]">
        {children}
      </blockquote>
    ),
  },
};

export function BlogPost({ post }: { post: BlogPostDetail }) {
  return (
    <main id="main-content" className="w-full pb-16">
      <article className="journal-article w-full px-5 pb-16 pt-24 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-xs text-[#8A8A8A] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to blog
          </Link>

          <header className="journal-article-header relative mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11] px-5 py-7 sm:px-8 sm:py-9">
            <div aria-hidden="true" className="journal-article-glow pointer-events-none absolute inset-0" />
            <div className="relative z-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-crimson-bright">
              {post.categories?.[0]?.title ?? "Engineering"}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-chrome">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-4 text-base leading-7 text-body sm:text-lg">
                {post.excerpt}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs text-muted">
              {post.author?.name && (
                <span className="text-[#C5C5C5]">By {post.author.name}</span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                {post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString()
                  : "Draft"}
              </span>
            </div>
            </div>
          </header>

          {Boolean(post.mainImage) && (
            <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={urlFor(post.mainImage as Parameters<typeof urlFor>[0]).width(1200).height(675).url()}
                alt={(post.mainImage as { alt?: string })?.alt ?? post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}

          <div className="journal-prose mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.015] px-5 py-6 sm:px-8 sm:py-8">
            {post.body ? (
              <PortableText
                value={post.body as never}
                components={portableComponents as never}
              />
            ) : (
              <p className="text-sm text-[#8A8A8A]">No content yet.</p>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}