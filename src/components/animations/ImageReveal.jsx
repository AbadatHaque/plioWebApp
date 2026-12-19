import { useEffect, useRef } from "react";
import { gsap, GSAP_EASE } from "../../animations/gsapConfig";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";

/**
 * Editorial clip-path image reveal with subtle scroll parallax.
 */
export default function ImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  parallax = true,
  direction = "up", // "up" | "left"
  priority = false,
}) {
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img || prefersReduced) return;

    const ctx = gsap.context(() => {
      const fromClip =
        direction === "left"
          ? "inset(0% 100% 0% 0%)"
          : "inset(100% 0% 0% 0%)";

      gsap.fromTo(
        wrapper,
        { clipPath: fromClip },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.15,
          ease: GSAP_EASE.expo,
          scrollTrigger: {
            trigger: wrapper,
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        img,
        { scale: 1.18 },
        {
          scale: parallax ? 1.06 : 1,
          duration: 1.3,
          ease: GSAP_EASE.editorial,
          scrollTrigger: {
            trigger: wrapper,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, wrapper);

    return () => ctx.revert();
  }, [prefersReduced, parallax, direction]);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
