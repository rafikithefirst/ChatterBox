import express from 'express';
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../controllers/postController.js";

const router = express.Router();

// Public routes
router.get("/", getPosts)          
      .get("/:id", getPostById)

// Protected routes
      .post("/", authMiddleware, createPost)     
      .put("/:id", authMiddleware, updatePost)   
      .delete("/:id", authMiddleware, deletePost)

export default router;
