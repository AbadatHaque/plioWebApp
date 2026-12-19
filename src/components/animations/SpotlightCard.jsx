import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsFinePointer } from "../../hooks/useIsFinePointer";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";

/**
 * Reusable interactive surface with pointer-tracking electric-lime glow
 * and optional subtle 3D tilt. Disabled automatically on touch devices & reduced motion.
 */
export default function SpotlightCard({
  children,
  className = "",
  tilt = false,
  tiltStrength = 5,
  glowSize = 360,
  glowOpacity = 0.12,
  onClick,
  id,
  as = "div",
  ...rest
}) {
  const ref = useRef(null);
  const glowRef = useRef(null);
  const isFine = useIsFinePointer();
  const prefersReduced = useReducedMotionPref();

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 220, damping: 20, mass: 0.4 });
  const springRotY = useSpring(rotY, { stiffness: 220, damping: 20, mass: 0.4 });

  const active = isFine && !prefersReduced;

  const handleMove = (e) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (glowRef.current) {
      glowRef.current.style.opacity = String(glowOpacity);
      glowRef.current.style.background = `radial-gradient(${glowSize}px circle at ${x}px ${y}px, rgba(184, 255, 54, 0.9), transparent 60%)`;
    }

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2; // -1 to 1
      const py = (y / rect.height - 0.5) * 2; // -1 to 1
      rotY.set(px * tiltStrength);
      rotX.set(-py * tiltStrength);
    }
  };

  const handleLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
    if (tilt) {
      rotX.set(0);
      rotY.set(0);
    }
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      id={id}
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        active && tilt
          ? {
              rotateX: springRotX,
              rotateY: springRotY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      {active && (
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
          aria-hidden="true"
        />
      )}
      <div className="relative z-10 h-full w-full">{children}</div>
    </MotionTag>
  );
}
