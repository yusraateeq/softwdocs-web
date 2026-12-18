"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useInquiry } from "@/components/animations/MotionProvider";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { EXPERTISE_ITEMS } from "@/data/services";
import { SELECTED_PROJECTS, type ProjectItem } from "@/data/projects";

const SCROLL_THRESHOLD = 28;

const ROUTE_SECTIONS: Array<{ pattern: RegExp; href: string }> = [
  { pattern: /^\/about\/our-team(?:\/|$)/, href: "/about/our-team/" },
  { pattern: /^\/about(?:\/|$)/, href: "/about/" },
  { pattern: /^\/services(?:\/|$)/, href: "/services/" },
  { pattern: /^\/industries(?:\/|$)/, href: "/industries/" },
  { pattern: /^\/locations(?:\/|$)/, href: "/locations/" },
  { pattern: /^\/work(?:\/|$)/, href: "/work/" },
  { pattern: /^\/projects(?:\/|$)/, href: "/projects/" },
  { pattern: /^\/insights(?:\/|$)/, href: "/insights/" },
  { pattern: /^\/blog(?:\/|$)/, href: "/blog/" },
  { pattern: /^\/contact(?:\/|$)/, href: "/contact/" },
];

const EXPERTISE_SERVICE_PATHS: Record<string, string> = {
  "software-engineering": "/services/software-development/",
  "agentic-ai": "/services/agentic-ai-development/",
  "cloud-devops": "/services/cloud-engineering/",
  "custom-digital-solutions": "/services/custom-software-development/",
  "robotics-hardware": "/services/robotics-software-development/",
  "digital-experience": "/services/frontend-development/",
};

function sectionForPath(pathname: string): string {
  return ROUTE_SECTIONS.find(({ pattern }) => pattern.test(pathname))?.href ?? "/";
}

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function RouteScrollSync({ onRouteChange }: { onRouteChange: (pathname: string) => void }) {
  const pathname = usePathname();
  useEffect(() => {
    onRouteChange(pathname);
  }, [pathname, onRouteChange]);
  return null;
}

function Magnetic({
  children,
  className,
  disabled,
}: {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    ref.current.style.transform = `translate3d(${x * 0.08}px, ${y * 0.14}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0px,0px,0)";
  };
  return (
    <div ref={ref} className={className} onPointerMove={onMove} onPointerLeave={onLeave} style={{ transition: "transform 260ms cubic-bezier(0.22,1,0.36,1)" }}>
      {children}
    </div>
  );
}

export function Navbar({ projects = SELECTED_PROJECTS }: { projects?: ProjectItem[] }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [routePath, setRoutePath] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaPosition, setMegaPosition] = useState({ top: 0, left: 0, width: 900 });

  const megaGroupRef = useRef<HTMLLIElement>(null);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);
  const megaFirstLinkRef = useRef<HTMLAnchorElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const { openInquiry, prefersReducedMotion } = useInquiry();
  const reduceMotion = useReducedMotion() || prefersReducedMotion;

  const handleRouteChange = useCallback((pathname: string) => {
    setRoutePath(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }, []);

  useIsomorphicLayoutEffect(() => {
    let frame = 0;
    const evaluate = () => {
      frame = 0;
      const next = window.scrollY > SCROLL_THRESHOLD;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(evaluate);
    };
    evaluate();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, [routePath]);

  const activeHref = routePath ? sectionForPath(routePath) : "/";

  const clearMenuTimers = useCallback(() => {
    if (openTimer.current !== null) window.clearTimeout(openTimer.current);
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  }, []);

  const openMega = useCallback(() => {
    clearMenuTimers();
    openTimer.current = window.setTimeout(() => setMegaOpen(true), 100);
  }, [clearMenuTimers]);
  const closeMega = useCallback(() => {
    clearMenuTimers();
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 200);
  }, [clearMenuTimers]);

  const updateMegaPosition = useCallback(() => {
    if (window.innerWidth < 1024) {
      setMegaOpen(false);
      return;
    }
    const group = megaGroupRef.current;
    if (!group) return;
    const rect = group.getBoundingClientRect();
    const shell = group.closest("[data-nav-shell]") as HTMLElement | null;
    const anchorBottom = shell ? shell.getBoundingClientRect().bottom : rect.bottom;
    const width = Math.min(920, window.innerWidth - 64);
    const edge = 32;
    const idealLeft = rect.left + rect.width / 2 - width / 2;
    const left = Math.max(edge, Math.min(idealLeft, window.innerWidth - width - edge));
    setMegaPosition({ top: Math.round(anchorBottom), left: Math.round(left), width: Math.round(width) });
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!megaOpen) return;
    updateMegaPosition();
    window.addEventListener("resize", updateMegaPosition);
    return () => window.removeEventListener("resize", updateMegaPosition);
  }, [megaOpen, updateMegaPosition]);

  useEffect(() => () => clearMenuTimers(), [clearMenuTimers]);

  useEffect(() => {
    if (!megaOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!megaGroupRef.current?.contains(target) && !megaPanelRef.current?.contains(target)) setMegaOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [megaOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <Suspense fallback={null}>
        <RouteScrollSync onRouteChange={handleRouteChange} />
      </Suspense>

      <motion.header
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-40"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#FF1724] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <div data-scrolled={isScrolled ? "true" : "false"} data-nav-shell className="navbar-cinematic">
          <div className="mx-auto grid w-full max-w-[1760px] grid-cols-[auto_1fr_auto] items-end gap-6 px-5 sm:px-8 lg:px-10 xl:px-12">
            <Link
              href="/"
              aria-label="SoftwDocs Home"
              className="group relative flex items-center pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-4 focus-visible:ring-offset-[#08090B]"
            >
              <span className="relative block h-[46px] w-[108px] overflow-visible sm:h-[50px] sm:w-[118px]">
                <Image
                  src={BRAND.logoPath}
                  alt="SoftwDocs"
                  width={132}
                  height={132}
                  priority
                  className="absolute left-0 top-1/2 h-[124px] w-[124px] max-w-none -translate-x-2 -translate-y-1/2 object-contain opacity-[0.97] transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:-translate-y-[calc(50%+1px)] sm:h-[132px] sm:w-[132px]"
                />
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden justify-center lg:flex">
              <ul className="flex items-end gap-5 xl:gap-7 2xl:gap-8">
                {NAV_LINKS.map((item, index) => {
                  const isActive = activeHref === item.href;
                  const hasMega = item.href === "/services/";
                  return (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.12 + index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                      ref={hasMega ? megaGroupRef : undefined}
                      className="relative"
                      onPointerEnter={hasMega ? openMega : undefined}
                      onPointerLeave={hasMega ? closeMega : undefined}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`group relative inline-flex items-center gap-1.5 pb-5 pt-2 font-[family-name:var(--font-space-grotesk)] text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson xl:text-[12px] ${
                          isActive ? "text-[#F5F5F4]" : "text-[#9A9C9F] hover:text-[#F5F5F4]"
                        }`}
                      >
                        <span className="relative">
                          {item.label}
                          <span
                            aria-hidden="true"
                            className={`absolute -bottom-[22px] left-0 h-px bg-[#FF1724] transition-[width,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isActive ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-80"
                            }`}
                          />
                        </span>
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-mark"
                            aria-hidden="true"
                            className="absolute -bottom-[1px] left-0 h-[3px] w-3 bg-[#FF1724]"
                            transition={{ type: "spring", stiffness: 380, damping: 34 }}
                          />
                        )}
                        {hasMega && (
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-3 w-3 translate-y-[-0.5px] transition-[transform,color] duration-300 ${megaOpen ? "rotate-180 text-[#F5F5F4]" : "text-[#72757A] group-hover:text-[#C7C9CE]"}`}
                          />
                        )}
                      </Link>
                      {hasMega && (
                        <button
                          ref={megaTriggerRef}
                          type="button"
                          aria-expanded={megaOpen}
                          aria-controls="expertise-mega-menu"
                          aria-label={`${megaOpen ? "Close" : "Open"} services menu`}
                          onClick={() => {
                            clearMenuTimers();
                            setMegaOpen((prev) => !prev);
                          }}
                          onKeyDown={(event) => {
                            if (event.key === "ArrowDown") {
                              event.preventDefault();
                              setMegaOpen(true);
                              window.requestAnimationFrame(() => megaFirstLinkRef.current?.focus());
                            }
                            if (event.key === "Escape") {
                              setMegaOpen(false);
                              megaTriggerRef.current?.focus();
                            }
                          }}
                          className="sr-only"
                        >
                          Toggle services menu
                        </button>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center justify-end gap-4 pb-3 pt-2">
              <Magnetic disabled={reduceMotion} className="hidden lg:block">
                <button
                  type="button"
                  onClick={() => openInquiry()}
                  className="group relative inline-flex items-center gap-4 border border-white/16 bg-transparent px-5 py-3 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F5F4] transition-[background-color,border-color,color,transform] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#FF1724] hover:bg-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-4 focus-visible:ring-offset-[#08090B] active:translate-y-px"
                >
                  <span className="relative z-10">Let&apos;s Build Something</span>
                  <span aria-hidden="true" className="relative z-10 flex h-5 w-5 items-center justify-center border border-white/20 transition-[border-color,transform] duration-350 group-hover:border-white/35">
                    <ArrowUpRight className="h-3 w-3 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </button>
              </Magnetic>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-11 w-11 items-center justify-center border border-white/12 bg-transparent text-[#F5F5F4] transition-[border-color,background-color] duration-300 hover:border-white/24 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson lg:hidden"
              >
                <span className="sr-only">{mobileOpen ? "Close" : "Open"} menu</span>
                <span aria-hidden="true" className="relative h-3 w-5">
                  <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileOpen ? "top-[6px] rotate-45" : ""}`} />
                  <span className={`absolute left-0 top-[6px] h-px w-5 bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileOpen ? "opacity-0" : "opacity-100"}`} />
                  <span className={`absolute left-0 top-[12px] h-px w-5 bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileOpen ? "top-[6px] -rotate-45" : ""}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                ref={megaPanelRef}
                id="expertise-mega-menu"
                role="group"
                aria-label="Engineering services menu"
                style={{ position: "fixed", top: megaPosition.top, left: megaPosition.left, width: megaPosition.width, zIndex: 60 }}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                onPointerEnter={clearMenuTimers}
                onPointerLeave={closeMega}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setMegaOpen(false);
                    megaTriggerRef.current?.focus();
                  }
                }}
                className="border border-white/10 border-t-0 bg-[#0D0E11]/96 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              >
                <div className="grid gap-0 sm:grid-cols-2">
                  <div className="p-7 sm:p-8">
                    <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7C7E83]">Engineering Disciplines</p>
                    <div className="mt-6">
                      {EXPERTISE_ITEMS.map((item, index) => (
                        <Link
                          key={item.id}
                          ref={index === 0 ? megaFirstLinkRef : undefined}
                          href={EXPERTISE_SERVICE_PATHS[item.id] ?? "/services/"}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-center gap-4 border-b border-white/[0.06] py-3.5 text-[13px] text-[#C5C7CB] transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                        >
                          <span className="w-6 font-[family-name:var(--font-space-grotesk)] text-[10px] tracking-[0.16em] text-[#FF1724]/72">{item.number}</span>
                          <span className="tracking-[0.01em]">{item.title}</span>
                          <ArrowUpRight aria-hidden="true" className="ml-auto h-3.5 w-3.5 text-[#7C7E83] opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF1724] group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-white/[0.06] p-7 sm:border-l sm:border-t-0 sm:p-8">
                    <p className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7C7E83]">Selected Work</p>
                    <div className="mt-6">
                      {projects.slice(0, 5).map((project) => (
                        <Link key={project.id} href={`/projects/${project.id}/`} onClick={() => setMegaOpen(false)} className="group block border-b border-white/[0.06] py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                          <span className="block font-[family-name:var(--font-space-grotesk)] text-[13px] font-medium tracking-[0.01em] text-[#ECEDEF] transition-colors duration-300 group-hover:text-white">{project.name}</span>
                          <span className="mt-1 block text-[11px] tracking-[0.01em] text-[#7C7E83]">{project.industry}</span>
                        </Link>
                      ))}
                    </div>
                    <Link href="/projects/" onClick={() => setMegaOpen(false)} className="mt-6 inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8BABF] transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson">
                      All projects
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF1724]" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
            <motion.div className="absolute inset-0 bg-[#08090B]/[0.97]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              ref={drawerRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full flex-col px-6 pb-8 pt-6 sm:px-10"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <Link href="/" aria-label="SoftwDocs Home" onClick={() => setMobileOpen(false)} className="relative flex h-11 w-24 items-center">
                  <Image src={BRAND.logoPath} alt="SoftwDocs" width={120} height={120} className="h-[112px] w-[112px] max-w-none -translate-x-2 object-contain" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/12 text-[#F5F5F4] transition-colors duration-300 hover:border-white/24 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  <span aria-hidden="true" className="relative h-3 w-4">
                    <span className="absolute left-0 top-[6px] h-px w-4 rotate-45 bg-current" />
                    <span className="absolute left-0 top-[6px] h-px w-4 -rotate-45 bg-current" />
                  </span>
                </button>
              </div>

              <div className="flex min-h-0 flex-1 flex-col justify-between pt-10 sm:pt-14">
                <nav aria-label="Mobile navigation" className="min-h-0 overflow-y-auto">
                  <p className="mb-7 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.26em] text-[#7C7E83]">Menu</p>
                  <ul>
                    {NAV_LINKS.map((item, index) => {
                      const isActive = activeHref === item.href;
                      return (
                        <motion.li
                          key={item.href}
                          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.45, delay: reduceMotion ? 0 : 0.05 + index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={isActive ? "page" : undefined}
                            className={`group flex items-end justify-between gap-6 border-b border-white/[0.07] py-4 sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                              isActive ? "text-[#F5F5F4]" : "text-[#AEB0B4] hover:text-[#F5F5F4]"
                            }`}
                          >
                            <span className="flex items-baseline gap-4 sm:gap-6">
                              <span className={`font-[family-name:var(--font-space-grotesk)] text-[10px] tracking-[0.18em] ${isActive ? "text-[#FF1724]" : "text-[#66686D]"}`}>0{index + 1}</span>
                              <span className="font-[family-name:var(--font-space-grotesk)] text-[30px] font-medium leading-[0.95] tracking-[-0.03em] sm:text-[42px]">{item.label}</span>
                            </span>
                            <span aria-hidden="true" className={`mb-1 h-px transition-all duration-300 ${isActive ? "w-8 bg-[#FF1724]" : "w-0 bg-[#FF1724]/70 group-hover:w-6"}`} />
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="border-t border-white/[0.08] pt-7"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openInquiry();
                    }}
                    className="group inline-flex w-full items-center justify-between border border-white/16 px-5 py-4 font-[family-name:var(--font-space-grotesk)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F5F4] transition-[background-color,border-color] duration-300 hover:border-[#FF1724] hover:bg-[#FF1724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                  >
                    <span>Let&apos;s Build Something</span>
                    <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center border border-white/20 transition-[border-color,transform] duration-300 group-hover:border-white/35">
                      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
