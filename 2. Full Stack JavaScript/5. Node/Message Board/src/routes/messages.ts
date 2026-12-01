import { Router } from "express";
import { getAllMessages } from "../controllers/messageController.ts";
import {
  getMessageForm,
  postMessageForm,
} from "../controllers/messageController.ts";

export const messageRouter = Router();

messageRouter.get("/", getAllMessages);
messageRouter.get("/new", getMessageForm);
messageRouter.post("/new", postMessageForm);
