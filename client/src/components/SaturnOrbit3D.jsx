import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const RING_LAYERS = [
  {
    id: "inner-ring",
    radius: 138,
    duration: 28,
    reverse: false,
    color: "#93c5fd",
    glow: "rgba(147, 197, 253, 0.8)",
    fontSize: 8.5,
    text: "SYSTEM ARCHITECTURE • DISTRIBUTED SYSTEMS • MICROSERVICES • EVENT-DRIVEN • HIGH AVAILABILITY • ",
  },
  {
    id: "mid-ring",
    radius: 172,
    duration: 38,
    reverse: true,
    color: "#fcd34d",
    glow: "rgba(252, 211, 77, 0.85)",
    fontSize: 9.5,
    text: "REACT • NEXT.JS • TYPESCRIPT • NODE.JS • GRAPHQL • REST APIS • POSTGRESQL • REDIS • DOCKER • ",
  },
  {
    id: "outer-ring",
    radius: 208,
    duration: 48,
    reverse: false,
    color: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.8)",
    fontSize: 10.5,
    text: "CLOUD NATIVE • KUBERNETES • CI/CD PIPELINES • ZERO-TRUST SECURITY • EDGE COMPUTING • LOW LATENCY • ",
  },
];

function ConcentricTextRings({ hovered, prefix }) {
  return (
    <svg
      viewBox="0 0 480 480"
      className="w-full h-full overflow-visible"
    >
      <defs>
        {RING_LAYERS.map((ring) => (
          <path
            key={`${prefix}-path-${ring.id}`}
            id={`${prefix}-${ring.id}`}
            d={`
              M 240, 240
              m -${ring.radius}, 0
              a ${ring.radius},${ring.radius} 0 1,1 ${ring.radius * 2},0
              a ${ring.radius},${ring.radius} 0 1,1 -${ring.radius * 2},0
            `}
          />
        ))}
      </defs>

      {/* Subtle Orbital Track Lines */}
      {RING_LAYERS.map((ring) => (
        <circle
          key={`${prefix}-track-${ring.id}`}
          cx="240"
          cy="240"
          r={ring.radius}
          fill="none"
          stroke={ring.color}
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      ))}

      {/* Revolving Glowing Tech Text */}
      {RING_LAYERS.map((ring) => (
        <motion.g
          key={`${prefix}-spin-${ring.id}`}
          style={{ transformOrigin: "240px 240px" }}
          animate={{ rotate: ring.reverse ? -360 : 360 }}
          transition={{
            duration: hovered ? ring.duration * 0.55 : ring.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <text
            fill={ring.color}
            fontSize={ring.fontSize}
            fontWeight="700"
            letterSpacing="0.22em"
            style={{
              filter: `drop-shadow(0 0 6px ${ring.glow})`,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            }}
          >
            <textPath
              href={`#${prefix}-${ring.id}`}
              startOffset="0%"
            >
              {ring.text}
            </textPath>
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

export default function SaturnOrbit3D({
  title = "FULL-STACK & SYSTEMS",
  caption = "Architecture · APIs · UI",
}) {
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smoothX = useSpring(mx, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 22 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1200px" }}
      className="relative flex flex-col items-center justify-center py-20 select-none overflow-hidden"
    >
      {/* Ambient Cosmic Halo */}
      <motion.div
        animate={{
          scale: hovered ? 1.15 : 1,
          opacity: hovered ? 0.9 : 0.55,
        }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute w-80 h-80 sm:w-[460px] sm:h-[460px] rounded-full bg-[radial-gradient(circle,rgba(79,125,243,0.28)_0%,rgba(251,191,36,0.08)_45%,transparent_72%)] blur-2xl"
      />

      {/* 3D Tilted Saturn Stage */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[360px] h-[240px] sm:w-[540px] sm:h-[300px] flex items-center justify-center"
      >
        {/* 1. BACK HALF OF CONCENTRIC TEXT RINGS (Behind Planet Sphere) */}
        <div
          style={{
            transform: "translateZ(-16px) rotateX(73deg) rotateZ(-16deg)",
            transformStyle: "preserve-3d",
          }}
          className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[520px] sm:h-[520px]"
        >
          {/* Top 50% clip sits cleanly behind the planet */}
          <div className="w-full h-1/2 overflow-hidden opacity-75">
            <div className="w-[360px] h-[360px] sm:w-[520px] sm:h-[520px]">
              <ConcentricTextRings hovered={hovered} prefix="back" />
            </div>
          </div>
        </div>

        {/* 2. GAS-GIANT SATURN PLANET SPHERE (Center Z) */}
        <motion.div
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          style={{ transform: "translateZ(12px)" }}
          className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[#2b355c] via-[#0e1324] to-[#04050a] border border-amber-200/20 shadow-[inset_12px_14px_28px_rgba(253,230,138,0.22),inset_-18px_-20px_36px_rgba(0,0,0,0.95),0_0_55px_rgba(79,125,243,0.28)] flex flex-col items-center justify-center text-center px-4 overflow-hidden"
        >
          {/* Atmospheric Gas-Giant Bands */}
          <div className="pointer-events-none absolute inset-x-0 top-5 h-3 bg-amber-200/[0.06] -rotate-12 blur-[1px]" />
          <div className="pointer-events-none absolute inset-x-0 top-11 h-4 bg-[#7ea2ff]/[0.08] -rotate-12 blur-[2px]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-8 h-3 bg-amber-100/[0.04] -rotate-12 blur-[1.5px]" />

          {/* Rim Light */}
          <div className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 rounded-full bg-amber-200/10 blur-md" />

          <span className="relative z-10 text-[9px] font-bold tracking-[0.26em] text-amber-300/90 uppercase mb-1 drop-shadow">
            {title}
          </span>
          <p className="relative z-10 text-xs font-medium text-zinc-100 leading-snug">
            {caption}
          </p>
        </motion.div>

        {/* 3. FRONT HALF OF CONCENTRIC TEXT RINGS (In Front of Planet Sphere) */}
        <div
          style={{
            transform: "translateZ(28px) rotateX(73deg) rotateZ(-16deg)",
            transformStyle: "preserve-3d",
          }}
          className="pointer-events-none z-20 absolute w-[360px] h-[360px] sm:w-[520px] sm:h-[520px]"
        >
          {/* Bottom 50% clip sweeps in front of the planet */}
          <div className="w-full h-1/2 mt-[50%] overflow-hidden">
            <div className="w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] -mt-[50%]">
              <ConcentricTextRings hovered={hovered} prefix="front" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}