import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiX, FiMaximize2 } from "react-icons/fi";
import { PROJECTS } from "../../data/portfolioData";
import SectionHeader from "../layout/SectionHeader";
import ProjectPreviewFrame from "./ProjectPreviewFrame";
import MagneticButton from "../animations/MagneticButton";
import SpotlightCard from "../animations/SpotlightCard";
import { gsap } from "../../animations/gsapConfig";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";
import { modalBackdropVariant, modalPanelVariant } from "../../animations/motionVariants";

export default function ProjectsSection({ standalone = false, enableHorizontalPin = true }) {
  const [selected, setSelected] = useState(null);
  const [scrollPct, setScrollPct] = useState(0);
  const prefersReduced = useReducedMotionPref();
  const pinSectionRef = useRef(null);
  const trackRef = useRef(null);

  // Horizontal pinned scrolling gallery for desktop Home view
  useEffect(() => {
    if (!enableHorizontalPin || prefersReduced) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const section = pinSectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 112);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setScrollPct(Math.round(self.progress * 100));
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [enableHorizontalPin, prefersReduced]);

  // Close modal with Escape key
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const usePinnedDesktop = enableHorizontalPin && !prefersReduced;

  return (
    <section
      id="projects"
      className={`relative border-t border-white/[0.08] bg-[#090A0D] ${
        standalone ? "pt-36 pb-24 md:pt-44 md:pb-32" : ""
      }`}
    >
      {/* Desktop Horizontal Pinned Gallery */}
      {usePinnedDesktop && (
        <div
          ref={pinSectionRef}
          className="hidden lg:flex h-[100svh] flex-col justify-between overflow-hidden px-10 xl:px-14 pb-8 pt-22 xl:pb-10 xl:pt-24"
        >
          {/* Header Row */}
          <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between gap-8">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#888888]">
                <span className="text-[#B8FF36]">[03]</span>
                <span>Selected Works</span>
                <span className="h-[1px] w-10 bg-white/15" />
              </div>
              <h2 className="font-display text-4xl xl:text-6xl font-semibold tracking-[-0.04em] text-[#F4F4F0]">
                Featured <span className="text-[#B8FF36]">Projects</span>
              </h2>
            </div>

            <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#888888]">
              <span>Scroll to glide</span>
              <div className="h-[2px] w-28 overflow-hidden bg-white/10">
                <div
                  className="h-full bg-[#B8FF36] transition-all duration-150"
                  style={{ width: `${Math.max(8, scrollPct)}%` }}
                />
              </div>
              <span className="w-9 text-right text-[#F4F4F0] tabular-nums">
                {String(scrollPct).padStart(2, "0")}%
              </span>
            </div>
          </div>

          {/* Horizontal Track */}
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 xl:gap-8 will-change-transform py-3 xl:py-5"
            style={{ width: "max-content" }}
          >
            {PROJECTS.map((project) => (
              <SpotlightCard
                key={project.id}
                tilt
                tiltStrength={4}
                glowOpacity={0.11}
                onClick={() => setSelected(project)}
                data-cursor="view"
                data-cursor-label="CASE"
                className="group flex w-[460px] xl:w-[560px] 2xl:w-[620px] flex-shrink-0 cursor-pointer flex-col border border-white/10 bg-[#0F1116] transition-colors duration-500 hover:border-[#B8FF36]/45"
              >
                {/* Visual stage */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                  <ProjectPreviewFrame project={project} className="h-full w-full" />
                  <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-[#090A0D]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F4F0] backdrop-blur-md">
                    {project.index} / {project.category}
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex flex-1 flex-col justify-between p-5 xl:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl xl:text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F0] transition-colors group-hover:text-[#B8FF36]">
                        {project.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-[#888888]">
                        {project.challenges}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F4F4F0] transition-all duration-300 group-hover:border-[#B8FF36] group-hover:bg-[#B8FF36] group-hover:text-[#090A0D]">
                      <FiMaximize2 className="text-sm" />
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#B8B8B2]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 font-mono text-[10px] text-[#888888]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8FF36] hover:underline"
                    >
                      Live <FiArrowUpRight />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Bottom hint */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#5A5E66]">
            <span>{PROJECTS.length} Real Projects Shipped</span>
            <span>Click any card for project notes &amp; live link</span>
          </div>
        </div>
      )}

      {/* Responsive Grid View (Mobile / Tablet / Standalone / Reduced Motion) */}
      <div
        className={`${
          usePinnedDesktop ? "lg:hidden" : "block"
        } px-5 py-24 sm:px-8 lg:px-14`}
      >
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader
            index="03"
            eyebrow="Selected Works"
            title="Built for speed, clarity and craft."
            titleAs={standalone ? "h1" : "h2"}
            highlightWords={["craft"]}
            description="Every project below reflects real shipped work — click any preview to inspect the engineering challenges and visit the live deployment."
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <motion.article
                key={project.id}
                onClick={() => setSelected(project)}
                data-cursor="view"
                data-cursor-label="CASE"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: (i % 2) * 0.1, duration: 0.65 }}
                className={`group cursor-pointer border border-white/10 bg-[#0F1116] transition-colors duration-300 hover:border-[#B8FF36]/45 ${
                  i % 3 === 0 ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
                }`}
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden border-b border-white/10 ${
                    i % 3 === 0 ? "lg:col-span-7 lg:border-b-0 lg:border-r lg:aspect-auto lg:min-h-[340px]" : ""
                  }`}
                >
                  <ProjectPreviewFrame project={project} className="h-full w-full" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#090A0D]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4F4F0] backdrop-blur-md">
                    {project.index} / {project.category}
                  </span>
                </div>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    i % 3 === 0 ? "lg:col-span-5" : ""
                  }`}
                >
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F0] transition-colors group-hover:text-[#B8FF36]">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#888888]">
                      {project.challenges}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#B8B8B2]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-[#888888] group-hover:text-[#F4F4F0] transition-colors">
                        View Details
                      </span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[#B8FF36] hover:underline"
                      >
                        Live Site <FiArrowUpRight />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            variants={modalBackdropVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              variants={modalPanelVariant}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#0F1116]"
            >
              {/* Modal topbar */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0F1116]/95 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#888888]">
                  <span className="text-[#B8FF36]">[{selected.index}]</span>
                  <span>{selected.category}</span>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F4F4F0] transition-colors hover:border-[#B8FF36] hover:text-[#B8FF36]"
                >
                  <FiX />
                </button>
              </div>

              {/* Modal image */}
              <div className="aspect-[16/9] w-full border-b border-white/10">
                <ProjectPreviewFrame
                  project={selected}
                  zoomOnHover={false}
                  className="h-full w-full"
                />
              </div>

              {/* Modal body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <h3
                    id="project-modal-title"
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F4F4F0]"
                  >
                    {selected.name}
                  </h3>

                  <MagneticButton strength={0.22}>
                    <a
                      href={selected.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#B8FF36] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#090A0D]"
                    >
                      Visit Live Project <FiArrowUpRight />
                    </a>
                  </MagneticButton>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
                    Challenges &amp; Execution
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#D0D0C8]">
                    {selected.challenges}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
                    Technologies Used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-[#B8FF36]/25 bg-[#B8FF36]/[0.06] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#B8FF36]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
