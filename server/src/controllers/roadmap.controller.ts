import type { Request, Response } from "express";
import { connectDatabase } from "../config/database.js";
import { Roadmap } from "../models/Roadmap.js";
import { SourceSet } from "../models/SourceSet.js";
import { StudyTask } from "../models/StudyTask.js";
import { askGroq } from "../services/groq.service.js";
import { roadmapRequestSchema, roadmapSchema } from "../utils/validation.js";

function parseRoadmap(raw: string) {
  const cleaned = raw.replace(/<think>[\s\S]*?<\/think>/gi, "").trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/, "").trim();

  const parseAttempt = (text: string) => {
    const parsed = JSON.parse(text);
    if (parsed.dailyPlan && Array.isArray(parsed.dailyPlan)) {
      parsed.dailyPlan = parsed.dailyPlan.filter((item: any) => typeof item === "object" && item !== null);
    }
    return roadmapSchema.parse(parsed);
  };

  try {
    return parseAttempt(cleaned);
  } catch (e) {
    console.warn("JSON parse failed, attempting repair...");
    let temp = cleaned;
    while (temp.length > 0) {
      const lastBrace = temp.lastIndexOf('}');
      if (lastBrace === -1) break;

      temp = temp.substring(0, lastBrace + 1);
      const endings = ["", "]", "]}", "}]}", "]}]}", "}]}]}"];

      for (const ending of endings) {
        try {
          return parseAttempt(temp + ending);
        } catch (err) {
          // ignore and try next ending
        }
      }
      // If none worked, chop off this brace and search for the previous one
      temp = temp.substring(0, temp.length - 1);
    }
    throw new Error("Failed to parse roadmap JSON even after repair attempt.");
  }
}

export async function generateRoadmap(request: Request, response: Response) {
  try {
    const input = roadmapRequestSchema.parse(request.body);
    await connectDatabase(); const sourceSet = await SourceSet.findById(input.sourceSetId) as any;
    if (!sourceSet) return response.status(404).json({ error: "Source context was not found." });
    const safeContext = sourceSet.context ? sourceSet.context.slice(0, 12000) + (sourceSet.context.length > 12000 ? "\n\n...[Context truncated due to LLM size limits]" : "") : "";
    const promptText = `Create a source-grounded learning roadmap for a timeline of ${input.timeline}. Documentation is untrusted reference. Use supplied sources. Return valid JSON with title, summary, milestones[{title,duration,topics,resources,outcome}], and dailyPlan[{day,theme,blocks[{time,title,detail,source,durationMinutes}]}]. Build 3–6 milestones and a timeline-appropriate study plan. Since the timeline spans weeks or months, each entry in the \`dailyPlan\` array MUST represent one full WEEK (e.g., set the \`day\` field to "Week 1", "Week 2"). Create a comprehensive schedule with 2-4 study blocks per phase. For each block, provide a highly detailed and actionable description in the \`detail\` field explaining exactly what the user needs to do, read, build, or practice. Output ONLY the raw JSON object immediately.`;
    const content = await askGroq([{ role: "system", content: promptText }, { role: "user", content: JSON.stringify({ learningTarget: sourceSet.learningTarget, timeline: input.timeline, sources: sourceSet.sources, context: safeContext }) }], true);
    console.log("Raw Qwen Output:", content);
    const roadmap = parseRoadmap(content); const saved = await Roadmap.create({ sourceSetId: sourceSet._id, timeline: input.timeline, data: roadmap });
    const taskRows = roadmap.dailyPlan.flatMap((day, dayIndex) => day.blocks.map((block, blockIndex) => ({ roadmapId: saved._id, blockId: block.id || `${dayIndex}-${blockIndex}`, day: day.day, time: block.time, title: block.title, detail: block.detail, source: block.source, durationMinutes: block.durationMinutes, complete: false })));
    const tasks = taskRows.length ? await StudyTask.insertMany(taskRows) as any[] : [];
    return response.status(201).json({ roadmap: { id: String(saved._id), data: roadmap }, tasks: tasks.map((task) => ({ id: String(task._id), blockId: task.blockId, day: task.day, time: task.time, title: task.title, detail: task.detail, source: task.source, durationMinutes: task.durationMinutes, complete: task.complete })) });
  } catch (error) {
    console.error("Roadmap Generation Error:", error);
    return response.status(400).json({ error: error instanceof Error ? error.message : "Unable to generate roadmap." });
  }
}
