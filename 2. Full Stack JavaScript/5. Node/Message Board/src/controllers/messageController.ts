import type { Request, Response } from "express";
import { DB } from "../models/db.ts";
import { ErrorNotFound } from "../errors/customErrors.ts";
import { body, matchedData, validationResult } from "express-validator";
import { validateUser } from "./usersController.ts";

const validateMessage = [
  ...validateUser,
  body("message").trim().notEmpty().withMessage("Message cannot be empty."),
];

export async function getAllMessages(req: Request, res: Response) {
  const messages = await DB.getAllMessages();
  const users = await DB.getAllUsers();

  if (!messages || messages.length === 0) {
    throw new ErrorNotFound("No message found");
  }

  res.render("index", { messages, users });
}

export async function getMessageForm(req: Request, res: Response) {
  res.render("messageForm", { body: { name: "", message: "" } });
}

export const postMessageForm = [
  ...validateMessage,
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("messageForm", {
        body: { name: req.body.name, message: req.body.message },
        errors: errors.array(),
      });
    }

    const { message, name } = matchedData(req);

    DB.addMessage(message, name);
    res.redirect("/");
  },
];
