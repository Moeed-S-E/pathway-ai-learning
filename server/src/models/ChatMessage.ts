import mongoose, { Schema, type Model } from "mongoose";

const chatMessageSchema = new Schema({
  sourceSetId: { type: Schema.Types.ObjectId, required: true, index: true },
  role: { type: String, enum: ["user", "assistant"], required: true },
  content: { type: String, required: true },
}, { timestamps: true });

export const ChatMessage: Model<any> = (mongoose.models.ChatMessage as Model<any>) || mongoose.model("ChatMessage", chatMessageSchema);
