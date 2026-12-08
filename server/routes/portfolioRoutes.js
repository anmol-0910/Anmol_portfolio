import express from "express";
import Message from "../models/Message.js";

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({ ok: true, service: "anmol-portfolio-api" });
});

router.post("/contact", async (req, res) => {
  try {
    const { name, email, projectType, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }
    const saved = await Message.create({ name, email, projectType, message });
    return res.status(201).json({ id: saved._id, status: "received" });
  } catch (err) {
    return res.status(500).json({ error: "Server error saving inquiry." });
  }
});

export default router;