"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SELECTED_PROJECTS, type ProjectItem } from "@/data/projects";
import { useInquiry } from "@/components/animations/MotionProvider";

export function FeaturedWork({
  projects: sanityProjects,
}: {
  projects: ProjectItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useInquiry();
  const [active, setActive] = useState(0);

  const projects = useMemo(() => {
    const all = sanityProjects.length > 0 ? sanityProjects : SELECTED_PROJECTS;
    return all;
  }, [sanityProjects]);

  const count = projects.length;

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track || prefersReducedMotion || count < 2) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getDistance = () => Math.max(0, track.scrollWidth - pin.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top+=88px",
          end: () => `+=${Math.max(getDistance(), window.innerHeight * 0.8)}`,
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.round(self.progress * (count - 1));
            setActive((prev) => (prev === idx ? prev : idx));
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${0.08 + self.progress * 0.92})`;
            }
          },
        },
      });

      const intro = section.querySelectorAll<HTMLElement>("[data-work-reveal]");
      gsap.fromTo(
        intro,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 78%", once: true },
        }
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      const intro = section.querySelectorAll<HTMLElement>("[data-work-reveal]");
      gsap.fromTo(
        intro,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 82%", once: true },
        }
      );
      const cards = section.querySelectorAll<HTMLElement>("[data-work-mobile-card]");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 84%", once: true },
          }
        );
      });
      return () => {};
    });

    return () => mm.revert();
  }, [count, prefersReducedMotion]);

  const scrollToProject = (index: number) => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;
    const st = ScrollTrigger.getAll().find((t) => t.trigger === pin);
    const clamped = Math.max(0, Math.min(count - 1, index));
    if (!st) {
      const card = track.querySelectorAll<HTMLElement>("[data-work-slide]")[clamped];
      card?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", inline: "start", block: "nearest" });
      setActive(clamped);
      return;
    }
    const progress = count <= 1 ? 0 : clamped / (count - 1);
    const target = st.start + (st.end - st.start) * progress;
    window.scrollTo({ top: target, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      data-brand-section="work"
      aria-labelledby="work-title"
      className="work-showcase relative overflow-x-clip bg-[#090A0C] text-[#F2F0ED]"
    >
      <div className="mx-auto w-full max-w-[1760px] px-5 pt-10 sm:px-8 sm:pt-12 lg:px-10 lg:pt-14 xl:px-12">
        <div className="grid gap-8 border-b border-white/[0.1] pb-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.45fr)] lg:items-end lg:pb-10">
          <div>
            <div data-work-reveal className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92D45]" />
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A7A9AE]">
                Selected Work / 2026
              </p>
            </div>
            <h2
              id="work-title"
              data-work-reveal
              className="mt-7 max-w-[1080px] font-[family-name:var(--font-space-grotesk)] text-[clamp(2.2rem,5.2vw,5rem)] font-medium leading-[0.94] tracking-[-0.055em] text-[#F2F0ED]"
            >
              WE BUILD DIGITAL EXPERIENCES
              <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#C7C9CE]">
                THAT MAKE AN IMPACT.
              </span>
            </h2>
          </div>
          <div data-work-reveal className="lg:justify-self-end">
            <p className="max-w-[380px] text-[14px] leading-7 text-[#A7A9AE] sm:text-[15px]">
              A selection of digital products, websites, and experiences we&apos;ve designed and developed for ambitious businesses.
            </p>
            <p className="mt-6 hidden items-center gap-3 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8E9197] lg:inline-flex">
              <span>Scroll to explore our projects</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D92D45]" aria-hidden="true" />
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 pb-2" data-work-reveal>
          <div className="flex items-center gap-4">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-medium tracking-[0.16em] text-[#A7A9AE]">
              <span className="text-[#F2F0ED]">{String(active + 1).padStart(2, "0")}</span>
              <span className="mx-2 text-[#6F7278]">/</span>
              <span>{String(count).padStart(2, "0")}</span>
            </span>
            <div className="h-px w-24 overflow-hidden bg-white/[0.12] sm:w-36">
              <div ref={progressRef} className="h-full origin-left bg-[#D92D45]" style={{ transform: "scaleX(0.08)" }} />
            </div>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <button type="button" onClick={() => scrollToProject(active - 1)} aria-label="Previous project" className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.18] text-[#F2F0ED] transition-colors hover:border-[#F2F0ED]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45]">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => scrollToProject(active + 1)} aria-label="Next project" className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.18] text-[#F2F0ED] transition-colors hover:border-[#F2F0ED]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45]">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop horizontal pinned track */}
      {prefersReducedMotion ? null : (
      <div ref={pinRef} className="hidden lg:block">
        <div className="mx-auto max-w-[1760px] overflow-hidden px-10 xl:px-12">
          <div ref={trackRef} className="flex gap-8 py-10 will-change-transform">
            {projects.map((project, index) => (
              <ProjectSlide key={project.id} project={project} index={index} />
            ))}
            <div className="flex min-h-[62vh] w-[32vw] min-w-[340px] max-w-[520px] shrink-0 items-end border-l border-white/[0.1] pl-10">
              <div className="pb-8">
                <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8E9197]">More work</p>
                <p className="mt-5 max-w-[280px] font-[family-name:var(--font-playfair)] text-[2rem] leading-[1.1] tracking-[-0.02em] text-[#F2F0ED]">
                  See the full project archive.
                </p>
                <Link href="/projects/" className="group mt-8 inline-flex items-center gap-3 border-b border-[#F2F0ED]/40 pb-2 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED] transition-colors hover:text-[#D92D45] hover:border-[#D92D45]">
                  <span>View All Projects</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Mobile / tablet vertical layout */}
      <div className={prefersReducedMotion ? "mx-auto max-w-[1760px] px-5 pb-10 sm:px-8" : "mx-auto max-w-[1760px] px-5 pb-10 sm:px-8 lg:hidden"}>
        <div className="space-y-12 pt-6">
          {projects.map((project, index) => (
            <MobileProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <div className="mt-12 border-t border-white/[0.1] pt-8">
          <Link href="/projects/" className="group inline-flex items-center gap-3 border-b border-[#F2F0ED]/40 pb-2 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED]">
            <span>View All Projects</span>
            <ArrowUpRight className="h-4 w-4 text-[#D92D45]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function projectHref(project: ProjectItem) {
  return project.liveUrl || `/projects/${project.id}/`;
}
function opensNewTab(project: ProjectItem) {
  return Boolean(project.liveUrl);
}

function ProjectMedia({ project, priority }: { project: ProjectItem; priority?: boolean }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111317]">
      {project.video ? (
        project.video.embed ? (
          <iframe
            src={project.video.src}
            title={`${project.name} project video`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <video
            src={project.video.src}
            poster={project.video.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            aria-label={project.video.alt || `${project.name} project video`}
          />
        )
      ) : project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 58vw"
          priority={priority}
        />
      ) : (
        <div className="absolute inset-0 flex items-end bg-[linear-gradient(135deg,#1a1b1e_0%,#2a2b2f_100%)] p-8">
          <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.2em] text-[#D7D8DA]">{project.name}</span>
        </div>
      )}
    </div>
  );
}

function ProjectSlide({ project, index }: { project: ProjectItem; index: number }) {
  const href = projectHref(project);
  const external = opensNewTab(project);
  const tags = (project.verifiedTechnologies.length ? project.verifiedTechnologies : project.scope).slice(0, 4);

  return (
    <article
      data-work-slide
      className="grid min-h-[68vh] w-[min(86vw,1280px)] shrink-0 grid-cols-12 items-end gap-8 border-t border-white/[0.1] pt-8"
      aria-label={project.name}
    >
      <div className="col-span-7">
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group block" aria-label={`Open ${project.name}`}>
          <div className="overflow-hidden border border-white/[0.1] bg-[#111317]">
            <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
              <ProjectMedia project={project} priority={index === 0} />
            </div>
          </div>
        </a>
      </div>
      <div className="col-span-5">
        <ProjectMeta project={project} href={href} external={external} tags={tags} />
      </div>
    </article>
  );
}

function ProjectMeta({ project, href, external, tags }: { project: ProjectItem; href: string; external: boolean; tags: string[] }) {
  return (
    <div className="flex h-full max-w-[520px] flex-col justify-end pb-2">
      <div className="flex items-center gap-4">
        <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.18em] text-[#D92D45]">
          {project.index || "00"}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-white/[0.2]" />
        <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E9197]">
          {project.industry}
        </span>
      </div>
      <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,3.5vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.05em] text-[#F2F0ED]">
        {project.name}
      </h3>
      <p className="mt-5 max-w-[420px] text-[15px] leading-7 text-[#A7A9AE]">
        {project.description}
      </p>
      <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
        {tags.map((tag) => (
          <span key={tag} className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-[0.14em] text-[#8E9197]">
            {tag}
          </span>
        ))}
      </div>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group mt-8 inline-flex items-center gap-3 self-start border-b border-[#F2F0ED]/40 pb-2 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED] transition-colors duration-300 hover:border-[#D92D45] hover:text-[#D92D45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45]"
      >
        <span>View Project</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    </div>
  );
}

function MobileProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const href = projectHref(project);
  const external = opensNewTab(project);
  const tags = (project.verifiedTechnologies.length ? project.verifiedTechnologies : project.scope).slice(0, 4);

  return (
    <article data-work-mobile-card className="border-t border-white/[0.1] pt-6" aria-label={project.name}>
      <div className="mb-5 flex items-center gap-4">
        <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.18em] text-[#D92D45]">
          {project.index || String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-white/[0.2]" />
        <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E9197]">
          {project.industry}
        </span>
      </div>
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group block" aria-label={`Open ${project.name}`}>
        <div className="overflow-hidden border border-white/[0.1] bg-[#111317]">
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
            <ProjectMedia project={project} priority={index === 0} />
          </div>
        </div>
      </a>
      <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-[2rem] font-medium leading-[0.96] tracking-[-0.04em] text-[#F2F0ED] sm:text-[2.5rem]">
        {project.name}
      </h3>
      <p className="mt-4 max-w-[680px] text-[14px] leading-7 text-[#A7A9AE] sm:text-[15px]">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
        {tags.map((tag) => (
          <span key={tag} className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-[0.14em] text-[#8E9197]">
            {tag}
          </span>
        ))}
      </div>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group mt-7 inline-flex items-center gap-3 border-b border-[#F2F0ED]/40 pb-2 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED]"
      >
        <span>View Project</span>
        <ArrowUpRight className="h-4 w-4 text-[#D92D45]" aria-hidden="true" />
      </a>
    </article>
  );
}
