import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "emailjs-com";
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from "react-icons/fi";
import { EMAILJS_CONFIG, PROFILE } from "../../data/portfolioData";
import TextReveal from "../animations/TextReveal";
import MagneticButton from "../animations/MagneticButton";
import { EXPO_EASE } from "../../animations/motionVariants";

export default function ContactSection({ standalone = false, prefilledMessage = "" }) {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledMessage) {
      setFormState((prev) => ({ ...prev, message: prefilledMessage }));
      setStatus("idle");
      setErrorMsg("");
    }
  }, [prefilledMessage]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formState;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email address, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    emailjs
      .send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        { name: name.trim(), email: email.trim(), message: message.trim() },
        EMAILJS_CONFIG.userId
      )
      .then(() => {
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("Email sending failed:", error);
        setStatus("error");
        setErrorMsg("Failed to send message. Please try again or email directly.");
      });
  };

  return (
    <section
      id="contact"
      className={`relative overflow-hidden border-t border-white/[0.08] bg-[#090A0D] px-5 sm:px-8 lg:px-14 ${
        standalone ? "pt-36 pb-24 md:pt-44 md:pb-32" : "py-24 md:py-36"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top label */}
        <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#888888]">
          <span className="text-[#B8FF36]">[08]</span>
          <span>Get In Touch</span>
          <span className="h-[1px] w-10 bg-white/15" />
        </div>

        {/* Oversized LET'S TALK + Rotating decorative emblem */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between border-b border-white/10 pb-14 md:pb-20">
          <div>
            <TextReveal
              as={standalone ? "h1" : "h2"}
              mode="chars"
              text="LET'S TALK"
              highlightWords={["TALK"]}
              stagger={0.04}
              duration={0.95}
              className="font-display text-[clamp(3.4rem,11.5vw,10.5rem)] font-bold leading-[0.88] tracking-[-0.05em] text-[#F4F4F0]"
            />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton strength={0.22}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor="view"
                  data-cursor-label="MAIL"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 font-mono text-xs sm:text-sm text-[#F4F4F0] transition-all duration-300 hover:border-[#B8FF36] hover:bg-[#B8FF36] hover:text-[#090A0D]"
                >
                  <span>{PROFILE.email}</span>
                  <FiArrowUpRight className="text-base" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <button
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888] transition-colors hover:border-[#B8FF36] hover:text-[#B8FF36]"
                >
                  {copied ? (
                    <>
                      <FiCheck className="text-[#B8FF36]" />
                      <span className="text-[#B8FF36]">Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </MagneticButton>
            </div>
          </div>

          {/* Rotating decorative emblem */}
          <div className="hidden lg:flex h-36 w-36 flex-shrink-0 items-center justify-center rounded-full border border-white/10">
            <svg
              viewBox="0 0 120 120"
              className="h-28 w-28 animate-slow-spin text-[#B8FF36]"
              aria-hidden="true"
            >
              <g fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="60" y1="8" x2="60" y2="112" />
                <line x1="8" y1="60" x2="112" y2="60" />
                <line x1="23" y1="23" x2="97" y2="97" />
                <line x1="97" y1="23" x2="23" y2="97" />
                <circle cx="60" cy="60" r="14" fill="#090A0D" />
                <circle cx="60" cy="60" r="4" fill="currentColor" />
              </g>
            </svg>
          </div>
        </div>

        {/* Form & Direct Details */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8">
            <p className="max-w-md text-base leading-relaxed text-[#A8A8A2]">
              Have a project in mind, a freelance brief, or a frontend role to
              discuss? Send a note directly and I&apos;ll get back to you as soon
              as possible.
            </p>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5A5E66]">
                  Based In
                </p>
                <p className="mt-1 font-display text-lg text-[#F4F4F0]">
                  {PROFILE.location} (Remote Worldwide)
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5A5E66]">
                  Socials
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {PROFILE.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4F0] transition-colors hover:border-[#B8FF36] hover:text-[#B8FF36]"
                    >
                      {s.label}
                      <FiArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 space-y-7 border border-white/10 bg-[#0F1116] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
                  01 / Full Name
                </span>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="mt-2.5 w-full border-b border-white/20 bg-transparent pb-3 text-base text-[#F4F4F0] placeholder-[#5A5E66] outline-none transition-colors focus:border-[#B8FF36]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
                  02 / Email Address
                </span>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="mt-2.5 w-full border-b border-white/20 bg-transparent pb-3 text-base text-[#F4F4F0] placeholder-[#5A5E66] outline-none transition-colors focus:border-[#B8FF36]"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888]">
                03 / Message
              </span>
              <textarea
                name="message"
                rows={4}
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline, or opportunity..."
                required
                className="mt-2.5 w-full resize-none border-b border-white/20 bg-transparent pb-3 text-base text-[#F4F4F0] placeholder-[#5A5E66] outline-none transition-colors focus:border-[#B8FF36]"
              />
            </label>

            <AnimatePresence>
              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EXPO_EASE }}
                  className="border border-[#B8FF36]/40 bg-[#B8FF36]/10 px-4 py-3 font-mono text-xs text-[#B8FF36]"
                  role="status"
                >
                  Message sent successfully! I&apos;ll reply soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EXPO_EASE }}
                  className="border border-red-400/40 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-300"
                  role="alert"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="pt-2">
              <MagneticButton strength={0.2}>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#B8FF36] px-8 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#090A0D] transition-all duration-300 hover:scale-[1.02] disabled:opacity-60"
                >
                  <span>
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </span>
                  <FiSend className="text-sm" />
                </button>
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
