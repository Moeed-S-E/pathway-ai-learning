import type { Request, Response } from "express";
import { connectDatabase } from "../config/database.js";
import { SourceSet } from "../models/SourceSet.js";
import { getContext, invokeN8n } from "../services/n8n.service.js";
import { ingestRequestSchema } from "../utils/validation.js";

export async function ingestDocumentation(request: Request, response: Response) {
  try {
    const input = ingestRequestSchema.parse(request.body);
    const sources = Array.from(new Set(input.sources.map((source) => source.trim())));
    await connectDatabase();
    const sourceSet = await SourceSet.create({ ...input, sources, context: "pending", ingestionStatus: "ingested" });
    const result = await invokeN8n(process.env.N8N_INGEST_WEBHOOK_URL, { sourceSetId: String(sourceSet._id), ...input, sources, requestedAt: new Date().toISOString() }, "Ingestion");
    const context = getContext(result);
    if (!context) { await SourceSet.findByIdAndDelete(sourceSet._id); throw new Error("The n8n ingestion response must include a non-empty context field."); }
    sourceSet.context = context; await sourceSet.save();
    return response.status(201).json({ sourceSet: { id: String(sourceSet._id), learningTarget: sourceSet.learningTarget, sources: sourceSet.sources, timeline: sourceSet.timeline } });
  } catch (error) { return response.status(400).json({ error: error instanceof Error ? error.message : "Unable to ingest documentation." }); }
}
