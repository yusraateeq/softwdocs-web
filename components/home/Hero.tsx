"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useInquiry } from "@/components/animations/MotionProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { openInquiry } = useInquiry();
  const reduce = useReducedMotion() ?? false;

  const fadeUp = (delay: number, y = 24) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      data-brand-section="hero"
      className="relative min-h-[100svh] overflow-hidden bg-[#050505] text-white"
    >
      {/* Background image */}
      <div aria-hidden="true" className="absolute inset-0 origin-[center_40%] hero-background-zoom">
        <Image
          src="/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[74%_42%] lg:scale-[1.04] lg:origin-[center_40%] lg:object-[62%_45%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.92)_0%,rgba(5,5,5,0.78)_24%,rgba(5,5,5,0.46)_44%,rgba(5,5,5,0.16)_66%,rgba(5,5,5,0.24)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.34)_0%,rgba(5,5,5,0.02)_20%,rgba(5,5,5,0.08)_58%,rgba(5,5,5,0.62)_100%)]" />
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[48%] bg-[radial-gradient(ellipse_60%_55%_at_72%_52%,rgba(242,13,50,0.16)_0%,rgba(242,13,50,0.05)_30%,transparent_70%)]" />
      </div>

      {/* Decorative elements */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        <motion.svg
          className="absolute right-[6%] top-[18%] h-[62%] w-[42%] max-w-[720px] origin-center"
          viewBox="0 0 600 700"
          fill="none"
          animate={reduce ? { rotate: 0 } : { rotate: 360 }}
          transition={reduce ? { duration: 0 } : { duration: 36, ease: "linear", repeat: Infinity }}
        >
          <path d="M40 560 C 120 620, 300 640, 430 520 C 560 400, 560 210, 430 120 C 320 45, 180 70, 110 170" stroke="#F20D32" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M90 520 C 150 560, 290 575, 395 475 C 500 375, 500 225, 400 150" stroke="#F20D32" strokeOpacity="0.18" strokeWidth="1" />
        </motion.svg>
        <div className="absolute left-[5.2%] top-[24%] hidden h-3 w-3 border border-[#F20D32]/60 md:block" />
        <div className="absolute left-[7.1%] top-[31%] hidden h-2 w-2 bg-[#F20D32]/70 md:block" />
        <div className="absolute left-[4.4%] bottom-[24%] hidden h-10 w-10 border border-white/10 md:block" />
        <div className="absolute right-[10%] top-[24%] hidden h-14 w-14 border border-white/[0.07] lg:block" />
        <div className="absolute right-[8%] bottom-[18%] hidden h-20 w-20 border border-white/[0.06] lg:block" />
        <div className="absolute left-0 top-[18%] hidden h-px w-24 bg-gradient-to-r from-[#F20D32]/50 to-transparent lg:block" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1760px] items-end px-5 pl-5 pb-11 pt-24 sm:px-8 sm:pl-6 lg:items-start lg:px-14 lg:pl-4 lg:pt-[clamp(9rem,18vh,11rem)] xl:px-16 xl:pl-5">
        <div className="w-full max-w-[980px]">
          <motion.div {...fadeUp(0.1, 14)} className="flex items-center gap-3">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#F20D32] shadow-[0_0_0_4px_rgba(242,13,50,0.12)]" />
            <p className="font-[family-name:var(--font-space-grotesk)] text-[11px] font-medium uppercase tracking-[0.24em] text-[#BDBDBD] sm:text-[12px]">
              Software Engineering / Digital Systems
            </p>
          </motion.div>

          <h1 className="mt-7 font-[family-name:var(--font-playfair)] text-[clamp(2.35rem,5vw,4.4rem)] font-medium leading-[1.08] tracking-[-0.04em] text-white">
            <motion.span {...fadeUp(0.18, 18)} className="block">WE BUILD</motion.span>
            <motion.span {...fadeUp(0.3, 18)} className="block italic text-[#F20D32]">Digital Systems</motion.span>
            <motion.span {...fadeUp(0.42, 18)} className="block">THAT MOVE</motion.span>
            <motion.span {...fadeUp(0.54, 18)} className="block sm:whitespace-nowrap">
              BUSINESSES FORWARD
              <motion.span
                aria-hidden="true"
                className="ml-3 inline-block h-[0.16em] w-[0.16em] translate-y-[-0.08em] rounded-full bg-[#F20D32] align-middle"
                animate={reduce ? { scale: 1, opacity: 1 } : { scale: [1, 1.4, 1], opacity: [1, 0.65, 1] }}
                transition={reduce ? { duration: 0 } : { duration: 1.6, ease: "easeInOut", repeat: Infinity }}
              />
            </motion.span>
          </h1>

          <motion.p
            {...fadeUp(0.72, 22)}
            className="mt-7 max-w-[640px] text-[15px] leading-6 text-[#BDBDBD] sm:text-[17px] sm:leading-6"
          >
            At SoftwDocs, we design and engineer custom software, intelligent automation,
            and digital experiences that help ambitious businesses operate smarter and grow faster.
          </motion.p>

          <motion.div {...fadeUp(0.86, 20)} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => openInquiry()}
              className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#F20D32] px-7 py-3.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-[background-color,transform,box-shadow] duration-300 hover:bg-[#d90b2c] hover:shadow-[0_12px_30px_-14px_rgba(242,13,50,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505] active:translate-y-px"
            >
              <span>Let&apos;s Talk About Your Project</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>

            <Link
              href="/projects/"
              className="group inline-flex items-center justify-center gap-3 rounded-md border border-[#4A4A4A] bg-transparent px-7 py-3.5 font-[family-name:var(--font-space-grotesk)] text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-[border-color,color,background-color] duration-300 hover:border-[#F20D32]/70 hover:text-[#F20D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505]"
            >
              <span>Explore Our Work</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
