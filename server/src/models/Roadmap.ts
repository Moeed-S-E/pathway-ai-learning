import mongoose, { Schema, type Model } from "mongoose";

const roadmapSchema = new Schema({
  sourceSetId: { type: Schema.Types.ObjectId, required: true, index: true },
  timeline: { type: String, required: true },
  data: { type: Schema.Types.Mixed, required: true },
}, { timestamps: true });

export const Roadmap: Model<any> = (mongoose.models.Roadmap as Model<any>) || mongoose.model("Roadmap", roadmapSchema);
