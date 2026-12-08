import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer({ onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
              <span className="text-[#7ea2ff]">Let's build it.</span>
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
              className="px-5 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs sm:text-sm text-zinc-200 transition-colors"
            >
              {PROFILE.email}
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
                <motion.a whileHover={{ x: 4 }} href="#work" className="inline-block hover:text-white transition-colors">
                  Selected Work
                </motion.a>
              </li>
              <li>
                <motion.a whileHover={{ x: 4 }} href="#about" className="inline-block hover:text-white transition-colors">
                  Manifesto & Toolkit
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
            <ul className="space-y-2.5 text-zinc-400">
              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block hover:text-white transition-colors"
                >
                  GitHub (@anmol-0910)
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block hover:text-white transition-colors"
                >
                  LinkedIn
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 4 }}
                  href={`mailto:${PROFILE.email}`}
                  className="inline-block hover:text-white transition-colors"
                >
                  {PROFILE.email}
                </motion.a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.26em] text-zinc-500 uppercase mb-4">
              BASE & AVAILABILITY
            </p>
            <p className="text-zinc-300 font-medium">{PROFILE.location}</p>
            <p className="text-zinc-500 text-xs mt-1">{PROFILE.phone}</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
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