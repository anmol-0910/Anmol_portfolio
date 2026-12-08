import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const MANIFESTO_WORDS = [
  "I",
  "architect",
  "end-to-end",
  "web",
  "applications,",
  "RESTful",
  "APIs,",
  "and",
  "responsive",
  "interfaces",
  "built",
  "for",
  "reliable",
  "production",
  "deployment.",
];

const ROW_ONE_TOOLS = [
  "NODE.JS",
  "EXPRESS.JS",
  "PYTHON",
  "FLASK",
  "MONGODB",
  "SQL",
];

const ROW_TWO_TOOLS = [
  "GIT",
  "REACT",
  "TYPESCRIPT",
  "DOCKER",
  "REST APIS",
  "JWT AUTH",
];

function ManifestoWord({ word, index, total, progress }) {
  const start = (index / total) * 0.72;
  const end = start + 0.18;

  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);
  const isAccent = word.toLowerCase().startsWith("deployment");

  return (
    <motion.span
      style={{ opacity, y }}
      whileHover={{ y: -4, scale: 1.04, color: "#9bb6ff" }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`inline-block mr-[0.28em] cursor-default ${
        isAccent ? "text-[#7ea2ff]" : "text-white"
      }`}
    >
      {word}
    </motion.span>
  );
}

function MarqueeTrack({ items, reverse = false, duration = 26 }) {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden py-2 select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-[#050507] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-[#050507] to-transparent z-10" />

      <motion.div
        animate={{
          x: reverse ? ["-33.333%", "0%"] : ["0%", "-33.333%"],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex w-max items-center gap-4"
      >
        {repeated.map((tool, idx) => (
          <motion.div
            key={`${tool}-${idx}`}
            whileHover={{ y: -4, scale: 1.07 }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
            className="group px-5 py-2.5 rounded-full bg-white/[0.025] hover:bg-[#4f7df3]/15 border border-white/[0.08] hover:border-[#4f7df3]/55 hover:shadow-[0_0_24px_rgba(79,125,243,0.22)] text-xs font-semibold tracking-[0.22em] text-zinc-400 hover:text-white transition-all duration-200 flex items-center gap-2.5 cursor-default"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#4f7df3]/60 group-hover:bg-[#7ea2ff] group-hover:scale-150 transition-all" />
            <span>{tool}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function ManifestoMarquee() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"],
  });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-28 md:py-40 px-6 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500 uppercase mb-8">
          MANIFESTO
        </p>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.035em] leading-[1.12] max-w-5xl mb-24">
          {MANIFESTO_WORDS.map((word, i) => (
            <ManifestoWord
              key={`${word}-${i}`}
              word={word}
              index={i}
              total={MANIFESTO_WORDS.length}
              progress={scrollYProgress}
            />
          ))}
        </h2>

        <div className="pt-10 border-t border-white/[0.06]">
          <div className="flex items-center justify-between mb-7">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500 uppercase">
              DEVELOPMENT TOOLKIT
            </span>
            <span className="text-xs text-zinc-500 hidden sm:inline">
              Hover any stack pill to inspect
            </span>
          </div>

          <div className="space-y-3">
            <MarqueeTrack items={ROW_ONE_TOOLS} reverse={false} duration={24} />
            <MarqueeTrack items={ROW_TWO_TOOLS} reverse={true} duration={28} />
          </div>
        </div>
      </div>
    </section>
  );
}