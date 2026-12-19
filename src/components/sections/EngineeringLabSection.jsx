import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlay, FiRotateCcw, FiCpu, FiRadio, FiZap, FiTarget } from "react-icons/fi";
import SectionHeader from "../layout/SectionHeader";
import SpotlightCard from "../animations/SpotlightCard";
import MagneticButton from "../animations/MagneticButton";
import RoleMatchDemo from "./RoleMatchDemo";
import { soundEngine } from "../../utils/soundEngine";
import { EXPO_EASE } from "../../animations/motionVariants";

const CONTRACT_TABS = [
  { id: "locations", label: "Locations", fields: 1120 },
  { id: "hotels", label: "Hotels", fields: 1480 },
  { id: "seasons", label: "Seasons", fields: 960 },
  { id: "rooms", label: "Room Types", fields: 1340 },
  { id: "meals", label: "Meal Plans", fields: 880 },
  { id: "pricing", label: "Pricing", fields: 1420 },
];

const TOTAL_CONTRACT_FIELDS = CONTRACT_TABS.reduce((sum, t) => sum + t.fields, 0);

const ITINERARY_PRESETS = {
  Jaipur: [
    { day: "DAY 01", title: "Pink City Heritage", detail: "Hawa Mahal sunrise → City Palace → Jantar Mantar → Nahargarh sunset." },
    { day: "DAY 02", title: "Forts & Stepwells", detail: "Amber Fort elephant path → Panna Meena Kund → Jal Mahal promenade." },
    { day: "DAY 03", title: "Markets & Craft", detail: "Johari Bazaar → Albert Hall Museum → Rooftop Rajasthani thali." },
  ],
  Goa: [
    { day: "DAY 01", title: "North Coast Drift", detail: "Chapora Fort views → Vagator cove → Anjuna twilight market." },
    { day: "DAY 02", title: "Old Goa Heritage", detail: "Fontainhas walk → Basilica of Bom Jesus → Mandovi river cruise." },
    { day: "DAY 03", title: "South Serenity", detail: "Cabo de Rama cliffs → Palolem bay kayaks → Beachside seafood." },
  ],
  Manali: [
    { day: "DAY 01", title: "Cedar Valley", detail: "Hadimba Temple forest trail → Old Manali cafes → Mall Road evening." },
    { day: "DAY 02", title: "High-Altitude Pass", detail: "Solang Valley → Atal Tunnel drive → Sissu waterfall viewpoint." },
    { day: "DAY 03", title: "Hot Springs & Quiet", detail: "Vashisht village walk → Jogini Falls trek → Mountain bonfire." },
  ],
};

export default function EngineeringLabSection({ onDraftEmail, standalone = false }) {
  const [activeDemo, setActiveDemo] = useState("dom"); // "dom" | "sse" | "match"

  // Demo A: Contract Field DOM Optimization state
  const [optimized, setOptimized] = useState(true);
  const [activeTab, setActiveTab] = useState("pricing");
  const [switchLatency, setSwitchLatency] = useState(4);

  // Demo B: SSE Itinerary Streamer state
  const [city, setCity] = useState("Jaipur");
  const [sseStatus, setSseStatus] = useState("idle"); // idle | connecting | streaming | done
  const [progress, setProgress] = useState(0);
  const [streamedDays, setStreamedDays] = useState([]);
  const [wireEvents, setWireEvents] = useState([]);
  const timersRef = useRef([]);

  const currentTabObj = CONTRACT_TABS.find((t) => t.id === activeTab) || CONTRACT_TABS[0];
  const mountedNodes = optimized ? currentTabObj.fields : TOTAL_CONTRACT_FIELDS;
  const savedPct = Math.round(((TOTAL_CONTRACT_FIELDS - currentTabObj.fields) / TOTAL_CONTRACT_FIELDS) * 100);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    // Simulate realistic switch overhead comparison (illustrative benchmark)
    setSwitchLatency(optimized ? Math.floor(3 + Math.random() * 4) : Math.floor(145 + Math.random() * 65));
  };

  const handleToggleMode = (nextOptimized) => {
    setOptimized(nextOptimized);
    setSwitchLatency(nextOptimized ? 4 : 178);
  };

  const clearStreamTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const resetStream = () => {
    clearStreamTimers();
    setSseStatus("idle");
    setProgress(0);
    setStreamedDays([]);
    setWireEvents([]);
  };

  const startStream = (targetCity = city) => {
    clearStreamTimers();
    const items = ITINERARY_PRESETS[targetCity];
    setSseStatus("connecting");
    setProgress(8);
    setStreamedDays([]);
    setWireEvents([`> GET /api/ai/itinerary?dest=${targetCity} (text/event-stream)`]);

    const t1 = setTimeout(() => {
      setSseStatus("streaming");
      setProgress(24);
      setWireEvents((prev) => [
        ...prev,
        `event: status  data: {"state":"connected","model":"travel-ai"}`,
      ]);
    }, 380);

    const stepTimers = items.map((item, idx) =>
      setTimeout(() => {
        const pct = Math.round(45 + ((idx + 1) / items.length) * 50);
        soundEngine.playChunk();
        setStreamedDays((prev) => [...prev, item]);
        setProgress(pct);
        setWireEvents((prev) => [
          ...prev,
          `event: chunk   data: {"day":"${item.day}","title":"${item.title}"}`,
        ]);
      }, 900 + idx * 720)
    );

    const tEnd = setTimeout(() => {
      setSseStatus("done");
      setProgress(100);
      setWireEvents((prev) => [
        ...prev,
        `event: done    data: {"status":"complete","days":${items.length}}`,
      ]);
    }, 900 + items.length * 720 + 280);

    timersRef.current = [t1, ...stepTimers, tEnd];
  };

  useEffect(() => {
    return () => clearStreamTimers();
  }, []);

  return (
    <section
      id="lab"
      className="relative border-t border-white/[0.08] bg-[#0F1116]/55 px-5 py-24 sm:px-8 md:py-36 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="04"
          eyebrow="Interactive Engineering Lab"
          title="Don't just read the resume. Test the architecture."
          titleAs={standalone ? "h1" : "h2"}
          highlightWords={["architecture"]}
          description="Two live interactive simulations inspired by real production engineering problems I solved at Sembark Travel Software — no mocks, just hands-on UX you can click right now."
        />

        {/* Lab Mode Switcher */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {[
            { id: "dom", label: "01 / 7.2K-Field DOM Optimizer", icon: FiCpu },
            { id: "sse", label: "02 / Live SSE AI Streamer", icon: FiRadio },
            { id: "match", label: "03 / JD Role Fit Analyzer", icon: FiTarget },
          ].map((tab) => {
            const active = activeDemo === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveDemo(tab.id);
                }}
                className={`relative inline-flex items-center gap-2.5 rounded-full border px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "border-[#B8FF36] text-[#090A0D] font-semibold"
                    : "border-white/15 text-[#888888] hover:border-white/35 hover:text-[#F4F4F0]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lab-mode-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-[#B8FF36]"
                    transition={{ duration: 0.3, ease: EXPO_EASE }}
                  />
                )}
                <Icon className="text-sm" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage */}
        <SpotlightCard
          glowSize={520}
          glowOpacity={0.07}
          className="border border-white/15 bg-[#090A0D] p-5 sm:p-8 lg:p-10"
        >
          <AnimatePresence mode="wait">
            {activeDemo === "dom" ? (
              <motion.div
                key="dom-demo"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EXPO_EASE }}
                className="space-y-8"
              >
                {/* Controls Header */}
                <div className="flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8FF36]">
                      Hotel Contract Architecture Simulation
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F0]">
                      Active-Tab Rendering vs Naive Mount
                    </h3>
                  </div>

                  {/* Strategy Toggle */}
                  <div className="inline-flex rounded-full border border-white/15 bg-[#0F1116] p-1">
                    <button
                      type="button"
                      onClick={() => handleToggleMode(false)}
                      className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        !optimized
                          ? "bg-red-500/20 text-red-300 border border-red-400/40"
                          : "text-[#888888] hover:text-[#F4F4F0]"
                      }`}
                    >
                      All Tabs Mounted
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleMode(true)}
                      className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        optimized
                          ? "bg-[#B8FF36] text-[#090A0D] font-semibold"
                          : "text-[#888888] hover:text-[#F4F4F0]"
                      }`}
                    >
                      Unmount Inactive
                    </button>
                  </div>
                </div>

                {/* Live Benchmark Metrics */}
                <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
                  <div className="bg-[#0F1116] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]">
                      Mounted Field Nodes
                    </p>
                    <p
                      className={`mt-2 font-display text-3xl sm:text-4xl font-semibold tabular-nums transition-colors ${
                        optimized ? "text-[#B8FF36]" : "text-red-300"
                      }`}
                    >
                      {mountedNodes.toLocaleString()}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#5A5E66]">
                      of {TOTAL_CONTRACT_FIELDS.toLocaleString()} total contract inputs
                    </p>
                  </div>

                  <div className="bg-[#0F1116] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]">
                      DOM Reduction
                    </p>
                    <p className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F4F4F0] tabular-nums">
                      {optimized ? `-${savedPct}%` : "0%"}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#5A5E66]">
                      {optimized ? "Inactive tabs unmounted cleanly" : "All 6 tabs stay live in DOM"}
                    </p>
                  </div>

                  <div className="bg-[#0F1116] p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]">
                      Simulated Tab Render
                    </p>
                    <p
                      className={`mt-2 font-display text-3xl sm:text-4xl font-semibold tabular-nums ${
                        optimized ? "text-[#B8FF36]" : "text-red-300"
                      }`}
                    >
                      {switchLatency}ms
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#5A5E66]">
                      Illustrative comparison on tab switch
                    </p>
                  </div>
                </div>

                {/* Interactive Tabs */}
                <div>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]">
                    Click any contract tab to inspect live mounted DOM blocks:
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    {CONTRACT_TABS.map((tab) => {
                      const isActive = tab.id === activeTab;
                      const isMounted = isActive || !optimized;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleSelectTab(tab.id)}
                          className={`group flex flex-col justify-between border p-4 text-left transition-all duration-300 ${
                            isActive
                              ? "border-[#B8FF36] bg-[#B8FF36]/[0.09]"
                              : isMounted
                              ? "border-red-400/35 bg-red-500/[0.06]"
                              : "border-white/10 bg-[#0F1116] opacity-55 hover:opacity-100 hover:border-white/30"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isActive
                                  ? "bg-[#B8FF36]"
                                  : isMounted
                                  ? "bg-red-400"
                                  : "bg-white/20"
                              }`}
                            />
                            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#888888]">
                              {isActive ? "ACTIVE" : isMounted ? "MOUNTED" : "UNMOUNTED"}
                            </span>
                          </div>

                          <div className="mt-5">
                            <p className="font-display text-base font-medium text-[#F4F4F0]">
                              {tab.label}
                            </p>
                            <p className="mt-1 font-mono text-[10px] text-[#888888] tabular-nums">
                              {tab.fields.toLocaleString()} inputs
                            </p>
                          </div>

                          {/* Visual density bar */}
                          <div className="mt-3 h-1 w-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full transition-all duration-500 ${
                                isActive
                                  ? "bg-[#B8FF36]"
                                  : isMounted
                                  ? "bg-red-400"
                                  : "bg-transparent"
                              }`}
                              style={{ width: isMounted ? `${Math.round((tab.fields / 1500) * 100)}%` : "0%" }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : activeDemo === "sse" ? (
              <motion.div
                key="sse-demo"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EXPO_EASE }}
                className="space-y-8"
              >
                {/* Controls Header */}
                <div className="flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8FF36]">
                      Server-Sent Events (SSE) Simulation
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F0]">
                      Real-Time AI Travel Itinerary Streamer
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {Object.keys(ITINERARY_PRESETS).map((dest) => (
                      <button
                        key={dest}
                        type="button"
                        onClick={() => {
                          setCity(dest);
                          startStream(dest);
                        }}
                        className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                          city === dest
                            ? "border-[#B8FF36] bg-[#B8FF36]/10 text-[#B8FF36]"
                            : "border-white/15 text-[#888888] hover:text-[#F4F4F0]"
                        }`}
                      >
                        {dest}
                      </button>
                    ))}

                    <MagneticButton strength={0.2}>
                      <button
                        type="button"
                        onClick={() => startStream(city)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#B8FF36] px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#090A0D]"
                      >
                        <FiPlay className="text-xs" />
                        <span>{sseStatus === "streaming" ? "Restart" : "Stream Itinerary"}</span>
                      </button>
                    </MagneticButton>

                    {sseStatus !== "idle" && (
                      <button
                        type="button"
                        onClick={resetStream}
                        aria-label="Reset stream"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#888888] hover:border-[#B8FF36] hover:text-[#B8FF36]"
                      >
                        <FiRotateCcw className="text-xs" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="flex items-center gap-2 text-[#B8FF36]">
                      <FiZap />
                      STATUS: {sseStatus.toUpperCase()}
                    </span>
                    <span className="text-[#F4F4F0] tabular-nums">{progress}%</span>
                  </div>
                  <div className="h-[2px] w-full overflow-hidden bg-white/10">
                    <div
                      className="h-full bg-[#B8FF36] transition-all duration-500 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Split Preview + Wire Inspector */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-3 min-h-[220px]">
                    {streamedDays.length === 0 ? (
                      <div className="flex h-full min-h-[220px] flex-col items-center justify-center border border-dashed border-white/15 bg-[#0F1116]/60 p-8 text-center">
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#888888]">
                          Click &ldquo;Stream Itinerary&rdquo; or pick a destination
                        </p>
                        <p className="mt-2 text-xs text-[#5A5E66]">
                          Simulated SSE chunks render progressively with live progress feedback.
                        </p>
                      </div>
                    ) : (
                      <AnimatePresence>
                        {streamedDays.map((item) => (
                          <motion.div
                            key={`${city}-${item.day}`}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, ease: EXPO_EASE }}
                            className="border border-white/10 bg-[#0F1116] p-5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8FF36]">
                                {item.day} · {city}
                              </span>
                              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#5A5E66]">
                                STREAMED CHUNK
                              </span>
                            </div>
                            <h4 className="mt-1.5 font-display text-xl font-semibold text-[#F4F4F0]">
                              {item.title}
                            </h4>
                            <p className="mt-1 text-sm text-[#A8A8A2]">
                              {item.detail}
                            </p>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    )}
                  </div>

                  {/* Live Wire Inspector */}
                  <div className="lg:col-span-5 flex flex-col border border-white/10 bg-[#050608]">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                      <span>SSE Wire Inspector</span>
                      <span className={sseStatus === "streaming" ? "text-[#B8FF36]" : "text-[#5A5E66]"}>
                        ● {sseStatus === "streaming" ? "LIVE" : "IDLE"}
                      </span>
                    </div>
                    <div className="flex-1 space-y-2 p-4 font-mono text-[11px] leading-relaxed text-[#A8A8A2] overflow-x-auto min-h-[190px]">
                      {wireEvents.length === 0 ? (
                        <p className="text-[#5A5E66]">{"// Waiting for stream connection..."}</p>
                      ) : (
                        wireEvents.map((line, i) => (
                          <p
                            key={i}
                            className={
                              line.startsWith(">")
                                ? "text-[#B8FF36]"
                                : line.includes("done")
                                ? "text-[#F4F4F0]"
                                : "text-[#A8A8A2]"
                            }
                          >
                            {line}
                          </p>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="match-demo"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EXPO_EASE }}
              >
                <RoleMatchDemo onDraftEmail={onDraftEmail} />
              </motion.div>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </section>
  );
}
