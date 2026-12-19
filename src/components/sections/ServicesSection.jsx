import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { SERVICES, PROFILE } from "../../data/portfolioData";
import SectionHeader from "../layout/SectionHeader";
import MagneticButton from "../animations/MagneticButton";
import { EXPO_EASE } from "../../animations/motionVariants";

export default function ServicesSection({
  standalone = false,
  onNavigateContact,
  onSelectService,
}) {
  return (
    <section
      id="services"
      className={`relative border-t border-white/[0.08] bg-[#0F1116]/45 px-5 sm:px-8 lg:px-14 ${
        standalone ? "pt-36 pb-24 md:pt-44 md:pb-32" : "py-24 md:py-36"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="07"
          eyebrow="Freelance Services"
          title="Partnering to build fast, distinctive web products."
          titleAs={standalone ? "h1" : "h2"}
          highlightWords={["distinctive"]}
          description="Frontend and full-stack development engagements tailored around performance, accessibility, and clean code."
        />

        <div className="divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((svc, idx) => (
            <motion.div
              key={svc.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ delay: idx * 0.06, duration: 0.6, ease: EXPO_EASE }}
              className="group relative grid grid-cols-1 gap-5 py-8 transition-colors duration-300 hover:bg-white/[0.02] md:px-4 lg:grid-cols-12 lg:items-center lg:py-10"
            >
              {/* Left accent sweep */}
              <span
                className="absolute bottom-0 left-0 top-0 w-[2px] origin-top scale-y-0 bg-[#B8FF36] transition-transform duration-300 group-hover:scale-y-100"
                aria-hidden="true"
              />

              <div className="font-mono text-xs text-[#B8FF36] lg:col-span-1">
                {svc.index}
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F4F4F0] transition-colors group-hover:text-[#B8FF36]">
                  {svc.title}
                </h3>
              </div>

              <div className="space-y-2 lg:col-span-5">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#A8A8A2]">
                  {svc.description}
                </p>
                <p className="font-mono text-[11px] text-[#5A5E66]">
                  {svc.detail}
                </p>
              </div>

              <div className="flex items-center justify-between lg:col-span-2 lg:flex-col lg:items-end lg:gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F4F4F0]">
                  {svc.price}
                </span>
                {onSelectService ? (
                  <button
                    type="button"
                    onClick={() => onSelectService(svc)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888] transition-colors group-hover:text-[#B8FF36]"
                  >
                    Inquire <FiArrowUpRight />
                  </button>
                ) : (
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `Project Inquiry: ${svc.title}`
                    )}`}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888] transition-colors group-hover:text-[#B8FF36]"
                  >
                    Inquire <FiArrowUpRight />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <p className="text-sm sm:text-base text-[#888888]">
            Need a custom solution or frontend architecture audit?
          </p>
          <MagneticButton strength={0.22}>
            {onNavigateContact ? (
              <button
                onClick={onNavigateContact}
                className="inline-flex items-center gap-2 rounded-full border border-[#B8FF36] bg-[#B8FF36]/10 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8FF36] transition-all duration-300 hover:bg-[#B8FF36] hover:text-[#090A0D]"
              >
                Start a Conversation <FiArrowUpRight />
              </button>
            ) : (
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#B8FF36] bg-[#B8FF36]/10 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B8FF36] transition-all duration-300 hover:bg-[#B8FF36] hover:text-[#090A0D]"
              >
                Start a Conversation <FiArrowUpRight />
              </a>
            )}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
