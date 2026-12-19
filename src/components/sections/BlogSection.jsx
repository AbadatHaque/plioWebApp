import { motion } from "framer-motion";
import SectionHeader from "../layout/SectionHeader";
import { EXPO_EASE } from "../../animations/motionVariants";

export default function BlogSection() {
  return (
    <section className="relative min-h-[75vh] px-5 pt-36 pb-24 sm:px-8 md:pt-44 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="06"
          eyebrow="Journal & Notes"
          title="Thoughts on React, motion & modern frontend."
          titleAs="h1"
          highlightWords={["motion"]}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EXPO_EASE }}
          className="border border-dashed border-white/20 bg-[#0F1116]/60 px-8 py-20 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B8FF36]">
            {"// Coming Soon"}
          </p>
          <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F4F4F0]">
            Articles are currently in draft.
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#888888]">
            Sharing practical notes on React architecture, design systems, and
            the future of web development.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
