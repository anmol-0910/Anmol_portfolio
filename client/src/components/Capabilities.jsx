import { motion } from "framer-motion";
import { CAPABILITIES } from "../data/portfolioData";

export default function Capabilities() {
  return (
    <section className="py-24 md:py-32 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500 uppercase mb-3">
            CAPABILITIES
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white">
            What I build and ship.
          </h2>
        </div>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ x: 6, backgroundColor: "rgba(79, 125, 243, 0.04)" }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="group py-7 md:py-8 px-2 md:px-4 grid grid-cols-12 items-center gap-4 transition-colors cursor-default"
            >
              <div className="col-span-2 sm:col-span-1 text-xs font-mono tracking-[0.2em] text-zinc-500 group-hover:text-[#7ea2ff] transition-colors">
                {cap.num}
              </div>

              <div className="col-span-10 sm:col-span-5">
                <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white group-hover:translate-x-1.5 group-hover:text-[#9bb6ff] transition-all duration-200">
                  {cap.title}
                </h3>
              </div>

              <div className="col-span-12 sm:col-span-4 text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">
                {cap.detail}
              </div>

              <div className="col-span-12 sm:col-span-2 flex sm:justify-end flex-wrap gap-1.5">
                {cap.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{ scale: 1.08, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wider text-zinc-400 bg-white/[0.03] border border-white/[0.07] group-hover:border-[#4f7df3]/45 group-hover:text-zinc-200 transition-colors"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}