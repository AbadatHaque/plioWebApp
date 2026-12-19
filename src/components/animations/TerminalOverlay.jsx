import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiTerminal, FiX } from "react-icons/fi";
import { JOURNEY, PROFILE, PROJECTS, SKILLS } from "../../data/portfolioData";
import {
  formatDuration,
  formatPeriodRange,
  getInclusiveMonths,
  getTotalExperienceMonths,
} from "../../utils/experience";
import { soundEngine } from "../../utils/soundEngine";
import { EXPO_EASE, modalBackdropVariant } from "../../animations/motionVariants";

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "exp",
  "saas",
  "skills",
  "projects",
  "contact",
  "resume",
  "github",
  "linkedin",
  "lab",
  "blueprint",
  "sudo hire abadat",
  "clear",
  "exit",
];

const INITIAL_LINES = [
  { type: "accent", text: "ABADAT.DEV // INTERACTIVE SHELL v2.6" },
  { type: "muted", text: 'Type "help" to list commands. Tab to autocomplete. Esc to close.' },
];

export default function TerminalOverlay({
  open,
  onClose,
  onNavigate,
  onToggleBlueprint,
}) {
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const append = (entries) => {
    setLines((prev) => [...prev, ...entries]);
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    soundEngine.playClick();
    setHistory((prev) => [raw, ...prev.slice(0, 29)]);
    setHistIdx(-1);

    const echo = { type: "cmd", text: `visitor@abadat.dev:~$ ${raw}` };

    if (cmd === "clear") {
      setLines(INITIAL_LINES);
      return;
    }

    if (cmd === "exit" || cmd === "quit") {
      onClose();
      return;
    }

    if (cmd === "help") {
      append([
        echo,
        { type: "accent", text: "AVAILABLE COMMANDS:" },
        { type: "text", text: "  whoami             Profile summary & live experience" },
        { type: "text", text: "  exp                Full timeline with live durations" },
        { type: "text", text: "  saas               Product-based SaaS highlights (Sembark)" },
        { type: "text", text: "  skills             Core technologies & stack" },
        { type: "text", text: "  projects           Shipped portfolio projects" },
        { type: "text", text: "  lab                Jump to Interactive Engineering Lab" },
        { type: "text", text: "  blueprint          Toggle X-Ray Blueprint Mode" },
        { type: "text", text: "  contact            Email & social handles" },
        { type: "text", text: "  resume / github / linkedin" },
        { type: "accent", text: "  sudo hire abadat   Try it." },
      ]);
      return;
    }

    if (cmd === "whoami") {
      const total = formatDuration(getTotalExperienceMonths(JOURNEY));
      append([
        echo,
        { type: "accent", text: `${PROFILE.name} — ${PROFILE.role}` },
        { type: "text", text: `Location:   ${PROFILE.location}` },
        { type: "text", text: `Live Exp:   ${total} (excl. 4-mo planned academic sabbatical)` },
        { type: "text", text: `Focus:      React 18, TypeScript, Next.js, Nx, SSE, Performance` },
        { type: "muted", text: `LinkedIn:   https://www.linkedin.com/in/abadat-dev/` },
      ]);
      return;
    }

    if (cmd === "exp" || cmd === "experience") {
      const work = JOURNEY.filter((j) => j.countsTowardExperience);
      append([
        echo,
        { type: "accent", text: "WORK EXPERIENCE (REAL-TIME DURATIONS):" },
        ...work.map((j) => ({
          type: j.isProductSaaS ? "accent" : "text",
          text: `  • ${j.company} — ${j.title} [${formatPeriodRange(j.start, j.end)} · ${formatDuration(
            getInclusiveMonths(j.start, j.end)
          )}]`,
        })),
        {
          type: "muted",
          text: "  • Academic Sabbatical — Aug 2024 – Nov 2024 · 4 mos (Final MCA exams)",
        },
      ]);
      return;
    }

    if (cmd === "saas" || cmd === "sembark") {
      const sembark = JOURNEY.find((j) => j.isProductSaaS);
      append([
        echo,
        { type: "accent", text: "★ PRODUCT-BASED SAAS SPOTLIGHT: SEMBARK TRAVEL SOFTWARE" },
        {
          type: "text",
          text: `  Tenure: ${formatPeriodRange(sembark.start, null)} · ${formatDuration(
            getInclusiveMonths(sembark.start, null)
          )}`,
        },
        ...sembark.highlights.map((h) => ({
          type: "text",
          text: `  → ${h.value} — ${h.label} (${h.note})`,
        })),
      ]);
      return;
    }

    if (cmd === "skills") {
      append([
        echo,
        { type: "accent", text: `VERIFIED SKILLS (${SKILLS.length}):` },
        { type: "text", text: "  " + SKILLS.map((s) => s.name).join(" · ") },
      ]);
      return;
    }

    if (cmd === "projects") {
      append([
        echo,
        { type: "accent", text: `FEATURED PROJECTS (${PROJECTS.length}):` },
        ...PROJECTS.map((p) => ({
          type: "text",
          text: `  [${p.index}] ${p.name} (${p.category}) — ${p.url}`,
        })),
      ]);
      return;
    }

    if (cmd === "contact") {
      append([
        echo,
        { type: "accent", text: "DIRECT CONTACT:" },
        { type: "text", text: `  Email:    ${PROFILE.email}` },
        ...PROFILE.socials.map((s) => ({
          type: "text",
          text: `  ${s.label.padEnd(9)} ${s.url}`,
        })),
      ]);
      return;
    }

    if (cmd === "lab") {
      append([echo, { type: "accent", text: "Opening Interactive Engineering Lab..." }]);
      setTimeout(() => {
        onClose();
        onNavigate("lab");
      }, 280);
      return;
    }

    if (cmd === "blueprint") {
      onToggleBlueprint?.();
      append([echo, { type: "accent", text: "Toggled X-Ray Blueprint Mode." }]);
      return;
    }

    if (cmd === "resume") {
      window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
      append([echo, { type: "accent", text: "Opened resume PDF in a new tab." }]);
      return;
    }

    if (cmd === "github") {
      window.open("https://github.com/AbadatHaque", "_blank", "noopener,noreferrer");
      append([echo, { type: "accent", text: "Opened GitHub profile." }]);
      return;
    }

    if (cmd === "linkedin") {
      window.open("https://www.linkedin.com/in/abadat-dev/", "_blank", "noopener,noreferrer");
      append([echo, { type: "accent", text: "Opened LinkedIn profile." }]);
      return;
    }

    if (cmd === "sudo hire abadat" || cmd === "hire") {
      soundEngine.playSuccess();
      append([
        echo,
        { type: "accent", text: "╔══════════════════════════════════════════════╗" },
        { type: "accent", text: "║  ACCESS GRANTED: GREAT ENGINEERING DECISION  ║" },
        { type: "accent", text: "╚══════════════════════════════════════════════╝" },
        { type: "text", text: `  ✓ Direct email: ${PROFILE.email}` },
        { type: "text", text: `  ✓ Open to:      Product-based SaaS & Senior React roles` },
        { type: "text", text: `  ✓ Status:       Jaipur, India (Open to Bangalore / Remote)` },
      ]);
      return;
    }

    append([
      echo,
      {
        type: "error",
        text: `command not found: "${raw}". Type "help" for available commands.`,
      },
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
        return;
      }
      const next = histIdx - 1;
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    } else if (e.key.length === 1) {
      soundEngine.playKey();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={modalBackdropVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[2600] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive developer terminal"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EXPO_EASE }}
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.focus();
            }}
            className="flex h-[74vh] max-h-[600px] w-full max-w-3xl flex-col overflow-hidden border border-[#B8FF36]/40 bg-[#050608] shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0F1116] px-4 py-3 font-mono text-[11px]">
              <div className="flex items-center gap-2.5 text-[#B8FF36]">
                <FiTerminal />
                <span className="uppercase tracking-[0.16em]">
                  visitor@abadat.dev — interactive shell
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="text-[#888888] transition-colors hover:text-[#B8FF36]"
              >
                <FiX />
              </button>
            </div>

            {/* Quick clickable command pills */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/[0.07] bg-[#090A0D] px-4 py-2">
              {["whoami", "saas", "exp", "skills", "projects", "sudo hire abadat"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runCommand(c)}
                  className="rounded-sm border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-[#A8A8A2] transition-colors hover:border-[#B8FF36]/60 hover:text-[#B8FF36]"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Output area */}
            <div className="flex-1 overflow-y-auto px-5 py-4 font-mono text-xs sm:text-[13px] leading-relaxed space-y-1.5">
              {lines.map((line, i) => (
                <p
                  key={i}
                  className={`whitespace-pre-wrap break-words ${
                    line.type === "accent"
                      ? "text-[#B8FF36]"
                      : line.type === "cmd"
                      ? "text-[#F4F4F0] mt-2"
                      : line.type === "error"
                      ? "text-red-300"
                      : line.type === "muted"
                      ? "text-[#5A5E66]"
                      : "text-[#C8C8C2]"
                  }`}
                >
                  {line.text}
                </p>
              ))}
              <div ref={endRef} />
            </div>

            {/* Prompt input */}
            <div className="flex items-center gap-2 border-t border-white/10 bg-[#090A0D] px-5 py-3.5 font-mono text-xs sm:text-[13px]">
              <span className="text-[#B8FF36] flex-shrink-0">visitor@abadat.dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-[#F4F4F0] placeholder-[#5A5E66] outline-none"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
