import { useEffect, useRef, useState } from "react";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+";

/**
 * Decodes text through monospace glyphs on hover (or optional mount).
 */
export default function ScrambleText({ text, className = "", onMount = false }) {
  const prefersReduced = useReducedMotionPref();
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(null);

  const runScramble = () => {
    if (prefersReduced) {
      setDisplay(text);
      return;
    }
    if (frameRef.current) clearInterval(frameRef.current);

    let iteration = 0;
    frameRef.current = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "·" || char === "-") return char;
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 0.45;
      if (iteration >= text.length) {
        clearInterval(frameRef.current);
        frameRef.current = null;
        setDisplay(text);
      }
    }, 26);
  };

  useEffect(() => {
    setDisplay(text);
    if (onMount) runScramble();
    return () => {
      if (frameRef.current) clearInterval(frameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      onMouseEnter={runScramble}
      className={`inline-block cursor-default ${className}`}
    >
      {display}
    </span>
  );
}
