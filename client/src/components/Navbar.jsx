import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "WORK", href: "#work" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3.5 bg-[#050507]/85 backdrop-blur-xl border-b border-white/[0.08]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <motion.a
          whileHover={{ scale: 1.05, x: 2 }}
          whileTap={{ scale: 0.97 }}
          href="#"
          className="text-sm font-extrabold tracking-[0.22em] text-white hover:text-[#7ea2ff] transition-colors"
        >
          ANMOL
        </motion.a>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="group relative text-xs font-medium tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 w-0 h-[1.5px] bg-[#4f7df3] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </nav>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-zinc-300 hover:text-white cursor-pointer"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 pt-4 pb-6 bg-[#050507]/95 border-b border-white/10 flex flex-col gap-4"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-xs tracking-[0.2em] text-zinc-300 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}