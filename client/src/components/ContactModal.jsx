import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Send, Mail } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ContactModal({ open, onClose }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "Full-Stack Web App",
    message: "",
  });

  const emailAddress = "anmoltiwari969@gmail.com";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("sent");
      setForm({
        name: "",
        email: "",
        projectType: "Full-Stack Web App",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#0b0c12] border border-white/10 p-6 sm:p-8 shadow-2xl relative"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.28em] text-[#7ea2ff] uppercase mb-1.5">
                  DIRECT CONTACT
                </p>
                <h3 className="text-2xl font-bold tracking-[-0.03em] text-white">
                  Let's build something solid.
                </h3>
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.09] text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick Copy Email Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] mb-6">
              <div className="flex items-center gap-2.5 text-sm text-zinc-200 truncate">
                <Mail size={15} className="text-[#7ea2ff] shrink-0" />
                <span className="truncate">{emailAddress}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-xs font-medium text-white transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#4f7df3] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#4f7df3] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-1.5">
                  Scope
                </label>
                <select
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0e1018] border border-white/10 focus:border-[#4f7df3] focus:outline-none text-sm text-white"
                >
                  <option>Full-Stack Web App</option>
                  <option>Backend API & Database Architecture</option>
                  <option>Real-Time / Streaming / AI Feature</option>
                  <option>Internship / Role Opportunity</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-1.5">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share goals, timeline, or stack preferences..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#4f7df3] focus:outline-none text-sm text-white placeholder:text-zinc-600 resize-none"
                />
              </div>

              {status === "sent" && (
                <p className="text-xs text-emerald-400">
                  Message received — thank you for reaching out.
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-rose-400">
                  Couldn't reach the server. You can email {emailAddress} directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3 rounded-xl bg-[#4f7df3] hover:bg-[#3d6be4] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send size={15} />
                <span>{status === "sending" ? "Sending..." : "Send Inquiry"}</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}