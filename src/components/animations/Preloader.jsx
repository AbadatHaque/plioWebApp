import { useEffect, useRef, useState } from "react";
import { gsap, GSAP_EASE } from "../../animations/gsapConfig";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";

/**
 * Minimal cinematic preloader with percentage counter (00 -> 100).
 * Runs once per browser session and skips when prefers-reduced-motion is set.
 */
export default function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotionPref();
  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return true;
    return sessionStorage.getItem("abadat-preloaded") === "1";
  });

  useEffect(() => {
    if (done || prefersReduced) {
      sessionStorage.setItem("abadat-preloaded", "1");
      onComplete?.();
      return;
    }

    const root = rootRef.current;
    const bar = progressBarRef.current;
    const counter = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("abadat-preloaded", "1");
        setDone(true);
        onComplete?.();
      },
    });

    tl.to(counter, {
      value: 100,
      duration: 1.05,
      ease: "power2.inOut",
      onUpdate: () => {
        const val = Math.round(counter.value);
        setCount(val);
        if (bar) {
          gsap.set(bar, { scaleX: val / 100 });
        }
      },
    })
      .to(
        root.querySelectorAll(".preloader-fade"),
        {
          y: -20,
          opacity: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: GSAP_EASE.smooth,
        },
        "+=0.08"
      )
      .to(
        root,
        {
          yPercent: -100,
          duration: 0.72,
          ease: GSAP_EASE.expo,
        },
        "-=0.14"
      );

    return () => {
      tl.kill();
    };
  }, [done, prefersReduced, onComplete]);

  if (done || prefersReduced) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9990] flex flex-col justify-between bg-[#090A0D] px-6 py-8 md:px-14 md:py-10"
      aria-label="Loading portfolio"
    >
      <div className="preloader-fade flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888]">
        <span>Abadat Haque</span>
        <span>Portfolio — 2026</span>
      </div>

      <div className="preloader-fade flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B8FF36] mb-3">
            Initializing Experience
          </p>
          <p className="font-display text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#F4F4F0]">
            Crafting interfaces
            <br />
            that feel alive.
          </p>
        </div>

        <div className="font-display text-6xl sm:text-8xl md:text-[10rem] font-semibold leading-none tracking-[-0.05em] text-[#F4F4F0] tabular-nums">
          {String(count).padStart(2, "0")}
          <span className="text-[#B8FF36] text-3xl sm:text-5xl md:text-6xl align-top ml-1">%</span>
        </div>
      </div>

      <div className="preloader-fade w-full">
        <div className="h-[1px] w-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#B8FF36]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}
