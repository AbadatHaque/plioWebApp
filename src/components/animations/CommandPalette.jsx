import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiArrowUpRight,
  FiCopy,
  FiDownload,
  FiCornerDownLeft,
  FiX,
} from "react-icons/fi";
import { NAV_ITEMS, PROFILE, PROJECTS } from "../../data/portfolioData";
import { EXPO_EASE, modalBackdropVariant } from "../../animations/motionVariants";

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  onOpenTerminal,
  onToggleBlueprint,
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navActions = NAV_ITEMS.map((item) => ({
      id: `nav-${item.key}`,
      group: "Navigation",
      label: `Go to ${item.label}`,
      hint: item.index,
      run: () => {
        onNavigate(item.key);
        onClose();
      },
    }));

    const quickActions = [
      {
        id: "act-terminal",
        group: "Interactive",
        label: "Open Interactive Terminal Shell",
        hint: "Ctrl+`",
        icon: FiArrowUpRight,
        run: () => {
          onClose();
          onOpenTerminal?.();
        },
      },
      {
        id: "act-blueprint",
        group: "Interactive",
        label: "Toggle X-Ray Blueprint Mode",
        hint: "Layout",
        icon: FiArrowUpRight,
        run: () => {
          onToggleBlueprint?.();
          onClose();
        },
      },
      {
        id: "act-copy-email",
        group: "Quick Actions",
        label: copiedEmail ? "Email copied to clipboard!" : "Copy email address",
        hint: PROFILE.email,
        icon: FiCopy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 900);
          } catch {
            onClose();
          }
        },
      },
      {
        id: "act-resume",
        group: "Quick Actions",
        label: "Download Resume PDF",
        hint: "PDF",
        icon: FiDownload,
        run: () => {
          const a = document.createElement("a");
          a.href = PROFILE.resumeUrl;
          a.download = "Abadat_Haque_Frontend_Developer_Resume.pdf";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          onClose();
        },
      },
      ...PROFILE.socials.map((s) => ({
        id: `soc-${s.short}`,
        group: "Social",
        label: `Open ${s.label}`,
        hint: "External",
        icon: FiArrowUpRight,
        run: () => {
          window.open(s.url, "_blank", "noopener,noreferrer");
          onClose();
        },
      })),
    ];

    const projectActions = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.name,
      hint: p.category,
      icon: FiArrowUpRight,
      run: () => {
        window.open(p.url, "_blank", "noopener,noreferrer");
        onClose();
      },
    }));

    return [...quickActions, ...navActions, ...projectActions];
  }, [onNavigate, onClose, onOpenTerminal, onToggleBlueprint, copiedEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={modalBackdropVariant}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[2500] flex items-start justify-center bg-black/75 px-4 pt-[14vh] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EXPO_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-white/15 bg-[#0F1116] shadow-2xl"
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <FiSearch className="text-lg text-[#B8FF36]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open project, copy email..."
                className="w-full bg-transparent text-sm sm:text-base text-[#F4F4F0] placeholder-[#5A5E66] outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded border border-white/15 p-1 text-[#888888] transition-colors hover:border-[#B8FF36] hover:text-[#B8FF36]"
              >
                <FiX className="text-sm" />
              </button>
            </div>

            {/* Action list */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center font-mono text-xs text-[#5A5E66]">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const active = idx === selectedIndex;
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={action.run}
                      className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors ${
                        active
                          ? "bg-[#B8FF36] text-[#090A0D]"
                          : "text-[#F4F4F0] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.14em] w-24 flex-shrink-0 ${
                            active ? "text-[#090A0D]/70" : "text-[#5A5E66]"
                          }`}
                        >
                          {action.group}
                        </span>
                        <span className="truncate font-display text-sm sm:text-base font-medium">
                          {action.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 ml-3 flex-shrink-0 font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span
                          className={active ? "text-[#090A0D]/80" : "text-[#888888]"}
                        >
                          {action.hint}
                        </span>
                        {active ? (
                          <FiCornerDownLeft className="text-xs" />
                        ) : (
                          Icon && <Icon className="text-xs text-[#5A5E66]" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#090A0D]/70 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5A5E66]">
              <span>↑↓ Navigate · Enter Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
