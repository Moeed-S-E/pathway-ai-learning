import mongoose, { Schema, type Model } from "mongoose";

const studyTaskSchema = new Schema({
  roadmapId: { type: Schema.Types.ObjectId, required: true, index: true },
  blockId: { type: String, required: true },
  day: { type: String, required: true },
  time: { type: String, required: true },
  title: { type: String, required: true },
  detail: { type: String, required: true },
  source: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  complete: { type: Boolean, default: false },
}, { timestamps: true });

export const StudyTask: Model<any> = (mongoose.models.StudyTask as Model<any>) || mongoose.model("StudyTask", studyTaskSchema);
