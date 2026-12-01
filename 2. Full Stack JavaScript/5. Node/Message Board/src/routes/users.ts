import { Router } from "express";
import {
  getAllUsers,
  getUser,
  getUserForm,
  postUserDelete,
  postUserForm,
} from "../controllers/usersController.ts";

export const userRouter = Router();

userRouter.get("/", getAllUsers);
userRouter.get("/:user", getUser);
userRouter.get("/:user/edit", getUserForm);
userRouter.post("/:user/edit", postUserForm);
userRouter.post("/:user/delete", postUserDelete);
