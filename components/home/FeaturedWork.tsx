"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
} from "lucide-react";
import { SELECTED_PROJECTS, type ProjectItem } from "@/data/projects";

const SLIDE_INTERVAL = 7000;

/** Show every published project on the homepage carousel. */
const HOME_PROJECT_LIMIT = undefined as number | undefined;

export function FeaturedWork({
  projects: sanityProjects,
}: {
  projects: ProjectItem[];
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const allProjects =
    sanityProjects.length > 0 ? sanityProjects : SELECTED_PROJECTS;
  const projects =
    typeof HOME_PROJECT_LIMIT === "number"
      ? allProjects.slice(0, HOME_PROJECT_LIMIT)
      : allProjects;
  const count = projects.length;

  const goTo = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count]
  );

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const t = window.setInterval(next, SLIDE_INTERVAL);
    return () => window.clearInterval(t);
  }, [paused, next, count]);

  // Keep the slide in range if a live Sanity update shrinks the list.
  useEffect(() => {
    if (count === 0) return;
    setIndex((current) => (current >= count ? 0 : current));
  }, [count]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const activeIndex = count > 0 ? index % count : 0;
  const project = projects[activeIndex];
  // Prefer the live site from Sanity; fall back to the case study page.
  const liveHref = project.liveUrl || `/projects/${project.id}/`;
  const opensNewTab = Boolean(project.liveUrl);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "6%" : "-6%",
      opacity: 0,
    }),
    center: { x: "0%", opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? "-6%" : "6%",
      opacity: 0,
    }),
  };

  return (
    <section
      id="work"
      data-brand-section="work"
      className="relative border-t border-[rgba(192,192,192,0.16)] bg-[#060606] py-4 sm:py-5 lg:py-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="w-full px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-5 border-b border-[rgba(192,192,192,0.16)] pb-4 sm:mb-6 sm:pb-5">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="crimson-beacon h-2.5 w-2.5 rounded-full" aria-hidden="true" />
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.26em] text-[#C5C5C5]">
              OUR PROJECTS
            </span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold leading-[0.94] tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl lg:text-5xl">
              Our Projects
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/projects/"
                className="specular-sweep inline-flex items-center gap-2 border border-[rgba(245,245,245,0.28)] bg-[#101010] px-5 py-3 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-colors hover:border-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                Explore more projects
                <ArrowUpRight className="h-4 w-4 text-[#FF1724]" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous project"
                className="specular-sweep inline-flex h-11 w-11 items-center justify-center border border-[rgba(245,245,245,0.22)] bg-[#101010] text-[#F5F5F5] transition-colors hover:border-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next project"
                className="specular-sweep inline-flex h-11 w-11 items-center justify-center border border-[rgba(245,245,245,0.22)] bg-[#101010] text-[#F5F5F5] transition-colors hover:border-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Slider Stage */}
        <div className="relative overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.article
              key={project.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Media Panel */}
              <div className="lg:col-span-7">
                <div className="ambient-chrome-sweep relative overflow-hidden border border-[rgba(245,245,245,0.22)] bg-[#0B0B0B]">
                  <div className="relative aspect-[16/9] w-full">
                    {project.video ? (
                      project.video.embed ? (
                        <iframe
                          src={project.video.src}
                          title={`${project.name} project video`}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          ref={videoRef}
                          src={project.video.src}
                          poster={project.video.poster}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      )
                    ) : project.image ? (
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1A0A0B] via-[#0B0B0B] to-[#050505]">
                        <div className="engineering-grid absolute inset-0 opacity-30" />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-40"
                          style={{
                            background:
                              "radial-gradient(circle at 50% 40%, rgba(255,23,36,0.22) 0%, transparent 60%)",
                          }}
                        />
                        <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                          <Layers className="h-12 w-12 text-[#FF1724]" />
                          <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">
                            {project.name}
                          </span>
                          <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-[0.24em] text-[#7A7A7A]">
                            {project.industry}
                          </span>
                        </div>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060606]/80 to-transparent" />
                  </div>

                  {/* Media caption bar */}
                  <div className="flex items-center justify-between gap-4 border-t border-[rgba(192,192,192,0.16)] bg-[#080808] px-5 py-3">
                    <span className="crimson-gloss-text font-[family-name:var(--font-space-grotesk)] text-xs font-bold uppercase tracking-[0.22em]">
                      {String(activeIndex + 1).padStart(2, "0")} {"//"} {project.industry}
                    </span>
                    <span className="text-xs text-[#7A7A7A]">
                      {project.video ? "Live project video" : "Project showcase"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Panel */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h3 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[0.95] tracking-[-0.03em] text-chrome">
                    {project.name}
                  </h3>
                  <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-[#C5C5C5]">
                    {project.summary}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.verifiedTechnologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[rgba(192,192,192,0.2)] bg-[#101010] px-3 py-1.5 text-xs text-[#C5C5C5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-6 space-y-2">
                    {project.scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#F5F5F5]"
                      >
                        <span className="crimson-beacon h-1.5 w-1.5 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={liveHref}
                    {...(opensNewTab
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={
                      opensNewTab
                        ? `Explore ${project.name} live in a new tab`
                        : `Open the ${project.name} case study`
                    }
                    className="specular-sweep inline-flex items-center gap-2 border border-[rgba(245,245,245,0.28)] bg-[#101010] px-5 py-3 font-[family-name:var(--font-space-grotesk)] text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-colors hover:border-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1724]"
                  >
                    Explore Project
                    <ArrowUpRight className="h-4 w-4 text-[#FF1724]" aria-hidden="true" />
                  </a>
                  <span className="text-xs text-[#7A7A7A]">
                    {activeIndex + 1} / {count}
                  </span>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${p.name}`}
              aria-current={i === activeIndex}
              className={`h-1.5 transition-all duration-300 ${
                i === activeIndex
                  ? "w-10 bg-[#FF1724]"
                  : "w-4 bg-[rgba(192,192,192,0.35)] hover:bg-[#C5C5C5]"
              }`}
            />
          ))}
        </div>
      </div>

    </section>
  );
}
