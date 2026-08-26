import mongoose, { Schema, type Model } from "mongoose";

const sourceSetSchema = new Schema({
  learningTarget: { type: String, required: true, trim: true },
  sources: { type: [String], required: true },
  timeline: { type: String, required: true },
  context: { type: String, required: true },
  ingestionStatus: { type: String, enum: ["ingested"], required: true },
}, { timestamps: true });

export const SourceSet: Model<any> = (mongoose.models.SourceSet as Model<any>) || mongoose.model("SourceSet", sourceSetSchema);
