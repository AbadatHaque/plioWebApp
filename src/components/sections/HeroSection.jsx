import { useMemo, lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowDownRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { JOURNEY, PROFILE } from "../../data/portfolioData";
import TextReveal from "../animations/TextReveal";
import MagneticButton from "../animations/MagneticButton";
import ScrambleText from "../animations/ScrambleText";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";
import { useIsFinePointer } from "../../hooks/useIsFinePointer";
import { EXPO_EASE } from "../../animations/motionVariants";
import { formatDuration, getTotalExperienceMonths } from "../../utils/experience";

const HeroCanvas3D = lazy(() => import("../animations/HeroCanvas3D"));

const SOCIAL_ICONS = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  "X / Twitter": FaXTwitter,
};

export default function HeroSection({ onExploreProjects, onContact, ready = true }) {
  const prefersReduced = useReducedMotionPref();
  const isFine = useIsFinePointer();
  const pointer = useRef({ x: 0, y: 0 });
  const glowRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [show3D, setShow3D] = useState(false);

  const liveExperience = useMemo(
    () => formatDuration(getTotalExperienceMonths(JOURNEY)),
    []
  );

  // Defer WebGL load to keep initial paint snappy and skip on small screens/reduced motion
  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    if (window.innerWidth < 768) return;
    const timer = setTimeout(() => setShow3D(true), 250);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  // Cycle role text cleanly
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    if (!isFine || prefersReduced) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointer.current.x = nx;
    pointer.current.y = ny;
    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${e.clientX - 320}px, ${e.clientY - 320}px, 0)`;
    }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden editorial-grid-bg px-5 pb-10 pt-28 sm:px-8 lg:px-14 lg:pb-12 lg:pt-32"
      aria-label="Hero introduction"
    >
      {/* Subtle interactive ambient spotlight */}
      {isFine && !prefersReduced && (
        <div
          ref={glowRef}
          className="pointer-events-none absolute left-0 top-0 z-0 h-[640px] w-[640px] rounded-full opacity-[0.09] will-change-transform"
          style={{
            background: "radial-gradient(circle, #B8FF36 0%, transparent 65%)",
            transform: "translate3d(40vw, 18vh, 0)",
          }}
          aria-hidden="true"
        />
      )}

      {/* Selective 3D interactive background */}
      {show3D && (
        <Suspense fallback={null}>
          <HeroCanvas3D pointer={pointer} />
        </Suspense>
      )}

      {/* Vignette bottom fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#090A0D] to-transparent"
        aria-hidden="true"
      />

      {/* Top metadata row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.7, delay: 0.15, ease: EXPO_EASE }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888]"
      >
        <div className="flex items-center gap-2.5 text-[#F4F4F0]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF36] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B8FF36]" />
          </span>
          <span>Available for Opportunities</span>
        </div>

        <div className="flex items-center gap-6">
          <span>{PROFILE.location}</span>
          <span className="hidden sm:inline text-white/20">/</span>
          <span className="hidden sm:inline text-[#B8FF36]">{liveExperience} Exp</span>
        </div>
      </motion.div>

      {/* Center oversized editorial headline */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] py-10 md:py-12">
        <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-[#B8FF36]">
          <span>[01]</span>
          <ScrambleText text={PROFILE.role} />
        </div>

        <h1 className="sr-only">
          {PROFILE.name} — {PROFILE.role} &amp; {PROFILE.tagline}
        </h1>

        {ready && (
          <div className="space-y-1">
            <TextReveal
              as="div"
              mode="chars"
              text="ABADAT"
              triggerOnScroll={false}
              delay={0.05}
              stagger={0.045}
              duration={0.95}
              className="font-display text-[clamp(3.6rem,13vw,12rem)] font-bold leading-[0.88] tracking-[-0.05em] text-[#F4F4F0]"
            />
            <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
              <TextReveal
                as="div"
                mode="chars"
                text="HAQUE"
                triggerOnScroll={false}
                delay={0.22}
                stagger={0.045}
                duration={0.95}
                className="font-display text-[clamp(3.6rem,13vw,12rem)] font-bold leading-[0.88] tracking-[-0.05em] text-outline"
              />
              <motion.span
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.65, duration: 0.55, ease: EXPO_EASE }}
                className="mb-3 hidden h-6 w-6 rounded-full bg-[#B8FF36] sm:inline-block md:mb-5 md:h-8 md:w-8"
                aria-hidden="true"
              />
            </div>
          </div>
        )}

        {/* Dynamic role + concise pitch + CTAs */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EXPO_EASE }}
            className="lg:col-span-6"
          >
            <div className="mb-3 flex h-7 items-center gap-2.5 overflow-hidden font-mono text-xs uppercase tracking-[0.18em] text-[#B8FF36]">
              <span className="text-[#888888]">{"//"}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EXPO_EASE }}
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="max-w-lg text-sm sm:text-base md:text-lg leading-relaxed text-[#A8A8A2]">
              {PROFILE.shortBio}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, delay: 0.55, ease: EXPO_EASE }}
            className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end"
          >
            <MagneticButton strength={0.22}>
              <button
                onClick={onExploreProjects}
                data-cursor="view"
                data-cursor-label="WORK"
                className="inline-flex items-center gap-2 rounded-full bg-[#B8FF36] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#090A0D] transition-transform duration-300 hover:scale-[1.03]"
              >
                <span>View Work</span>
                <FiArrowDownRight className="text-sm" />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <a
                href={PROFILE.resumeUrl}
                download="Abadat_Haque_Frontend_Developer_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.02] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F4F0] transition-colors duration-300 hover:border-[#B8FF36] hover:text-[#B8FF36]"
              >
                <FiDownload className="text-sm" />
                <span>Download CV</span>
              </a>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888] transition-colors duration-300 hover:text-[#F4F4F0]"
              >
                <span>Resume</span>
                <FiArrowUpRight className="text-sm" />
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip: Social links + scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.72 }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 pt-4"
      >
        <div className="flex items-center gap-2.5">
          {PROFILE.socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.label];
            return (
              <MagneticButton key={s.label} strength={0.3}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} Profile`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-sm text-[#888888] transition-colors duration-300 hover:border-[#B8FF36] hover:text-[#B8FF36]"
                >
                  {Icon ? <Icon /> : s.short}
                </a>
              </MagneticButton>
            );
          })}

          <button
            onClick={onContact}
            className="ml-2 hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888] transition-colors hover:text-[#B8FF36]"
          >
            {PROFILE.email}
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888]">
          <span className="hidden sm:inline">Scroll to explore</span>
          <div className="relative h-8 w-[1px] overflow-hidden bg-white/15">
            <motion.div
              className="absolute inset-x-0 top-0 h-1/2 bg-[#B8FF36]"
              animate={prefersReduced ? undefined : { y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
