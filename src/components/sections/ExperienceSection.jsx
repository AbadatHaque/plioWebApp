import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus, FiMapPin, FiLayers } from "react-icons/fi";
import { JOURNEY } from "../../data/portfolioData";
import SectionHeader from "../layout/SectionHeader";
import SpotlightCard from "../animations/SpotlightCard";
import { gsap } from "../../animations/gsapConfig";
import { useReducedMotionPref } from "../../hooks/useReducedMotionPref";
import { EXPO_EASE } from "../../animations/motionVariants";
import {
  formatDuration,
  formatPeriodRange,
  getInclusiveMonths,
  getTotalExperienceMonths,
} from "../../utils/experience";

const TIMELINE_FILTERS = ["All", "Work", "Education"];

export default function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState(() => new Set(["coreventum"]));
  const [filter, setFilter] = useState("All");
  const timelineRef = useRef(null);
  const lineRef = useRef(null);
  const prefersReduced = useReducedMotionPref();

  const toggleExpanded = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const jumpToEntry = (id) => {
    setFilter("All");
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setTimeout(() => {
      const el = document.getElementById(`exp-${id}`);
      if (el) el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    }, 80);
  };

  // Real-time calculated experience (updates automatically as months pass)
  const {
    totalExpLabel,
    sembark,
    sembarkDuration,
    coreventumDuration,
    restEntries,
    massTotalLabel,
  } = useMemo(() => {
    const now = new Date();
    const totalMonths = getTotalExperienceMonths(JOURNEY, now);
    const featured = JOURNEY.find((item) => item.isProductSaaS);
    const coreventum = JOURNEY.find((item) => item.id === "coreventum");
    const others = JOURNEY.filter((item) => !item.isProductSaaS);
    const sembarkMonths = featured?.start
      ? getInclusiveMonths(featured.start, featured.end, now)
      : 0;
    const coreventumMonths = coreventum?.start
      ? getInclusiveMonths(coreventum.start, coreventum.end, now)
      : 0;
    const massMonths = JOURNEY.filter((item) =>
      item.id.startsWith("mass-")
    ).reduce(
      (sum, item) => sum + getInclusiveMonths(item.start, item.end, now),
      0
    );

    return {
      totalExpLabel: formatDuration(totalMonths),
      sembark: featured,
      sembarkDuration: formatDuration(sembarkMonths),
      coreventumDuration: formatDuration(coreventumMonths),
      restEntries: others,
      massTotalLabel: formatDuration(massMonths),
    };
  }, []);

  useEffect(() => {
    const timeline = timelineRef.current;
    const line = lineRef.current;
    if (!timeline || !line || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );
    }, timeline);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.08] bg-[#090A0D] px-5 py-24 sm:px-8 md:py-36 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="06"
          eyebrow="Experience & Journey"
          title="Chapters that shaped my engineering."
          highlightWords={["engineering"]}
          description="Live, real-time experience timeline featuring my current product-based SaaS role at Sembark Travel Software, prior startup and enterprise work, and academic milestones."
        />

        {/* Real-Time Experience Counter Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
          className="mb-12 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="bg-[#0F1116] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF36] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B8FF36]" />
              </span>
              <span>Total Experience (Live)</span>
            </div>
            <p className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#B8FF36] tabular-nums">
              {totalExpLabel}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#5A5E66]">
              Excludes 4-mo academic sabbatical
            </p>
          </div>

          <button
            type="button"
            onClick={() => jumpToEntry("sembark")}
            className="bg-[#0F1116] p-6 sm:p-7 text-left transition-colors hover:bg-[#14171F]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8FF36]">
              Sembark · Product SaaS
            </p>
            <p className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F4F4F0] tabular-nums">
              {sembarkDuration}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#888888]">
              Jun 2025 – Present · Jaipur
            </p>
          </button>

          <button
            type="button"
            onClick={() => jumpToEntry("coreventum")}
            className="bg-[#0F1116] p-6 sm:p-7 text-left transition-colors hover:bg-[#14171F]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
              Coreventum
            </p>
            <p className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F4F4F0] tabular-nums">
              {coreventumDuration}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#888888]">
              Dec 2024 – May 2025 · New Delhi
            </p>
          </button>

          <button
            type="button"
            onClick={() => jumpToEntry("mass-fulltime")}
            className="bg-[#0F1116] p-6 sm:p-7 text-left transition-colors hover:bg-[#14171F]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
              Mass Software Solutions
            </p>
            <p className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F4F4F0] tabular-nums">
              {massTotalLabel}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#888888]">
              Internship + Full-time · Kolkata
            </p>
          </button>
        </motion.div>

        {/* Flagship Spotlight: Product-Based SaaS Company */}
        {sembark && (
          <SpotlightCard
            id="exp-sembark"
            glowSize={480}
            glowOpacity={0.09}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: EXPO_EASE }}
            className="mb-16 scroll-mt-28 border border-[#B8FF36]/40 bg-[#0F1116] p-6 sm:p-8 lg:p-10"
          >
            {/* Subtle top accent rail */}
            <div
              className="absolute inset-x-0 top-0 h-[2px] bg-[#B8FF36]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-[0.07]"
              style={{
                background: "radial-gradient(circle, #B8FF36 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            {/* Header badges & duration */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#B8FF36] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#090A0D]">
                  <FiLayers className="text-xs" />
                  Product-Based SaaS
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#B8FF36]/35 bg-[#B8FF36]/[0.08] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8FF36]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF36]" />
                  Present
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8A8A2]">
                  {sembark.employmentType} · {sembark.workMode}
                </span>
              </div>

              <div className="text-left sm:text-right font-mono text-xs">
                <p className="text-[#B8FF36] uppercase tracking-[0.14em]">
                  {formatPeriodRange(sembark.start, sembark.end)} · {sembarkDuration}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#888888]">
                  <FiMapPin className="text-[#B8FF36]" />
                  {sembark.location}
                </p>
              </div>
            </div>

            {/* Company & Role */}
            <div className="relative z-10 mt-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F4F4F0]">
                  {sembark.company}
                </h3>
                <p className="mt-2 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#B8FF36]">
                  {sembark.title}
                </p>
              </div>
              <p className="max-w-md text-sm text-[#A8A8A2] leading-relaxed">
                {sembark.smallDesc}
              </p>
            </div>

            {/* 3 Engineering Impact Pillars */}
            {sembark.highlights && (
              <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {sembark.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="border border-white/10 bg-[#090A0D]/70 p-5"
                  >
                    <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#B8FF36]">
                      {h.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#F4F4F0]">
                      {h.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#888888]">
                      {h.note}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Exact LinkedIn Responsibilities */}
            <div className="relative z-10 mt-8 border-t border-white/10 pt-7">
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#888888]">
                Key Engineering Contributions &amp; Impact
              </p>
              <ul className="grid grid-cols-1 gap-x-10 gap-y-4 lg:grid-cols-2">
                {sembark.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4CE]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B8FF36]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags & Skills Note */}
            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap gap-2">
                {sembark.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-[#B8FF36]/25 bg-[#B8FF36]/[0.07] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8FF36]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {sembark.skillsNote && (
                <p className="font-mono text-[11px] text-[#888888]">
                  {sembark.skillsNote}
                </p>
              )}
            </div>
          </SpotlightCard>
        )}

        {/* Rest of Journey Timeline Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {TIMELINE_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "border-[#B8FF36] text-[#090A0D] font-semibold"
                      : "border-white/15 text-[#888888] hover:border-white/35 hover:text-[#F4F4F0]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[#B8FF36]"
                      transition={{ duration: 0.3, ease: EXPO_EASE }}
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              const visibleIds = restEntries
                .filter((item) => {
                  if (filter === "Work") return item.countsTowardExperience;
                  if (filter === "Education")
                    return ["Education", "Training", "Career Break"].includes(item.type);
                  return true;
                })
                .map((i) => i.id);
              const allOpen = visibleIds.every((id) => expandedIds.has(id));
              setExpandedIds(allOpen ? new Set() : new Set(visibleIds));
            }}
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888] transition-colors hover:text-[#B8FF36]"
          >
            {restEntries.every((item) => expandedIds.has(item.id))
              ? "Collapse All"
              : "Expand All"}
          </button>
        </div>

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Background track line */}
          <div
            className="absolute bottom-2 left-2 top-2 w-[1px] bg-white/10 sm:left-3"
            aria-hidden="true"
          />
          {/* Scroll-drawn electric lime line */}
          <div
            ref={lineRef}
            className="absolute bottom-2 left-2 top-2 w-[2px] origin-top bg-[#B8FF36] will-change-transform sm:left-[11.5px]"
            style={{ transform: prefersReduced ? "scaleY(1)" : "scaleY(0)" }}
            aria-hidden="true"
          />

          <div className="divide-y divide-white/10 border-y border-white/10">
            {restEntries
              .filter((item) => {
                if (filter === "Work") return item.countsTowardExperience;
                if (filter === "Education")
                  return ["Education", "Training", "Career Break"].includes(item.type);
                return true;
              })
              .map((item, idx) => {
                const isOpen = expandedIds.has(item.id);
              const rangeLabel = item.start
                ? formatPeriodRange(item.start, item.end)
                : item.timeLabel;
              const durationLabel = item.start
                ? formatDuration(getInclusiveMonths(item.start, item.end))
                : null;
              const isBreak = item.type === "Career Break";

              return (
                <motion.div
                  key={item.id}
                  id={`exp-${item.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ delay: idx * 0.05, duration: 0.6, ease: EXPO_EASE }}
                  className="relative scroll-mt-28"
                >
                  {/* Timeline node */}
                  <span
                    className={`absolute -left-[22px] top-9 h-3 w-3 rounded-full border-2 transition-colors duration-300 sm:-left-[34px] ${
                      isOpen
                        ? "border-[#B8FF36] bg-[#B8FF36]"
                        : isBreak
                        ? "border-white/25 bg-[#14171F]"
                        : "border-white/30 bg-[#090A0D]"
                    }`}
                    aria-hidden="true"
                  />

                  <button
                    onClick={() => toggleExpanded(item.id)}
                    className="group grid w-full grid-cols-1 gap-4 py-7 text-left transition-colors sm:py-8 lg:grid-cols-12 lg:items-start"
                    aria-expanded={isOpen}
                  >
                    {/* Period & duration */}
                    <div className="lg:col-span-3">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#B8FF36]">
                        {rangeLabel}
                      </p>
                      <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                        {durationLabel ? `${durationLabel} · ` : ""}
                        {item.employmentType || item.type}
                      </p>
                    </div>

                    {/* Company & Role */}
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F0] transition-colors group-hover:text-[#B8FF36]">
                          {item.company}
                        </h3>
                        <span className="rounded-sm border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#888888]">
                          {item.type}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#A8A8A2]">
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B8FF36]/90">
                          {item.title}
                        </span>
                        {item.workMode && (
                          <span className="font-mono text-[11px] text-[#5A5E66]">
                            {item.workMode}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#888888]">
                          <FiMapPin className="text-[#B8FF36]" />
                          {item.location}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-[#888888] leading-relaxed">
                        {item.smallDesc}
                      </p>
                    </div>

                    {/* Expand icon */}
                    <div className="flex items-center justify-between lg:col-span-2 lg:justify-end">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888] lg:hidden">
                        {isOpen ? "Hide details" : "Read more"}
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-[#B8FF36] bg-[#B8FF36] text-[#090A0D]"
                            : "border-white/15 text-[#F4F4F0] group-hover:border-[#B8FF36] group-hover:text-[#B8FF36]"
                        }`}
                      >
                        {isOpen ? <FiMinus /> : <FiPlus />}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: EXPO_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12">
                          <div className="hidden lg:col-span-3 lg:block" />
                          <div className="lg:col-span-9 space-y-5 border-t border-white/[0.06] pt-5">
                            {item.bullets && item.bullets.length > 0 ? (
                              <ul className="space-y-3">
                                {item.bullets.map((b, bIdx) => (
                                  <li
                                    key={bIdx}
                                    className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#D4D4CE]"
                                  >
                                    <span
                                      className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#B8FF36]"
                                      aria-hidden="true"
                                    />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#D0D0C8]">
                                {item.fullDesc}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                              <div className="flex flex-wrap gap-2">
                                {item.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-sm border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#B8FF36]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                              {item.skillsNote && (
                                <span className="font-mono text-[11px] text-[#888888]">
                                  {item.skillsNote}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
