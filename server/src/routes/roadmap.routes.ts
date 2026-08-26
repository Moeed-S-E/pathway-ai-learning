import { Router } from "express";
import { generateRoadmap } from "../controllers/roadmap.controller.js";
export const roadmapRouter = Router(); roadmapRouter.post("/", generateRoadmap);
