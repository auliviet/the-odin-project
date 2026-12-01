import type { Request, Response } from "express";
import { DB } from "../models/db.ts";
import { ErrorNotFound } from "../errors/customErrors.ts";
import { body, matchedData, validationResult } from "express-validator";

export const validateUser = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Username cannot be empty.")
    .isAlphanumeric()
    .withMessage("Username must contains only numbers and letters.")
    .isLength({ max: 12 })
    .withMessage("Username must be under 12 characters."),
];

export async function getAllUsers(req: Request, res: Response) {
  const users = await DB.getAllUsers();

  if (!users || users.length === 0) {
    throw new ErrorNotFound("No user found");
  }

  res.render("users", { users });
}

export async function getUser(req: Request, res: Response) {
  const userId = req.params.user.toString();

  const user = await DB.getUser(userId);
  const messages = await DB.getMessagesFromUser(userId);

  if (!user) {
    throw new ErrorNotFound("User not found");
  }

  res.render("user", { messages, user });
}

export async function getUserForm(req: Request, res: Response) {
  const userId = req.params.user.toString();
  const user = await DB.getUser(userId);

  if (!user) {
    throw new ErrorNotFound("User not found");
  }

  res.render("userForm", { user });
}

export const postUserForm = [
  ...validateUser,
  async (req: Request, res: Response) => {
    const userId = req.params.user.toString();

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("userForm", {
        user: { name: req.body.name },
        errors: errors.array(),
      });
    }

    const { name } = matchedData(req);

    DB.editUser(userId, name);
    res.redirect(`/users/${userId}`);
  },
];

export async function postUserDelete(req: Request, res: Response) {
  DB.deleteUser(req.params.user.toString());
  res.redirect("/");
}
