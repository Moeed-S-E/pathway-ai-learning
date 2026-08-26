import type { Request, Response } from "express";
import { connectDatabase } from "../config/database.js";
import { ChatMessage } from "../models/ChatMessage.js";
import { Roadmap } from "../models/Roadmap.js";
import { SourceSet } from "../models/SourceSet.js";
import { StudyTask } from "../models/StudyTask.js";

export async function getWorkspace(_request: Request, response: Response) {
  if (!process.env.MONGODB_URI) return response.json({ workspace: null, configurationRequired: "MONGODB_URI" });
  try {
    await connectDatabase();
    const sourceSet = await SourceSet.findOne().sort({ createdAt: -1 }).lean() as any;
    if (!sourceSet) return response.json({ workspace: null });
    const roadmap = await Roadmap.findOne({ sourceSetId: sourceSet._id }).sort({ createdAt: -1 }).lean() as any;
    const tasks = roadmap ? await StudyTask.find({ roadmapId: roadmap._id }).sort({ createdAt: 1 }).lean() as any[] : [];
    const messages = await ChatMessage.find({ sourceSetId: sourceSet._id }).sort({ createdAt: -1 }).limit(20).lean() as any[];
    return response.json({ workspace: {
      sourceSet: { id: String(sourceSet._id), learningTarget: sourceSet.learningTarget, sources: sourceSet.sources, timeline: sourceSet.timeline },
      roadmap: roadmap ? { id: String(roadmap._id), data: roadmap.data } : null,
      tasks: tasks.map((task) => ({ id: String(task._id), blockId: task.blockId, day: task.day, time: task.time, title: task.title, detail: task.detail, source: task.source, durationMinutes: task.durationMinutes, complete: task.complete })),
      messages: messages.reverse().map((message) => ({ role: message.role, content: message.content })),
    } });
  } catch (error) { return response.status(500).json({ error: error instanceof Error ? error.message : "Unable to load workspace." }); }
}
