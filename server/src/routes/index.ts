import { Router } from "express";
import { chatRouter } from "./chat.routes.js";
import { ingestionRouter } from "./ingestion.routes.js";
import { roadmapRouter } from "./roadmap.routes.js";
import { taskRouter } from "./task.routes.js";
import { workspaceRouter } from "./workspace.routes.js";

export const apiRouter = Router();
apiRouter.use("/workspace", workspaceRouter);
apiRouter.use("/ingest", ingestionRouter);
apiRouter.use("/roadmap", roadmapRouter);
apiRouter.use("/chat", chatRouter);
apiRouter.use("/tasks", taskRouter);
