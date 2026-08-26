import { z } from "zod";

export const timelineSchema = z.enum(["8 weeks", "3 months", "6 months"]);
export const sourceUrlSchema = z.string().url().max(2048);
export const ingestRequestSchema = z.object({ learningTarget: z.string().trim().min(8).max(500), sources: z.array(sourceUrlSchema).min(1).max(12), timeline: timelineSchema });
export const roadmapRequestSchema = z.object({ sourceSetId: z.string().min(1), timeline: timelineSchema });
export const chatRequestSchema = z.object({ sourceSetId: z.string().min(1), message: z.string().trim().min(1).max(4000), dayContext: z.string().optional() });
export const taskRequestSchema = z.object({ complete: z.boolean() });
export const roadmapSchema = z.object({
  title: z.string().min(3).max(240),
  summary: z.string().min(20).max(1600),
  milestones: z.array(z.object({ title: z.string().min(2), duration: z.string().min(2), topics: z.array(z.string()).min(2).max(6), resources: z.array(sourceUrlSchema).min(1).max(6), outcome: z.string().min(5) })).min(3).max(8),
  dailyPlan: z.array(z.object({ day: z.union([z.string(), z.number()]), theme: z.string().min(2), blocks: z.array(z.object({ id: z.string().optional(), time: z.string().min(4), title: z.string().min(2), detail: z.string().min(5), source: z.string().min(2), durationMinutes: z.number().int().min(15).max(180) })).min(1).max(6) })).min(1).max(180),
});
