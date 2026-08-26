import { Router } from "express";
import { answerChat } from "../controllers/chat.controller.js";
export const chatRouter = Router(); chatRouter.post("/", answerChat);
