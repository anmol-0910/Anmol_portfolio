import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Award, Briefcase, GraduationCap, Sparkles, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import SaturnOrbit3D from "./SaturnOrbit3D";
import portraitImg from "../assets/1000315591.jpeg";
const METRICS = [
  { target: 4, suffix: "+", label: "Full-Stack & Real-Time Projects", decimals: 0 },
  { target: 8.02, suffix: "", label: "B.Tech (Honors) GPA · SSIPMT", decimals: 2 },
  { target: 2026, suffix: "", label: "Unified Mentor Internship", decimals: 0 },
  { target: 1, suffix: "st", label: "AICTE IDEA LAB · Spy Robo", decimals: 0 },
];

const BACKGROUND_TABS = [
  {
    num: "01",
    key: "experience",
    label: "Experience",
    icon: Briefcase,
    role: "Full-Stack Developer Intern",
    org: "Unified Mentor",
    period: "Sep 2026 – 2026",
    summary:
      "Engineered and deployed full-stack web applications—including the Micro-Warehouse Discovery Platform (MicroStore Hub) and Shree Shivay Hospital Portal—using React, Vite, Node.js, Express.js, and MongoDB Atlas.",
    highlights: [
      "Designed RESTful APIs with geospatial radius search, capacity filtering, JWT role-based authentication, and automated booking workflows",
      "Managed end-to-end production deployments across GitHub, Render, and Vercel",
      "Debugged API routing, database schemas, and cross-origin configurations for responsive desktop and mobile experiences",
    ],
  },
  {
    num: "02",
    key: "education",
    label: "Education",
    icon: GraduationCap,
    role: "B.Tech in Computer Science & Engineering",
    org: "Shri Shankaracharya Institute of Professional Management (SSIPMT)",
    period: "2021 – 2025 · GPA 8.02",
    summary:
      "Graduated with Honors in Computer Science & Engineering with strong foundations in full-stack development, databases, APIs, and applied problem-solving, following schooling in Raipur.",
    highlights: [
      "B.Tech in Computer Science & Engineering · SSIPMT (Honors GPA: 8.02, 2021–2025)",
      "Higher Secondary (Class XII) & Secondary (Class X) · Sachdeva International School, Raipur (2017–2020)",
      "Core strengths across Python, JavaScript (ES6+), TypeScript, SQL, React, Node.js, Express.js, and MongoDB",
    ],
  },
  {
    num: "03",
    key: "achievements",
    label: "Achievements",
    icon: Award,
    role: "1st Place — Project Development Competition (Spy Robo)",
    org: "AICTE IDEA LAB · NSS & Startup Club SSIPMT",
    period: "Honours & Leadership",
    summary:
      "Recognized first place for Spy Robo project development at AICTE IDEA LAB, while actively contributing through NSS volunteering and Startup Club SSIPMT.",
    highlights: [
      "First in Project Development Competition (Spy Robo) at AICTE IDEA LAB",
      "National Service Scheme (NSS) Volunteer",
      "Active Member of Startup Club SSIPMT",
    ],
  },
  {
    num: "04",
    key: "competencies",
    label: "Competencies",
    icon: Sparkles,
    role: "Technical Stack, Soft Skills & Languages",
    org: "English · Hindi · Raipur, Chhattisgarh",
    period: "Full-Stack & Data",
    summary:
      "Combine hands-on web engineering and data libraries with collaborative execution, clear communication in English and Hindi, and end-to-end ownership.",
    highlights: [
      "Tech: Python, JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3, React, Node.js, Express.js, RESTful APIs, MongoDB, Git, GitHub, Pandas, NumPy, Docker",
      "Soft Skills: Problem-Solving, End-to-End Ownership, Cross-Functional Collaboration, Adaptability, Attention to Detail",
      "Languages: Fluent in English and Hindi",
    ],
  },
];

function CountUpMetric({ metric }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let raf;

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * metric.target);
      if (p < 1) raf = requestAnimationFrame(step);
      else setVal(metric.target);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, metric.target]);

  const text = metric.decimals > 0 ? val.toFixed(metric.decimals) : Math.round(val).toString();

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -7, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 340, damping: 20 }}
      className="group relative rounded-2xl bg-[#0b0c12] border border-white/[0.08] hover:border-[#4f7df3]/55 hover:shadow-[0_16px_40px_rgba(79,125,243,0.14)] p-6 transition-colors overflow-hidden cursor-default"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(220px_circle_at_50%_0%,rgba(79,125,243,0.18),transparent_75%)]" />
      <div className="relative z-10 text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-white mb-2">
        {text}
        <span className="text-[#7ea2ff] group-hover:text-white transition-colors">
          {metric.suffix}
        </span>
      </div>
      <p className="relative z-10 text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors leading-relaxed">
        {metric.label}
      </p>
    </motion.div>
  );
}

export default function ApproachBackground() {
  const [activeTab, setActiveTab] = useState(0);
  const current = BACKGROUND_TABS[activeTab];
  const ActiveIcon = current.icon;

  return (
    <section className="py-28 md:py-36 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* 3D Saturn Orbit */}
        <SaturnOrbit3D />

        {/* Portrait + Resume Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4, borderColor: "rgba(79, 125, 243, 0.45)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="group rounded-3xl bg-[#0b0c12] border border-white/[0.09] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-colors duration-300"
        >
          <div className="lg:col-span-4 flex justify-center">
            <motion.div
              whileHover={{ scale: 1.04, y: -5 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="relative w-60 sm:w-68 aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 group-hover:border-[#4f7df3]/65 shadow-[0_20px_60px_rgba(0,0,0,0.75)] transition-colors"
            >
              <img
                src={portraitImg}
                alt="Anmol Tiwari portrait"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent opacity-80 group-hover:opacity-45 transition-opacity" />
            </motion.div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-[0.24em] uppercase bg-[#4f7df3]/15 text-[#7ea2ff] border border-[#4f7df3]/30">
                PROFESSIONAL SUMMARY
              </span>
              <span className="text-xs text-zinc-400">{PROFILE.location}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-white group-hover:text-[#9bb6ff] transition-colors">
              {PROFILE.name}
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <motion.a
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-[#4f7df3]/20 border border-white/10 hover:border-[#4f7df3]/50 text-xs font-medium text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-[#4f7df3]/20 border border-white/10 hover:border-[#4f7df3]/50 text-xs font-medium text-white transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </motion.a>
              <motion.span
                whileHover={{ y: -2 }}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                {PROFILE.phone}
              </motion.span>
            </div>
          </div>
        </motion.div>

        {/* Count-Up Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((m) => (
            <CountUpMetric key={m.label} metric={m} />
          ))}
        </div>

        {/* Interactive 01–04 Resume Background Switcher */}
        <div className="relative rounded-3xl bg-[#0b0c12] border border-white/[0.08] p-6 sm:p-10 overflow-hidden">
          <div className="pointer-events-none select-none absolute -right-4 -bottom-8 text-[140px] sm:text-[210px] font-extrabold tracking-[-0.06em] text-white/[0.03] leading-none">
            {current.num}
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500 uppercase mb-2">
                BACKGROUND
              </p>

              {BACKGROUND_TABS.map((tab, idx) => {
                const isActive = idx === activeTab;
                const TabIcon = tab.icon;
                return (
                  <motion.button
                    key={tab.key}
                    whileHover={{ x: 5, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setActiveTab(idx)}
                    className={`group w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                      isActive
                        ? "bg-[#4f7df3]/15 border-[#4f7df3]/55 text-white shadow-[0_0_24px_rgba(79,125,243,0.14)]"
                        : "bg-white/[0.015] border-white/[0.06] text-zinc-400 hover:text-white hover:border-[#4f7df3]/35 hover:bg-white/[0.035]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`text-xs font-mono ${
                          isActive ? "text-[#7ea2ff]" : "text-zinc-600 group-hover:text-[#7ea2ff]"
                        }`}
                      >
                        {tab.num}
                      </span>
                      <span className="text-sm font-semibold">{tab.label}</span>
                    </span>
                    <TabIcon
                      size={15}
                      className={`transition-transform duration-200 group-hover:scale-115 group-hover:rotate-6 ${
                        isActive ? "text-[#7ea2ff]" : "text-zinc-500"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>

            <div className="lg:col-span-8 min-h-[270px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.07] pb-4">
                    <div className="flex items-start gap-3">
                      <motion.div
                        whileHover={{ rotate: 12, scale: 1.08 }}
                        className="mt-1 p-2 rounded-xl bg-[#4f7df3]/15 border border-[#4f7df3]/30 text-[#7ea2ff]"
                      >
                        <ActiveIcon size={18} />
                      </motion.div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-white">
                          {current.role}
                        </h3>
                        <p className="text-sm text-[#7ea2ff] font-medium mt-0.5">
                          {current.org}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08]">
                      {current.period}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {current.summary}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {current.highlights.map((item) => (
                      <motion.li
                        key={item}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.18 }}
                        className="text-sm text-zinc-400 hover:text-zinc-200 flex items-start gap-2.5 transition-colors"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#4f7df3] shrink-0" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}