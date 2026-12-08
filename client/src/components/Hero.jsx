import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Hero({ onOpenContact }) {
  const canvasRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 70, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 70, damping: 22 });
  const orbX = useTransform(springX, [-0.5, 0.5], [-34, 34]);
  const orbY = useTransform(springY, [-0.5, 0.5], [-34, 34]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 52 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.6 + 0.15,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.x = (s.x + s.vx + canvas.width) % canvas.width;
        s.y = (s.y + s.vy + canvas.height) % canvas.height;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 205, 255, ${s.alpha})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set(e.clientX / innerWidth - 0.5);
    mouseY.set(e.clientY / innerHeight - 0.5);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <motion.div
        style={{ x: orbX, y: orbY }}
        animate={{
          borderRadius: [
            "46% 54% 62% 38% / 44% 48% 52% 56%",
            "58% 42% 45% 55% / 56% 60% 40% 44%",
            "46% 54% 62% 38% / 44% 48% 52% 56%",
          ],
          rotate: [0, 8, -6, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="orb-glass absolute w-[320px] h-[400px] md:w-[410px] md:h-[500px] pointer-events-none opacity-80"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.04, letterSpacing: "0.32em" }}
          transition={{ duration: 0.4 }}
          className="inline-block text-[11px] font-semibold tracking-[0.28em] text-[#7ea2ff] uppercase mb-5 cursor-default"
        >
          FULL-STACK DEVELOPER · RAIPUR, INDIA
        </motion.p>

        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.045em] text-white leading-[0.98] cursor-default"
          >
            Anmol Tiwari
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -2, color: "#e4e4e7" }}
          transition={{ duration: 0.35 }}
          className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed mb-10 cursor-default"
        >
          Engineering end-to-end web applications, RESTful APIs, JWT auth flows,
          and real-time systems across React, Node.js, Express, Python & MongoDB.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            onClick={onOpenContact}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/[0.06] hover:bg-[#4f7df3] text-white text-sm font-medium border border-white/15 hover:border-[#4f7df3] hover:shadow-[0_0_32px_rgba(79,125,243,0.45)] backdrop-blur-md transition-all duration-300 cursor-pointer"
          >
            <span>Get in touch</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ y: 3 }}
        transition={{ delay: 0.9 }}
        className="absolute bottom-8 flex flex-col items-center gap-2.5"
      >
        <span className="text-[10px] tracking-[0.3em] text-zinc-500">SCROLL</span>
        <div className="w-[1px] h-10 bg-white/10 overflow-hidden relative">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-gradient-to-b from-transparent via-[#4f7df3] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}