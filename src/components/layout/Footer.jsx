import { FiArrowUp } from "react-icons/fi";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";
import MagneticButton from "../animations/MagneticButton";

export default function Footer({ onNavigate, onScrollTop }) {
  return (
    <footer className="relative border-t border-white/10 bg-[#090A0D]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F4F4F0]">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888]">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888]">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className="transition-colors hover:text-[#B8FF36]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <MagneticButton strength={0.3}>
            <button
              onClick={onScrollTop}
              aria-label="Scroll back to top"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F4F4F0] transition-all duration-300 hover:border-[#B8FF36] hover:bg-[#B8FF36] hover:text-[#090A0D]"
            >
              <FiArrowUp className="text-lg" />
            </button>
          </MagneticButton>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5E66]">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F4F4F0]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
