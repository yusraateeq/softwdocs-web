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

const PRINCIPLES = [
  { label: "Collaborative", text: "We think through problems together and share ownership." },
  { label: "Considered", text: "We challenge assumptions and choose the right solution, not the easy one." },
  { label: "Real-World", text: "We build systems designed to hold up in practice, not just in demos." },
];

function linkedInFor(member: TeamProfile) {
  return member.links.find((l) => l.label.toLowerCase() === "linkedin")?.href;
}

function splitRole(role: string) {
  if (!role.includes("|")) return { position: role, detail: "" };
  const [position, ...rest] = role.split("|");
  return { position: position.trim(), detail: rest.join("|").trim() };
}

function pickTechnologies(member: TeamProfile) {
  const preferred = ["Next.js", "React", "TypeScript", "Node.js", "Python", "OpenAI", "LangGraph", "Docker", "AWS", "Sanity", "WordPress", "FastAPI"];
  const all = member.skillGroups.flatMap((g) => g.skills);
  const picked = preferred.filter((p) => all.some((s) => s.toLowerCase() === p.toLowerCase()));
  const rest = all.filter((s) => !picked.some((p) => p.toLowerCase() === s.toLowerCase()));
  return [...picked, ...rest].filter((s, i, arr) => arr.indexOf(s) === i).slice(0, 8);
}

function MemberSection({ member, index }: { member: TeamProfile; index: number }) {
  const reversed = index % 2 === 1;
  const linkedIn = linkedInFor(member);
  const { position, detail } = splitRole(member.role);
  const technologies = pickTechnologies(member);
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="team-member border-t border-[#25272D] py-14 lg:py-20" data-team-reveal>
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
        <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
          <div className="team-portrait-wrap relative" data-team-image>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#111317]">
              <Image
                src={member.image}
                alt={`${member.name}, ${position}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="team-portrait-img object-cover object-top grayscale-[20%] transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.025] hover:grayscale-0"
                priority={index === 0}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/5 to-transparent opacity-75" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold tracking-[0.24em] text-[#8E9197]">
                {number} / 02
              </span>
              <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.18em] text-[#7D8086]">
                {member.location}
              </span>
            </div>
            <span aria-hidden="true" className={`absolute -bottom-2 h-px w-20 bg-[#D92D45] ${reversed ? "right-0" : "left-0"}`} />
          </div>
        </div>

        <div className={`lg:col-span-6 ${reversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"}`}>
          <p className="font-[family-name:var(--font-space-grotesk)] text-[12px] font-bold uppercase tracking-[0.22em] text-[#F2F0ED] sm:text-[13px]">
            {position}
          </p>

          <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#F2F0ED]">
            {member.name}
          </h2>

          {detail ? (
            <p className="mt-5 max-w-[34rem] font-[family-name:var(--font-space-grotesk)] text-[14px] leading-7 tracking-[0.01em] text-[#A7AAB0] sm:text-[15px]">
              {detail}
            </p>
          ) : null}

          <p className="mt-8 max-w-[36rem] text-[16px] leading-8 text-[#B8BCC2] sm:text-[17px]">
            {member.summary}
          </p>

          <div className="mt-9">
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7E848D]">
              Key expertise
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
              {technologies.map((tech) => (
                <span key={tech} className="font-[family-name:var(--font-space-grotesk)] text-[13px] text-[#D7DADF]">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#25272D] pt-6">
            <Link
              href={`/about/our-team/${member.id}/`}
              className="group inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#F2F0ED] transition-colors hover:text-white"
            >
              <span className="border-b border-[#D92D45]/60 pb-1 transition-colors group-hover:border-[#D92D45]">Full Profile</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#D92D45] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {member.portfolioUrl ? (
              <a href={member.portfolioUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-[12px] uppercase tracking-[0.14em] text-[#9A9EA5] transition-colors hover:text-[#F2F0ED]">
                Portfolio
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : null}
            {linkedIn ? (
              <a href={linkedIn} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-space-grotesk)] text-[12px] uppercase tracking-[0.14em] text-[#9A9EA5] transition-colors hover:text-[#F2F0ED]">
                LinkedIn
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function TeamPage({ members }: { members: TeamProfile[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useInquiry();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const reveals = root.querySelectorAll<HTMLElement>("[data-team-reveal]");
      reveals.forEach((el) => {
        gsap.fromTo(el, { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
      });

      const images = root.querySelectorAll<HTMLElement>("[data-team-image]");
      images.forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(8% 0 8% 0)", opacity: 0.7 }, {
          clipPath: "inset(0% 0 0% 0)", opacity: 1, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });

      const lines = root.querySelectorAll<HTMLElement>("[data-team-line]");
      gsap.fromTo(lines, { yPercent: 110, opacity: 0 }, {
        yPercent: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power4.out", delay: 0.1,
      });

      const heroFade = root.querySelectorAll<HTMLElement>("[data-team-hero-fade]");
      gsap.fromTo(heroFade, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.35,
      });
    }, root);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <main ref={rootRef} id="main-content" className="bg-[#090A0C] text-[#F2F0ED]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#25272D] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40 xl:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(242,240,237,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,237,0.025) 1px, transparent 1px)", backgroundSize: "96px 96px" }} />
        <div aria-hidden="true" className="pointer-events-none absolute right-[-6%] top-[12%] h-[360px] w-[min(40vw,520px)] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,45,69,0.10),transparent_72%)] blur-[10px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1760px] gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.55fr)] lg:items-end lg:gap-12">
          <div>
            <div data-team-hero-fade className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92D45]" />
              <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A7A9AE]">
                Meet the People
              </p>
            </div>

            <h1 className="mt-8 font-display text-[clamp(3rem,7.2vw,7rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-[#F2F0ED]">
              <span className="block overflow-hidden">
                <span data-team-line className="block">Engineering</span>
              </span>
              <span className="block overflow-hidden">
                <span data-team-line className="block">
                  is <span className="font-[family-name:var(--font-playfair)] font-normal italic text-[#D92D45]">Human.</span>
                </span>
              </span>
            </h1>

            <p data-team-hero-fade className="mt-8 max-w-[640px] text-[16px] leading-8 text-[#A8AAAF] sm:text-[18px] sm:leading-9">
              Behind every intelligent system, digital product, and engineering solution is a team of people who make it happen.
            </p>
          </div>

          <div data-team-hero-fade className="lg:justify-self-end lg:pb-3">
            <div className="max-w-[360px] border-l border-[#D92D45]/50 pl-6">
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7E848D]">
                SoftwDocs Team
              </p>
              <p className="mt-4 text-[15px] leading-7 text-[#B8BCC2]">
                A small, focused engineering team building thoughtful software, AI systems, and digital products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM MEMBERS */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-12" aria-labelledby="team-members-heading">
        <div className="mx-auto w-full max-w-[1760px]">
          <div className="mb-4 flex items-end justify-between gap-6" data-team-reveal>
            <div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D92D45]">The Team</p>
              <h2 id="team-members-heading" className="mt-4 font-display text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F2F0ED]">
                The people behind the work.
              </h2>
            </div>
            <p className="hidden font-[family-name:var(--font-space-grotesk)] text-[11px] uppercase tracking-[0.18em] text-[#7E848D] sm:block">
              {String(members.length).padStart(2, "0")} People
            </p>
          </div>

          <div>
            {members.map((member, index) => (
              <MemberSection key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTIVE EXPERTISE */}
      <section className="border-t border-[#25272D] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-12" aria-labelledby="capabilities-heading">
        <div className="mx-auto grid w-full max-w-[1760px] gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-team-reveal>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D92D45]">Collective Expertise</p>
            <h2 id="capabilities-heading" className="mt-5 font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#F2F0ED]">
              A focused range, <span className="font-[family-name:var(--font-playfair)] font-normal italic text-[#C7C9CE]">built to ship.</span>
            </h2>
            <p className="mt-6 max-w-[420px] text-[15px] leading-8 text-[#A8AAAF] sm:text-base">
              The disciplines we bring together to design, engineer, and deliver meaningful digital systems.
            </p>
          </div>

          <div className="lg:col-span-7" data-team-reveal>
            <div className="divide-y divide-[#25272D] border-y border-[#25272D]">
              {CAPABILITIES.map((capability, index) => (
                <div key={capability} className="group flex items-center justify-between gap-6 py-5 sm:py-6">
                  <div className="flex items-center gap-6 sm:gap-10">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-[11px] tracking-[0.16em] text-[#6F737A] transition-colors duration-300 group-hover:text-[#D92D45]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-[16px] font-medium tracking-[-0.01em] text-[#E7E9EC] transition-transform duration-300 group-hover:translate-x-1 sm:text-[18px]">
                      {capability}
                    </p>
                  </div>
                  <span aria-hidden="true" className="h-px w-8 bg-[#3A3D42] transition-all duration-300 group-hover:w-12 group-hover:bg-[#D92D45]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK TOGETHER */}
      <section className="border-t border-[#25272D] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-12" aria-labelledby="culture-heading">
        <div className="mx-auto grid w-full max-w-[1760px] gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-team-reveal>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D92D45]">How We Work Together</p>
            <h2 id="culture-heading" className="mt-5 font-display text-[clamp(2rem,4.2vw,3.8rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-[#F2F0ED]">
              Built Together.
              <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#D92D45]">Engineered to Last.</span>
            </h2>
          </div>

          <div className="lg:col-span-7" data-team-reveal>
            <p className="max-w-[680px] text-[16px] leading-8 text-[#B8BCC2] sm:text-[17px]">
              We work as a close engineering team — thinking through problems together, challenging assumptions, and taking ownership from first concept to final delivery.
            </p>
            <p className="mt-5 max-w-[680px] text-[16px] leading-8 text-[#A8AAAF] sm:text-[17px]">
              Every system we build is shaped by practical judgment, clean craft, and a commitment to solutions that hold up in the real world.
            </p>

            <div className="mt-10 grid gap-0 border-t border-[#25272D] sm:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <div key={p.label} className="border-b border-[#25272D] py-6 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
                  <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2F0ED]">{p.label}</p>
                  <p className="mt-3 text-[14px] leading-7 text-[#9EA2A9]">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#25272D] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-12">
        <div className="mx-auto grid w-full max-w-[1760px] gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" data-team-reveal>
          <div>
            <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D92D45]">Work With Us</p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-[#F2F0ED]">
              Have a challenge
              <span className="block font-[family-name:var(--font-playfair)] font-normal italic text-[#C7C9CE]">worth solving?</span>
            </h2>
            <p className="mt-6 max-w-[560px] text-[16px] leading-8 text-[#A8AAAF] sm:text-[17px]">
              Let&apos;s bring the right engineering minds together to build something meaningful.
            </p>
          </div>
          <div className="lg:pb-2">
            <Link
              href="/contact/"
              className="group inline-flex items-center gap-4 border border-[#D92D45] bg-[#D92D45] px-7 py-4 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2F0ED] transition-[background-color,transform,border-color] duration-300 hover:bg-[#C7263D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D45] focus-visible:ring-offset-4 focus-visible:ring-offset-[#090A0C] active:translate-y-px"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
