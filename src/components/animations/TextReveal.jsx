import { useEffect, useRef } from "react";
import { gsap, GSAP_EASE } from "../../animations/gsapConfig";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";

/**
 * Masked word-by-word or character-by-character scroll/mount reveal.
 * Powered by GSAP + ScrollTrigger with clean context disposal.
 */
export default function TextReveal({
  text,
  as = "p",
  className = "",
  mode = "words", // "words" | "chars"
  triggerOnScroll = true,
  delay = 0,
  stagger = 0.035,
  duration = 0.85,
  highlightWords = [],
  start = "top 88%",
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      const units = el.querySelectorAll(".tr-unit");
      if (!units.length) return;

      const animConfig = {
        yPercent: 0,
        opacity: 1,
        duration,
        stagger,
        delay,
        ease: GSAP_EASE.editorial,
        clearProps: "transform",
      };

      gsap.set(units, { yPercent: 112, opacity: 0 });

      if (triggerOnScroll) {
        gsap.to(units, {
          ...animConfig,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        });
      } else {
        gsap.to(units, animConfig);
      }
    }, el);

    return () => ctx.revert();
  }, [prefersReduced, triggerOnScroll, delay, stagger, duration, start, text]);

  const Tag = as;
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  if (mode === "chars") {
    const words = text.split(" ");
    return (
      <Tag ref={containerRef} className={className} aria-label={text}>
        {words.map((word, wIdx) => {
          const isHighlight = highlightSet.has(word.replace(/[.,!?—]/g, "").toLowerCase());
          return (
            <span
              key={wIdx}
              className="inline-block whitespace-nowrap align-baseline"
              style={{ marginRight: wIdx < words.length - 1 ? "0.24em" : 0 }}
              aria-hidden="true"
            >
              {word.split("").map((char, cIdx) => (
                <span key={cIdx} className="inline-block overflow-hidden align-bottom pb-[0.04em]">
                  <span
                    className={`tr-unit inline-block will-change-transform ${
                      isHighlight ? "text-[#B8FF36]" : ""
                    }`}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>
          );
        })}
      </Tag>
    );
  }

  const words = text.split(" ");
  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?—]/g, "").toLowerCase();
        const isHighlight = highlightSet.has(clean);
        return (
          <span
            key={idx}
            className="inline-block overflow-hidden align-bottom pb-[0.06em]"
            style={{ marginRight: idx < words.length - 1 ? "0.24em" : 0 }}
            aria-hidden="true"
          >
            <span
              className={`tr-unit inline-block will-change-transform ${
                isHighlight ? "text-[#B8FF36]" : ""
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
