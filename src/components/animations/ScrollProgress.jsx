import { useEffect, useRef } from "react";
import { gsap } from "../../animations/gsapConfig";

/**
 * Top hairline scroll progress indicator driven by GSAP ScrollTrigger.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[1200] h-[2px] bg-white/[0.04]"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#B8FF36] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
