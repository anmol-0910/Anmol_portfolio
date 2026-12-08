import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  Inbox,
  MessageSquare,
  Search,
  Copy,
  Check,
  Mail,
  Trash2,
  UserCheck,
  Sparkles,
  Lock,
  Unlock,
  ShieldCheck,
} from "lucide-react";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const OWNER_PASSKEY = import.meta.env.VITE_ADMIN_CHAT_KEY || "7999829936";
const STORAGE_KEY = "anmol_portfolio_chat_engine_v1";
const SESSION_KEY = "anmol_portfolio_visitor_session_v1";
const OWNER_AUTH_KEY = "anmol_portfolio_owner_unlocked_v1";

const QUICK_PROMPTS = [
  "Full-stack & AI/ML stack?",
  "Tell me about MicroStore Hub & Little Steps",
  "Open to freelance or full-time roles?",
  "Share resume & GitHub links",
];

function getOrCreateSessionId() {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `visitor_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

function generateAssistantReply(text) {
  const q = text.toLowerCase();

  if (
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("react") ||
    q.includes("python")
  ) {
    return "I build full-stack applications and applied AI/ML tools using React, Vite, Framer Motion, Angular, Node.js, Express.js, Python, Flask, SQL, and MongoDB Atlas—deployed on Vercel and Render.";
  }

  if (
    q.includes("project") ||
    q.includes("microstore") ||
    q.includes("little steps") ||
    q.includes("rail") ||
    q.includes("wall")
  ) {
    return "My four core shipped projects are Little Steps (24×7 childcare discovery), MicroStore Hub (MERN micro-warehouse platform with geospatial search & JWT roles), Railway Announcement Engine (Flask + React multilingual audio synthesis), and Smart Wall Paint Visualizer (Angular + HTML5 Canvas).";
  }

  if (
    q.includes("role") ||
    q.includes("hire") ||
    q.includes("freelance") ||
    q.includes("intern") ||
    q.includes("job")
  ) {
    return "I'm a B.Tech (Honors) CSE graduate based in Raipur, India, open to full-stack software developer roles and freelance technical builds. Leave your email and project details here or reach me directly at anmoltiwari969@gmail.com.";
  }

  if (
    q.includes("resume") ||
    q.includes("github") ||
    q.includes("portfolio") ||
    q.includes("link")
  ) {
    return "You can explore my GitHub at github.com/anmol-0910, portfolio at anmol-0910.github.io, and open my Resume directly from the hero section.";
  }

  return "Thanks for reaching out! Your message has been delivered to Anmol. Include your email if you'd like a direct reply.";
}

export default function DirectChatModal({ open, onClose }) {
  const [sessionId] = useState(() => getOrCreateSessionId());
  const [isOwnerUnlocked, setIsOwnerUnlocked] = useState(
    () => sessionStorage.getItem(OWNER_AUTH_KEY) === "true"
  );
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [passkeyInput, setPasskeyInput] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState("chat"); // "chat" | "inbox"
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [draft, setDraft] = useState("");
  const [ownerReplyDraft, setOwnerReplyDraft] = useState("");
  const [selectedSession, setSelectedSession] = useState(sessionId);
  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const [allMessages, setAllMessages] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: "init-welcome",
        sessionId,
        senderName: "Anmol Tiwari",
        senderEmail: "anmoltiwari969@gmail.com",
        senderRole: "anmol",
        text: "Hey! I'm Anmol Tiwari. Ask a question about my stack or leave your message below to connect directly.",
        createdAt: new Date().toISOString(),
        readByOwner: true,
      },
    ];
  });

  const messagesEndRef = useRef(null);

  // Keyboard shortcut Ctrl+Shift+A to toggle owner unlock prompt
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        if (!isOwnerUnlocked) {
          setShowAuthPrompt((prev) => !prev);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, isOwnerUnlocked]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allMessages));
    } catch {
      // ignore storage quota errors
    }
  }, [allMessages]);

  // Fetch messages from backend: all threads if owner unlocked, otherwise only current visitor session
  useEffect(() => {
    if (!API_BASE || !open) return;
    let active = true;

    const url = isOwnerUnlocked
      ? `${API_BASE}/api/chat/messages?all=true`
      : `${API_BASE}/api/chat/messages?sessionId=${encodeURIComponent(
          sessionId
        )}`;

    fetch(url, {
      headers: isOwnerUnlocked ? { "x-admin-key": OWNER_PASSKEY } : {},
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((rows) => {
        if (!active || !Array.isArray(rows) || rows.length === 0) return;
        const normalized = rows
          .map((r) => ({
            id: r._id || r.id,
            sessionId: r.sessionId,
            senderName: r.senderName || "Visitor",
            senderEmail: r.senderEmail || "",
            senderRole: r.senderRole || "visitor",
            text: r.text,
            createdAt: r.createdAt || new Date().toISOString(),
            readByOwner: Boolean(r.readByOwner),
          }))
          .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

        setAllMessages(normalized);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [open, isOwnerUnlocked, sessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allMessages, activeTab, selectedSession, isTyping, open]);

  // Visitors ONLY ever see their own session thread
  const visibleChatMessages = useMemo(() => {
    const target = isOwnerUnlocked ? selectedSession : sessionId;
    return allMessages.filter((m) => m.sessionId === target);
  }, [allMessages, isOwnerUnlocked, selectedSession, sessionId]);

  // Owner-only grouped threads
  const userThreads = useMemo(() => {
    if (!isOwnerUnlocked) return [];
    const map = new Map();
    for (const msg of allMessages) {
      if (!map.has(msg.sessionId)) {
        map.set(msg.sessionId, {
          sessionId: msg.sessionId,
          senderName: msg.senderName || "Visitor",
          senderEmail: msg.senderEmail || "",
          messages: [],
          unreadCount: 0,
          lastAt: msg.createdAt,
        });
      }
      const entry = map.get(msg.sessionId);
      entry.messages.push(msg);
      if (msg.senderName && msg.senderRole === "visitor") {
        entry.senderName = msg.senderName;
      }
      if (msg.senderEmail && msg.senderRole === "visitor") {
        entry.senderEmail = msg.senderEmail;
      }
      if (msg.senderRole === "visitor" && !msg.readByOwner) {
        entry.unreadCount += 1;
      }
      if (new Date(msg.createdAt) > new Date(entry.lastAt)) {
        entry.lastAt = msg.createdAt;
      }
    }

    return Array.from(map.values())
      .filter((t) => t.messages.some((m) => m.senderRole === "visitor"))
      .filter((t) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          t.senderName.toLowerCase().includes(q) ||
          t.senderEmail.toLowerCase().includes(q) ||
          t.messages.some((m) => m.text.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => new Date(b.lastAt) - new Date(a.lastAt));
  }, [allMessages, isOwnerUnlocked, searchQuery]);

  const totalUnreadUserMessages = useMemo(() => {
    if (!isOwnerUnlocked) return 0;
    return allMessages.filter(
      (m) => m.senderRole === "visitor" && !m.readByOwner
    ).length;
  }, [allMessages, isOwnerUnlocked]);

  const handleUnlockSubmit = (e) => {
    e.preventDefault();
    if (passkeyInput.trim() === OWNER_PASSKEY) {
      setIsOwnerUnlocked(true);
      sessionStorage.setItem(OWNER_AUTH_KEY, "true");
      setShowAuthPrompt(false);
      setPasskeyInput("");
      setAuthError("");
      setActiveTab("inbox");
    } else {
      setAuthError("Invalid owner passkey.");
    }
  };

  const handleLockOwner = () => {
    setIsOwnerUnlocked(false);
    sessionStorage.removeItem(OWNER_AUTH_KEY);
    setActiveTab("chat");
    setSelectedSession(sessionId);
  };

  const persistToBackend = async (payload, asOwner = false) => {
    if (!API_BASE) return;
    try {
      await fetch(`${API_BASE}/api/chat/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(asOwner ? { "x-admin-key": OWNER_PASSKEY } : {}),
        },
        body: JSON.stringify(payload),
      });
    } catch {
      // ignore offline error
    }
  };

  const handleSendVisitorMessage = (presetText) => {
    const content = (presetText ?? draft).trim();
    if (!content) return;

    const visitorMsg = {
      id: `msg_${Date.now()}_v`,
      sessionId,
      senderName: senderName.trim() || "Visitor",
      senderEmail: senderEmail.trim(),
      senderRole: "visitor",
      text: content,
      createdAt: new Date().toISOString(),
      readByOwner: false,
    };

    setSelectedSession(sessionId);
    setAllMessages((prev) => [...prev, visitorMsg]);
    if (!presetText) setDraft("");
    persistToBackend(visitorMsg, false);

    setIsTyping(true);
    setTimeout(() => {
      const replyMsg = {
        id: `msg_${Date.now()}_a`,
        sessionId,
        senderName: "Anmol Tiwari",
        senderEmail: "anmoltiwari969@gmail.com",
        senderRole: "anmol",
        text: generateAssistantReply(content),
        createdAt: new Date().toISOString(),
        readByOwner: true,
      };
      setAllMessages((prev) => [...prev, replyMsg]);
      setIsTyping(false);
      persistToBackend(replyMsg, false);
    }, 550);
  };

  const handleOwnerReply = (e) => {
    e.preventDefault();
    if (!isOwnerUnlocked) return;
    const content = ownerReplyDraft.trim();
    if (!content || !selectedSession) return;

    const replyMsg = {
      id: `msg_${Date.now()}_owner`,
      sessionId: selectedSession,
      senderName: "Anmol Tiwari",
      senderEmail: "anmoltiwari969@gmail.com",
      senderRole: "anmol",
      text: content,
      createdAt: new Date().toISOString(),
      readByOwner: true,
    };

    setAllMessages((prev) =>
      prev
        .map((m) =>
          m.sessionId === selectedSession && m.senderRole === "visitor"
            ? { ...m, readByOwner: true }
            : m
        )
        .concat(replyMsg)
    );
    setOwnerReplyDraft("");
    persistToBackend(replyMsg, true);

    if (API_BASE) {
      fetch(`${API_BASE}/api/chat/messages/read/${selectedSession}`, {
        method: "PATCH",
        headers: { "x-admin-key": OWNER_PASSKEY },
      }).catch(() => {});
    }
  };

  const markThreadAsRead = (targetSessionId) => {
    setSelectedSession(targetSessionId);
    setAllMessages((prev) =>
      prev.map((m) =>
        m.sessionId === targetSessionId && m.senderRole === "visitor"
          ? { ...m, readByOwner: true }
          : m
      )
    );
    if (API_BASE && isOwnerUnlocked) {
      fetch(`${API_BASE}/api/chat/messages/read/${targetSessionId}`, {
        method: "PATCH",
        headers: { "x-admin-key": OWNER_PASSKEY },
      }).catch(() => {});
    }
  };

  const handleCopyMessage = async (msg) => {
    const formatted = `${msg.senderName} (${new Date(
      msg.createdAt
    ).toLocaleString()}): ${msg.text}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleClearAllMessages = () => {
    if (!isOwnerUnlocked) return;
    setAllMessages([
      {
        id: `reset_${Date.now()}`,
        sessionId,
        senderName: "Anmol Tiwari",
        senderEmail: "anmoltiwari969@gmail.com",
        senderRole: "anmol",
        text: "Inbox cleared.",
        createdAt: new Date().toISOString(),
        readByOwner: true,
      },
    ]);
  };

  const directEmailHref = useMemo(() => {
    const latestVisitor = [...visibleChatMessages]
      .reverse()
      .find((m) => m.senderRole === "visitor");
    const body = latestVisitor
      ? `From: ${latestVisitor.senderName}${
          latestVisitor.senderEmail ? ` (${latestVisitor.senderEmail})` : ""
        }\n\nMessage:\n${latestVisitor.text}`
      : "Hi Anmol,\n\nI reached out via your portfolio.";
    return `mailto:anmoltiwari969@gmail.com?subject=${encodeURIComponent(
      `Portfolio Message from ${senderName || "Visitor"}`
    )}&body=${encodeURIComponent(body)}`;
  }, [visibleChatMessages, senderName]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md p-0 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              isOwnerUnlocked && activeTab === "inbox" ? "max-w-4xl" : "max-w-xl"
            } h-[88vh] sm:h-[640px] rounded-t-3xl sm:rounded-2xl bg-[#0b0c12]/95 border border-white/15 shadow-[0_28px_90px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden transition-all duration-300`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#07080d]">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-300/35 flex items-center justify-center text-amber-200 font-bold">
                  AT
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#07080d]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <span>Chat with Anmol Tiwari</span>
                    <Sparkles size={13} className="text-amber-300" />
                    {isOwnerUnlocked && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        <ShieldCheck size={10} />
                        Owner
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    Full-Stack Developer · Direct Message
                  </p>
                </div>
              </div>

              {/* Right Controls: Owner-only tabs + subtle lock toggle */}
              <div className="flex items-center gap-2">
                {isOwnerUnlocked && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveTab("chat")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        activeTab === "chat"
                          ? "bg-[#e67e22] text-black"
                          : "bg-white/[0.05] text-zinc-300 hover:text-white border border-white/10"
                      }`}
                    >
                      <MessageSquare size={13} />
                      <span>Chat</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("inbox")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        activeTab === "inbox"
                          ? "bg-[#4f7df3] text-white"
                          : "bg-white/[0.05] text-zinc-300 hover:text-white border border-white/10"
                      }`}
                    >
                      <Inbox size={13} />
                      <span>User Messages</span>
                      {totalUnreadUserMessages > 0 && (
                        <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-amber-400 text-black text-[10px] font-bold">
                          {totalUnreadUserMessages}
                        </span>
                      )}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (isOwnerUnlocked) {
                      handleLockOwner();
                    } else {
                      setShowAuthPrompt((prev) => !prev);
                      setAuthError("");
                    }
                  }}
                  title={isOwnerUnlocked ? "Lock Owner Inbox" : "Owner Access"}
                  aria-label={
                    isOwnerUnlocked ? "Lock Owner Inbox" : "Owner Access"
                  }
                  className="p-2 rounded-xl text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  {isOwnerUnlocked ? <Unlock size={15} /> : <Lock size={15} />}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close chat window"
                  className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Owner Passkey Unlock Bar */}
            {showAuthPrompt && !isOwnerUnlocked && (
              <form
                onSubmit={handleUnlockSubmit}
                className="px-5 py-3 border-b border-white/10 bg-[#0d0f18] flex flex-wrap items-center gap-2"
              >
                <input
                  type="password"
                  value={passkeyInput}
                  onChange={(e) => setPasskeyInput(e.target.value)}
                  placeholder="Enter owner passkey..."
                  autoFocus
                  className="flex-1 min-w-[180px] rounded-xl bg-white/[0.05] border border-white/15 focus:border-[#4f7df3] px-3.5 py-1.5 text-xs text-white placeholder:text-zinc-500 outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-xl bg-[#4f7df3] hover:bg-[#5f8af5] text-white text-xs font-semibold cursor-pointer"
                >
                  Unlock Inbox
                </button>
                {authError && (
                  <span className="w-full text-[11px] text-red-400">
                    {authError}
                  </span>
                )}
              </form>
            )}

            {/* VISITOR & OWNER CHAT VIEW */}
            {(!isOwnerUnlocked || activeTab === "chat") && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 px-4 py-3 border-b border-white/[0.06] bg-[#090a10]">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name (optional)"
                    className="rounded-xl bg-white/[0.04] border border-white/10 focus:border-amber-300/50 px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 outline-none"
                  />
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Your email for reply (optional)"
                    className="rounded-xl bg-white/[0.04] border border-white/10 focus:border-amber-300/50 px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 outline-none"
                  />
                </div>

                <div className="px-4 py-2.5 border-b border-white/[0.06] bg-[#08090e] flex gap-2 overflow-x-auto">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSendVisitorMessage(q)}
                      className="shrink-0 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-amber-400/15 border border-white/10 hover:border-amber-300/40 text-[11px] text-zinc-300 hover:text-amber-200 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                  {visibleChatMessages.map((msg) => {
                    const isVisitor = msg.senderRole === "visitor";
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isVisitor ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                            isVisitor
                              ? "bg-[#e67e22] text-black font-medium rounded-br-sm"
                              : "bg-white/[0.05] text-zinc-100 border border-white/10 rounded-bl-sm"
                          }`}
                        >
                          {msg.text}
                        </div>
                        <span className="mt-1 px-1 text-[10px] font-mono text-zinc-500">
                          {isVisitor ? msg.senderName : "Anmol Tiwari"} ·{" "}
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    );
                  })}

                  {isTyping && (
                    <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
                      <span className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
                      <span>Anmol is typing...</span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3.5 border-t border-white/10 bg-[#07080d] space-y-2.5">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendVisitorMessage();
                    }}
                    className="flex items-center gap-2.5"
                  >
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Write a message directly to Anmol..."
                      className="flex-1 rounded-xl bg-white/[0.05] focus:bg-white/[0.08] border border-white/10 focus:border-amber-300/50 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      className="p-3 rounded-xl bg-[#e67e22] hover:bg-[#f08c32] text-black font-semibold transition-colors cursor-pointer"
                    >
                      <Send size={16} />
                    </button>
                  </form>

                  <div className="flex items-center justify-end text-[11px] text-zinc-400">
                    <a
                      href={directEmailHref}
                      className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium"
                    >
                      <Mail size={12} />
                      <span>Email anmoltiwari969@gmail.com</span>
                    </a>
                  </div>
                </div>
              </>
            )}

            {/* OWNER-ONLY INBOX VIEW */}
            {isOwnerUnlocked && activeTab === "inbox" && (
              <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0">
                <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-white/10 bg-[#08090e] flex flex-col min-h-0">
                  <div className="p-3 border-b border-white/[0.06] flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search user messages..."
                        className="w-full rounded-xl bg-white/[0.04] border border-white/10 pl-8 pr-3 py-2 text-xs text-white placeholder:text-zinc-500 outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleClearAllMessages}
                      title="Clear local messages"
                      className="p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/15 border border-white/10 text-zinc-400 hover:text-red-300 transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto divide-y divide-white/[0.05]">
                    {userThreads.length === 0 ? (
                      <div className="p-6 text-center text-xs text-zinc-500">
                        No user messages yet.
                      </div>
                    ) : (
                      userThreads.map((thread) => {
                        const lastUserMsg = [...thread.messages]
                          .reverse()
                          .find((m) => m.senderRole === "visitor");
                        const isSelected = thread.sessionId === selectedSession;

                        return (
                          <button
                            key={thread.sessionId}
                            type="button"
                            onClick={() => markThreadAsRead(thread.sessionId)}
                            className={`w-full text-left p-3.5 transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#4f7df3]/15 border-l-2 border-[#4f7df3]"
                                : "hover:bg-white/[0.03]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-white truncate">
                                {thread.senderName}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {thread.unreadCount > 0 && (
                                  <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-black text-[10px] font-bold">
                                    {thread.unreadCount}
                                  </span>
                                )}
                                <span className="text-[10px] font-mono text-zinc-500">
                                  {new Date(thread.lastAt).toLocaleTimeString(
                                    [],
                                    { hour: "2-digit", minute: "2-digit" }
                                  )}
                                </span>
                              </div>
                            </div>
                            {thread.senderEmail && (
                              <p className="text-[11px] text-[#8fb0ff] truncate mt-0.5">
                                {thread.senderEmail}
                              </p>
                            )}
                            <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
                              {lastUserMsg?.text || ""}
                            </p>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col min-h-0 bg-[#0b0c12]">
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {visibleChatMessages.map((msg) => {
                      const isVisitor = msg.senderRole === "visitor";
                      return (
                        <div
                          key={msg.id}
                          className={`rounded-2xl p-3.5 border ${
                            isVisitor
                              ? "bg-amber-400/[0.08] border-amber-300/25"
                              : "bg-white/[0.03] border-white/[0.08]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-2 text-xs">
                              <UserCheck
                                size={13}
                                className={
                                  isVisitor ? "text-amber-300" : "text-[#7ea2ff]"
                                }
                              />
                              <span className="font-semibold text-white">
                                {isVisitor
                                  ? msg.senderName
                                  : "Anmol Tiwari (You)"}
                              </span>
                              {msg.senderEmail && isVisitor && (
                                <span className="text-[11px] text-zinc-400">
                                  · {msg.senderEmail}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-zinc-500">
                                {new Date(msg.createdAt).toLocaleString()}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopyMessage(msg)}
                                title="Copy message"
                                className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
                              >
                                {copiedId === msg.id ? (
                                  <Check size={12} className="text-emerald-400" />
                                ) : (
                                  <Copy size={12} />
                                )}
                              </button>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-100 leading-relaxed">
                            {msg.text}
                          </p>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  <form
                    onSubmit={handleOwnerReply}
                    className="p-3.5 border-t border-white/10 bg-[#07080d] flex items-center gap-2.5"
                  >
                    <input
                      type="text"
                      value={ownerReplyDraft}
                      onChange={(e) => setOwnerReplyDraft(e.target.value)}
                      placeholder="Reply to this user thread..."
                      className="flex-1 rounded-xl bg-white/[0.05] focus:bg-white/[0.08] border border-white/10 focus:border-[#4f7df3] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-[#4f7df3] hover:bg-[#5f8af5] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Reply
                    </button>
                  </form>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}