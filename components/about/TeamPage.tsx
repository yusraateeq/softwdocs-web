"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TeamProfile } from "@/lib/content/types";
import { useInquiry } from "@/components/animations/MotionProvider";

const CAPABILITIES = [
  "Full Stack Development",
  "Agentic AI Engineering",
  "Cloud & DevOps",
  "Automation",
  "Robotics & IoT",
  "UI/UX & Digital Experiences",
  "SEO & Web Engineering",
];

function linkedInFor(member: TeamProfile) {
  return member.links.find((l) => l.label.toLowerCase() === "linkedin")?.href;
}

function TeamMember({
  member,
  index,
  total,
}: {
  member: TeamProfile;
  index: number;
  total: number;
}) {
  const reversed = index % 2 === 1;
  const linkedIn = linkedInFor(member);
  const number = String(index + 1).padStart(2, "0");
  const skills = member.skillGroups
    .flatMap((g) => g.skills)
    .filter((s, i, arr) => arr.indexOf(s) === i)
    .slice(0, 6);

  return (
    <article
      className="team-member grid items-start gap-8 border-t border-white/10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14"
      data-reveal="member"
    >
      <div
        className={`relative lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="team-portrait group relative aspect-[4/5] overflow-hidden bg-[#111317] sm:aspect-[5/6]">
          <Image
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top grayscale-[18%] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
            priority={index === 0}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/10 to-transparent opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#08090b]/40 via-transparent to-transparent"
          />
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 sm:p-7">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.24em] text-white/70">
              {number} / {String(total).padStart(2, "0")}
            </span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.2em] text-white/55">
              {member.location}
            </span>
          </div>
        </div>
        <div
          aria-hidden="true"
          className={`absolute -bottom-3 h-px w-24 bg-[#E21B35] ${reversed ? "right-0" : "left-0"}`}
        />
      </div>

      <div
        className={`flex flex-col justify-center lg:col-span-6 ${reversed ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"}`}
      >
        <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E21B35]">
          {member.focusDiscipline}
        </p>
        <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,4rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[#F1F3F5]">
          {member.name.split(" ").slice(0, -1).join(" ")}{" "}
          <span className="block text-[#C7C9CE]">
            {member.name.split(" ").slice(-1).join(" ")}
          </span>
        </h2>
        <p className="mt-5 font-[family-name:var(--font-space-grotesk)] text-base font-medium tracking-wide text-[#C7C9CE] sm:text-lg">
          {member.role}
        </p>

        <p className="mt-7 max-w-xl text-[15px] leading-8 text-[#A8ADB5] sm:text-base">
          {member.summary}
        </p>

        <div className="mt-8">
          <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7E848D]">
            Core expertise
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="text-sm text-[#D7DADF] transition-colors duration-300 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
          <Link
            href={`/about/our-team/${member.id}/`}
            className="group inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-sm font-medium text-[#F1F3F5] transition-colors hover:text-white"
          >
            <span className="border-b border-[#E21B35]/60 pb-0.5 transition-colors group-hover:border-[#E21B35]">
              View full profile
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 text-[#E21B35] transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          {linkedIn && (
            <a
              href={linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-[#8E949D] transition-colors hover:text-[#F1F3F5]"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={member.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-[#8E949D] transition-colors hover:text-[#F1F3F5]"
          >
            Portfolio
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function TeamPage({ members }: { members: TeamProfile[] }) {
  const root = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useInquiry();

  useEffect(() => {
    if (prefersReducedMotion || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const heroLines = gsap.utils.toArray<HTMLElement>("[data-reveal='hero']");
      gsap.fromTo(
        heroLines,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.1,
        }
      );

      gsap.fromTo(
        ".team-hero-rule",
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 1.1, ease: "power2.out", delay: 0.45 }
      );

      gsap.utils.toArray<HTMLElement>("[data-reveal='member']").forEach((el) => {
        const portrait = el.querySelector(".team-portrait");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
        tl.fromTo(
          el,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );
        if (portrait) {
          tl.fromTo(
            portrait,
            { clipPath: "inset(6% 0 6% 0)" },
            { clipPath: "inset(0% 0 0% 0)", duration: 1.1, ease: "power3.out" },
            0
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal='section']").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 84%", once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".capability-item").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".capability-grid",
              start: "top 82%",
              once: true,
            },
            delay: i * 0.04,
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <main ref={root} id="main-content" className="bg-[#08090B] text-[#F1F3F5]">
      {/* ============================================================
          HERO
         ============================================================ */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-10 lg:pb-24 lg:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_70%_30%,rgba(226,27,53,0.12),transparent_65%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b0d10_0%,#08090B_100%)]" />
          <div className="absolute right-[6%] top-[14%] hidden select-none font-display text-[clamp(10rem,22vw,24rem)] font-semibold leading-none tracking-[-0.06em] text-white/[0.025] lg:block">
            SD
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1600px] gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <p
              data-reveal="hero"
              className="inline-flex items-center gap-3 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C7C9CE]"
            >
              <span className="h-px w-8 bg-[#E21B35]" aria-hidden="true" />
              Meet the People
            </p>

            <h1
              data-reveal="hero"
              aria-label="Engineering is Human."
              className="mt-7 max-w-[980px] font-display text-[clamp(3.2rem,8.4vw,7.6rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-[#F1F3F5]"
            >
              Engineering{" "}
              <span className="block">
                is{" "}
                <span className="relative inline-block text-[#F1F3F5]">
                  Human
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[0.06em] left-0 h-[0.08em] w-full bg-[#E21B35]"
                  />
                </span>
                <span className="text-[#E21B35]">.</span>
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-3">
            <p
              data-reveal="hero"
              className="max-w-md text-base leading-8 text-[#AEB4BD] sm:text-lg"
            >
              Behind every intelligent system, digital product, and engineering
              solution is a team of people who make it happen.
            </p>
            <div data-reveal="hero" className="mt-8 flex items-center gap-4">
              <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.22em] text-[#7E848D]">
                SoftwDocs / Engineering Team
              </span>
            </div>
          </div>
        </div>

        <div className="team-hero-rule mx-auto mt-12 h-px w-full max-w-[1600px] bg-gradient-to-r from-[#E21B35]/70 via-white/15 to-transparent sm:mt-16" />
      </section>

      {/* ============================================================
          TEAM MEMBERS
         ============================================================ */}
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto w-full max-w-[1600px]">
          <div
            data-reveal="section"
            className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E21B35]">
                The Team
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F1F3F5] sm:text-4xl lg:text-5xl">
                The people behind the work.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#8E949D]">
              A small, focused engineering team building software, AI systems,
              and digital products with care.
            </p>
          </div>

          <div>
            {members.map((member, index) => (
              <TeamMember
                key={member.id}
                member={member}
                index={index}
                total={members.length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          COLLECTIVE EXPERTISE
         ============================================================ */}
      <section className="border-y border-white/10 bg-[#0B0D10] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1600px] gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4" data-reveal="section">
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E21B35]">
              Collective Expertise
            </p>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-[#F1F3F5] sm:text-4xl">
              A focused range,{" "}
              <span className="block text-[#C7C9CE]">built to ship.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[#9AA0A8]">
              The disciplines we bring together to design, engineer, and deliver
              meaningful digital systems.
            </p>
          </div>

          <div className="capability-grid lg:col-span-8">
            <div className="grid sm:grid-cols-2">
              {CAPABILITIES.map((capability, index) => (
                <div
                  key={capability}
                  className="capability-item group flex items-baseline gap-5 border-t border-white/10 py-5 pr-6 transition-colors duration-300 hover:border-[#E21B35]/50"
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-medium tracking-[0.16em] text-[#E21B35]/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-[15px] font-medium tracking-[-0.01em] text-[#D8DCE1] transition-colors duration-300 group-hover:text-white sm:text-base">
                    {capability}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CULTURE
         ============================================================ */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid w-full max-w-[1600px] gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5" data-reveal="section">
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E21B35]">
              How We Work
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4.25rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[#F1F3F5]">
              Built Together.{" "}
              <span className="block text-[#C7C9CE]">Engineered to Last.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal="section">
            <div className="space-y-6 border-l border-[#E21B35]/35 pl-6 sm:pl-8">
              <p className="text-base leading-8 text-[#B7BCC3] sm:text-lg">
                We work as a close engineering team — thinking through problems
                together, challenging assumptions, and taking ownership from
                first concept to final delivery.
              </p>
              <p className="text-base leading-8 text-[#8E949D] sm:text-lg">
                Every system we build is shaped by practical judgment, clean
                craft, and a commitment to solutions that hold up in the real
                world.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                { label: "Approach", value: "Collaborative" },
                { label: "Standard", value: "Considered" },
                { label: "Focus", value: "Real-world" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6F757E]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold tracking-tight text-[#E8EAED] sm:text-2xl">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CTA
         ============================================================ */}
      <section className="border-t border-white/10 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div
          data-reveal="section"
          className="mx-auto flex w-full max-w-[1600px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E21B35]">
              Work With Us
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5.2vw,4.8rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#F1F3F5]">
              Have a challenge{" "}
              <span className="block text-[#C7C9CE]">worth solving?</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#A8ADB5] sm:text-lg">
              Let&apos;s bring the right engineering minds together to build
              something meaningful.
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link
              href="/contact/"
              className="group inline-flex items-center gap-4 border border-white/20 bg-white/[0.02] px-7 py-4 font-[family-name:var(--font-space-grotesk)] text-sm font-medium tracking-wide text-[#F1F3F5] transition-all duration-300 hover:border-[#E21B35] hover:bg-[#E21B35]/[0.08]"
            >
              Start a Conversation
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 text-[#E21B35] transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
