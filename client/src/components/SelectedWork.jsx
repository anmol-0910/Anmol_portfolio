import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

function ProjectCard({ project, index }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - py) * 10,
      rotateY: (px - 0.5) * 10,
    });
    setSpot({
      x: px * 100,
      y: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
      className="group relative rounded-2xl bg-[#0b0c12]/80 backdrop-blur-sm border border-white/[0.08] hover:border-[#4f7df3]/55 hover:shadow-[0_20px_50px_rgba(79,125,243,0.16)] flex flex-col justify-between transition-all duration-200 overflow-hidden"
    >
      {/* Interactive Cursor Spotlight */}
      <div
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(79, 125, 243, 0.18), transparent 75%)`,
        }}
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
      />

      {/* Clickable 16:9 Project Cover Banner */}
      <div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title} live deployment`}
          className="relative block aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#07080d]"
        >
          <img
            src={project.coverImage}
            alt={`${project.title} cover preview`}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c12] via-transparent to-transparent opacity-60" />
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-200">
            0{index + 1}
          </span>
        </a>

        {/* Card Body */}
        <div className="relative z-10 p-6 pb-0">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#7ea2ff] group-hover:text-white transition-colors uppercase">
              {project.category}
            </span>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block"
          >
            <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-white mb-2.5 group-hover:translate-x-1 group-hover:text-[#9bb6ff] transition-all duration-200">
              {project.title}
            </h3>
          </a>

          <p className="text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors leading-relaxed mb-6">
            {project.summary}
          </p>
        </div>
      </div>

      {/* Stack Badges & Action Links */}
      <div className="relative z-10 p-6 pt-0 space-y-5">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <motion.span
              key={tech}
              whileHover={{ scale: 1.08, y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="px-2.5 py-1 rounded-md bg-white/[0.03] hover:bg-[#4f7df3]/15 border border-white/[0.07] hover:border-[#4f7df3]/45 text-[10px] font-semibold tracking-[0.16em] text-zinc-400 hover:text-white transition-colors cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:text-[#7ea2ff] transition-colors"
          >
            <span>View Live</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-zinc-500 hover:text-white hover:translate-x-0.5 transition-all"
          >
            Code →
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="py-28 md:py-36 px-6 border-t border-white/[0.06] bg-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500 uppercase mb-3">
              SELECTED WORK
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white">
              Shipped systems & builds.
            </h2>
          </div>
          <motion.a
            whileHover={{ x: 3 }}
            href="https://github.com/anmol-0910"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold tracking-[0.18em] uppercase text-zinc-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <span>All repositories</span>
            <ArrowUpRight size={14} />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}