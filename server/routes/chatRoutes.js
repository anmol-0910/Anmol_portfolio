import express from "express";
import ChatMessage from "../models/ChatMessage.js";

const router = express.Router();
const ADMIN_KEY = process.env.ADMIN_CHAT_KEY || "anmol-admin-2026";

function requireOwner(req, res, next) {
  const key = req.headers["x-admin-key"];
  if (!key || key !== ADMIN_KEY) {
    return res.status(401).json({ error: "Unauthorized: Owner access only" });
  }
  next();
}

// Public: Visitor sends a message
router.post("/messages", async (req, res) => {
  try {
    const { sessionId, senderName, senderEmail, senderRole, text } = req.body;
    if (!sessionId || !text?.trim()) {
      return res.status(400).json({ error: "sessionId and text are required" });
    }

    // Only allow role "anmol" if valid admin key is supplied
    const isOwner = req.headers["x-admin-key"] === ADMIN_KEY;

    const saved = await ChatMessage.create({
      sessionId,
      senderName: isOwner ? "Anmol Tiwari" : senderName?.trim() || "Visitor",
      senderEmail: isOwner ? "anmoltiwari969@gmail.com" : senderEmail?.trim() || "",
      senderRole: isOwner && senderRole === "anmol" ? "anmol" : "visitor",
      text: text.trim(),
      readByOwner: isOwner,
    });

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: "Failed to save chat message" });
  }
});

// Public for single visitor session; Owner-only for all=true
router.get("/messages", async (req, res) => {
  try {
    const { sessionId, all } = req.query;

    if (all === "true") {
      return requireOwner(req, res, async () => {
        const messages = await ChatMessage.find().sort({ createdAt: -1 }).limit(300);
        res.json(messages);
      });
    }

    if (!sessionId) {
      return res.status(400).json({ error: "sessionId is required" });
    }

    const messages = await ChatMessage.find({ sessionId }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to load chat messages" });
  }
});

// Owner-only: Mark thread as read
router.patch("/messages/read/:sessionId", requireOwner, async (req, res) => {
  try {
    await ChatMessage.updateMany(
      { sessionId: req.params.sessionId, senderRole: "visitor" },
      { $set: { readByOwner: true } }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update read status" });
  }
});

export default router;