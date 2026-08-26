import { Router } from "express";
import { getWorkspace } from "../controllers/workspace.controller.js";
export const workspaceRouter = Router(); workspaceRouter.get("/", getWorkspace);
