import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsFinePointer } from "../../hooks/useIsFinePointer";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";

/**
 * Wraps any interactive element with subtle pointer-magnetic pull.
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  as = "div",
}) {
  const ref = useRef(null);
  const isFine = useIsFinePointer();
  const prefersReduced = useReducedMotionPref();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const active = isFine && !prefersReduced;

  const handleMove = (e) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={active ? { x: springX, y: springY } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </MotionTag>
  );
}
