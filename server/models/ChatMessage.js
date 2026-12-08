import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, index: true },
    senderName: { type: String, default: "Visitor" },
    senderEmail: { type: String, default: "" },
    senderRole: { type: String, enum: ["visitor", "anmol"], required: true },
    text: { type: String, required: true, trim: true },
    readByOwner: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("ChatMessage", chatMessageSchema);