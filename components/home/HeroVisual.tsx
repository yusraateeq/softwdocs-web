"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = { reduceMotion: boolean };

export function HeroVisual({ reduceMotion }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 22, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 70, damping: 22, mass: 0.8 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - (r.left + r.width / 2)) / r.width);
      my.set((e.clientY - (r.top + r.height / 2)) / r.height);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    window.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [mx, my, reduceMotion]);

  return (
    <div ref={ref} className="hero-visual-stage" aria-hidden="true">
      <div className="hero-visual-glow hero-visual-glow--a" />
      <div className="hero-visual-glow hero-visual-glow--b" />

      <motion.div
        className="hero-visual-plane"
        style={reduceMotion ? undefined : { rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 1200 }}
      >
        <svg viewBox="0 0 720 760" className="hero-visual-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F2F0ED" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#F2F0ED" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="hv-red" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D92D45" stopOpacity="0" />
              <stop offset="50%" stopColor="#D92D45" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D92D45" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hv-red-v" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D92D45" stopOpacity="0" />
              <stop offset="50%" stopColor="#D92D45" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#D92D45" stopOpacity="0" />
            </linearGradient>
            <pattern id="hv-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" stroke="#F2F0ED" strokeOpacity="0.035" />
            </pattern>
            <filter id="hv-glow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* base field */}
          <rect x="118" y="92" width="470" height="560" stroke="#F2F0ED" strokeOpacity="0.08" />
          <rect x="118" y="92" width="470" height="560" fill="url(#hv-grid)" />
          <rect x="156" y="132" width="430" height="520" stroke="#F2F0ED" strokeOpacity="0.12" />
          <rect x="196" y="172" width="390" height="480" stroke="#F2F0ED" strokeOpacity="0.07" />

          {/* architectural planes */}
          <path d="M196 172 L586 172 L546 132 L156 132 Z" fill="#F2F0ED" fillOpacity="0.015" stroke="#F2F0ED" strokeOpacity="0.1" />
          <path d="M586 172 L586 652 L546 612 L546 132 Z" fill="#D92D45" fillOpacity="0.018" stroke="#F2F0ED" strokeOpacity="0.09" />
          <path d="M196 652 L586 652 L546 612 L156 612 Z" fill="#F2F0ED" fillOpacity="0.01" stroke="#F2F0ED" strokeOpacity="0.08" />
          <path d="M196 172 L196 652 L156 612 L156 132 Z" stroke="#F2F0ED" strokeOpacity="0.1" />

          {/* inner structure */}
          <line x1="196" y1="332" x2="586" y2="332" stroke="#F2F0ED" strokeOpacity="0.1" />
          <line x1="196" y1="492" x2="586" y2="492" stroke="#F2F0ED" strokeOpacity="0.1" />
          <line x1="356" y1="172" x2="356" y2="652" stroke="#F2F0ED" strokeOpacity="0.08" />
          <line x1="456" y1="172" x2="456" y2="332" stroke="#F2F0ED" strokeOpacity="0.07" />
          <line x1="276" y1="492" x2="276" y2="652" stroke="#F2F0ED" strokeOpacity="0.07" />

          {/* projection lines */}
          <line x1="356" y1="332" x2="486" y2="232" stroke="#F2F0ED" strokeOpacity="0.13" />
          <line x1="356" y1="332" x2="486" y2="432" stroke="#F2F0ED" strokeOpacity="0.09" />
          <line x1="356" y1="332" x2="246" y2="432" stroke="#F2F0ED" strokeOpacity="0.09" />
          <line x1="356" y1="332" x2="246" y2="232" stroke="#F2F0ED" strokeOpacity="0.06" />
          <circle cx="356" cy="332" r="74" stroke="#F2F0ED" strokeOpacity="0.09" />
          <circle cx="356" cy="332" r="3" fill="#D92D45" />

          {/* red accents */}
          <line x1="196" y1="332" x2="586" y2="332" stroke="url(#hv-red)" strokeWidth="1.2" className="hero-visual-pulse" />
          <line x1="456" y1="172" x2="456" y2="492" stroke="url(#hv-red-v)" strokeWidth="1" className="hero-visual-pulse hero-visual-pulse--delay" />
          <circle cx="456" cy="332" r="5" fill="#D92D45" fillOpacity="0.18" stroke="#D92D45" strokeOpacity="0.9" />
          <circle cx="456" cy="332" r="2" fill="#D92D45" filter="url(#hv-glow)" />
          <circle cx="276" cy="492" r="3.5" fill="#D92D45" fillOpacity="0.18" stroke="#D92D45" strokeOpacity="0.65" />

          {/* frame corners */}
          <path d="M118 128 L118 92 L154 92" stroke="#F2F0ED" strokeOpacity="0.35" />
          <path d="M552 92 L588 92 L588 128" stroke="#F2F0ED" strokeOpacity="0.35" />
          <path d="M588 616 L588 652 L552 652" stroke="#F2F0ED" strokeOpacity="0.35" />
          <path d="M154 652 L118 652 L118 616" stroke="#F2F0ED" strokeOpacity="0.35" />

          {/* coordinates / technical marks */}
          <text x="118" y="78" fill="#92949B" fontSize="9" fontFamily="var(--font-space-grotesk)" letterSpacing="2">SYS / 01</text>
          <text x="520" y="78" fill="#92949B" fontSize="9" fontFamily="var(--font-space-grotesk)" letterSpacing="2">48.2°N</text>
          <text x="118" y="682" fill="#92949B" fontSize="9" fontFamily="var(--font-space-grotesk)" letterSpacing="2">DIGITAL ARCHITECTURE</text>
          <text x="526" y="682" fill="#D92D45" fontSize="9" fontFamily="var(--font-space-grotesk)" letterSpacing="2">LIVE</text>
          <line x1="612" y1="172" x2="628" y2="172" stroke="#F2F0ED" strokeOpacity="0.25" />
          <line x1="612" y1="652" x2="628" y2="652" stroke="#F2F0ED" strokeOpacity="0.25" />
          <line x1="620" y1="172" x2="620" y2="652" stroke="#F2F0ED" strokeOpacity="0.12" />
          <text x="634" y="416" fill="#92949B" fontSize="9" fontFamily="var(--font-space-grotesk)" letterSpacing="2" transform="rotate(90 634 416)">STRUCTURE</text>

          {/* small ticks */}
          {[212,252,292,372,412,452,532,572,612].map((y) => (
            <line key={y} x1="112" y1={y} x2="118" y2={y} stroke="#F2F0ED" strokeOpacity="0.18" />
          ))}
        </svg>

        <div className="hero-visual-tag hero-visual-tag--tl">
          <span className="hero-visual-tag-dot" />
          <span>Precision Systems</span>
        </div>
        <div className="hero-visual-tag hero-visual-tag--br">
          <span>Build / 002</span>
        </div>
      </motion.div>
    </div>
  );
}
