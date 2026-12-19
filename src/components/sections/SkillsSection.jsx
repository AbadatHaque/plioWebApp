import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiRedux,
  SiAntdesign,
  SiNx,
  SiVitest,
  SiGit,
  SiGithub,
  SiBitbucket,
  SiJira,
  SiJquery,
  SiWebpack,
  SiFirebase,
} from "react-icons/si";
import {
  FiKey,
  FiGlobe,
  FiDownloadCloud,
  FiPlus,
  FiMinus,
  FiRadio,
  FiActivity,
} from "react-icons/fi";
import { SKILLS } from "../../data/portfolioData";
import SectionHeader from "../layout/SectionHeader";
import { EXPO_EASE } from "../../animations/motionVariants";

const SKILL_ICON_MAP = {
  "React.js": SiReact,
  TypeScript: SiTypescript,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  "HTML & CSS": SiHtml5,
  "Tailwind CSS": SiTailwindcss,
  "Redux Toolkit": SiRedux,
  "Ant Design": SiAntdesign,
  NX: SiNx,
  Vitest: SiVitest,
  Webpack: SiWebpack,
  WebSocket: FiActivity,
  "Server-Sent Events": FiRadio,
  "Firebase FCM": SiFirebase,
  PWA: FiDownloadCloud,
  "REST API": FiGlobe,
  SSO: FiKey,
  Git: SiGit,
  GitHub: SiGithub,
  Bitbucket: SiBitbucket,
  Jira: SiJira,
  jQuery: SiJquery,
};

const CATEGORIES = ["All", "Core", "State", "Styling", "Tooling", "Workflow", "Integration"];

export default function SkillsSection({ standalone = false }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedName, setExpandedName] = useState("React.js");

  const selectFromMarquee = (name) => {
    setActiveCategory("All");
    setExpandedName(name);
    setTimeout(() => {
      const el = document.getElementById(`skill-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const filtered =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((s) => {
          if (activeCategory === "Tooling") {
            return ["Tooling", "Testing", "Platform", "UI Systems"].includes(s.category);
          }
          if (activeCategory === "Core") {
            return ["Core", "Legacy"].includes(s.category);
          }
          return s.category === activeCategory;
        });

  const rowOne = SKILLS.slice(0, 9);
  const rowTwo = SKILLS.slice(9);

  return (
    <section
      id="skills"
      className={`relative overflow-hidden border-t border-white/[0.08] bg-[#090A0D] ${
        standalone ? "pt-36 pb-24 md:pt-44 md:pb-32" : "py-24 md:py-36"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <SectionHeader
          index="05"
          eyebrow="Capabilities & Stack"
          title="Tools I ship production code with."
          titleAs={standalone ? "h1" : "h2"}
          highlightWords={["production"]}
          description="Only technologies used in my actual professional work and shipped portfolio projects."
        />
      </div>

      {/* Infinite Technology Marquee (clickable) */}
      <div className="marquee-container my-10 border-y border-white/10 bg-[#0F1116]/60 py-6 space-y-5">
        <div className="marquee-track flex items-center gap-10">
          {[...rowOne, ...rowOne].map((skill, idx) => {
            const Icon = SKILL_ICON_MAP[skill.name];
            return (
              <button
                type="button"
                key={`r1-${idx}`}
                onClick={() => selectFromMarquee(skill.name)}
                className="group flex items-center gap-3 whitespace-nowrap text-[#F4F4F0]/90 transition-colors hover:text-[#B8FF36]"
              >
                {Icon && <Icon className="text-xl text-[#B8FF36] transition-transform duration-300 group-hover:scale-125" />}
                <span className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em]">
                  {skill.name}
                </span>
                <span className="ml-4 font-mono text-xs text-white/20">✦</span>
              </button>
            );
          })}
        </div>

        <div className="marquee-track-reverse flex items-center gap-10">
          {[...rowTwo, ...rowTwo].map((skill, idx) => {
            const Icon = SKILL_ICON_MAP[skill.name];
            return (
              <button
                type="button"
                key={`r2-${idx}`}
                onClick={() => selectFromMarquee(skill.name)}
                className="group flex items-center gap-3 whitespace-nowrap text-[#888888] transition-colors hover:text-[#B8FF36]"
              >
                {Icon && <Icon className="text-lg text-[#B8FF36]/70 transition-transform duration-300 group-hover:scale-125" />}
                <span className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.03em]">
                  {skill.name}
                </span>
                <span className="ml-4 font-mono text-xs text-white/15">•</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Category Matrix */}
      <div className="mx-auto mt-16 max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-200 ${
                  isActive
                    ? "border-[#B8FF36] bg-[#B8FF36] text-[#090A0D] font-semibold"
                    : "border-white/15 bg-transparent text-[#888888] hover:border-white/35 hover:text-[#F4F4F0]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, idx) => {
              const Icon = SKILL_ICON_MAP[skill.name];
              const isOpen = expandedName === skill.name;
              return (
                <motion.button
                  layout
                  key={skill.name}
                  id={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.02, ease: EXPO_EASE }}
                  onClick={() => setExpandedName(isOpen ? null : skill.name)}
                  className={`group scroll-mt-32 flex flex-col justify-between bg-[#090A0D] p-6 text-left transition-colors duration-300 ${
                    isOpen ? "bg-[#101218] ring-1 ring-inset ring-[#B8FF36]/35" : "hover:bg-[#0F1116]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? "border-[#B8FF36] bg-[#B8FF36] text-[#090A0D]"
                            : "border-white/15 text-[#B8FF36] group-hover:border-[#B8FF36]/50"
                        }`}
                      >
                        {Icon ? <Icon className="text-base" /> : skill.name[0]}
                      </span>
                      <div>
                        <p className="font-display text-lg font-medium tracking-[-0.02em] text-[#F4F4F0]">
                          {skill.name}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5E66]">
                          {skill.category}
                        </p>
                      </div>
                    </div>

                    <span className="text-[#888888] transition-colors group-hover:text-[#B8FF36]">
                      {isOpen ? <FiMinus /> : <FiPlus />}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: EXPO_EASE }}
                        className="overflow-hidden pt-4 text-sm leading-relaxed text-[#A8A8A2]"
                      >
                        {skill.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
