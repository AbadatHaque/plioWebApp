import { useState } from "react";

/**
 * Renders each project screenshot cleanly inside a cohesive dark editorial stage,
 * gracefully handling light-background screenshots and external icon images.
 */
export default function ProjectPreviewFrame({
  project,
  className = "",
  zoomOnHover = true,
}) {
  const [imgError, setImgError] = useState(false);

  const hoverScale = zoomOnHover
    ? "transition-transform duration-700 ease-out group-hover:scale-[1.05]"
    : "";

  if (project.imageMode === "contain-dark") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#101218] ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, rgba(184,255,54,0.35), transparent 62%)",
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-4 p-8 text-center">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className={`h-24 w-24 sm:h-28 sm:w-28 rounded-2xl border border-white/15 bg-[#090A0D] object-contain p-3 shadow-2xl ${hoverScale}`}
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#B8FF36]/40 bg-[#090A0D] font-display text-3xl font-bold text-[#B8FF36]">
              MT
            </div>
          )}
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B8FF36]">
              Offline-First PWA
            </p>
            <p className="font-display text-lg font-medium text-[#F4F4F0]">
              {project.name}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (project.imageMode === "browser-light") {
    return (
      <div
        className={`relative flex flex-col overflow-hidden bg-[#12151C] p-3 sm:p-4 ${className}`}
      >
        <div className="flex h-full flex-col overflow-hidden rounded-md border border-white/10 bg-[#090A0D] shadow-2xl">
          {/* Minimal dark browser topbar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#14171F] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-[#B8FF36]/60" />
            </div>
            <span className="truncate font-mono text-[9px] text-[#888888] ml-3">
              {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
          </div>
          <div className="relative flex-1 overflow-hidden bg-[#F4F4F0]">
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              className={`h-full w-full object-cover object-top ${hoverScale}`}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#101218] ${className}`}>
      <img
        src={project.image}
        alt={project.name}
        loading="lazy"
        className={`h-full w-full object-cover object-center ${hoverScale}`}
      />
    </div>
  );
}
