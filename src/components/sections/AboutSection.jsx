import { useMemo } from "react";
import { motion } from "framer-motion";
import { JOURNEY, PROFILE } from "../../data/portfolioData";
import SectionHeader from "../layout/SectionHeader";
import ImageReveal from "../animations/ImageReveal";
import TextReveal from "../animations/TextReveal";
import { EXPO_EASE } from "../../animations/motionVariants";
import {
  formatDuration,
  formatYearsDecimal,
  getTotalExperienceMonths,
} from "../../utils/experience";

export default function AboutSection({ standalone = false }) {
  const highlights = useMemo(() => {
    const totalMonths = getTotalExperienceMonths(JOURNEY);
    return [
      {
        value: formatYearsDecimal(totalMonths),
        label: `Years (${formatDuration(totalMonths)})`,
      },
      { value: "03", label: "Companies" },
      { value: "04", label: "Global Markets" },
      { value: "8K", label: "Fields Optimized" },
    ];
  }, []);
  return (
    <section
      id="about"
      className={`relative border-t border-white/[0.08] px-5 sm:px-8 lg:px-14 ${
        standalone ? "pt-36 pb-24 md:pt-44 md:pb-32" : "py-24 md:py-36"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="02"
          eyebrow="About"
          title="Engineering interfaces with editorial precision."
          titleAs={standalone ? "h1" : "h2"}
          highlightWords={["editorial"]}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Portrait column */}
          <div className="lg:col-span-5">
            <div className="group relative border border-white/10 bg-[#0F1116] p-3">
              <ImageReveal
                src={PROFILE.profileImage}
                alt={PROFILE.name}
                parallax
                className="aspect-[4/5] w-full bg-[#090A0D]"
                imgClassName="object-cover object-top grayscale-[20%] contrast-[1.06] transition-all duration-700 group-hover:grayscale-0"
              />

              {/* Caption metadata */}
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]">
                <span>{PROFILE.name}</span>
                <span className="text-[#B8FF36]">{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Editorial copy column */}
          <div className="lg:col-span-7 lg:pl-6 flex flex-col justify-between gap-12">
            <div>
              <TextReveal
                as="h3"
                text="Specialising in React.js, TypeScript, Next.js & scalable SaaS frontend architecture for teams across USA, Ireland, Netherlands and Bangladesh."
                highlightWords={["React.js", "TypeScript", "Next.js"]}
                stagger={0.025}
                duration={0.75}
                className="font-display text-2xl sm:text-3xl md:text-4xl font-medium leading-[1.2] tracking-[-0.03em] text-[#F4F4F0]"
              />

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-white/10 pt-8">
                {PROFILE.aboutParagraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      delay: idx * 0.08,
                      duration: 0.65,
                      ease: EXPO_EASE,
                    }}
                    className="text-sm sm:text-[15px] leading-relaxed text-[#888888]"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Numeric highlights strip */}
            <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
              {highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    delay: 0.12 + idx * 0.07,
                    duration: 0.6,
                    ease: EXPO_EASE,
                  }}
                  className="bg-[#090A0D] p-5 sm:p-6 transition-colors duration-300 hover:bg-[#101218]"
                >
                  <p className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[#B8FF36]">
                    {item.value}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
