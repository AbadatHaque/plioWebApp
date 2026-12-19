import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";
import MagneticButton from "../animations/MagneticButton";
import { EXPO_EASE } from "../../animations/motionVariants";

export default function Navbar({ currentPage, onNavigate, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (key) => {
    setMenuOpen(false);
    onNavigate(key);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[1000] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#090A0D]/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
        style={{ height: "var(--nav-height)" }}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Brand wordmark */}
          <MagneticButton strength={0.2}>
            <button
              onClick={() => handleNav("home")}
              className="group flex items-center gap-2.5 text-left"
              aria-label="Go to homepage"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#B8FF36] transition-transform duration-300 group-hover:scale-125" />
              <span className="font-display text-lg font-semibold tracking-[-0.03em] text-[#F4F4F0]">
                ABADAT
                <span className="font-mono text-xs font-normal tracking-normal text-[#888888] ml-1.5">
                  .dev
                </span>
              </span>
            </button>
          </MagneticButton>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.filter((item) => item.key !== "contact").map((item) => {
              const isActive = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => handleNav(item.key)}
                  className={`relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? "text-[#B8FF36]"
                      : "text-[#888888] hover:text-[#F4F4F0]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-[#B8FF36]/30 bg-[#B8FF36]/[0.07]"
                      transition={{ duration: 0.35, ease: EXPO_EASE }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open quick command palette"
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#888888] transition-colors hover:border-[#B8FF36]/60 hover:text-[#F4F4F0]"
              >
                <span>Search</span>
                <kbd className="rounded border border-white/15 bg-white/[0.04] px-1.5 py-0.5 text-[9px] text-[#B8FF36]">
                  ⌘K
                </kbd>
              </button>
            )}

            <MagneticButton strength={0.22} className="hidden sm:inline-block">
              <button
                onClick={() => handleNav("contact")}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F4F0] transition-all duration-300 hover:border-[#B8FF36] hover:bg-[#B8FF36] hover:text-[#090A0D]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF36] transition-colors duration-300 group-hover:bg-[#090A0D]" />
                <span>Let&apos;s Talk</span>
              </button>
            </MagneticButton>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={`h-[1.5px] w-4 bg-[#F4F4F0] transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.75px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-4 bg-[#F4F4F0] transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Editorial Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.5, ease: EXPO_EASE }}
            className="fixed inset-0 z-[999] flex flex-col justify-between bg-[#090A0D] px-6 pb-10 pt-28 lg:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, i) => {
                const isActive = currentPage === item.key;
                return (
                  <motion.button
                    key={item.key}
                    onClick={() => handleNav(item.key)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.045, duration: 0.45, ease: EXPO_EASE }}
                    className="group flex items-baseline justify-between border-b border-white/[0.08] py-3.5 text-left"
                  >
                    <span
                      className={`font-display text-3xl sm:text-4xl font-medium tracking-tight transition-colors ${
                        isActive ? "text-[#B8FF36]" : "text-[#F4F4F0] group-hover:text-[#B8FF36]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#888888]">{item.index}</span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#F4F4F0] hover:text-[#B8FF36] transition-colors"
              >
                {PROFILE.email}
              </a>
              <div className="flex items-center gap-4">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B8FF36] transition-colors"
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
