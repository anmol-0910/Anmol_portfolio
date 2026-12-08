import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import microPortraitImg from "../assets/micro-portrait.png";

const PILLARS = [
  { num: "01", label: "Performance" },
  { num: "02", label: "Clarity" },
  { num: "03", label: "Courage" },
  { num: "04", label: "Leadership" },
];

export default function Portrait3DHero({ onOpenContact, onOpenResume }) {
  const sectionRef = useRef(null);
  const starCanvasRef = useRef(null);
  const pixelCanvasRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [assembled, setAssembled] = useState(false);
  const [imgSrc, setImgSrc] = useState(microPortraitImg);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const smoothX = useSpring(mx, { stiffness: 120, damping: 24, mass: 0.65 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 24, mass: 0.65 });

  const portraitScale = useTransform(smoothX, [0, 1], [1.03, 1.08]);
  const portraitRotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const portraitRotateX = useTransform(smoothY, [0, 1], [4, -4]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  // Real portrait pixel slices fly in from all 4 sides & assemble into full profile (~3.8s)
  useEffect(() => {
    const canvas = pixelCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let rafId;
    let cancelled = false;

    const img = new Image();
    img.src = imgSrc;

    img.onload = () => {
      if (cancelled) return;

      const cw = (canvas.width = canvas.offsetWidth || 760);
      const ch = (canvas.height = canvas.offsetHeight || 780);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = cw / ch;
      let sxBase = 0;
      let syBase = 0;
      let sWidth = img.naturalWidth;
      let sHeight = img.naturalHeight;

      if (imgRatio > boxRatio) {
        sWidth = img.naturalHeight * boxRatio;
        sxBase = (img.naturalWidth - sWidth) / 2;
      } else {
        sHeight = img.naturalWidth / boxRatio;
        syBase = 0;
      }

      const tileSize = 10;
      const cols = Math.ceil(cw / tileSize);
      const rows = Math.ceil(ch / tileSize);

      const totalDuration = 3800;
      const flightDuration = 1650;
      const maxStagger = totalDuration - flightDuration;

      const pieces = [];
      const cx = cw * 0.52;
      const cy = ch * 0.44;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dx = c * tileSize;
          const dy = r * tileSize;
          const dw = Math.min(tileSize, cw - dx);
          const dh = Math.min(tileSize, ch - dy);

          const side = (r * 31 + c * 17 + Math.floor(Math.random() * 4)) % 4;
          let startX = dx;
          let startY = dy;
          const spread = 140 + Math.random() * 340;

          if (side === 0) {
            startX = dx + (Math.random() - 0.5) * 260;
            startY = -spread;
          } else if (side === 1) {
            startX = cw + spread;
            startY = dy + (Math.random() - 0.5) * 260;
          } else if (side === 2) {
            startX = dx + (Math.random() - 0.5) * 260;
            startY = ch + spread;
          } else {
            startX = -spread;
            startY = dy + (Math.random() - 0.5) * 260;
          }

          const distNorm = Math.min(
            1,
            Math.hypot(dx - cx, dy - cy) / Math.hypot(cw * 0.6, ch * 0.6)
          );
          const stagger =
            (distNorm * 0.65 + Math.random() * 0.35) * maxStagger;

          pieces.push({
            sx: sxBase + (dx / cw) * sWidth,
            sy: syBase + (dy / ch) * sHeight,
            sw: (dw / cw) * sWidth,
            sh: (dh / ch) * sHeight,
            dx,
            dy,
            dw,
            dh,
            startX,
            startY,
            stagger,
          });
        }
      }

      const startTime = performance.now();

      const animate = (now) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, cw, ch);

        for (let i = 0; i < pieces.length; i++) {
          const p = pieces[i];
          if (elapsed < p.stagger) continue;

          const rawT = Math.min(1, (elapsed - p.stagger) / flightDuration);
          const ease = 1 - Math.pow(1 - rawT, 4);

          const curX = p.startX + (p.dx - p.startX) * ease;
          const curY = p.startY + (p.dy - p.startY) * ease;

          ctx.globalAlpha = 0.35 + 0.65 * ease;
          ctx.drawImage(
            img,
            p.sx,
            p.sy,
            p.sw,
            p.sh,
            curX,
            curY,
            p.dw + 0.4,
            p.dh + 0.4
          );

          if (rawT < 0.85) {
            ctx.fillStyle = "rgba(147, 197, 253, 0.38)";
            ctx.fillRect(curX, curY, 1.5, 1.5);
          }
        }

        ctx.globalAlpha = 1;

        if (elapsed < totalDuration) {
          rafId = requestAnimationFrame(animate);
        } else {
          setAssembled(true);
        }
      };

      rafId = requestAnimationFrame(animate);
    };

    img.onerror = () => {
      if (imgSrc !== "/portrait.jpeg") {
        setImgSrc("/portrait.jpeg");
      } else {
        setAssembled(true);
      }
    };

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [imgSrc]);

  // Drifting & twinkling starlight inside hero
  useEffect(() => {
    const canvas = starCanvasRef.current;
    if (!canvas || !sectionRef.current) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      if (!sectionRef.current) return;
      canvas.width = sectionRef.current.clientWidth;
      canvas.height = sectionRef.current.clientHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.9 + 0.4,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -Math.random() * 0.26 - 0.06,
      alpha: Math.random() * 0.75 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.008,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (time = 0) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        s.x = (s.x + s.vx + canvas.width) % canvas.width;
        s.y = (s.y + s.vy + canvas.height) % canvas.height;

        const pulse =
          s.alpha *
          (0.6 +
            0.4 * Math.sin(time * 0.002 * (s.twinkleSpeed * 100) + s.phase));

        ctx.save();
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(255, 220, 155, 0.75)";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 232, 188, ${pulse.toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const currentPillar = PILLARS[activeIndex];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{ perspective: "1300px" }}
      className="relative min-h-screen flex items-center bg-transparent text-white overflow-hidden pt-20"
    >
      {/* Right-Side Full Profile Layer */}
      <motion.div
        style={{
          scale: portraitScale,
          rotateY: portraitRotateY,
          rotateX: portraitRotateX,
          transformStyle: "preserve-3d",
        }}
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[64%] z-0 overflow-hidden"
      >
        <img
          src={imgSrc}
          onError={() => setImgSrc("/portrait.jpeg")}
          alt="Anmol Tiwari full profile portrait"
          className={`w-full h-full object-cover object-top contrast-110 brightness-95 transition-opacity duration-500 ${
            assembled ? "opacity-100" : "opacity-0"
          }`}
        />

        {!assembled && (
          <canvas
            ref={pixelCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full contrast-110 brightness-95"
          />
        )}

        {/* Warm Amber & Golden Lighting Wash */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_42%,rgba(245,158,11,0.22),rgba(217,119,6,0.07)_42%,rgba(6,6,8,0.92)_85%)] mix-blend-screen" />

        {/* Left-to-Right Editorial Dark Vignette for Crisp Typography Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050507] to-transparent" />
      </motion.div>

      {/* Hero Drifting & Twinkling Starlight Canvas */}
      <canvas
        ref={starCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-10"
      />

      {/* Foreground Split Content */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-6 py-16">
        <div className="max-w-xl space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-semibold tracking-[0.28em] text-amber-300/90 uppercase"
          >
            01 · FULL-STACK DEVELOPER · RAIPUR, INDIA
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-white leading-[1.04]"
          >
            Anmol Tiwari — building{" "}
            <span className="italic font-serif font-normal text-amber-200">
              scalable systems
            </span>{" "}
            without burnout.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-sm sm:text-base text-zinc-300/90 max-w-md leading-relaxed"
          >
            B.Tech (Honors) CSE graduate crafting end-to-end apps with React,
            Node.js, Express, Python, and MongoDB—from REST APIs and JWT auth
            to production deployment.
          </motion.p>

          {/* Animated Pillar Switcher (01–04) */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {PILLARS.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider transition-all cursor-pointer ${
                      active
                        ? "bg-amber-400/20 text-amber-200 border border-amber-300/50 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                        : "bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white"
                    }`}
                  >
                    <span className="font-mono mr-1.5 opacity-75">
                      {item.num}
                    </span>
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white">
              <span className="text-amber-300/80 font-mono text-sm mr-2">
                {currentPillar.num} /
              </span>
              <span>{currentPillar.label}</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="pt-2 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenContact}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#e67e22] hover:bg-[#f08c32] text-black text-sm font-semibold shadow-[0_0_30px_rgba(230,126,34,0.35)] transition-all cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#4f7df3]/15 hover:bg-[#4f7df3]/25 border border-[#4f7df3]/45 text-xs sm:text-sm font-semibold text-[#b8cdff] hover:text-white shadow-[0_0_24px_rgba(79,125,243,0.18)] transition-all cursor-pointer"
            >
              <FileText size={15} />
              <span>Resume</span>
            </motion.button>

            <motion.a
              whileHover={{ y: -2 }}
              href="#work"
              className="px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs sm:text-sm font-medium text-zinc-100 transition-colors"
            >
              Explore work
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}