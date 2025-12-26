import { Router } from "express";
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser
} from "../controllers/user.controller.js";

const router = Router();

// AUTH
router.post("/signup", createUser);

// USERS CRUD
router.get("/", getUsers);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
