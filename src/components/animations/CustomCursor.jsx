import { useEffect, useRef, useState } from "react";
import { useIsFinePointer } from "../../hooks/useIsFinePointer";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";
import { gsap } from "../../animations/gsapConfig";

/**
 * Interactive trailing cursor ring & contextual badge for fine pointers.
 * Keeps the native OS pointer visible so the mouse is never hidden or lost
 * during split-screen viewing, window focus changes, or scroll interactions.
 */
export default function CustomCursor() {
  const isFine = useIsFinePointer();
  const prefersReduced = useReducedMotionPref();
  const ringRef = useRef(null);
  const [cursorState, setCursorState] = useState({
    mode: "default",
    label: "",
    visible: false,
  });

  useEffect(() => {
    if (!isFine || prefersReduced) return;

    const ring = ringRef.current;
    if (!ring) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    let hasMoved = false;

    const onMouseMove = (e) => {
      if (!hasMoved) {
        hasMoved = true;
        gsap.set(ring, { x: e.clientX, y: e.clientY });
        setCursorState((s) => ({ ...s, visible: true }));
      }
      xRing(e.clientX);
      yRing(e.clientY);
    };

    const onMouseOver = (e) => {
      const target = e.target.closest("[data-cursor], a, button, input, textarea");
      if (!target) {
        setCursorState((s) =>
          s.mode === "default" ? s : { ...s, mode: "default", label: "" }
        );
        return;
      }

      const custom = target.getAttribute("data-cursor");
      const label = target.getAttribute("data-cursor-label") || "";

      if (custom) {
        setCursorState((s) => ({ ...s, mode: custom, label }));
      } else if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        setCursorState((s) => ({ ...s, mode: "text", label: "" }));
      } else {
        setCursorState((s) => ({ ...s, mode: "link", label: "" }));
      }
    };

    const onMouseLeaveWindow = () => {
      setCursorState((s) => ({ ...s, visible: false }));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
    };
  }, [isFine, prefersReduced]);

  if (!isFine || prefersReduced) return null;

  const isExpanded =
    cursorState.mode === "view" ||
    cursorState.mode === "open" ||
    cursorState.mode === "drag";
  const isLink = cursorState.mode === "link";
  const isText = cursorState.mode === "text";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999] hidden md:block"
      aria-hidden="true"
    >
      {/* Trailing magnetic ring / contextual badge */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color,opacity] duration-300 ease-out"
        style={{
          width: isExpanded ? 82 : isLink ? 48 : isText ? 0 : 32,
          height: isExpanded ? 82 : isLink ? 48 : isText ? 0 : 32,
          backgroundColor: isExpanded
            ? "rgba(184, 255, 54, 0.92)"
            : isLink
            ? "rgba(184, 255, 54, 0.14)"
            : "transparent",
          border: isExpanded
            ? "1px solid var(--accent)"
            : isLink
            ? "1px solid rgba(184, 255, 54, 0.7)"
            : isText
            ? "none"
            : "1px solid rgba(184, 255, 54, 0.45)",
          opacity: cursorState.visible && !isText ? 1 : 0,
        }}
      >
        {isExpanded && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#090A0D] uppercase">
            {cursorState.label || cursorState.mode.toUpperCase()}
          </span>
        )}
      </div>
    </div>
  );
}
