import type { Request, Response } from "express";
import { DB } from "../models/db.ts";
import { ErrorNotFound } from "../errors/customErrors.ts";
import { body, matchedData, query, validationResult } from "express-validator";

export const validateUser = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Username cannot be empty.")
    .isAlphanumeric()
    .withMessage("Username must contains only numbers and letters.")
    .isLength({ max: 12 })
    .withMessage("Username must be under 12 characters."),
  body("email")
    .trim()
    .optional({ values: "falsy" })
    .isEmail()
    .withMessage("Email must be a valid format (e.g. username@domain.tld)."),
  body("age")
    .trim()
    .optional({ values: "falsy" })
    .isInt()
    .withMessage("Age must be a number.")
    .isInt({ min: 18 })
    .withMessage("Age must greater than 18.")
    .isInt({ max: 120 })
    .withMessage("Age must be less than 120."),
  body("bio")
    .trim()
    .optional({ values: "falsy" })
    .isLength({ max: 200 })
    .withMessage("Bio must be under 200 characters."),
];

export async function getAllUsers(req: Request, res: Response) {
  const query = req.query.s?.toString();
  const users = await DB.getAllUsers(query);
  let error = "";

  if (!users || users.length === 0) {
    error = "No user found";
  }

  res.render("users", { users, query, error });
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
        user: {
          name: req.body.name,
          email: req.body.email,
          age: req.body.age,
          bio: req.body.bio,
        },
        errors: errors.array(),
      });
    }

    const { name, email, age, bio } = matchedData(req);

    DB.editUser(userId, { name, email, age, bio });
    res.redirect(`/users/${userId}`);
  },
];

export async function postUserDelete(req: Request, res: Response) {
  DB.deleteUser(req.params.user.toString());
  res.redirect("/");
}
