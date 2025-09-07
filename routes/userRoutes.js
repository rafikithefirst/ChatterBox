import express from 'express';
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  getUser,
  updateUser,
  updateBio,
  deleteUser,
  getAllUsers,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/:id", authMiddleware, getUser)

      .put("/update", authMiddleware, updateUser)

      .put("/update-bio", authMiddleware, updateBio)

      .delete("/delete", authMiddleware, deleteUser)

      .get("/", authMiddleware, getAllUsers)

export default router;
