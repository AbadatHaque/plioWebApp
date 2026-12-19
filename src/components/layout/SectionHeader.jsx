import TextReveal from "../animations/TextReveal";
import ScrambleText from "../animations/ScrambleText";

export default function SectionHeader({
  index,
  eyebrow,
  title,
  titleAs = "h2",
  highlightWords = [],
  description,
  align = "left",
}) {
  return (
    <div
      className={`mb-14 md:mb-20 flex flex-col gap-5 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#888888]">
        {index && <span className="text-[#B8FF36]">[{index}]</span>}
        {eyebrow && <ScrambleText text={eyebrow} />}
        <span className="h-[1px] w-10 bg-white/15" />
      </div>

      <TextReveal
        as={titleAs}
        text={title}
        highlightWords={highlightWords}
        className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[0.98] text-[#F4F4F0] max-w-4xl"
      />

      {description && (
        <p className="max-w-xl text-sm sm:text-base text-[#888888] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
