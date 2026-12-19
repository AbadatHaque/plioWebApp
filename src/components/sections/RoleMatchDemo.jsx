import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiArrowUpRight, FiTarget } from "react-icons/fi";
import { JOURNEY } from "../../data/portfolioData";
import { formatDuration, getTotalExperienceMonths } from "../../utils/experience";
import MagneticButton from "../animations/MagneticButton";
import { soundEngine } from "../../utils/soundEngine";

const EVIDENCE_INDEX = [
  { key: "react", label: "React 18 / React.js", proof: "Built scalable SaaS features in React 18 at Sembark, dashboards at Coreventum, enterprise UIs at Mass Software." },
  { key: "typescript", label: "TypeScript", proof: "Production TypeScript across Sembark Nx monorepo and Ecommerce Shop." },
  { key: "next.js", label: "Next.js", proof: "SSR, SSG, App Router & Money Trackify fullstack PWA." },
  { key: "nextjs", label: "Next.js", proof: "SSR, SSG, App Router & Money Trackify fullstack PWA." },
  { key: "tailwind", label: "Tailwind CSS", proof: "Responsive design systems across Sembark, Coreventum & personal builds." },
  { key: "nx", label: "Nx Monorepo", proof: "Active contributor in Sembark Travel Software's Nx monorepo." },
  { key: "vitest", label: "Vitest", proof: "Wrote and maintained unit tests for frontend components at Sembark." },
  { key: "sse", label: "Server-Sent Events (SSE)", proof: "Independently built real-time AI travel itinerary streaming via SSE at Sembark." },
  { key: "ai", label: "AI Product Workflows", proof: "End-to-end AI itinerary streaming & AI-assisted hotel contract parsing." },
  { key: "websocket", label: "WebSocket", proof: "Real-time dashboard experience at Coreventum." },
  { key: "webpack", label: "Webpack", proof: "Bundling & production optimization at Coreventum & Mass Software." },
  { key: "redux", label: "Redux Toolkit", proof: "Complex state management & RTK Query across production web apps." },
  { key: "ant design", label: "Ant Design", proof: "Scalable admin dashboards at Coreventum & enterprise apps." },
  { key: "sso", label: "Single Sign-On (SSO)", proof: "Built secure SSO auth flows at Mass Software Solutions." },
  { key: "firebase", label: "Firebase Cloud Messaging", proof: "Real-time push notifications at Mass Software Solutions." },
  { key: "pwa", label: "PWA", proof: "Offline-first experience in Money Trackify & this portfolio." },
  { key: "performance", label: "Performance Optimization", proof: "Optimized 6,000–8,000 input fields by unmounting inactive tab DOM at Sembark." },
  { key: "javascript", label: "JavaScript (ES6+)", proof: "Deep fundamentals across 4+ years of production frontend delivery." },
  { key: "rest", label: "REST APIs", proof: "API integration & sprint collaboration with backend teams." },
  { key: "git", label: "Git / GitHub", proof: "Code reviews, PRs, mentoring junior developers & Agile sprints." },
];

const JD_PRESETS = [
  {
    id: "saas",
    label: "Senior React SaaS",
    text: "React, TypeScript, Nx monorepo, Tailwind CSS, Vitest, REST APIs, Performance Optimization, Git",
  },
  {
    id: "ai",
    label: "AI Product Frontend",
    text: "React, TypeScript, Next.js, AI workflows, SSE, WebSocket, Tailwind CSS, Performance",
  },
  {
    id: "enterprise",
    label: "Enterprise UI Engineer",
    text: "React, TypeScript, Redux Toolkit, Ant Design, Webpack, SSO, Firebase, REST APIs",
  },
];

export default function RoleMatchDemo({ onDraftEmail }) {
  const [jdText, setJdText] = useState(JD_PRESETS[0].text);

  const totalExp = useMemo(
    () => formatDuration(getTotalExperienceMonths(JOURNEY)),
    []
  );

  const { matched, score } = useMemo(() => {
    const lower = jdText.toLowerCase();
    const seen = new Set();
    const hits = [];

    for (const item of EVIDENCE_INDEX) {
      if (lower.includes(item.key) && !seen.has(item.label)) {
        seen.add(item.label);
        hits.push(item);
      }
    }

    // Score derived cleanly from real matched capabilities against input terms
    const computedScore = lower.trim().length < 3
      ? 0
      : Math.min(98, Math.max(hits.length > 0 ? 48 + hits.length * 8 : 0, 0));

    return { matched: hits, score: computedScore };
  }, [jdText]);

  const circumference = 2 * Math.PI * 44;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const handleDraftIntro = () => {
    soundEngine.playSuccess();
    const topSkills = matched.slice(0, 5).map((m) => m.label).join(", ");
    onDraftEmail?.(
      `Hi Abadat, I tested your Role Fit Analyzer for our role (${topSkills || "Frontend Engineer"}). With your ${totalExp} experience and Sembark SaaS work, I'd love to connect!`
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8FF36]">
            100% Client-Side Verified Skill Matcher
          </p>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F0]">
            Paste a Job Description. Check Instant Fit.
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {JD_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setJdText(p.text);
              }}
              className={`rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                jdText === p.text
                  ? "border-[#B8FF36] bg-[#B8FF36]/10 text-[#B8FF36]"
                  : "border-white/15 text-[#888888] hover:text-[#F4F4F0]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Input + Score Ring */}
        <div className="lg:col-span-5 space-y-5">
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            rows={4}
            placeholder="Paste requirements (e.g. React, TypeScript, Next.js, SSE, Nx, Tailwind, Performance)..."
            className="w-full resize-none border border-white/15 bg-[#0F1116] p-4 font-mono text-xs leading-relaxed text-[#F4F4F0] placeholder-[#5A5E66] outline-none transition-colors focus:border-[#B8FF36]"
          />

          <div className="flex items-center gap-5 border border-white/10 bg-[#0F1116] p-5">
            {/* Animated SVG radial meter */}
            <div className="relative h-24 w-24 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="6"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  stroke="#B8FF36"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold text-[#F4F4F0] tabular-nums">
                {score}%
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8FF36]">
                {matched.length} Verified Match{matched.length === 1 ? "" : "es"}
              </p>
              <p className="mt-1 text-sm text-[#D4D4CE]">
                {totalExp} active experience · Product-based SaaS at Sembark.
              </p>
              {onDraftEmail && matched.length > 0 && (
                <div className="mt-3">
                  <MagneticButton strength={0.2}>
                    <button
                      type="button"
                      onClick={handleDraftIntro}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8FF36] hover:underline"
                    >
                      Draft Intro Email <FiArrowUpRight />
                    </button>
                  </MagneticButton>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Matched Evidence List */}
        <div className="lg:col-span-7 border border-white/10 bg-[#050608] p-5 max-h-[320px] overflow-y-auto space-y-3">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
            <FiTarget className="text-[#B8FF36]" />
            <span>Verified Production Proof</span>
          </p>

          {matched.length === 0 ? (
            <p className="py-10 text-center font-mono text-xs text-[#5A5E66]">
              Paste keywords like React, TypeScript, Next.js, SSE, Nx, or Performance.
            </p>
          ) : (
            matched.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0"
              >
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#B8FF36]/15 text-[#B8FF36]">
                  <FiCheck className="text-xs" />
                </span>
                <div>
                  <p className="font-display text-base font-medium text-[#F4F4F0]">
                    {item.label}
                  </p>
                  <p className="text-xs leading-relaxed text-[#888888]">
                    {item.proof}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
