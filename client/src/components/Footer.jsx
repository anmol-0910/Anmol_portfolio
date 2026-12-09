import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

function GitHubMark({ size = 14, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

function LinkedInMark({ size = 14, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Footer({ onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const rawDigits = (PROFILE.phone || "+91 7999829936").replace(/\D/g, "");
  const whatsappDigits = rawDigits.startsWith("91")
    ? rawDigits
    : `91${rawDigits}`;
  const telHref = `tel:+${whatsappDigits}`;
  const whatsappHref = `https://wa.me/${whatsappDigits}`;

  return (
    <footer
      id="contact"
      className="border-t border-white/[0.08] bg-[#050507] pt-24 pb-12 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4, borderColor: "rgba(79, 125, 243, 0.45)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-gradient-to-br from-[#0e1220] via-[#090b12] to-[#050507] border border-white/10 p-8 sm:p-14 mb-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8 transition-colors"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.28em] text-[#7ea2ff] uppercase mb-3">
              GET IN TOUCH
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white leading-[1.08]">
              Have something in mind?{" "}
              <span className="text-[#7ea2ff]">Let&apos;s build it.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#4f7df3] hover:bg-[#3d6be4] hover:shadow-[0_0_28px_rgba(79,125,243,0.45)] text-white text-sm font-semibold transition-all cursor-pointer"
            >
              <span>Start a conversation</span>
              <ArrowUpRight size={16} />
            </motion.button>
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs sm:text-sm text-zinc-200 transition-colors"
            >
              <Mail size={15} className="text-[#7ea2ff]" />
              <span>{PROFILE.email}</span>
            </motion.a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-14 border-b border-white/[0.06] text-sm">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-zinc-500 uppercase mb-4">
              NAVIGATION
            </p>
            <ul className="space-y-2.5 text-zinc-400">
              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href="#work"
                  className="inline-block hover:text-white transition-colors"
                >
                  Selected Work
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href="#about"
                  className="inline-block hover:text-white transition-colors"
                >
                  Manifesto &amp; Toolkit
                </motion.a>
              </li>
              <li>
                <motion.button
                  whileHover={{ x: 4 }}
                  onClick={onOpenContact}
                  className="inline-block hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </motion.button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-zinc-500 uppercase mb-4">
              CONNECT
            </p>
            <ul className="space-y-3 text-zinc-400">
              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <span className="p-1.5 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.1] border border-white/10 transition-colors">
                    <GitHubMark size={14} className="text-zinc-200" />
                  </span>
                  <span>GitHub (@anmol-0910)</span>
                </motion.a>
              </li>

              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <span className="p-1.5 rounded-lg bg-[#0a66c2]/15 group-hover:bg-[#0a66c2]/25 border border-[#0a66c2]/35 transition-colors">
                    <LinkedInMark size={14} className="text-[#6cb4ff]" />
                  </span>
                  <span>LinkedIn</span>
                </motion.a>
              </li>

              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
                >
                  <span className="p-1.5 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 border border-emerald-400/30 transition-colors">
                    <MessageCircle size={14} className="text-emerald-400" />
                  </span>
                  <span>WhatsApp Chat</span>
                </motion.a>
              </li>

              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={`mailto:${PROFILE.email}`}
                  className="group inline-flex items-center gap-2.5 hover:text-[#8fb0ff] transition-colors"
                >
                  <span className="p-1.5 rounded-lg bg-[#4f7df3]/15 group-hover:bg-[#4f7df3]/25 border border-[#4f7df3]/35 transition-colors">
                    <Mail size={14} className="text-[#7ea2ff]" />
                  </span>
                  <span className="break-all">{PROFILE.email}</span>
                </motion.a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-zinc-500 uppercase mb-4">
              BASE &amp; DIRECT CONTACT
            </p>
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-zinc-300 font-medium">
                <span className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10">
                  <MapPin size={14} className="text-zinc-400" />
                </span>
                <span>{PROFILE.location}</span>
              </div>

              <div>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={telHref}
                  aria-label={`Call ${PROFILE.phone}`}
                  className="group inline-flex items-center gap-2.5 text-zinc-300 hover:text-amber-300 transition-colors"
                >
                  <span className="p-1.5 rounded-lg bg-amber-500/10 group-hover:bg-amber-500/20 border border-amber-400/30 transition-colors">
                    <Phone size={14} className="text-amber-300" />
                  </span>
                  <span className="font-mono text-xs sm:text-sm">
                    {PROFILE.phone}
                  </span>
                </motion.a>
              </div>

              <div className="pt-2 flex items-center gap-2.5">
                <motion.a
                  whileHover={{ y: -2, scale: 1.08 }}
                  href={telHref}
                  title="Call directly"
                  aria-label="Call directly"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-amber-500/15 border border-white/10 hover:border-amber-400/40 text-zinc-300 hover:text-amber-300 transition-colors"
                >
                  <Phone size={16} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2, scale: 1.08 }}
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  title="Chat on WhatsApp"
                  aria-label="Chat on WhatsApp"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/40 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle size={16} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2, scale: 1.08 }}
                  href={`mailto:${PROFILE.email}`}
                  title="Send Email"
                  aria-label="Send Email"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-[#4f7df3]/15 border border-white/10 hover:border-[#4f7df3]/45 text-zinc-300 hover:text-[#7ea2ff] transition-colors"
                >
                  <Mail size={16} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2, scale: 1.08 }}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  title="GitHub"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white transition-colors"
                >
                  <GitHubMark size={16} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2, scale: 1.08 }}
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-[#0a66c2]/20 border border-white/10 hover:border-[#0a66c2]/50 text-zinc-300 hover:text-[#6cb4ff] transition-colors"
                >
                  <LinkedInMark size={16} />
                </motion.a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <motion.button
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}