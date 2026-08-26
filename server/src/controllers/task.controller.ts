import type { Request, Response } from "express";
import { connectDatabase } from "../config/database.js";
import { StudyTask } from "../models/StudyTask.js";
import { taskRequestSchema } from "../utils/validation.js";

export async function updateTask(request: Request, response: Response) {
  try { const { complete } = taskRequestSchema.parse(request.body); await connectDatabase(); const task = await StudyTask.findByIdAndUpdate(request.params.taskId, { complete }, { new: true }).lean() as any; if (!task) return response.status(404).json({ error: "Study task was not found." }); return response.json({ task: { id: String(task._id), complete: task.complete } }); } catch (error) { return response.status(400).json({ error: error instanceof Error ? error.message : "Unable to update task." }); }
}
