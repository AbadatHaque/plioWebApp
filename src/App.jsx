import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useLenis } from "./hooks/useLenis";
import { useReducedMotionPref } from "./hooks/useReducedMotionPref";
import { usePageSeo } from "./hooks/usePageSeo";
import { soundEngine } from "./utils/soundEngine";
import { ScrollTrigger } from "./animations/gsapConfig";
import CustomCursor from "./components/animations/CustomCursor";
import ScrollProgress from "./components/animations/ScrollProgress";
import Preloader from "./components/animations/Preloader";
import PageTransition from "./components/animations/PageTransition";
import CommandPalette from "./components/animations/CommandPalette";
import DeveloperHud from "./components/animations/DeveloperHud";
import TerminalOverlay from "./components/animations/TerminalOverlay";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import EngineeringLabSection from "./components/sections/EngineeringLabSection";
import SkillsSection from "./components/sections/SkillsSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ServicesSection from "./components/sections/ServicesSection";
import ContactSection from "./components/sections/ContactSection";
import BlogSection from "./components/sections/BlogSection";

const ROUTE_ALIASES = {
  "": "home",
  home: "home",
  about: "about",
  projects: "projects",
  project: "projects",
  lab: "lab",
  skills: "skills",
  skill: "skills",
  services: "services",
  service: "services",
  contact: "contact",
  blog: "blog",
};

const ROUTE_PATHS = {
  home: "/",
  about: "/about",
  projects: "/projects",
  lab: "/lab",
  skills: "/skills",
  services: "/services",
  contact: "/contact",
  blog: "/blog",
};

function parseRoute() {
  if (typeof window === "undefined") return "home";
  const segment = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  return ROUTE_ALIASES[segment] || "home";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(parseRoute);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [blueprint, setBlueprint] = useState(false);
  const [prefilledMessage, setPrefilledMessage] = useState("");
  const [preloaderDone, setPreloaderDone] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      sessionStorage.getItem("abadat-preloaded") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  const prefersReduced = useReducedMotionPref();
  const lenisRef = useLenis(!prefersReduced);

  // Dynamic per-route title, canonical, Open Graph, and Twitter Card SEO
  usePageSeo(currentPage);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    setTimeout(() => ScrollTrigger.refresh(), 100);
  }, []);

  // Sync X-Ray Blueprint Mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("blueprint-mode", blueprint);
    return () => {
      document.documentElement.classList.remove("blueprint-mode");
    };
  }, [blueprint]);

  // Global keyboard shortcuts: Cmd/Ctrl + K (palette), Ctrl/Cmd + ` (terminal)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((open) => !open);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "`") {
        e.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Listen to browser back/forward
  useEffect(() => {
    const onPopState = () => setCurrentPage(parseRoute());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Refresh ScrollTrigger measurements after route transitions and layout changes
  useEffect(() => {
    const timer = setTimeout(() => ScrollTrigger.refresh(), 380);
    let resizeTimer;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 180);
    });
    ro.observe(document.body);
    return () => {
      clearTimeout(timer);
      clearTimeout(resizeTimer);
      ro.disconnect();
    };
  }, [currentPage]);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
  }, [lenisRef, prefersReduced]);

  const navigate = useCallback(
    (page) => {
      const target = ROUTE_ALIASES[page] || "home";
      if (target === currentPage) {
        scrollToTop();
        return;
      }
      setCurrentPage(target);
      const nextPath = ROUTE_PATHS[target] || "/";
      if (window.location.pathname !== nextPath) {
        window.history.pushState(null, "", nextPath);
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    },
    [currentPage, lenisRef, scrollToTop]
  );

  const scrollToProjects = useCallback(() => {
    const el = document.getElementById("projects");
    if (!el) {
      navigate("projects");
      return;
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  }, [lenisRef, navigate, prefersReduced]);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById("contact");
    if (!el) {
      navigate("contact");
      return;
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  }, [lenisRef, navigate, prefersReduced]);

  const handleSelectService = useCallback(
    (svc) => {
      setPrefilledMessage(
        `Hi Abadat, I'd like to discuss ${svc.title} (${svc.price}). Here's a quick overview of my project:`
      );
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleDraftEmail = useCallback(
    (msg) => {
      setPrefilledMessage(msg);
      scrollToContact();
    },
    [scrollToContact]
  );

  const toggleBlueprint = useCallback(() => {
    setBlueprint((b) => {
      const next = !b;
      soundEngine.playToggle(next);
      return next;
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#090A0D] text-[#F4F4F0] selection:bg-[#B8FF36] selection:text-[#090A0D]">
      {/* Subtle film grain overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Adaptive custom cursor (fine pointers only) */}
      <CustomCursor />

      {/* Top electric-lime scroll progress bar */}
      <ScrollProgress />

      {/* Cinematic percentage preloader (runs once per session) */}
      <Preloader onComplete={handlePreloaderComplete} />

      {/* Quick Command Palette (Cmd/Ctrl + K) */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigate}
        onOpenTerminal={() => setTerminalOpen(true)}
        onToggleBlueprint={toggleBlueprint}
      />

      {/* Interactive Hacker Terminal Shell (Ctrl/Cmd + `) */}
      <TerminalOverlay
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onNavigate={navigate}
        onToggleBlueprint={toggleBlueprint}
      />

      {/* Toggleable Live Telemetry HUD, SFX & X-Ray Blueprint Mode */}
      <DeveloperHud
        currentPage={currentPage}
        blueprint={blueprint}
        onToggleBlueprint={toggleBlueprint}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Global Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {/* Main Content with Page Transitions */}
      <main className="relative z-10 min-h-screen">
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <PageTransition routeKey="home">
              <HeroSection
                ready={preloaderDone}
                onExploreProjects={scrollToProjects}
                onContact={scrollToContact}
              />
              <AboutSection />
              <ProjectsSection enableHorizontalPin />
              <EngineeringLabSection onDraftEmail={handleDraftEmail} />
              <SkillsSection />
              <ExperienceSection />
              <ServicesSection
                onNavigateContact={scrollToContact}
                onSelectService={handleSelectService}
              />
              <ContactSection prefilledMessage={prefilledMessage} />
            </PageTransition>
          )}

          {currentPage === "about" && (
            <PageTransition routeKey="about">
              <AboutSection standalone />
              <ExperienceSection />
            </PageTransition>
          )}

          {currentPage === "projects" && (
            <PageTransition routeKey="projects">
              <ProjectsSection standalone enableHorizontalPin={false} />
            </PageTransition>
          )}

          {currentPage === "lab" && (
            <PageTransition routeKey="lab">
              <div className="pt-16">
                <EngineeringLabSection standalone onDraftEmail={handleDraftEmail} />
              </div>
            </PageTransition>
          )}

          {currentPage === "skills" && (
            <PageTransition routeKey="skills">
              <SkillsSection standalone />
            </PageTransition>
          )}

          {currentPage === "services" && (
            <PageTransition routeKey="services">
              <ServicesSection
                standalone
                onNavigateContact={() => navigate("contact")}
                onSelectService={(svc) => {
                  setPrefilledMessage(
                    `Hi Abadat, I'd like to discuss ${svc.title} (${svc.price}). Here's a quick overview of my project:`
                  );
                  navigate("contact");
                }}
              />
            </PageTransition>
          )}

          {currentPage === "contact" && (
            <PageTransition routeKey="contact">
              <ContactSection standalone prefilledMessage={prefilledMessage} />
            </PageTransition>
          )}

          {currentPage === "blog" && (
            <PageTransition routeKey="blog">
              <BlogSection />
            </PageTransition>
          )}
        </AnimatePresence>
      </main>

      {/* Editorial Footer */}
      <Footer onNavigate={navigate} onScrollTop={scrollToTop} />
    </div>
  );
}
