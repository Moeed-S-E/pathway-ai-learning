import { Router } from "express";
import { ingestDocumentation } from "../controllers/ingestion.controller.js";
export const ingestionRouter = Router(); ingestionRouter.post("/", ingestDocumentation);
