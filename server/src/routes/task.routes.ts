import { Router } from "express";
import { updateTask } from "../controllers/task.controller.js";
export const taskRouter = Router(); taskRouter.patch("/:taskId", updateTask);
