import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGrid, FiActivity, FiX, FiTerminal, FiVolume2, FiVolumeX } from "react-icons/fi";
import { soundEngine } from "../../utils/soundEngine";
import { EXPO_EASE } from "../../animations/motionVariants";

const SECTION_LABELS = [
  { id: "about", label: "02 ABOUT" },
  { id: "projects", label: "03 PROJECTS" },
  { id: "lab", label: "04 ENG LAB" },
  { id: "skills", label: "05 SKILLS" },
  { id: "experience", label: "06 EXPERIENCE" },
  { id: "services", label: "07 SERVICES" },
  { id: "contact", label: "08 CONTACT" },
];

function getISTTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toTimeString().slice(0, 8);
  }
}

export default function DeveloperHud({
  currentPage,
  onOpenTerminal,
  blueprint,
  onToggleBlueprint,
}) {
  const [expanded, setExpanded] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [clock, setClock] = useState(getISTTime);
  const [activeSection, setActiveSection] = useState("01 HERO");
  const [fps, setFps] = useState(60);
  const rafRef = useRef(null);

  const toggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  };

  // Live IST clock only while expanded
  useEffect(() => {
    if (!expanded) return;
    setClock(getISTTime());
    const id = setInterval(() => setClock(getISTTime()), 1000);
    return () => clearInterval(id);
  }, [expanded]);

  // Lightweight FPS sampler only while expanded
  useEffect(() => {
    if (!expanded) return;
    let frames = 0;
    let last = performance.now();

    const loop = (now) => {
      frames += 1;
      if (now - last >= 600) {
        setFps(Math.min(144, Math.round((frames * 1000) / (now - last))));
        frames = 0;
        last = now;
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [expanded]);

  // Active section spy on Home
  useEffect(() => {
    if (currentPage !== "home") {
      setActiveSection(currentPage.toUpperCase());
      return;
    }

    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = "01 HERO";
      for (const s of SECTION_LABELS) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y) {
          current = s.label;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [currentPage]);

  return (
    <div className="fixed bottom-5 left-5 z-[1100] hidden md:flex flex-col items-start gap-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EXPO_EASE }}
            className="w-[260px] border border-white/15 bg-[#090A0D]/92 p-4 backdrop-blur-xl shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8FF36]">
                <FiActivity />
                Dev Telemetry
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Collapse telemetry panel"
                className="text-[#888888] hover:text-[#F4F4F0]"
              >
                <FiX className="text-xs" />
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-[#5A5E66]">SECTION</span>
                <span className="text-[#F4F4F0]">{activeSection}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5A5E66]">JAIPUR IST</span>
                <span className="text-[#F4F4F0] tabular-nums">{clock}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5A5E66]">FRAME RATE</span>
                <span className="text-[#B8FF36] tabular-nums">{fps} FPS</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleBlueprint}
              className={`mt-4 flex w-full items-center justify-center gap-2 rounded-sm border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                blueprint
                  ? "border-[#B8FF36] bg-[#B8FF36] text-[#090A0D] font-semibold"
                  : "border-white/15 bg-white/[0.03] text-[#F4F4F0] hover:border-[#B8FF36]"
              }`}
            >
              <FiGrid />
              {blueprint ? "Exit X-Ray Blueprint" : "X-Ray Blueprint Mode"}
            </button>

            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                onOpenTerminal?.();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F4F0] transition-colors hover:border-[#B8FF36] hover:text-[#B8FF36]"
            >
              <FiTerminal />
              Open Terminal (Ctrl+`)
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact pill triggers */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#090A0D]/85 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F4F0] backdrop-blur-md transition-colors hover:border-[#B8FF36]"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF36] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#B8FF36]" />
          </span>
          <span>{activeSection}</span>
        </button>

        <button
          type="button"
          onClick={onOpenTerminal}
          title="Open Interactive Terminal (Ctrl+`)"
          aria-label="Open Interactive Terminal"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#090A0D]/85 text-[#888888] backdrop-blur-md transition-colors hover:border-[#B8FF36] hover:text-[#B8FF36]"
        >
          <FiTerminal className="text-xs" />
        </button>

        <button
          type="button"
          onClick={toggleSfx}
          title={sfxEnabled ? "Mute UI Micro-Sounds" : "Enable UI Micro-Sounds"}
          aria-label={sfxEnabled ? "Mute UI sound effects" : "Enable UI sound effects"}
          className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
            sfxEnabled
              ? "border-[#B8FF36] bg-[#B8FF36] text-[#090A0D]"
              : "border-white/15 bg-[#090A0D]/85 text-[#888888] hover:border-[#B8FF36] hover:text-[#B8FF36]"
          }`}
        >
          {sfxEnabled ? <FiVolume2 className="text-xs" /> : <FiVolumeX className="text-xs" />}
        </button>

        <button
          type="button"
          onClick={onToggleBlueprint}
          title="Toggle X-Ray Blueprint Mode"
          aria-label="Toggle X-Ray Blueprint Mode"
          className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
            blueprint
              ? "border-[#B8FF36] bg-[#B8FF36] text-[#090A0D]"
              : "border-white/15 bg-[#090A0D]/85 text-[#888888] hover:border-[#B8FF36] hover:text-[#B8FF36]"
          }`}
        >
          <FiGrid className="text-xs" />
        </button>
      </div>
    </div>
  );
}
